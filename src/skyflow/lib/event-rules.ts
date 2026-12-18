import { isUrgent } from '@/bizcontacts/lib/contacts';

/** Conditions evaluated against persisted rows, never browser-provided payloads. */
export function qualifiesAppEvent(event: string, row: Record<string, unknown>, today = new Date().toISOString().slice(0, 10)): boolean {
  switch (event) {
    case 'smartteams:task_completed': case 'tep:task_completed': return row.status === 'done';
    case 'mymackenzy:execution_completed': return row.status === 'success' && Boolean(row.finished_at);
    case 'feeloo:candidate_completed': return ['completed', 'hired', 'rejected', 'archived'].includes(String(row.status));
    case 'feeloo:high_score_alert_created': return row.kind === 'high_score_match';
    case 'nexusjob:search_completed': return row.status === 'done' && Boolean(row.finished_at);
    case 'businessplan:plan_ready': return row.status === 'ready' && Boolean(row.content);
    case 'skyflow:run_completed': return row.status === 'succeeded' && Boolean(row.finished_at) && ['manual', 'schedule', 'webhook'].includes(String(row.trigger_type));
    case 'duplyless:project_reconstructed': return row.status === 'reconstructed';
    case 'duplyless:modification_applied': return row.status === 'applied';
    case 'odooweb:site_published': return row.status === 'published';
    case 'odooweb:plan_generated': return Boolean(row.plan);
    case 'studioproduit:shoot_completed': return row.status === 'done';
    case 'studioproduit:shoot_planned': return row.status === 'planned' && Boolean(row.settings);
    case 'immo:property_published': return row.published === true;
    case 'chytect:photo_attached': return Boolean(row.photo_path);
    case 'agentwebsky:task_succeeded': return row.status === 'succeeded';
    case 'cml:post_published': return row.status === 'published' && Boolean(row.published_at);
    case 'cml:publication_alert_created': return row.kind === 'publish_failed';
    case 'coussel:carousel_completed': return row.status === 'done';
    case 'etudedemarche:study_completed': return row.status === 'completed' && Boolean(row.report);
    case 'ecoflux:process_reengineering': return row.status === 'reengineering';
    case 'dnamuse:kit_updated': return Boolean(row.kit);
    case 'ecoflux:ecosystem_updated': return Boolean(row.lab_ecosystem);

    case 'crm:activity_completed': return row.status === 'done';
    case 'crm:activity_overdue': return ['task', 'meeting'].includes(String(row.type)) && row.status === 'pending' && typeof row.scheduled_at === 'string' && Number.isFinite(Date.parse(row.scheduled_at)) && row.scheduled_at.slice(0, 10) < today;
    case 'bizcontacts:task_completed': return row.done === true;
    case 'bizcontacts:followup_urgent': return typeof row.next_followup_at === 'string' && isUrgent({ next_followup_at: row.next_followup_at }, new Date(today + 'T12:00:00'));
    case 'kooky:lead_synced': return row.status === 'synced' && Number(row.odoo_lead_id) > 0;
    case 'kooky:lead_analyzed': return ['analyzed', 'syncing', 'synced', 'odoo_error'].includes(String(row.status)) && Boolean(row.analysis);
    case 'kooky:lead_error': return ['error', 'odoo_error'].includes(String(row.status)) && Boolean(row.error);
    case 'prospect:search_completed': return row.status === 'DONE';
    case 'prospect:search_error': return row.status === 'ERROR' && Boolean(row.error);
    case 'pascal:prospect_status_changed': return ['new', 'contacted', 'replied', 'meeting_booked', 'lost', 'paused'].includes(String(row.status));
    case 'pascal:outreach_sent': return ['first_email_sent', 'followup_sent'].includes(String(row.event));
    case 'pascal:run_error': return row.status === 'error';
    case 'pulse:snapshot_created': return row.source === 'odoo';
    case 'pulse:answer_saved': return row.role === 'assistant' && typeof row.content === 'string' && row.content.trim().length > 0;
    case 'pulse:critical_kpi': {
      const snapshot = row.data;
      if (row.source !== 'odoo' || !snapshot || typeof snapshot !== 'object') return false;
      const kpis = (snapshot as Record<string, unknown>).kpis;
      return Array.isArray(kpis) && kpis.some(kpi => kpi && typeof kpi === 'object' && kpi.tone === 'critical');
    }
    case 'queueflow:ticket_served': return row.status === 'done';
    case 'maillyticket:ticket_resolved': return row.status === 'resolved';
    case 'maillyticket:info_missing': return Array.isArray(row.ai_missing_info) ? row.ai_missing_info.length > 0 : Boolean(row.ai_missing_info);
    case 'maillyhub:email_archived': return row.status === 'archived';
    case 'maillyhub:email_sent': return row.status === 'sent';
    case 'maillyhub:email_failed': return row.status === 'failed';
    case 'sendy:draft_saved': return row.folder === 'drafts';
    case 'skycloud:file_trashed': return Boolean(row.deleted_at);
    case 'skytask:task_completed': return row.status === 'done';
    case 'skytask:task_overdue': return row.status !== 'done' && typeof row.due_at === 'string' && Number.isFinite(Date.parse(row.due_at)) && row.due_at.slice(0, 10) < today;
    case 'planagenda:item_completed': return row.status === 'done';
    case 'noject:task_completed': return row.status === 'termine';
    case 'noject:task_overdue': return row.status !== 'termine' && typeof row.due_date === 'string' && row.due_date.slice(0, 10) < today;
    case 'guny:campaign_sent': return Number(row.sent_count) > 0;
    case 'guny:campaign_failed': return Number(row.failed_count) > 0;
    case 'sygn:signed': return row.status === 'signed';
    case 'skysygn:fields_updated': return row.status === 'draft';
    case 'skyvente:quote_expired':
      return row.type === 'quote' && typeof row.due_date === 'string' && row.due_date < today && ['draft', 'sent'].includes(String(row.status));
    case 'skyachat:invoice_overdue':
      return row.type === 'invoice' && typeof row.due_date === 'string' && row.due_date < today && !['paid', 'cancelled'].includes(String(row.status));
    case 'skyachat:order_validated': return row.type === 'order' && ['accepted', 'approved', 'signed'].includes(String(row.status));
    case 'skyfacturation:invoice_transmitted': return ['peppol_sent', 'peppol_delivered'].includes(String(row.status)) && !row.error_log;
    case 'skyfacturation:status_rejected': return row.status === 'error' || row.peppol_status === 'error' || Boolean(row.error_log);
    case 'skyfacturation:compliance_alert': return row.status === 'pending_review' && Boolean(row.error_log);
    case 'skycomptable:entry_posted': return row.status === 'posted';
    case 'skycomptable:reconciliation_matched': return row.status === 'matched' && Boolean(row.matched_entry_line_id);
    case 'skycomptable:unbalanced_entry_detected': return typeof row.balance_delta === 'number' && row.balance_delta !== 0;
    case 'facturodoo:sync_error': return row.status === 'review' && Boolean(row.error_message);
    case 'financierplan:forecast_updated': return row.section_key === 'tresorerie' && row.status === 'ready';
    case 'skycomptable:period_closed': return row.is_locked === true;
    case 'angelo:critical_aging_balance': {
      if (typeof row.due_date !== 'string' || !(Number(row.amount_residual) > 0)) return false;
      const limit = new Date(today + 'T00:00:00Z'); limit.setUTCDate(limit.getUTCDate() - 60);
      return row.due_date < limit.toISOString().slice(0, 10);
    }
    default: return true;
  }
}

