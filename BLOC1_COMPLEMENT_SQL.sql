-- Bloc 1 : complément au premier script, à exécuter par le propriétaire.
-- Transaction intégrale : toute erreur annule l'ensemble, sans suppression de données.
BEGIN;

-- Les réglages et les compteurs appartiennent à l'organisation, pas à l'employé.
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['sv_settings','sa_settings','sv_doc_counters'] LOOP
    IF EXISTS (SELECT 1 FROM pg_constraint WHERE contype='f' AND confrelid=format('public.%I',t)::regclass) THEN
      RAISE EXCEPTION 'Une table référence la clé de %. Ne pas poursuivre sans examiner cette référence.',t;
    END IF;
    EXECUTE format('ALTER TABLE public.%I ALTER COLUMN organization_id SET NOT NULL',t);
  END LOOP;
END $$;
ALTER TABLE public.sv_settings DROP CONSTRAINT IF EXISTS sv_settings_pkey;
ALTER TABLE public.sv_settings ADD CONSTRAINT sv_settings_pkey PRIMARY KEY (organization_id);
ALTER TABLE public.sa_settings DROP CONSTRAINT IF EXISTS sa_settings_pkey;
ALTER TABLE public.sa_settings ADD CONSTRAINT sa_settings_pkey PRIMARY KEY (organization_id);
ALTER TABLE public.sv_doc_counters DROP CONSTRAINT IF EXISTS sv_doc_counters_pkey;
ALTER TABLE public.sv_doc_counters ADD CONSTRAINT sv_doc_counters_pkey PRIMARY KEY (organization_id,type,year);

DROP TRIGGER IF EXISTS trg_sv_doc_counters_anti_transfer ON public.sv_doc_counters;
CREATE TRIGGER trg_sv_doc_counters_anti_transfer BEFORE UPDATE ON public.sv_doc_counters
FOR EACH ROW EXECUTE FUNCTION public.prevent_organization_transfer();
DROP TRIGGER IF EXISTS trg_sv_doc_counters_audit ON public.sv_doc_counters;
CREATE TRIGGER trg_sv_doc_counters_audit AFTER INSERT OR UPDATE OR DELETE ON public.sv_doc_counters
FOR EACH ROW EXECUTE FUNCTION public.audit_organization_change('skyvente','counter');

-- Ne plus exposer les anciennes fonctions qui acceptent un propriétaire arbitraire.
REVOKE EXECUTE ON FUNCTION public.sv_next_doc_number(text,uuid) FROM PUBLIC,anon,authenticated;
REVOKE EXECUTE ON FUNCTION public.sv_finalize_invoice(uuid,uuid) FROM PUBLIC,anon,authenticated;
REVOKE EXECUTE ON FUNCTION public.sv_register_payment(uuid,uuid,numeric,text) FROM PUBLIC,anon,authenticated;

-- Nouvelles opérations explicitement rattachées à l'organisation.
-- SECURITY INVOKER : la RLS du demandeur reste applicable.
CREATE OR REPLACE FUNCTION public.bloc1_require_access(p_org_id uuid,p_app text,p_action text)
RETURNS void LANGUAGE plpgsql SECURITY INVOKER SET search_path=public,pg_temp AS $$
BEGIN
  IF auth.uid() IS NULL OR p_app NOT IN ('skyvente','skyachat','skyfacturation')
    OR p_action NOT IN ('read','write') OR NOT coalesce(public.has_org_permission(p_org_id,p_app,p_action),false) THEN
    RAISE EXCEPTION 'Accès à cette organisation refusé.' USING ERRCODE='42501';
  END IF;
END $$;

CREATE OR REPLACE FUNCTION public.sv_next_doc_number_org(p_type text,p_org_id uuid)
RETURNS text LANGUAGE plpgsql SECURITY INVOKER SET search_path=public,pg_temp AS $$
DECLARE v_year integer:=extract(year FROM current_date); v_value integer; v_existing integer; v_prefix text;
BEGIN
  PERFORM public.bloc1_require_access(p_org_id,'skyvente','write');
  v_prefix:=CASE p_type WHEN 'invoice' THEN 'FAC' WHEN 'quote' THEN 'DEV' WHEN 'credit_note' THEN 'AV'
    WHEN 'order' THEN 'BC' WHEN 'delivery' THEN 'PVL' END;
  IF v_prefix IS NULL THEN RAISE EXCEPTION 'Type de document invalide.'; END IF;
  -- Ne pas repartir à 1 lorsque des documents numérotés existent déjà.
  SELECT coalesce(max(substring(number FROM '[0-9]+$')::integer),0) INTO v_existing
    FROM public.sv_documents WHERE organization_id=p_org_id AND type=p_type
      AND number ~ ('^'||v_prefix||'-'||v_year::text||'-[0-9]+$');
  INSERT INTO public.sv_doc_counters(user_id,organization_id,type,year,value)
    VALUES(auth.uid(),p_org_id,p_type,v_year,v_existing+1)
    ON CONFLICT(organization_id,type,year) DO UPDATE
      SET value=greatest(sv_doc_counters.value,v_existing)+1
    RETURNING value INTO v_value;
  RETURN v_prefix||'-'||v_year::text||'-'||lpad(v_value::text,greatest(4,length(v_value::text)),'0');
