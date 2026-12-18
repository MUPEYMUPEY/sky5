import { beforeEach, describe, expect, it, vi } from "vitest";
const engine = vi.hoisted(() => ({ checkDedup: vi.fn(), runScenario: vi.fn() }));
vi.mock('@/skyflow/lib/engine.server', () => engine);
import { webcrypto } from "node:crypto";
import type { LabContext } from "@/lib/lab-db.server";
const state = vi.hoisted(() => ({ owned: vi.fn() }));
vi.mock("@/lib/lab-db.server", () => ({ ownedEntity: state.owned, labChecked: (result: { data: unknown; error: unknown }) => { if (result.error || result.data == null) throw new Error("Écriture impossible"); return result.data; } }));
import { emitLabEvent, notifyLabEvent } from "@/lib/lab-bus.server";
const owner = "11111111-1111-4111-8111-111111111111";
const id = "22222222-2222-4222-8222-222222222222";
function fixture() {
  const writes: { table: string; row: Record<string, unknown> }[] = [];
  const db = { from(table: string) {
    const query = { upsert(row: Record<string, unknown>) { writes.push({ table, row }); return query; }, select() { return query; }, eq() { return query; }, not() { return query; }, order() { return query; }, limit: async () => ({ data: [], error: null }), then(resolve: (result: { data: { id: string }[]; error: null }) => unknown) { return Promise.resolve(resolve({ data: [{ id }], error: null })); } };
    return query;
  } };
  return { ctx: { supabase: db as unknown as LabContext["supabase"], userId: owner }, writes };
}
beforeEach(() => {
  vi.stubGlobal("crypto", webcrypto);
  state.owned.mockReset();
  engine.checkDedup.mockReset().mockResolvedValue(false);
  engine.runScenario.mockReset().mockResolvedValue([]);
});
describe("Événements métier du Lab", () => {
  it("émet sygn:signed uniquement pour un document entièrement signé", async () => {
    const { ctx, writes } = fixture();
    state.owned.mockResolvedValue({ row: { status: "signed" }, entity: { title: "Contrat" } });
    await emitLabEvent(ctx, { eventType: "sygn:signed", sourceApp: "skysygn", payload: { id, title: "Contrat" } });
    expect(writes).toHaveLength(1);
    expect(writes[0]?.table).toBe("lab_events");
    expect(writes[0]?.row).toMatchObject({ owner_id: owner, event_type: "sygn:signed", source_app: "skysygn", payload: { id, title: "Contrat" } });
  });
  it("ne publie pas sygn:signed pour une signature partielle", async () => {
    const { ctx, writes } = fixture();
    state.owned.mockResolvedValue({ row: { status: "pending" }, entity: { title: "Contrat" } });
    await expect(emitLabEvent(ctx, { eventType: "sygn:signed", sourceApp: "skysygn", payload: { id } })).rejects.toThrow();
    expect(writes).toHaveLength(0);
  });
  it("publie ticket:opened avec l'identité du propriétaire vérifié", async () => {
    const { ctx, writes } = fixture();
    state.owned.mockResolvedValue({ row: { status: "open" }, entity: { title: "Demande" } });
    await emitLabEvent(ctx, { eventType: "ticket:opened", sourceApp: "maillyticket", payload: { id, title: "Demande" } });
    expect(writes[0]?.row).toMatchObject({ owner_id: owner, event_type: "ticket:opened", source_app: "maillyticket" });
  });
  it("conserve le succès métier si le bus est indisponible", async () => {
    const { ctx, writes } = fixture();
    state.owned.mockRejectedValue(new Error("Indisponible"));
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    await expect(notifyLabEvent(ctx, { eventType: "ticket:opened", sourceApp: "maillyticket", payload: { id } })).resolves.toBeUndefined();
    expect(writes).toHaveLength(0);
    log.mockRestore();
  });
});

