import { appRecordCreated } from "@/skyflow/lib/events.functions";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { biz } from "@/bizcontacts/lib/db";
import { ContactForm, emptyDraft } from "@/bizcontacts/components/contact-form";
import { Icon, Screen, Svg } from "@/bizcontacts/components/kit";

export const Route = createFileRoute("/_authenticated/bizcontacts/contacts/new")({
  head: () => ({
    meta: [
      { title: "Nouveau contact — Biz Contacts" },
      { name: "description", content: "Ajoutez une rencontre à votre carnet." },
      { property: "og:title", content: "Nouveau contact — Biz Contacts" },
      { property: "og:description", content: "Ajoutez une rencontre à votre carnet." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NewContact,
});

function NewContact() {
  const navigate = useNavigate();
  const qc = useQueryClient();
  return (
    <Screen tabs={false}>
      <Link
        to="/bizcontacts/dashboard"
        className="inline-flex items-center gap-1 text-[15px] text-biz-cream"
      >
        <Svg d={Icon.back} /> Contacts
      </Link>
      <h1 className="mt-4 mb-6 font-biz-display text-[28px] text-biz-cream">Nouveau contact</h1>
      <ContactForm
        initial={emptyDraft}
        submitLabel="Enregistrer le contact"
        onSubmit={async (d) => {
          const { data: saved, error } = await biz(supabase).from("biz_contacts").insert(d).select("id").single();
          if (error || !saved) {
            toast.error("Enregistrement impossible.");
            return;
          }
          void appRecordCreated({ data: { event: 'bizcontacts:contact_created', id: saved.id } }).catch(() => null);
          void appRecordCreated({ data: { event: 'bizcontacts:followup_urgent', id: saved.id } }).catch(() => null);
          toast.success("Contact ajouté.");
          qc.invalidateQueries({ queryKey: ["biz-contacts"] });
          navigate({ to: "/bizcontacts/dashboard" });
        }}
      />
    </Screen>
  );
}
