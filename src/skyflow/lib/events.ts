import { bloc7Events, BLOC7_BROWSER_EVENTS } from './bloc7-events';
import { bloc2Events } from './bloc2-events';
import { bloc3Events } from './bloc3-events';
import { bloc4Events } from './bloc4-events';
import { bloc5Events } from './bloc5-events';
import { bloc6Events, BLOC6_BROWSER_EVENTS } from './bloc6-events';

export const APPOINTMENT_EVENT = 'calendsky:appointment_created';
export const APPOINTMENT_TRIGGER = 'trigger.calendsky.appointment_created';

/** Only advertise events whose producers are wired, never speculative app triggers. */
export const appEvents = [
  { event: APPOINTMENT_EVENT, module: APPOINTMENT_TRIGGER, app: 'calendsky', appName: 'Calendsky', label: 'Rendez-vous créé', description: 'Démarre lorsqu’un nouveau rendez-vous est enregistré dans Calendsky. Activez puis sauvegardez le scénario. Les modifications ne le déclenchent pas.', outputs: ['body.id', 'body.title', 'body.client', 'body.start_at', 'body.end_at', 'body.location', 'body.notes', 'body.status', 'now'] },
  { event: 'ticket:opened', module: 'trigger.maillyticket.ticket_opened', app: 'maillyticket', appName: 'MaillyTicket', label: 'Ticket ouvert', description: 'Démarre lors de la publication d’un événement de nouveau ticket par le Laboratoire.', outputs: ['body.id', 'body.title', 'now'] },
  ...bloc2Events,
  ...bloc3Events,
  ...bloc4Events,
  ...bloc5Events,
  ...bloc6Events,
  ...bloc7Events,
  ...bloc1Events(),
];
export function eventForModule(module: string) { return appEvents.find(e => e.module === module)?.event; }
/** Bloc 1 (Ventes, Facturation & Finance): each event has a wired producer via emitAppEvent. */
function bloc1Events() {
  const t = (event: string, app: string, appName: string, label: string, description: string, outputs: string[]) =>
    ({ event, module: `trigger.${event.replace(':', '.')}`, app, appName, label, description, outputs: ['body.id', ...outputs, 'now'] });
  return [
    t('skyvente:document_status_changed', 'skyvente', 'SkyVente', 'Statut du document modifié', 'Après un changement de statut enregistré dans SkyVente.', ['body.type', 'body.number', 'body.status']),
    t('skyvente:document_updated', 'skyvente', 'SkyVente', 'Document de vente modifié', 'Après enregistrement des lignes ou conditions du document.', ['body.type', 'body.number', 'body.items', 'body.total_ttc']),
    t('skyvente:quote_expired', 'skyvente', 'SkyVente', 'Devis expiré détecté', 'Détecté lors de l’enregistrement d’un devis ouvert dont la date de validité est dépassée ; pas de surveillance planifiée.', ['body.number', 'body.due_date', 'body.status']),
    t('skyachat:order_validated', 'skyachat', 'SkyAchat', 'Commande fournisseur validée', 'Après passage d’une commande à accepté, approuvé ou signé.', ['body.number', 'body.status', 'body.total_ttc']),
    t('skyachat:supplier_updated', 'skyachat', 'SkyAchat', 'Fournisseur modifié', 'Après modification enregistrée d’un contact fournisseur existant.', ['body.company', 'body.contact_name', 'body.email']),
    t('skyachat:invoice_overdue', 'skyachat', 'SkyAchat', 'Facture fournisseur en retard détectée', 'Détectée à l’enregistrement d’une facture non payée dont l’échéance est dépassée ; pas de surveillance planifiée.', ['body.number', 'body.due_date', 'body.status', 'body.total_ttc']),
    t('skyfacturation:invoice_transmitted', 'skyfacturation', 'Sky Facturation', 'Facture transmise', 'Après confirmation ou actualisation d’une transmission Peppol envoyée ou délivrée sans erreur.', ['body.status', 'body.odoo_name', 'body.peppol_status']),
    t('skyfacturation:status_rejected', 'skyfacturation', 'Sky Facturation', 'Transmission en erreur', 'Après enregistrement d’une erreur de transmission ou de synchronisation.', ['body.status', 'body.error_log', 'body.peppol_status']),
    t('skyfacturation:compliance_alert', 'skyfacturation', 'Sky Facturation', 'Anomalie de conformité détectée', 'Après enregistrement des contrôles bloquants sur une transmission en attente de correction.', ['body.status', 'body.error_log', 'body.source_doc_ref']),
    t('skycomptable:reconciliation_matched', 'skycomptable', 'SkyComptable', 'Rapprochement bancaire validé', 'Après association enregistrée d’une transaction bancaire à une ligne comptable.', ['body.amount', 'body.matched_entry_line_id', 'body.status']),
    t('skycomptable:unbalanced_entry_detected', 'skycomptable', 'SkyComptable', 'Brouillon comptable déséquilibré', 'Après enregistrement des lignes d’un brouillon présentant un écart débit/crédit.', ['body.description', 'body.balance_delta', 'body.lines']),
    t('facturodoo:sync_error', 'facturodoo', 'FacturOdoo', 'Envoi Odoo en erreur', 'Après enregistrement d’un échec de création de facture dans Odoo.', ['body.status', 'body.error_message']),
    t('financierplan:forecast_updated', 'financierplan', 'FinancierPlan', 'Prévision de trésorerie actualisée', 'Après génération ou révision enregistrée de la section Plan de trésorerie.', ['body.project_id', 'body.section_key', 'body.version', 'body.content']),
    t('skyvente:document_created', 'skyvente', 'SkyVente', 'Document de vente créé', 'Démarre quand un devis, une commande, une facture ou un avoir est créé dans SkyVente.', ['body.type', 'body.number', 'body.client', 'body.status', 'body.total_ht', 'body.total_ttc']),
    t('skyachat:payment_recorded', 'skyachat', 'SkyAchat', 'Règlement fournisseur enregistré', 'Démarre quand un règlement est enregistré sur un document SkyAchat.', ['body.document_id', 'body.amount', 'body.payment_date', 'body.payment_method', 'body.reference']),
    t('skyfacturation:transmission_prepared', 'skyfacturation', 'Sky Facturation', 'Transmission préparée', 'Démarre quand une nouvelle transmission de facture électronique est préparée.', ['body.source_app', 'body.source_doc_id', 'body.status', 'body.direction']),
    t('skycomptable:entry_posted', 'skycomptable', 'SkyComptable', 'Écriture comptabilisée', 'Démarre quand une écriture générée est validée dans SkyComptable.', ['body.entry_number', 'body.entry_date', 'body.description', 'body.reference', 'body.source_type']),
    t('facturodoo:invoice_created', 'facturodoo', 'FacturOdoo', 'Facture créée dans Odoo', 'Démarre quand FacturOdoo a créé la facture fournisseur dans Odoo.', ['body.status', 'body.odoo_move_name', 'body.odoo_purchase_name', 'body.odoo_partner_id']),
    t('angelo:reminder_sent', 'angelo', 'ANGELO Billing', 'Relance envoyée', 'Démarre quand ANGELO a envoyé une relance de facture impayée.', ['body.invoice_name', 'body.partner_name', 'body.partner_email', 'body.level', 'body.amount_residual', 'body.days_overdue']),
    t('caisse:sale_recorded', 'caisse', 'Caisse Vocale', 'Vente encaissée', 'Démarre quand une vente est encaissée dans la Caisse Vocale.', ['body.odoo_order_id', 'body.amount', 'body.customer_name', 'body.product_name']),
    t('skycomptable:period_closed', 'skycomptable', 'SkyComptable', 'Période comptable clôturée', 'Après enregistrement d’une période comptable verrouillée.', ['body.name', 'body.start_date', 'body.end_date', 'body.is_locked']),
    t('angelo:critical_aging_balance', 'angelo', 'ANGELO Billing', 'Impayé critique (> 60 jours)', 'Détecté lors de la synchronisation Odoo d’une facture non soldée en retard de plus de 60 jours ; pas de surveillance planifiée.', ['body.name', 'body.partner_name', 'body.partner_email', 'body.amount_residual', 'body.due_date', 'body.currency']),
    t('financierplan:project_created', 'financierplan', 'FinancierPlan', 'Prévisionnel créé', 'Démarre quand un nouveau prévisionnel financier est créé.', ['body.name', 'body.idea', 'body.sector', 'body.location', 'body.currency']),
  ];
}