// SKY FLOW Bloc 2: real catalog, stored conditions and confirmed-write producers.
import { bloc2Events } from '@/skyflow/lib/bloc2-events';
import { BROWSER_APP_EVENTS } from '@/skyflow/lib/events';
import { qualifiesAppEvent, appEventRevision } from '@/skyflow/lib/event-rules';
import { APP_EVENT_SOURCES, emitAppEvent } from '@/skyflow/lib/events.server';
import { updateStoredProspect } from '@/pascal/lib/prospect-events.server';
const today = '2026-12-14';
describe('Bloc 2 — catalogue canonique fermé', () => {
  it.each(['crm', 'bizcontacts', 'kooky', 'prospect', 'pascal'])('%s possède exactement un événement par type', app => {
    expect(bloc2Events.filter(e => e.app === app).map(e => e.canonicalType).sort()).toEqual([1, 2, 3, 4]);
  });
  it.each([['pulse', [1, 3, 4]], ['queueflow', [1, 2, 3]], ['skysygn', [1, 2, 3]]] as const)('%s ne prétend pas couvrir le type suspendu', (app, types) => {
    expect(bloc2Events.filter(e => e.app === app).map(e => e.canonicalType).sort()).toEqual(types);
  });
  it('chaque événement a une source réelle et un nom unique', () => {
    expect(bloc2Events).toHaveLength(29);
    expect(new Set(bloc2Events.map(e => e.event)).size).toBe(29);
    for (const e of bloc2Events) expect(APP_EVENT_SOURCES[e.event]).toBeDefined();
  });
  it.each(['bizcontacts:contact_created', 'bizcontacts:contact_updated', 'bizcontacts:task_completed', 'bizcontacts:followup_urgent', 'kooky:search_created', 'queueflow:ticket_served', 'queueflow:ticket_reordered'])('le relais autorise %s', event => {
    expect(BROWSER_APP_EVENTS).toContain(event);
  });
});
describe('Bloc 2 — règles sur les valeurs persistées', () => {
  it.each([
    ['crm:activity_completed', { status: 'done' }, { status: 'pending' }],
    ['crm:activity_overdue', { type: 'task', status: 'pending', scheduled_at: '2026-12-13' }, { type: 'note', status: 'pending', scheduled_at: '2026-12-13' }],
    ['bizcontacts:task_completed', { done: true }, { done: false }],
    ['bizcontacts:followup_urgent', { next_followup_at: '2026-12-16' }, { next_followup_at: '2026-12-17' }],
    ['kooky:lead_synced', { status: 'synced', odoo_lead_id: 12 }, { status: 'synced', odoo_lead_id: null }],
    ['kooky:lead_analyzed', { status: 'analyzed', analysis: 'Dossier' }, { status: 'analyzed', analysis: null }],
    ['kooky:lead_error', { status: 'odoo_error', error: 'Erreur' }, { status: 'pending', error: 'Erreur' }],
    ['prospect:search_completed', { status: 'DONE' }, { status: 'ENRICHING' }],
    ['prospect:search_error', { status: 'ERROR', error: 'Erreur' }, { status: 'ERROR', error: null }],
    ['pascal:prospect_status_changed', { status: 'paused' }, { status: 'unknown' }],
    ['pascal:outreach_sent', { event: 'first_email_sent' }, { event: 'reply_received' }],
    ['pascal:run_error', { status: 'error' }, { status: 'success' }],
    ['pulse:snapshot_created', { source: 'odoo' }, { source: 'demo' }],
    ['pulse:answer_saved', { role: 'assistant', content: 'Analyse' }, { role: 'user', content: 'Question' }],
    ['pulse:critical_kpi', { source: 'odoo', data: { kpis: [{ tone: 'critical' }] } }, { source: 'demo', data: { kpis: [{ tone: 'critical' }] } }],
    ['queueflow:ticket_served', { status: 'done' }, { status: 'serving' }],
    ['sygn:signed', { status: 'signed' }, { status: 'pending' }],
    ['skysygn:fields_updated', { status: 'draft' }, { status: 'pending' }],
  ] as [string, Record<string, unknown>, Record<string, unknown>][])('%s respecte sa condition', (event, yes, no) => {
    expect(qualifiesAppEvent(event, yes, today)).toBe(true);
    expect(qualifiesAppEvent(event, no, today)).toBe(false);
  });
  it('une alerte de retard exclut les échéances du jour, futures et invalides', () => {
    for (const scheduled_at of [today, '2026-12-15', 'invalid'])
      expect(qualifiesAppEvent('crm:activity_overdue', { type: 'meeting', status: 'pending', scheduled_at }, today)).toBe(false);
  });
  it('une analyse vide ou un KPI non critique ne déclenche pas d’événement', () => {
    expect(qualifiesAppEvent('pulse:answer_saved', { role: 'assistant', content: ' ' }, today)).toBe(false);
    expect(qualifiesAppEvent('pulse:critical_kpi', { source: 'odoo', data: { kpis: [{ tone: 'warning' }] } }, today)).toBe(false);
  });
  it('les mises à jour ont une révision et les créations restent uniques', () => {
    expect(appEventRevision('bizcontacts:contact_created', { id })).toBeNull();
    expect(appEventRevision('queueflow:ticket_reordered', { sort_order: 2 })).not.toEqual(appEventRevision('queueflow:ticket_reordered', { sort_order: 3 }));
    expect(appEventRevision('skysygn:fields_updated', { fields: [] })).toEqual({ fields: [] });
  });
});
function storedFixture(options: { before?: string; after?: string; writeError?: boolean; missing?: boolean; parentOwner?: boolean } = {}) {
  const filters: unknown[][] = [];
  const scenarioReads: string[] = [];
  const storedWrites: string[] = [];
  const db = { from(table: string) {
    let writing = false;
    const q = {
      select() { return q; }, eq(key: string, value: unknown) { filters.push([table, key, value]); return q; },
      update() { writing = true; storedWrites.push(table); return q; },
      maybeSingle: async () => {
        if (table === 'qf_queues') return { data: options.parentOwner === false ? null : { id }, error: null };
        if (writing) return { data: options.missing ? null : { id, status: options.after ?? 'contacted' }, error: options.writeError ? new Error('Échec écriture') : null };
        return { data: { id, status: options.before ?? 'new', queue_id: id }, error: null };
      },
      limit: async () => { scenarioReads.push(table); return { data: [], error: null }; },
    };
    return q;
  } };
  return { db: db as unknown as LabContext['supabase'], filters, scenarioReads, storedWrites };
}
describe('Bloc 2 — succès, propriété et émission non bloquante', () => {
  it('Pascal émet seulement après une vraie transition enregistrée', async () => {
    const f = storedFixture();
    await updateStoredProspect(f.db, owner, id, { status: 'contacted' });
    await vi.waitFor(() => expect(f.scenarioReads).toEqual(['sf_scenarios']));
    expect(f.storedWrites).toEqual(['psc_prospects']);
    expect(f.filters).toContainEqual(['psc_prospects', 'user_id', owner]);
  });
  it.each([{ writeError: true }, { missing: true }, { before: 'contacted', after: 'contacted' }])('Pascal n’émet pas après un échec, zéro ligne ou statut identique (%j)', async options => {
    const f = storedFixture(options);
    await updateStoredProspect(f.db, owner, id, { status: 'contacted' });
    expect(f.scenarioReads).toHaveLength(0);
  });
  it('Queue Flow vérifie le propriétaire de la file parente', async () => {
    const f = storedFixture({ parentOwner: false });
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    await expect(emitAppEvent(f.db, owner, 'queueflow:ticket_created', id)).resolves.toBeNull();
    expect(f.filters).toContainEqual(['qf_queues', 'owner_id', owner]);
    expect(f.scenarioReads).toHaveLength(0);
    log.mockRestore();
  });
  it('le bus indisponible ne transforme pas une écriture Pascal réussie en échec', async () => {
    const f = storedFixture();
    const original = f.db.from.bind(f.db);
    f.db.from = ((table: string) => {
      if (table === 'sf_scenarios') throw new Error('Bus indisponible');
      return original(table);
    }) as typeof f.db.from;
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    await expect(updateStoredProspect(f.db, owner, id, { status: 'contacted' })).resolves.toMatchObject({ error: null });
    expect(f.storedWrites).toHaveLength(1);
    log.mockRestore();
  });
});