END $$;

CREATE OR REPLACE FUNCTION public.sv_finalize_invoice_org(p_id uuid,p_org_id uuid)
RETURNS public.sv_documents LANGUAGE plpgsql SECURITY INVOKER SET search_path=public,pg_temp AS $$
DECLARE d public.sv_documents; v_number text;
BEGIN
  PERFORM public.bloc1_require_access(p_org_id,'skyvente','write');
  SELECT * INTO d FROM public.sv_documents WHERE id=p_id AND organization_id=p_org_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Document introuvable dans cette organisation.'; END IF;
  IF d.type NOT IN ('invoice','credit_note') THEN RAISE EXCEPTION 'Document fiscal attendu.'; END IF;
  IF d.status<>'draft' THEN RETURN d; END IF;
  v_number:=coalesce(d.number,public.sv_next_doc_number_org(d.type,p_org_id));
  UPDATE public.sv_documents SET number=v_number,status='final',finalized_at=now(),updated_at=now(),
    hash=encode(sha256(convert_to(jsonb_build_object('number',v_number,'client',d.client,'items',d.items,
      'issue_date',d.issue_date,'total_ht',d.total_ht,'total_vat',d.total_vat,'total_ttc',d.total_ttc)::text,'UTF8')),'hex')
    WHERE id=p_id AND organization_id=p_org_id RETURNING * INTO d;
  RETURN d;
END $$;

CREATE OR REPLACE FUNCTION public.sv_register_payment_org(p_document_id uuid,p_org_id uuid,p_amount numeric,
  p_date date,p_method text,p_reference text DEFAULT NULL)
RETURNS boolean LANGUAGE plpgsql SECURITY INVOKER SET search_path=public,pg_temp AS $$
DECLARE d public.sv_documents; v_paid numeric;
BEGIN
  PERFORM public.bloc1_require_access(p_org_id,'skyvente','write');
  IF p_amount IS NULL OR p_amount<=0 OR p_amount::text IN ('NaN','Infinity','-Infinity') THEN
    RAISE EXCEPTION 'Montant invalide.';
  END IF;
  SELECT * INTO d FROM public.sv_documents WHERE id=p_document_id AND organization_id=p_org_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Document introuvable dans cette organisation.'; END IF;
  IF d.type<>'invoice' OR d.status NOT IN ('final','paid') THEN RAISE EXCEPTION 'Facture validée attendue.'; END IF;
  INSERT INTO public.sv_payments(user_id,organization_id,document_id,amount,payment_date,payment_method,reference)
    VALUES(auth.uid(),p_org_id,p_document_id,p_amount,p_date,p_method,p_reference);
  SELECT coalesce(sum(amount),0) INTO v_paid FROM public.sv_payments
    WHERE document_id=p_document_id AND organization_id=p_org_id;
  IF v_paid>=d.total_ttc-0.005 THEN
    UPDATE public.sv_documents SET status='paid',updated_at=now() WHERE id=p_document_id AND organization_id=p_org_id;
  END IF;
  RETURN true;
END $$;

CREATE OR REPLACE FUNCTION public.sv_create_credit_note_org(p_invoice uuid,p_org_id uuid)
RETURNS public.sv_documents LANGUAGE plpgsql SECURITY INVOKER SET search_path=public,pg_temp AS $$
DECLARE d public.sv_documents; c public.sv_documents;
BEGIN
  PERFORM public.bloc1_require_access(p_org_id,'skyvente','write');
  SELECT * INTO d FROM public.sv_documents WHERE id=p_invoice AND organization_id=p_org_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'Facture introuvable dans cette organisation.'; END IF;
  IF d.type<>'invoice' OR d.status='draft' THEN RAISE EXCEPTION 'Facture validée attendue.'; END IF;
  INSERT INTO public.sv_documents(user_id,organization_id,type,status,title,contact_id,client,items,
    intro,notes,terms,issue_date,global_discount,total_ht,total_vat,total_ttc,parent_id,root_id,credited_id,history)
    VALUES(auth.uid(),p_org_id,'credit_note','draft','Avoir sur '||coalesce(d.number,''),d.contact_id,d.client,d.items,
      d.intro,d.notes,d.terms,current_date,d.global_discount,d.total_ht,d.total_vat,d.total_ttc,
      d.id,coalesce(d.root_id,d.id),d.id,
      jsonb_build_array(jsonb_build_object('at',now(),'label','Avoir créé depuis la facture '||coalesce(d.number,''))))
    RETURNING * INTO c;
  RETURN c;