/** Closed browser relay catalogue; server-only provider outcomes are excluded. */
export const BROWSER_APP_EVENTS = [
  ...BLOC6_BROWSER_EVENTS,
  ...BLOC7_BROWSER_EVENTS,
  'cml:post_content_updated',
  'dyap:presentation_created',
  'dnamuse:brand_created',
  'skyqrcode:code_created',
  'skylynk:link_renamed',
  'ecoflux:process_created',
  'ecoflux:process_reengineering',
  'ecoflux:ecosystem_updated',

  'crm:activity_created',
  'crm:activity_completed',
  'crm:activity_overdue',
  'bizcontacts:contact_created',
  'bizcontacts:task_completed',
  'bizcontacts:contact_updated',
  'bizcontacts:followup_urgent',
  'kooky:search_created',
  'queueflow:ticket_served',
  'queueflow:ticket_reordered',
  'sendy:draft_saved',
  'skytalky:message_posted',

  'skyvente:document_created',
  'skyachat:payment_recorded',
  'skycomptable:entry_posted',
  'skyvente:document_status_changed',
  'skyvente:document_updated',
  'skyvente:quote_expired',
  'skyachat:order_validated',
  'skyachat:supplier_updated',
  'skyachat:invoice_overdue',
  'skycomptable:reconciliation_matched',
  'skycomptable:unbalanced_entry_detected',
  'skycomptable:period_closed',
  'calendsky:appointment_status_changed',
  'calendsky:appointment_updated',
  'skydoc:document_created',
  'skydoc:document_updated',
  'skytab:sheet_created',
  'skytab:sheet_updated',
  'skycloud:file_uploaded',
  'skycloud:file_trashed',
  'skycloud:file_shared',
  'skytask:task_created',
  'skytask:task_completed',
  'skytask:task_overdue',
] as const;