// SKY FLOW Bloc 3: Comms & Messagerie.
import { bloc3Events } from '@/skyflow/lib/bloc3-events';
describe('Bloc 3 — catalogue canonique fermé', () => {
  it.each([['maillyhub', [1, 2, 3, 4]], ['guny', [1, 2, 3, 4]], ['maillyticket', [2, 3, 4]], ['sendy', [1, 3]], ['skytalky', [1]], ['pulsesupport', [1, 3]], ['ocktavus', [3]]] as const)('%s couvre uniquement ses types persistés', (app, types) => {
    expect(bloc3Events.filter(e => e.app === app).map(e => e.canonicalType).sort()).toEqual(types);
  });
  it('17 événements + ticket:opened, tous avec une source', () => {
    expect(bloc3Events).toHaveLength(17);
    expect(new Set(bloc3Events.map(e => e.event)).size).toBe(17);
    for (const e of [...bloc3Events.map(e => e.event), 'ticket:opened']) expect(e === 'ticket:opened' || APP_EVENT_SOURCES[e] !== undefined).toBe(true);
  });
  it('le relais navigateur autorise seulement les écritures client', () => {
    expect(BROWSER_APP_EVENTS).toContain('sendy:draft_saved');
    expect(BROWSER_APP_EVENTS).toContain('skytalky:message_posted');
    expect(BROWSER_APP_EVENTS).not.toContain('maillyhub:email_sent');
    expect(BROWSER_APP_EVENTS).not.toContain('guny:campaign_failed');
  });
  it('PulseSupport filtre par owner_id', () => {
    expect(APP_EVENT_SOURCES['pulsesupport:call_recorded'].ownerColumn).toBe('owner_id');
  });
  it.each([
    ['maillyticket:ticket_resolved', { status: 'resolved' }, { status: 'open' }],
    ['maillyticket:info_missing', { ai_missing_info: ['email'] }, { ai_missing_info: [] }],
    ['maillyhub:email_archived', { status: 'archived' }, { status: 'draft' }],
    ['maillyhub:email_sent', { status: 'sent' }, { status: 'failed' }],
    ['maillyhub:email_failed', { status: 'failed' }, { status: 'sent' }],
    ['sendy:draft_saved', { folder: 'drafts' }, { folder: 'sent' }],
    ['guny:campaign_sent', { sent_count: 2 }, { sent_count: 0 }],
    ['guny:campaign_failed', { failed_count: 1 }, { failed_count: 0 }],
  ] as [string, Record<string, unknown>, Record<string, unknown>][])('%s respecte sa condition', (event, yes, no) => {
    expect(qualifiesAppEvent(event, yes, today)).toBe(true);
    expect(qualifiesAppEvent(event, no, today)).toBe(false);
  });
  it('un nouvel envoi de campagne produit une nouvelle révision', () => {
    expect(appEventRevision('guny:campaign_sent', { sent_count: 1 })).not.toEqual(appEventRevision('guny:campaign_sent', { sent_count: 2 }));
  });
});

// SKY FLOW Bloc 5: Marketing & Visibilité.
import { bloc5Events } from '@/skyflow/lib/bloc5-events';
describe('Bloc 5 — catalogue canonique fermé', () => {
  it.each([
    ['cml', [1, 2, 3, 4]], ['coussel', [1, 2]], ['etudedemarche', [1, 2]],
    ['dyap', [1, 3]], ['dnamuse', [1, 3]], ['skyqrcode', [1]],
    ['skylynk', [1, 3]], ['ecoflux', [1, 2, 3]],
  ] as const)('%s couvre uniquement les types retenus', (app, types) => {
    expect(bloc5Events.filter(e => e.app === app).map(e => e.canonicalType).sort()).toEqual(types);
  });
  it('18 événements uniques, tous filtrés par user_id et rattachés à leur table', () => {
    expect(bloc5Events).toHaveLength(18);
    expect(new Set(bloc5Events.map(e => e.event)).size).toBe(18);
    const tables: Record<string, string> = {
      cml: 'cml_posts', coussel: 'csl_carousels', etudedemarche: 'edm_studies',
      dyap: 'dyap_presentations', dnamuse: 'dna_brands', skyqrcode: 'sqr_codes',
      skylynk: 'sl_links', ecoflux: 'eco_processes',
    };
    for (const e of bloc5Events) {
      expect(APP_EVENT_SOURCES[e.event]).toEqual({
        table: e.event === 'cml:publication_alert_created' ? 'cml_notifications' : tables[e.app],
        ownerColumn: 'user_id',
      });
    }
  });
  it('le relais navigateur contient exactement les huit émissions client du Bloc 5', () => {
    const events = new Set(bloc5Events.map(e => e.event));
    expect(BROWSER_APP_EVENTS.filter(e => events.has(e)).sort()).toEqual([
      'cml:post_content_updated', 'dyap:presentation_created', 'dnamuse:brand_created',
      'skyqrcode:code_created', 'skylynk:link_renamed', 'ecoflux:process_created',
      'ecoflux:process_reengineering', 'ecoflux:ecosystem_updated',
    ].sort());
    for (const event of ['cml:post_created', 'cml:post_published', 'cml:publication_alert_created',
      'coussel:carousel_created', 'coussel:carousel_completed', 'etudedemarche:study_created',
      'etudedemarche:study_completed', 'dyap:presentation_updated', 'dnamuse:kit_updated',
      'skylynk:link_created']) expect(BROWSER_APP_EVENTS).not.toContain(event);
  });
});
describe('Bloc 5 — conditions et révisions persistées', () => {
  it.each([
    ['cml:post_published', { status: 'published', published_at: today }, { status: 'draft', published_at: today }],
    ['cml:publication_alert_created', { kind: 'publish_failed' }, { kind: 'info' }],
    ['coussel:carousel_completed', { status: 'done' }, { status: 'drawing' }],
    ['etudedemarche:study_completed', { status: 'completed', report: { title: 'Étude' } }, { status: 'researching', report: {} }],
    ['ecoflux:process_reengineering', { status: 'reengineering' }, { status: 'clarifying' }],
    ['dnamuse:kit_updated', { kit: { name: 'Marque' } }, { kit: null }],
    ['ecoflux:ecosystem_updated', { lab_ecosystem: { nodes: [] } }, { lab_ecosystem: null }],
  ] as [string, Record<string, unknown>, Record<string, unknown>][])('%s respecte sa condition', (event, yes, no) => {
    expect(qualifiesAppEvent(event, yes, today)).toBe(true);
    expect(qualifiesAppEvent(event, no, today)).toBe(false);
  });
  it('un statut terminal seul ne suffit pas sans publication ou rapport stocké', () => {
    expect(qualifiesAppEvent('cml:post_published', { status: 'published', published_at: null })).toBe(false);
    expect(qualifiesAppEvent('etudedemarche:study_completed', { status: 'completed', report: null })).toBe(false);
  });
  it.each(bloc5Events.filter(e => e.canonicalType === 1 || e.canonicalType === 4).map(e => e.event))('%s reste unique par enregistrement', event => {
    expect(appEventRevision(event, { id, updated_at: today })).toBeNull();
  });
  it.each([
    ['cml:post_published', { status: 'published', published_at: today }, { status: 'published', published_at: '2026-12-15' }],
    ['cml:post_content_updated', { title: 'Titre', content: 'Avant', hook: null, hashtags: [] }, { title: 'Titre', content: 'Après', hook: null, hashtags: [] }],
    ['coussel:carousel_completed', { status: 'done' }, { status: 'planned' }],
    ['etudedemarche:study_completed', { status: 'completed', report: { text: 'Avant' } }, { status: 'completed', report: { text: 'Après' } }],
    ['dyap:presentation_updated', { version: 1, slide_data: [] }, { version: 2, slide_data: [{ title: 'Slide' }] }],
    ['dnamuse:kit_updated', { name: 'Marque', brief: 'Brief', kit: { text: 'Avant' } }, { name: 'Marque', brief: 'Brief', kit: { text: 'Après' } }],
    ['skylynk:link_renamed', { title: 'Avant' }, { title: 'Après' }],
    ['ecoflux:process_reengineering', { status: 'reengineering' }, { status: 'clarifying' }],
    ['ecoflux:ecosystem_updated', { lab_ecosystem: { nodes: [] } }, { lab_ecosystem: { nodes: [{ id: 'node' }] } }],
  ] as [string, Record<string, unknown>, Record<string, unknown>][])('%s déduplique selon les champs métier, pas les champs sans rapport', (event, before, after) => {
    expect(appEventRevision(event, before)).not.toBeNull();
    expect(appEventRevision(event, before)).toEqual(before);
    expect(appEventRevision(event, after)).toEqual(after);
    expect(appEventRevision(event, before)).not.toEqual(appEventRevision(event, after));
    expect(appEventRevision(event, { ...before, updated_at: 'autre date', private_field: 'secret' })).toEqual(appEventRevision(event, before));
  });
  it.each(bloc5Events.filter(e => e.canonicalType === 1).map(e => e.event))('%s relit la source avec le propriétaire vérifié', async event => {
    const f = storedFixture();
    await emitAppEvent(f.db, owner, event, id);
    expect(f.filters).toContainEqual([APP_EVENT_SOURCES[event].table, 'id', id]);
    expect(f.filters).toContainEqual([APP_EVENT_SOURCES[event].table, 'user_id', owner]);
    expect(f.scenarioReads).toEqual(['sf_scenarios']);
  });
});