END $$;

-- Les parents/contacts/produits utilisés par une ligne doivent appartenir à la même organisation.
CREATE OR REPLACE FUNCTION public.bloc1_check_parent_organization()
RETURNS trigger LANGUAGE plpgsql SECURITY INVOKER SET search_path=public,pg_temp AS $$
DECLARE j jsonb:=to_jsonb(NEW); key text; parent_table text; parent_org uuid; parent_id uuid; item jsonb;
BEGIN
  IF NEW.organization_id IS NULL THEN RAISE EXCEPTION 'Organisation obligatoire.'; END IF;
  IF TG_TABLE_NAME IN ('sv_documents','sa_documents') THEN
    FOREACH key IN ARRAY CASE WHEN TG_TABLE_NAME='sv_documents'
      THEN ARRAY['contact_id','parent_id','root_id','credited_id'] ELSE ARRAY['contact_id','source_id','root_id'] END LOOP
      IF j->>key IS NOT NULL THEN
        parent_id:=(j->>key)::uuid;
        IF key='root_id' AND parent_id=NEW.id THEN CONTINUE; END IF;
        parent_table:=CASE WHEN key='contact_id' THEN CASE WHEN TG_TABLE_NAME='sv_documents' THEN 'sv_contacts' ELSE 'sa_contacts' END ELSE TG_TABLE_NAME END;
        EXECUTE format('SELECT organization_id FROM public.%I WHERE id=$1',parent_table) INTO parent_org USING parent_id;
        IF parent_org IS DISTINCT FROM NEW.organization_id THEN RAISE EXCEPTION 'Référence hors organisation : %.',key; END IF;
      END IF;
    END LOOP;
    FOR item IN SELECT value FROM jsonb_array_elements(coalesce(j->'items','[]'::jsonb)) LOOP
      key:=CASE WHEN TG_TABLE_NAME='sv_documents' THEN 'service_id' ELSE 'product_id' END;
      IF item->>key IS NOT NULL THEN
        parent_table:=CASE WHEN TG_TABLE_NAME='sv_documents' THEN 'sv_services' ELSE 'sa_products' END;
        EXECUTE format('SELECT organization_id FROM public.%I WHERE id=$1',parent_table)
          INTO parent_org USING (item->>key)::uuid;
        IF parent_org IS DISTINCT FROM NEW.organization_id THEN RAISE EXCEPTION 'Article hors organisation.'; END IF;
      END IF;
    END LOOP;
  ELSE
    parent_table:=CASE WHEN TG_TABLE_NAME='sv_payments' THEN 'sv_documents' ELSE 'sa_documents' END;
    EXECUTE format('SELECT organization_id FROM public.%I WHERE id=$1',parent_table)
      INTO parent_org USING (j->>'document_id')::uuid;
    IF parent_org IS DISTINCT FROM NEW.organization_id THEN RAISE EXCEPTION 'Document parent hors organisation.'; END IF;
  END IF;
  RETURN NEW;
END $$;
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['sv_documents','sa_documents','sv_payments','sa_payments'] LOOP
    EXECUTE format('DROP TRIGGER IF EXISTS trg_bloc1_parent ON public.%I',t);
    EXECUTE format('CREATE TRIGGER trg_bloc1_parent BEFORE INSERT OR UPDATE ON public.%I FOR EACH ROW EXECUTE FUNCTION public.bloc1_check_parent_organization()',t);
  END LOOP;
END $$;

-- L'application attend un objet JSON, pas une chaîne contenant du JSON.
-- Un texte invalide provoque une erreur : ne pas remplacer silencieusement des données.
DO $$
BEGIN
  IF EXISTS(SELECT 1 FROM information_schema.columns WHERE table_schema='public'
      AND table_name='sf_transmissions' AND column_name='payload_preview' AND data_type='text') THEN
    ALTER TABLE public.sf_transmissions ALTER COLUMN payload_preview TYPE jsonb
      USING nullif(btrim(payload_preview),'')::jsonb;
  END IF;
END $$;

