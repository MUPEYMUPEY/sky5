import { AsyncLocalStorage } from 'node:async_hooks';
import type { SupabaseClient } from '@supabase/supabase-js';
import { sf } from './db';
import { eventForModule, APPOINTMENT_EVENT, appEvents } from './events';
import { checkDedup, runScenario } from './engine.server';
import { qualifiesAppEvent, appEventRevision } from './event-rules';
import { BLOC7_SOURCES } from './bloc7-events';
import { BLOC6_SOURCES } from './bloc6-events';
import type { Json, SfScenario } from '../types';

// Request-local lineage; no user data survives a request or leaks between owners.
const lineage = new AsyncLocalStorage<Set<string>>();
export function listensToEvent(s: SfScenario, owner: string, event: string) {
  return s.user_id === owner && s.is_active && s.trigger_type === 'event' &&
    eventForModule(s.nodes.find(n => n.data.module.startsWith('trigger.'))?.data.module ?? '') === event;
}
/** Caller supplies verified server context, never a browser-provided owner or payload. */
export async function dispatchSkyflowEvent(db: SupabaseClient, owner: string, event: string, entityId: string, payload: Json) {
  // Self-bus events must never cascade from any scenario already running on the bus.
  if (event.startsWith('skyflow:') && lineage.getStore()?.size) return [];
  const { data, error } = await sf(db).from('sf_scenarios').select('*').eq('user_id', owner).eq('is_active', true).eq('trigger_type', 'event').limit(21);
  if (error) throw new Error('Impossible de lire les scénarios événementiels.');
  const scenarios = (data ?? []).filter(s => listensToEvent(s, owner, event));
  if ((data ?? []).length > 20) throw new Error('Limite de 20 scénarios événementiels actifs atteinte.');
  const results = [];
  for (const s of scenarios) {
    const visited = lineage.getStore() ?? new Set<string>();
    if (visited.has(s.id) || visited.size >= 20) continue;
    // Claim once before any side effect; uncertain email sends are never retried automatically.
    if (await checkDedup(db, s.id, owner, `event:${event}:${entityId}`)) continue;
    results.push(await lineage.run(new Set([...visited, s.id]), () => runScenario(db, s, 'event', payload)));
  }
  return results;
}
export async function notifyAppointmentCreated(db: SupabaseClient, owner: string, id: string) {
  try {
    const { data, error } = await db.from('calendsky_appointments').select('*').eq('user_id', owner).eq('id', id).maybeSingle();
    if (error || !data) throw new Error('Rendez-vous introuvable ou inaccessible.');
    return await dispatchSkyflowEvent(db, owner, APPOINTMENT_EVENT, id, data as Json);
  } catch (error) {
    console.error('SKY FLOW : rendez-vous enregistré, automatisation indisponible', error);
    return null;
  }
}
// Closed server-side map event -> source table; ownerColumn filters when the table stores it.
export const APP_EVENT_SOURCES: Record<string, { table: string; ownerColumn?: string; ownerThrough?: { table: string; foreignKey: string; ownerColumn: string } }> = {
  ...BLOC6_SOURCES,
  ...BLOC7_SOURCES,
  'cml:post_created': { table: 'cml_posts', ownerColumn: 'user_id' },
  'cml:post_published': { table: 'cml_posts', ownerColumn: 'user_id' },
  'cml:post_content_updated': { table: 'cml_posts', ownerColumn: 'user_id' },
  'cml:publication_alert_created': { table: 'cml_notifications', ownerColumn: 'user_id' },
  'coussel:carousel_created': { table: 'csl_carousels', ownerColumn: 'user_id' },
  'coussel:carousel_completed': { table: 'csl_carousels', ownerColumn: 'user_id' },
  'etudedemarche:study_created': { table: 'edm_studies', ownerColumn: 'user_id' },
  'etudedemarche:study_completed': { table: 'edm_studies', ownerColumn: 'user_id' },
  'dyap:presentation_created': { table: 'dyap_presentations', ownerColumn: 'user_id' },
  'dyap:presentation_updated': { table: 'dyap_presentations', ownerColumn: 'user_id' },
  'dnamuse:brand_created': { table: 'dna_brands', ownerColumn: 'user_id' },
  'dnamuse:kit_updated': { table: 'dna_brands', ownerColumn: 'user_id' },
  'skyqrcode:code_created': { table: 'sqr_codes', ownerColumn: 'user_id' },
  'skylynk:link_created': { table: 'sl_links', ownerColumn: 'user_id' },
  'skylynk:link_renamed': { table: 'sl_links', ownerColumn: 'user_id' },
  'ecoflux:process_created': { table: 'eco_processes', ownerColumn: 'user_id' },
  'ecoflux:process_reengineering': { table: 'eco_processes', ownerColumn: 'user_id' },
  'ecoflux:ecosystem_updated': { table: 'eco_processes', ownerColumn: 'user_id' },
  'crm:activity_created': { table: 'crm_activities', ownerColumn: 'user_id' },
  'crm:activity_completed': { table: 'crm_activities', ownerColumn: 'user_id' },
  'crm:activity_updated': { table: 'crm_activities', ownerColumn: 'user_id' },
  'crm:activity_overdue': { table: 'crm_activities', ownerColumn: 'user_id' },
  'bizcontacts:contact_created': { table: 'biz_contacts', ownerColumn: 'user_id' },
  'bizcontacts:contact_updated': { table: 'biz_contacts', ownerColumn: 'user_id' },
  'bizcontacts:followup_urgent': { table: 'biz_contacts', ownerColumn: 'user_id' },
  'bizcontacts:task_completed': { table: 'biz_tasks', ownerColumn: 'user_id' },
  'kooky:search_created': { table: 'ky_lead_searches', ownerColumn: 'user_id' },
  'kooky:lead_synced': { table: 'ky_leads', ownerColumn: 'user_id' },
  'kooky:lead_analyzed': { table: 'ky_leads', ownerColumn: 'user_id' },
  'kooky:lead_error': { table: 'ky_leads', ownerColumn: 'user_id' },
  'prospect:search_created': { table: 'pe_searches', ownerColumn: 'user_id' },
  'prospect:search_completed': { table: 'pe_searches', ownerColumn: 'user_id' },
  'prospect:search_error': { table: 'pe_searches', ownerColumn: 'user_id' },
  'prospect:company_refreshed': { table: 'pe_companies', ownerColumn: 'user_id' },
  'pascal:prospect_created': { table: 'psc_prospects', ownerColumn: 'user_id' },
  'pascal:prospect_status_changed': { table: 'psc_prospects', ownerColumn: 'user_id' },
  'pascal:outreach_sent': { table: 'psc_kpi_events', ownerColumn: 'user_id' },
  'pascal:run_error': { table: 'psc_agent_runs', ownerColumn: 'user_id' },
  'pulse:snapshot_created': { table: 'pls_kpi_snapshots', ownerColumn: 'user_id' },
  'pulse:critical_kpi': { table: 'pls_kpi_snapshots', ownerColumn: 'user_id' },
  'pulse:answer_saved': { table: 'pls_chat_messages', ownerColumn: 'user_id' },
  'sygn:signed': { table: 'sygn_documents', ownerColumn: 'owner_id' },
  'skysygn:document_created': { table: 'sygn_documents', ownerColumn: 'owner_id' },
  'skysygn:fields_updated': { table: 'sygn_documents', ownerColumn: 'owner_id' },
  'queueflow:ticket_created': { table: 'qf_queue_entries', ownerThrough: { table: 'qf_queues', foreignKey: 'queue_id', ownerColumn: 'owner_id' } },
  'queueflow:ticket_served': { table: 'qf_queue_entries', ownerThrough: { table: 'qf_queues', foreignKey: 'queue_id', ownerColumn: 'owner_id' } },
  'queueflow:ticket_reordered': { table: 'qf_queue_entries', ownerThrough: { table: 'qf_queues', foreignKey: 'queue_id', ownerColumn: 'owner_id' } },
  'skyvente:document_created': { table: 'sv_documents', ownerColumn: 'user_id' },
  'skyachat:payment_recorded': { table: 'sa_payments', ownerColumn: 'user_id' },
  'skyfacturation:transmission_prepared': { table: 'sf_transmissions', ownerColumn: 'user_id' },
  'skycomptable:entry_posted': { table: 'skc_accounting_entries' },
  'facturodoo:invoice_created': { table: 'fo_invoices', ownerColumn: 'user_id' },
  'angelo:reminder_sent': { table: 'angelo_reminder_logs', ownerColumn: 'user_id' },
  'caisse:sale_recorded': { table: 'cv_sales', ownerColumn: 'user_id' },
  'financierplan:project_created': { table: 'fp_projects', ownerColumn: 'user_id' },
  'skyvente:document_status_changed': { table: 'sv_documents', ownerColumn: 'user_id' },
  'skyvente:document_updated': { table: 'sv_documents', ownerColumn: 'user_id' },
  'skyvente:quote_expired': { table: 'sv_documents', ownerColumn: 'user_id' },
  'skyachat:order_validated': { table: 'sa_documents', ownerColumn: 'user_id' },
  'skyachat:supplier_updated': { table: 'sa_contacts', ownerColumn: 'user_id' },
  'skyachat:invoice_overdue': { table: 'sa_documents', ownerColumn: 'user_id' },
  'skyfacturation:invoice_transmitted': { table: 'sf_transmissions', ownerColumn: 'user_id' },
  'skyfacturation:status_rejected': { table: 'sf_transmissions', ownerColumn: 'user_id' },
  'skyfacturation:compliance_alert': { table: 'sf_transmissions', ownerColumn: 'user_id' },
  'skycomptable:reconciliation_matched': { table: 'skc_bank_transactions' },
  'skycomptable:unbalanced_entry_detected': { table: 'skc_accounting_entries' },
  'facturodoo:sync_error': { table: 'fo_invoices', ownerColumn: 'user_id' },
  'financierplan:forecast_updated': { table: 'fp_plan_sections', ownerColumn: 'user_id' },
  'skycomptable:period_closed': { table: 'skc_fiscal_periods' },
  'angelo:critical_aging_balance': { table: 'angelo_invoices_cache', ownerColumn: 'user_id' },
  'maillyticket:ticket_resolved': { table: 'mlt_tickets', ownerColumn: 'user_id' },
  'maillyticket:activity_added': { table: 'mlt_ticket_activities', ownerColumn: 'user_id' },
  'maillyticket:info_missing': { table: 'mlt_tickets', ownerColumn: 'user_id' },
  'maillyhub:draft_created': { table: 'mlh_emails', ownerColumn: 'user_id' },
  'maillyhub:email_archived': { table: 'mlh_emails', ownerColumn: 'user_id' },
  'maillyhub:email_sent': { table: 'mlh_emails', ownerColumn: 'user_id' },
  'maillyhub:email_failed': { table: 'mlh_emails', ownerColumn: 'user_id' },
  'sendy:draft_saved': { table: 'sendy_mail_messages', ownerColumn: 'user_id' },
  'sendy:message_sent': { table: 'sendy_mail_messages', ownerColumn: 'user_id' },
  'skytalky:message_posted': { table: 'skt_messages', ownerColumn: 'user_id' },
  'pulsesupport:call_recorded': { table: 'pst_calls', ownerColumn: 'owner_id' },
  'pulsesupport:summary_saved': { table: 'pst_calls', ownerColumn: 'owner_id' },
  'guny:schedule_created': { table: 'guny_campaign_schedules', ownerColumn: 'user_id' },
  'guny:workflow_status_changed': { table: 'guny_diffusion_workflows', ownerColumn: 'user_id' },
  'guny:campaign_sent': { table: 'guny_campaigns', ownerColumn: 'user_id' },
  'guny:campaign_failed': { table: 'guny_campaigns', ownerColumn: 'user_id' },
  'ocktavus:conversation_replied': { table: 'ocktavus_chat_threads', ownerColumn: 'user_id' },
  'calendsky:appointment_status_changed': { table: 'calendsky_appointments', ownerColumn: 'user_id' },
  'calendsky:appointment_updated': { table: 'calendsky_appointments', ownerColumn: 'user_id' },
  'skydoc:document_created': { table: 'skydoc_documents', ownerColumn: 'user_id' },
  'skydoc:document_updated': { table: 'skydoc_documents', ownerColumn: 'user_id' },
  'skytab:sheet_created': { table: 'skytab_sheets', ownerColumn: 'user_id' },
  'skytab:sheet_updated': { table: 'skytab_sheets', ownerColumn: 'user_id' },
  'skycloud:file_uploaded': { table: 'skycloud_files', ownerColumn: 'user_id' },
  'skycloud:file_trashed': { table: 'skycloud_files', ownerColumn: 'user_id' },
  'skycloud:file_shared': { table: 'skycloud_shares', ownerColumn: 'user_id' },
  'skytask:task_created': { table: 'skytask_tasks', ownerColumn: 'user_id' },
  'skytask:task_completed': { table: 'skytask_tasks', ownerColumn: 'user_id' },
  'skytask:task_overdue': { table: 'skytask_tasks', ownerColumn: 'user_id' },
  'planagenda:item_created': { table: 'pa_planning_items', ownerColumn: 'user_id' },
  'planagenda:item_completed': { table: 'pa_planning_items', ownerColumn: 'user_id' },
  'planagenda:item_updated': { table: 'pa_planning_items', ownerColumn: 'user_id' },
  'noject:task_created': { table: 'noject_tasks', ownerColumn: 'user_id' },
  'noject:task_completed': { table: 'noject_tasks', ownerColumn: 'user_id' },
  'noject:task_updated': { table: 'noject_tasks', ownerColumn: 'user_id' },
  'noject:task_overdue': { table: 'noject_tasks', ownerColumn: 'user_id' },
  'memotrack:memo_created': { table: 'calendsky_meetings', ownerColumn: 'user_id' },

};
/** Non-blocking: reads the stored row with the caller's verified client, then dispatches. Never throws. */
export async function emitAppEvent(db: SupabaseClient, owner: string, event: string, id: string) {
  try {
    const src = APP_EVENT_SOURCES[event];
    if (!src) throw new Error(`Événement inconnu : ${event}`);
    let q = (db as SupabaseClient<any, 'public', any>).from(src.table).select('*').eq('id', id);
    if (src.ownerColumn) q = q.eq(src.ownerColumn, owner);
    const { data, error } = await q.maybeSingle();
    if (error || !data) throw new Error('Enregistrement introuvable ou inaccessible.');
    const row = data as Record<string, unknown>;
    if (src.ownerThrough) {
      const parentId = row[src.ownerThrough.foreignKey];
      if (typeof parentId !== 'string') throw new Error('Propriétaire introuvable.');
      const { data: parent, error: parentError } = await (db as SupabaseClient<any, 'public', any>)
        .from(src.ownerThrough.table).select('id').eq('id', parentId).eq(src.ownerThrough.ownerColumn, owner).maybeSingle();
      if (parentError || !parent) throw new Error('File inaccessible.');
    }
    // Company-owned records additionally require an active membership, even with a privileged caller.
    if (src.table.startsWith('skc_')) {
      const { data: member, error: membershipError } = await db.from('skc_company_memberships')
        .select('company_id').eq('company_id', String(row.company_id)).eq('user_id', owner).eq('status', 'active').maybeSingle();
      if (membershipError || !member) throw new Error('Société inaccessible.');
    }
    if (event === 'skycomptable:unbalanced_entry_detected') {
      const { data: lines, error: lineError } = await db.from('skc_accounting_entry_lines')
        .select('account_id,label,debit,credit,line_number').eq('entry_id', id).eq('company_id', String(row.company_id)).order('line_number');
      if (lineError) throw new Error('Lignes comptables inaccessibles.');
      row.lines = lines ?? [];
      row.balance_delta = Math.round((lines ?? []).reduce((sum, line) => sum + Number(line.debit) - Number(line.credit), 0) * 100) / 100;
      if (row.status !== 'draft') return null;
    }
    if (!qualifiesAppEvent(event, row)) return null;
    const revision = appEventRevision(event, row);
    let entityKey = id;
    if (revision) {
      const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(JSON.stringify(revision)));
      entityKey += ':' + Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('');
    }
    // Only the declared outputs enter the bus (no signature tokens or unrelated row fields).
    const definition = appEvents.find(e => e.event === event);
    const payload: Record<string, Json> = {};
    for (const output of definition?.outputs ?? []) {
      if (output.startsWith('body.')) {
        const key = output.slice(5);
        if (row[key] !== undefined) payload[key] = row[key] as Json;
      }
    }
    return await dispatchSkyflowEvent(db, owner, event, entityKey, payload);
  } catch (error) {
    console.error('SKY FLOW : action enregistrée, automatisation indisponible', event, error);
    return null;
  }
}