/** Existing creations remain once-per-entity; subsequent actions claim a stored revision. */
export function appEventRevision(event: string, row: Record<string, unknown>): Record<string, unknown> | null {
  switch (event) {
    case 'smartteams:team_updated': case 'tep:team_updated': return { name: row.name, mission: row.mission, department: row.department };
    case 'mymackenzy:automation_updated': return { name: row.name, description: row.description, timezone: row.timezone, model: row.model };
    case 'feeloo:candidate_completed': return { status: row.status };
    case 'feeloo:pipeline_updated': return { stage: row.stage, stage_updated_at: row.stage_updated_at };
    case 'nexusjob:offer_updated': return { favorite: row.favorite, status: row.status };
    case 'businessplan:plan_refined': return { content: row.content, quality: row.quality };
    case 'skychuck:app_updated': return { app_name: row.app_name, description: row.description, base_url: row.base_url, auth_scheme: row.auth_scheme, openapi_url: row.openapi_url };
    case 'skyflow:scenario_updated': return { name: row.name, is_active: row.is_active, nodes: row.nodes, edges: row.edges, trigger_type: row.trigger_type, trigger_config: row.trigger_config, viewport: row.viewport };

    case 'duplyless:project_reconstructed': return { status: row.status, updated_at: row.updated_at };
    case 'pageweaver:project_updated': return { name: row.name, page_html: row.page_html, updated_at: row.updated_at };
    case 'odooweb:site_published': return { status: row.status, updated_at: row.updated_at };
    case 'odooweb:plan_generated': return { plan: row.plan };
    case 'yxel:design_updated': return { name: row.name, pages: row.pages, updated_at: row.updated_at };
    case 'studioproduit:shoot_completed': return { status: row.status };
    case 'studioproduit:shoot_planned': return { settings: row.settings };
    case 'immo:property_published': return { published: row.published, updated_at: row.updated_at };
    case 'chytect:photo_attached': return { photo_path: row.photo_path };
    case 'agentwebsky:site_updated': return { name: row.name, url: row.url, updated_at: row.updated_at };
    case 'cml:post_published': return { status: row.status, published_at: row.published_at };
    case 'cml:post_content_updated': return { title: row.title, content: row.content, hook: row.hook, hashtags: row.hashtags };
    case 'coussel:carousel_completed': return { status: row.status };
    case 'etudedemarche:study_completed': return { status: row.status, report: row.report };
    case 'dyap:presentation_updated': return { version: row.version, slide_data: row.slide_data };
    case 'dnamuse:kit_updated': return { name: row.name, brief: row.brief, kit: row.kit };
    case 'skylynk:link_renamed': return { title: row.title };
    case 'ecoflux:process_reengineering': return { status: row.status };
    case 'ecoflux:ecosystem_updated': return { lab_ecosystem: row.lab_ecosystem };

    case 'maillyticket:ticket_resolved': return { status: row.status, updated_at: row.updated_at };
    case 'maillyticket:info_missing': return { ai_missing_info: row.ai_missing_info, updated_at: row.updated_at };
    case 'pulsesupport:summary_saved': return { ai_summary: row.ai_summary };
    case 'guny:workflow_status_changed': return { status: row.status, updated_at: row.updated_at };
    case 'guny:campaign_sent': case 'guny:campaign_failed': return { sent_count: row.sent_count, failed_count: row.failed_count, sent_at: row.sent_at };
    case 'ocktavus:conversation_replied': return { updated_at: row.updated_at };
    case 'calendsky:appointment_status_changed': return { status: row.status, start_at: row.start_at };
    case 'calendsky:appointment_updated': return { title: row.title, client: row.client, start_at: row.start_at, end_at: row.end_at, location: row.location, notes: row.notes, status: row.status, category: row.category };
    case 'skydoc:document_updated': return { updated_at: row.updated_at };
    case 'skytab:sheet_updated': return { updated_at: row.updated_at, current_index: row.current_index, data_text: row.data_text };
    case 'skycloud:file_trashed': return { deleted_at: row.deleted_at };
    case 'skytask:task_completed': return { completed_at: row.completed_at };
    case 'skytask:task_overdue': return { due_at: row.due_at };
    case 'planagenda:item_completed': return { status: row.status, updated_at: row.updated_at };
    case 'planagenda:item_updated': return { updated_at: row.updated_at, title: row.title, start_at: row.start_at, due_at: row.due_at, status: row.status };
    case 'noject:task_completed': return { completed_at: row.completed_at };
    case 'noject:task_updated': return { updated_at: row.updated_at };
    case 'noject:task_overdue': return { due_date: row.due_date };
    case 'crm:activity_completed': return { status: row.status, completed_at: row.completed_at, updated_at: row.updated_at };
    case 'crm:activity_updated': return { title: row.title, content: row.content, scheduled_at: row.scheduled_at, priority: row.priority, updated_at: row.updated_at };
    case 'crm:activity_overdue': return { scheduled_at: row.scheduled_at };
    case 'bizcontacts:task_completed': return { done: row.done, updated_at: row.updated_at };
    case 'bizcontacts:contact_updated': return { updated_at: row.updated_at, first_name: row.first_name, last_name: row.last_name, company: row.company, email: row.email, phone: row.phone, status: row.status, relation_score: row.relation_score, next_followup_at: row.next_followup_at };
    case 'bizcontacts:followup_urgent': return { next_followup_at: row.next_followup_at };
    case 'kooky:lead_synced': return { odoo_lead_id: row.odoo_lead_id, odoo_partner_id: row.odoo_partner_id };
    case 'kooky:lead_analyzed': return { analysis: row.analysis, score: row.score, summary: row.summary };
    case 'kooky:lead_error': return { status: row.status, error: row.error, updated_at: row.updated_at };
    case 'prospect:search_completed': return { status: row.status, progress: row.progress, updated_at: row.updated_at };
    case 'prospect:company_refreshed': return { updated_at: row.updated_at, description: row.description, email: row.email, phone: row.phone, relevance_score: row.relevance_score, ai_summary: row.ai_summary };
    case 'prospect:search_error': return { error: row.error, updated_at: row.updated_at };
    case 'pascal:prospect_status_changed': return { status: row.status, updated_at: row.updated_at, last_action_at: row.last_action_at };
    case 'queueflow:ticket_reordered': return { sort_order: row.sort_order };
    case 'skysygn:fields_updated': return { fields: row.fields };
    case 'skyvente:document_status_changed': return { status: row.status, updated_at: row.updated_at };
    case 'skyvente:document_updated': return { updated_at: row.updated_at, items: row.items, client: row.client, terms: row.terms, notes: row.notes, title: row.title, global_discount: row.global_discount, due_date: row.due_date };
    case 'skyachat:order_validated': return { status: row.status, updated_at: row.updated_at };
    case 'skyachat:supplier_updated': return { updated_at: row.updated_at, company: row.company, contact_name: row.contact_name, email: row.email, address: row.address, phone: row.phone, notes: row.notes, payment_terms: row.payment_terms, siret: row.siret, vat_number: row.vat_number, city: row.city, zip: row.zip, country: row.country, kind: row.kind };
    case 'skyfacturation:invoice_transmitted':
    case 'skyfacturation:status_rejected':
    case 'skyfacturation:compliance_alert': return { updated_at: row.updated_at, status: row.status, error_log: row.error_log, peppol_status: row.peppol_status };
    case 'skycomptable:reconciliation_matched': return { matched_entry_line_id: row.matched_entry_line_id };
    case 'skycomptable:unbalanced_entry_detected': return { lines: row.lines };
    case 'facturodoo:sync_error': return { updated_at: row.updated_at, error_message: row.error_message };
    case 'financierplan:forecast_updated': return { version: row.version, updated_at: row.updated_at, content: row.content };
    case 'skyvente:quote_expired':
    case 'skyachat:invoice_overdue': return { due_date: row.due_date };
    default: return null;
  }
}