-- Droits des nouvelles fonctions : aucun appel anonyme.
REVOKE ALL ON FUNCTION public.bloc1_require_access(uuid,text,text) FROM PUBLIC,anon;
REVOKE ALL ON FUNCTION public.sv_next_doc_number_org(text,uuid) FROM PUBLIC,anon;
REVOKE ALL ON FUNCTION public.sv_finalize_invoice_org(uuid,uuid) FROM PUBLIC,anon;
REVOKE ALL ON FUNCTION public.sv_register_payment_org(uuid,uuid,numeric,date,text,text) FROM PUBLIC,anon;
REVOKE ALL ON FUNCTION public.sv_create_credit_note_org(uuid,uuid) FROM PUBLIC,anon;
REVOKE ALL ON FUNCTION public.bloc1_check_parent_organization() FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.bloc1_require_access(uuid,text,text),public.sv_next_doc_number_org(text,uuid),
  public.sv_finalize_invoice_org(uuid,uuid),public.sv_register_payment_org(uuid,uuid,numeric,date,text,text),
  public.sv_create_credit_note_org(uuid,uuid) TO authenticated,service_role;

-- Une readiness constante à true ne vérifie pas le déploiement. Inspection du catalogue réel.
CREATE OR REPLACE FUNCTION public.bloc1_audit_ready(p_app text)
RETURNS boolean LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path=public,pg_temp AS $$
DECLARE tables text[]; t text;
BEGIN
  tables:=CASE p_app WHEN 'skyvente' THEN ARRAY['sv_contacts','sv_documents','sv_payments','sv_services','sv_settings','sv_doc_counters']
    WHEN 'skyachat' THEN ARRAY['sa_contacts','sa_documents','sa_payments','sa_products','sa_settings']
    WHEN 'skyfacturation' THEN ARRAY['sf_transmissions'] END;
  IF tables IS NULL THEN RETURN false; END IF;
  FOREACH t IN ARRAY tables LOOP
    IF NOT EXISTS(SELECT 1 FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace
      WHERE n.nspname='public' AND c.relname=t AND c.relrowsecurity) THEN RETURN false; END IF;
    IF NOT EXISTS(SELECT 1 FROM pg_trigger tr WHERE tr.tgrelid=format('public.%I',t)::regclass
      AND NOT tr.tgisinternal AND tr.tgenabled IN ('O','A')
      AND tr.tgfoid='public.audit_organization_change()'::regprocedure) THEN RETURN false; END IF;
    IF NOT EXISTS(SELECT 1 FROM pg_trigger tr WHERE tr.tgrelid=format('public.%I',t)::regclass
      AND NOT tr.tgisinternal AND tr.tgenabled IN ('O','A')
      AND tr.tgfoid='public.prevent_organization_transfer()'::regprocedure) THEN RETURN false; END IF;
    IF NOT EXISTS(SELECT 1 FROM pg_policies p WHERE p.schemaname='public' AND p.tablename=t
      AND coalesce(p.qual,'')||coalesce(p.with_check,'') LIKE '%has_org_permission%') THEN RETURN false; END IF;
  END LOOP;
  IF p_app='skyvente' AND (has_function_privilege('authenticated','public.sv_finalize_invoice(uuid,uuid)','EXECUTE')
    OR has_function_privilege('anon','public.sv_register_payment(uuid,uuid,numeric,text)','EXECUTE')
    OR to_regprocedure('public.sv_next_doc_number_org(text,uuid)') IS NULL) THEN RETURN false; END IF;
  RETURN true;
END $$;
REVOKE ALL ON FUNCTION public.bloc1_audit_ready(text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.bloc1_audit_ready(text) TO authenticated,service_role;
CREATE OR REPLACE FUNCTION public.skyvente_audit_ready() RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER
SET search_path=public,pg_temp AS $$ SELECT public.bloc1_audit_ready('skyvente'); $$;
CREATE OR REPLACE FUNCTION public.skyachat_audit_ready() RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER
SET search_path=public,pg_temp AS $$ SELECT public.bloc1_audit_ready('skyachat'); $$;
CREATE OR REPLACE FUNCTION public.skyfacturation_audit_ready() RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER
SET search_path=public,pg_temp AS $$ SELECT public.bloc1_audit_ready('skyfacturation'); $$;
REVOKE ALL ON FUNCTION public.skyvente_audit_ready(),public.skyachat_audit_ready(),public.skyfacturation_audit_ready() FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.skyvente_audit_ready(),public.skyachat_audit_ready(),public.skyfacturation_audit_ready() TO authenticated,service_role;

COMMIT;
NOTIFY pgrst,'reload schema';

-- À lancer après le COMMIT : attendu true / true / true.
SELECT public.skyvente_audit_ready() AS skyvente,
       public.skyachat_audit_ready() AS skyachat,
       public.skyfacturation_audit_ready() AS skyfacturation;