// SKY FLOW Bloc 4: Bureautique & Tâches.
import { bloc4Events } from '@/skyflow/lib/bloc4-events';
describe('Bloc 4 — catalogue canonique fermé', () => {
  it.each([['calendsky', [2, 3]], ['skydoc', [1, 3]], ['skytab', [1, 3]], ['skycloud', [1, 2, 3]], ['skytask', [1, 2, 4]], ['planagenda', [1, 2, 3]], ['noject', [1, 2, 3, 4]], ['memotrack', [1]]] as const)('%s couvre uniquement ses types persistés', (app, types) => {
    expect(bloc4Events.filter(e => e.app === app).map(e => e.canonicalType).sort()).toEqual(types);
  });
  it('20 événements, tous avec une source filtrée par user_id', () => {
    expect(bloc4Events).toHaveLength(20);
    expect(new Set(bloc4Events.map(e => e.event)).size).toBe(20);
    for (const e of bloc4Events) expect(APP_EVENT_SOURCES[e.event]?.ownerColumn).toBe('user_id');
  });
  it('le relais navigateur couvre les écritures client et exclut les écritures serveur', () => {
    for (const e of ['skycloud:file_trashed', 'skytask:task_created', 'skytask:task_completed', 'skytask:task_overdue']) expect(BROWSER_APP_EVENTS).toContain(e);
    for (const e of ['planagenda:item_created', 'noject:task_created', 'memotrack:memo_created']) expect(BROWSER_APP_EVENTS).not.toContain(e);
  });
  it.each([
    ['skycloud:file_trashed', { deleted_at: '2026-12-14T10:00:00Z' }, { deleted_at: null }],
    ['skytask:task_completed', { status: 'done' }, { status: 'todo' }],
    ['skytask:task_overdue', { status: 'todo', due_at: '2026-12-01T10:00:00Z' }, { status: 'done', due_at: '2026-12-01T10:00:00Z' }],
    ['planagenda:item_completed', { status: 'done' }, { status: 'planned' }],
    ['noject:task_completed', { status: 'termine' }, { status: 'a_faire' }],
    ['noject:task_overdue', { status: 'a_faire', due_date: '2026-12-01' }, { status: 'a_faire', due_date: '2026-12-20' }],
  ] as [string, Record<string, unknown>, Record<string, unknown>][])('%s respecte sa condition', (event, yes, no) => {
    expect(qualifiesAppEvent(event, yes, today)).toBe(true);
    expect(qualifiesAppEvent(event, no, today)).toBe(false);
  });
});

// SKY FLOW Bloc 6: Studio & Web. No live database or navigation tests.
import { bloc6Events, BLOC6_BROWSER_EVENTS, BLOC6_SOURCES } from '@/skyflow/lib/bloc6-events';
import { appEvents, eventForModule } from '@/skyflow/lib/events';
import type { SfScenario } from '@/skyflow/types';
const bloc6Rows: Record<string, Record<string, unknown>> = {
  'duplyless:project_created': { name: 'Site', status: 'draft' },
  'duplyless:project_reconstructed': { status: 'reconstructed', updated_at: today },
  'duplyless:modification_applied': { project_id: id, status: 'applied' },
  'pageweaver:project_created': { name: 'Page' },
  'pageweaver:project_updated': { name: 'Page', page_html: '<main>Page</main>', updated_at: today },
  'odooweb:site_created': { name: 'Boutique', status: 'draft' },
  'odooweb:site_published': { status: 'published', updated_at: today },
  'odooweb:plan_generated': { plan: { title: 'Boutique' } },
  'yxel:design_created': { name: 'Design', width: 800, height: 600 },
  'yxel:design_updated': { name: 'Design', pages: [], updated_at: today },
  'studioproduit:shoot_created': { status: 'queued', source_path: 'produit.jpg' },
  'studioproduit:shoot_completed': { status: 'done' },
  'studioproduit:shoot_planned': { status: 'planned', settings: { background: 'white' } },
  'immo:property_created': { title: 'Maison', published: false },
  'immo:property_published': { published: true, updated_at: today },
  'chytect:project_created': { name: 'Projet' },
  'chytect:photo_attached': { photo_path: 'photo.jpg' },
  'agentwebsky:site_created': { name: 'Site', url: 'https://example.com' },
  'agentwebsky:task_succeeded': { status: 'succeeded' },
  'agentwebsky:site_updated': { name: 'Site', url: 'https://example.com', updated_at: today },
};
function bloc6Fixture(event: string, options: { missing?: boolean; wrongOwner?: boolean; readError?: boolean; missingParent?: boolean; busError?: boolean } = {}) {
  const source = BLOC6_SOURCES[event]!;
  const filters: unknown[][] = [];
  const row = { id, user_id: options.wrongOwner ? 'another-owner' : owner, ...bloc6Rows[event], private_token: 'excluded' };
  const scenario = {
    id: '33333333-3333-4333-8333-333333333333', user_id: owner, name: 'Scénario', description: '',
    is_active: true, trigger_type: 'event', trigger_config: {},
    nodes: [{ id: 'trigger', position: { x: 0, y: 0 }, data: { module: bloc6Events.find(e => e.event === event)!.module, config: {} } }],
    edges: [], viewport: { x: 0, y: 0, zoom: 1 }, last_run_at: null, next_run_at: null, last_run_status: null,
    run_count: 0, created_at: today, updated_at: today,
  } satisfies SfScenario;
  const db = { from(table: string) {
    const conditions: Record<string, unknown> = {};
    const q = {
      select() { return q; },
      eq(key: string, value: unknown) { conditions[key] = value; filters.push([table, key, value]); return q; },
      maybeSingle: async () => {
        if (source.ownerThrough && table === source.ownerThrough.table) return { data: options.missingParent ? null : { id }, error: null };
        const denied = options.missing || (conditions['user_id'] !== undefined && conditions['user_id'] !== row.user_id);
        return { data: denied ? null : row, error: options.readError ? new Error('Lecture impossible') : null };
      },
      limit: async () => ({ data: options.busError ? null : [scenario,
        { ...scenario, id: 'other-owner', user_id: 'another-owner' },
        { ...scenario, id: 'inactive', is_active: false },
        { ...scenario, id: 'manual', trigger_type: 'manual' },
        { ...scenario, id: 'other-event', nodes: [{ ...scenario.nodes[0], data: { module: 'trigger.other.event', config: {} } }] },
      ], error: options.busError ? new Error('Bus indisponible') : null }),
    };
    return q;
  } };
  return { db: db as unknown as LabContext['supabase'], filters, row, scenario };
}
describe('Bloc 6 — catalogue canonique fermé', () => {
  it.each([
    ['duplyless', [1, 2, 3]], ['pageweaver', [1, 3]], ['odooweb', [1, 2, 3]], ['yxel', [1, 3]],
    ['studioproduit', [1, 2, 3]], ['immo', [1, 2]], ['chytect', [1, 3]], ['agentwebsky', [1, 2, 3]],
  ] as const)('%s respecte les types retenus, sans doublon ni alerte inventée', (app, types) => {
    const actual = bloc6Events.filter(e => e.app === app).map(e => e.canonicalType);
    expect(actual.sort()).toEqual(types);
    expect(new Set(actual).size).toBe(actual.length);
    expect(actual.length).toBeLessThanOrEqual(4);
  });
  it('20 événements et modules uniques, 12 types suspendus', () => {
    expect(bloc6Events).toHaveLength(20);
    expect(new Set(bloc6Events.map(e => e.event)).size).toBe(20);
    expect(new Set(bloc6Events.map(e => e.module)).size).toBe(20);
    expect(new Set(bloc6Events.map(e => e.app)).size * 4 - bloc6Events.length).toBe(12);
    expect(Object.keys(BLOC6_SOURCES).sort()).toEqual(bloc6Events.map(e => e.event).sort());
  });
  it.each(bloc6Events)('$event est intégré au catalogue et au matching', definition => {
    expect(appEvents.filter(e => e.event === definition.event)).toEqual([definition]);
    expect(eventForModule(definition.module)).toBe(definition.event);
    expect(APP_EVENT_SOURCES[definition.event]).toEqual(BLOC6_SOURCES[definition.event]);
  });
  it('le relais navigateur expose exactement les onze écritures client', () => {
    const events = new Set(bloc6Events.map(e => e.event));
    const expected = ['duplyless:project_created', 'pageweaver:project_created', 'pageweaver:project_updated',
      'odooweb:site_created', 'yxel:design_created', 'yxel:design_updated', 'studioproduit:shoot_created',
      'immo:property_created', 'immo:property_published', 'chytect:project_created', 'chytect:photo_attached'].sort();
    expect([...BLOC6_BROWSER_EVENTS].sort()).toEqual(expected);
    expect(BROWSER_APP_EVENTS.filter(e => events.has(e)).sort()).toEqual(expected);
  });
});
describe('Bloc 6 — conditions et révisions persistées', () => {
  it.each([
    ['duplyless:project_reconstructed', { status: 'reconstructed' }, { status: 'reconstructing' }],
    ['duplyless:modification_applied', { status: 'applied' }, { status: 'pending' }],
    ['odooweb:site_published', { status: 'published' }, { status: 'building' }],
    ['odooweb:plan_generated', { plan: { title: 'Site' } }, { plan: null }],
    ['studioproduit:shoot_completed', { status: 'done' }, { status: 'rendering' }],
    ['studioproduit:shoot_planned', { status: 'planned', settings: {} }, { status: 'planned', settings: null }],
    ['immo:property_published', { published: true }, { published: false }],
    ['chytect:photo_attached', { photo_path: 'photo.jpg' }, { photo_path: '' }],
    ['agentwebsky:task_succeeded', { status: 'succeeded' }, { status: 'failed' }],
  ] as [string, Record<string, unknown>, Record<string, unknown>][])('%s respecte la condition enregistrée', (event, yes, no) => {
    expect(qualifiesAppEvent(event, yes)).toBe(true);
    expect(qualifiesAppEvent(event, no)).toBe(false);
  });
  it('des réglages sans statut planned ne suffisent pas', () => {
    expect(qualifiesAppEvent('studioproduit:shoot_planned', { status: 'queued', settings: {} })).toBe(false);
  });
  it.each(bloc6Events.filter(e => e.canonicalType === 1).map(e => e.event))('%s reste unique par ressource', event => {
    expect(appEventRevision(event, bloc6Rows[event]!)).toBeNull();
  });
  it.each([
    ['duplyless:project_reconstructed', { status: 'reconstructed', updated_at: today }, { status: 'reconstructed', updated_at: '2026-12-15' }],
    ['pageweaver:project_updated', { name: 'Avant', page_html: '', updated_at: today }, { name: 'Après', page_html: '', updated_at: today }],
    ['odooweb:site_published', { status: 'published', updated_at: today }, { status: 'published', updated_at: '2026-12-15' }],
    ['odooweb:plan_generated', { plan: { title: 'Avant' } }, { plan: { title: 'Après' } }],
    ['yxel:design_updated', { name: 'Avant', pages: [], updated_at: today }, { name: 'Après', pages: [], updated_at: today }],
    ['studioproduit:shoot_completed', { status: 'done' }, { status: 'rendering' }],
    ['studioproduit:shoot_planned', { settings: { title: 'Avant' } }, { settings: { title: 'Après' } }],
    ['immo:property_published', { published: true, updated_at: today }, { published: true, updated_at: '2026-12-15' }],
    ['chytect:photo_attached', { photo_path: 'avant.jpg' }, { photo_path: 'apres.jpg' }],
    ['agentwebsky:site_updated', { name: 'Avant', url: '', updated_at: today }, { name: 'Après', url: '', updated_at: today }],
  ] as [string, Record<string, unknown>, Record<string, unknown>][])('%s déduplique sur sa révision métier', (event, before, after) => {
    expect(appEventRevision(event, before)).toEqual(before);
    expect(appEventRevision(event, after)).toEqual(after);
    expect(appEventRevision(event, before)).not.toEqual(appEventRevision(event, after));
    expect(appEventRevision(event, { ...before, private_token: 'secret' })).toEqual(before);
  });
  it.each(['duplyless:modification_applied', 'agentwebsky:task_succeeded'])('%s est unique par modification ou tâche', event => {
    expect(appEventRevision(event, bloc6Rows[event]!)).toBeNull();
  });
});
describe('Bloc 6 — relecture sécurisée et dispatch non bloquant', () => {
  it.each(bloc6Events.map(e => e.event))('%s relit sa source et ne dispatch que le scénario du propriétaire', async event => {
    const f = bloc6Fixture(event);
    await emitAppEvent(f.db, owner, event, id);
    const source = BLOC6_SOURCES[event]!;
    expect(f.filters).toContainEqual([source.table, 'id', id]);
    if (source.ownerThrough) {
      expect(source.ownerThrough).toEqual({ table: 'dpl_projects', foreignKey: 'project_id', ownerColumn: 'user_id' });
      expect(f.filters).toContainEqual(['dpl_projects', 'id', id]);
      expect(f.filters).toContainEqual(['dpl_projects', 'user_id', owner]);
    } else {
      expect(source.ownerColumn).toBe('user_id');
      expect(f.filters).toContainEqual([source.table, 'user_id', owner]);
    }
    expect(f.filters).toContainEqual(['sf_scenarios', 'user_id', owner]);
    expect(engine.runScenario).toHaveBeenCalledTimes(1);
    const payload = Object.fromEntries(bloc6Events.find(e => e.event === event)!.outputs
      .filter(output => output.startsWith('body.') && f.row[output.slice(5) as keyof typeof f.row] !== undefined)
      .map(output => [output.slice(5), f.row[output.slice(5) as keyof typeof f.row]]));
    expect(engine.runScenario).toHaveBeenCalledWith(f.db, f.scenario, 'event', payload);
    const revision = appEventRevision(event, f.row);
    const hash = revision ? Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(JSON.stringify(revision)))), b => b.toString(16).padStart(2, '0')).join('') : null;
    expect(engine.checkDedup).toHaveBeenCalledWith(f.db, f.scenario.id, owner, `event:${event}:${id}${hash ? ':' + hash : ''}`);
  });
  it.each(bloc6Events.filter(e => BLOC6_SOURCES[e.event]?.ownerColumn).map(e => e.event))('%s refuse une ligne appartenant à un autre utilisateur', async event => {
    const f = bloc6Fixture(event, { wrongOwner: true });
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    try {
      await expect(emitAppEvent(f.db, owner, event, id)).resolves.toBeNull();
      expect(f.filters).toContainEqual([BLOC6_SOURCES[event]!.table, 'user_id', owner]);
      expect(engine.runScenario).not.toHaveBeenCalled();
      expect(f.filters.some(([table]) => table === 'sf_scenarios')).toBe(false);
    } finally { log.mockRestore(); }
  });
  it.each([{ missing: true }, { readError: true }, { missingParent: true }, { busError: true }])('une source inaccessible ou un bus en panne ne bloque pas (%j)', async options => {
    const f = bloc6Fixture('duplyless:modification_applied', options);
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    try {
      await expect(emitAppEvent(f.db, owner, 'duplyless:modification_applied', id)).resolves.toBeNull();
      expect(engine.runScenario).not.toHaveBeenCalled();
      if (options.missingParent) expect(f.filters).toContainEqual(['dpl_projects', 'user_id', owner]);
    } finally { log.mockRestore(); }
  });
  it('une émission déjà réclamée ne relance pas le scénario', async () => {
    engine.checkDedup.mockResolvedValue(true);
    const f = bloc6Fixture('pageweaver:project_updated');
    await emitAppEvent(f.db, owner, 'pageweaver:project_updated', id);
    expect(engine.checkDedup).toHaveBeenCalledTimes(1);
    expect(engine.runScenario).not.toHaveBeenCalled();
  });
});

// Bloc 7: simulated stored rows, never live integrations or UI navigation.
import { bloc7Events, BLOC7_SOURCES, BLOC7_BROWSER_EVENTS } from '@/skyflow/lib/bloc7-events';
import { dispatchSkyflowEvent } from '@/skyflow/lib/events.server';
const bloc7Rows: Record<string, Record<string, unknown>> = {
  'smartteams:mission_created': { objective: 'Livrer', status: 'dispatched' },
  'smartteams:task_completed': { status: 'done', result: 'Livré' },
  'smartteams:team_updated': { name: 'Équipe', mission: 'Livrer', department: 'ops' },
  'mymackenzy:automation_created': { name: 'Routine', status: 'draft' },
  'mymackenzy:execution_completed': { automation_id: id, status: 'success', finished_at: today },
  'mymackenzy:automation_updated': { name: 'Routine', description: 'Livrer', timezone: 'Indian/Reunion', model: 'existing' },
  'tep:team_created': { name: 'Équipe', project_id: id },
  'tep:task_completed': { status: 'done', result: 'Livré' },
  'tep:team_updated': { name: 'Équipe', mission: 'Livrer', department: 'ops' },
  'feeloo:candidate_created': { full_name: 'Camille', status: 'new' },
  'feeloo:candidate_completed': { status: 'hired' },
  'feeloo:pipeline_updated': { stage: 'interview', stage_updated_at: today },
  'feeloo:high_score_alert_created': { kind: 'high_score_match', title: 'Correspondance', metadata: { score: 90 } },
  'nexusjob:search_created': { query: 'Analyste', status: 'running' },
  'nexusjob:search_completed': { status: 'done', finished_at: today },
  'nexusjob:offer_updated': { favorite: true, status: 'new' },
  'businessplan:plan_created': { title: 'Projet', status: 'uploaded' },
  'businessplan:plan_ready': { status: 'ready', content: { sections: ['Plan'] } },
  'businessplan:plan_refined': { content: { sections: ['Révision'] }, quality: { score: 80 } },
  'skychuck:app_created': { app_name: 'CRM', status: 'active' },
  'skychuck:app_updated': { app_name: 'CRM', description: 'Contacts', base_url: 'https://example.com', auth_scheme: 'bearer', openapi_url: null },
  'skyflow:scenario_created': { name: 'Scénario', trigger_type: 'manual' },
  'skyflow:run_completed': { scenario_id: id, status: 'succeeded', trigger_type: 'manual', finished_at: today },
  'skyflow:scenario_updated': { name: 'Scénario', is_active: true, nodes: [], edges: [], trigger_type: 'manual', trigger_config: {}, viewport: { x: 0, y: 0, zoom: 1 } },
};
function bloc7Fixture(event: string, options: { wrongOwner?: boolean; missing?: boolean; readError?: boolean; wrongParent?: boolean; busError?: boolean } = {}) {
  const source = BLOC7_SOURCES[event]!;
  const row: Record<string, unknown> = { id, user_id: options.wrongOwner ? 'other' : owner, ...bloc7Rows[event], api_key_encrypted: 'secret', private_token: 'secret' };
  const filters: unknown[][] = [];
  const scenario = {
    ...bloc6Fixture('pageweaver:project_created').scenario,
    nodes: [{ id: 'trigger', position: { x: 0, y: 0 }, data: { module: bloc7Events.find(e => e.event === event)!.module, config: {} } }],
  } satisfies SfScenario;
  const db = { from(table: string) {
    const conditions: Record<string, unknown> = {};
    const q = {
      select() { return q; },
      eq(key: string, value: unknown) { conditions[key] = value; filters.push([table, key, value]); return q; },
      maybeSingle: async () => {
        if (source.ownerThrough && table === source.ownerThrough.table) return { data: options.wrongParent ? null : { id }, error: null };
        return { data: options.missing || (conditions['user_id'] !== undefined && conditions['user_id'] !== row['user_id']) ? null : row, error: options.readError ? new Error('Lecture impossible') : null };
      },
      limit: async () => ({ data: [scenario, { ...scenario, user_id: 'other' }, { ...scenario, is_active: false }, { ...scenario, trigger_type: 'manual' }, { ...scenario, nodes: [] }], error: options.busError ? new Error('Bus indisponible') : null }),
    };
    return q;
  } };
  return { db: db as unknown as LabContext['supabase'], row, scenario, filters };
}
describe('Bloc 7 — catalogue, types canoniques et isolation', () => {
  it.each([
    ['smartteams', [1, 2, 3]], ['mymackenzy', [1, 2, 3]], ['tep', [1, 2, 3]], ['feeloo', [1, 2, 3, 4]],
    ['nexusjob', [1, 2, 3]], ['businessplan', [1, 2, 3]], ['skychuck', [1, 3]], ['skyflow', [1, 2, 3]],
  ] as const)('%s a au plus quatre types, un événement par type', (app, types) => {
    const actual = bloc7Events.filter(e => e.app === app).map(e => e.canonicalType);
    expect(actual.sort()).toEqual(types);
    expect(new Set(actual).size).toBe(actual.length);
    expect(actual.length).toBeLessThanOrEqual(4);
  });
  it('24 événements/modules uniques et huit suspensions', () => {
    expect(bloc7Events).toHaveLength(24);
    expect(new Set(bloc7Events.map(e => e.event)).size).toBe(24);
    expect(new Set(bloc7Events.map(e => e.module)).size).toBe(24);
    expect(Object.keys(BLOC7_SOURCES).sort()).toEqual(bloc7Events.map(e => e.event).sort());
    expect(8 * 4 - bloc7Events.length).toBe(8);
    expect(bloc7Events.filter(e => e.canonicalType === 4).map(e => e.app)).toEqual(['feeloo']);
  });
  it.each(bloc7Events)('$event figure une fois dans le catalogue global', e => {
    expect(appEvents.filter(d => d.event === e.event)).toEqual([e]);
    expect(eventForModule(e.module)).toBe(e.event);
    expect(APP_EVENT_SOURCES[e.event]).toEqual(BLOC7_SOURCES[e.event]);
  });
  it('le relais client est fermé à cinq écritures et exclut tous les résultats serveur', () => {
    const expected = ['smartteams:team_updated', 'tep:team_created', 'tep:team_updated', 'nexusjob:offer_updated', 'businessplan:plan_created'];
    expect([...BLOC7_BROWSER_EVENTS].sort()).toEqual(expected.sort());
    expect(BROWSER_APP_EVENTS.filter(e => bloc7Events.some(d => d.event === e)).sort()).toEqual(expected.sort());
  });
  it.each(bloc7Events)('$event relit la source propriétaire et exclut les secrets', async e => {
    const f = bloc7Fixture(e.event);
    await emitAppEvent(f.db, owner, e.event, id);
    const source = BLOC7_SOURCES[e.event]!;
    expect(f.filters).toContainEqual([source.table, 'id', id]);
    if (source.ownerThrough) {
      expect(f.filters).toContainEqual(['mm_automations', 'id', id]);
      expect(f.filters).toContainEqual(['mm_automations', 'user_id', owner]);
    } else expect(f.filters).toContainEqual([source.table, 'user_id', owner]);
    expect(engine.runScenario).toHaveBeenCalledTimes(1);
    const payload = Object.fromEntries(e.outputs.filter(o => o.startsWith('body.') && f.row[o.slice(5)] !== undefined).map(o => [o.slice(5), f.row[o.slice(5)]]));
    expect(engine.runScenario).toHaveBeenCalledWith(f.db, f.scenario, 'event', payload);
    expect(payload).not.toHaveProperty('api_key_encrypted');
    expect(payload).not.toHaveProperty('private_token');
    const revision = appEventRevision(e.event, f.row);
    const digest = revision ? Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(JSON.stringify(revision)))), b => b.toString(16).padStart(2, '0')).join('') : '';
    expect(engine.checkDedup).toHaveBeenCalledWith(f.db, f.scenario.id, owner, `event:${e.event}:${id}${digest ? ':' + digest : ''}`);
  });
  it.each(bloc7Events)('$event ne bloque pas et refuse un autre propriétaire', async e => {
    const f = bloc7Fixture(e.event, BLOC7_SOURCES[e.event]!.ownerThrough ? { wrongParent: true } : { wrongOwner: true });
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    try {
      await expect(emitAppEvent(f.db, owner, e.event, id)).resolves.toBeNull();
      expect(engine.runScenario).not.toHaveBeenCalled();
    } finally { log.mockRestore(); }
  });
  it.each([{ missing: true }, { readError: true }, { busError: true }])('source ou bus indisponible : émission non bloquante (%j)', async options => {
    const f = bloc7Fixture('skyflow:scenario_created', options);
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    try {
      await expect(emitAppEvent(f.db, owner, 'skyflow:scenario_created', id)).resolves.toBeNull();
      expect(engine.runScenario).not.toHaveBeenCalled();
    } finally { log.mockRestore(); }
  });
  it.each(bloc7Events)('$event déjà réclamé ne relance pas un scénario', async e => {
    engine.checkDedup.mockResolvedValue(true);
    const f = bloc7Fixture(e.event);
    await emitAppEvent(f.db, owner, e.event, id);
    expect(engine.runScenario).not.toHaveBeenCalled();
  });
});
describe('Bloc 7 — conditions, révisions et anti-boucle', () => {
  it.each([
    ['smartteams:task_completed', { status: 'done' }, { status: 'running' }],
    ['tep:task_completed', { status: 'done' }, { status: 'error' }],
    ['mymackenzy:execution_completed', { status: 'success', finished_at: today }, { status: 'running', finished_at: today }],
    ['feeloo:candidate_completed', { status: 'hired' }, { status: 'screening' }],
    ['feeloo:high_score_alert_created', { kind: 'high_score_match' }, { kind: 'duplicate' }],
    ['nexusjob:search_completed', { status: 'done', finished_at: today }, { status: 'error', finished_at: today }],
    ['businessplan:plan_ready', { status: 'ready', content: {} }, { status: 'processing', content: {} }],
    ['skyflow:run_completed', { status: 'succeeded', finished_at: today, trigger_type: 'manual' }, { status: 'succeeded', finished_at: today, trigger_type: 'event' }],
  ] as [string, Record<string, unknown>, Record<string, unknown>][])('%s dépend de sa condition persistée', (event, yes, no) => {
    expect(qualifiesAppEvent(event, yes)).toBe(true);
    expect(qualifiesAppEvent(event, no)).toBe(false);
  });
  it.each(bloc7Events.filter(e => e.canonicalType === 1))('$event est unique par ressource', e => {
    expect(appEventRevision(e.event, bloc7Rows[e.event]!)).toBeNull();
  });
  it.each(bloc7Events.filter(e => e.canonicalType === 3))('$event change de clé sur une révision métier et ignore les secrets', e => {
    const row = bloc7Rows[e.event]!;
    const revision = appEventRevision(e.event, row)!;
    expect(revision).not.toBeNull();
    const key = Object.keys(revision)[0]!;
    expect(appEventRevision(e.event, { ...row, [key]: 'nouvelle révision' })).not.toEqual(revision);
    expect(appEventRevision(e.event, { ...row, private_token: 'secret', api_key_encrypted: 'secret' })).toEqual(revision);
  });
  it.each(['manual', 'schedule', 'webhook'])('seule une exécution réussie hors bus (%s) peut émettre', trigger_type => {
    expect(qualifiesAppEvent('skyflow:run_completed', { status: 'succeeded', finished_at: today, trigger_type })).toBe(true);
    expect(qualifiesAppEvent('skyflow:run_completed', { status: 'failed', finished_at: today, trigger_type })).toBe(false);
  });
  it.each(['completed', 'hired', 'rejected', 'archived'])('Feeloo reconnaît le statut terminal %s', status => {
    expect(qualifiesAppEvent('feeloo:candidate_completed', { status })).toBe(true);
  });
  it.each(['skyflow:scenario_created', 'skyflow:scenario_updated', 'skyflow:run_completed'])('%s ne cascade jamais depuis un scénario déclenché sur le bus', async event => {
    const f = bloc7Fixture('nexusjob:search_created');
    engine.runScenario.mockImplementationOnce(async () => {
      const nested = bloc7Fixture(event);
      await dispatchSkyflowEvent(nested.db, owner, event, 'new-entity', {});
      expect(nested.filters).toHaveLength(0);
      return [];
    });
    await emitAppEvent(f.db, owner, 'nexusjob:search_created', id);
    expect(engine.runScenario).toHaveBeenCalledTimes(1);
    expect(engine.checkDedup).toHaveBeenCalledTimes(1);
  });
  it('le même scénario ne peut pas se réentrer même avec un nouvel ID', async () => {
    const f = bloc7Fixture('nexusjob:search_created');
    engine.runScenario.mockImplementationOnce(async () => {
      await dispatchSkyflowEvent(f.db, owner, 'nexusjob:search_created', 'other-entity', {});
      return [];
    });
    await emitAppEvent(f.db, owner, 'nexusjob:search_created', id);
    expect(engine.runScenario).toHaveBeenCalledTimes(1);
  });
});
