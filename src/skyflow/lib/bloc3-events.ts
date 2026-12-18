/** Real Bloc 3 producers only. Missing canonical types are tracked in roadmap.md. */
const event = (app: string, appName: string, name: string, canonicalType: 1 | 2 | 3 | 4, label: string, description: string, fields: string[]) => ({
  event: `${app}:${name}`, module: `trigger.${app}.${name}`, app, appName, canonicalType, label, description,
  outputs: ['body.id', ...fields.map(field => `body.${field}`), 'now'],
});
export const bloc3Events = [
  event('maillyticket', 'MaillyTicket', 'ticket_resolved', 2, 'Ticket résolu', 'Après passage enregistré d’un ticket au statut résolu.', ['title', 'status', 'client_id', 'pipeline_id']),
  event('maillyticket', 'MaillyTicket', 'activity_added', 3, 'Activité ajoutée au ticket', 'Après enregistrement d’une activité sur un ticket.', ['ticket_id', 'kind', 'details', 'created_at']),
  event('maillyticket', 'MaillyTicket', 'info_missing', 4, 'Informations manquantes détectées', 'Après enregistrement d’une analyse IA signalant des informations manquantes.', ['title', 'status', 'ai_missing_info', 'ai_summary']),
  event('maillyhub', 'MaillyHub', 'draft_created', 1, 'Brouillon créé', 'Après création enregistrée d’un brouillon.', ['agent_id', 'subject', 'status']),
  event('maillyhub', 'MaillyHub', 'email_archived', 2, 'E-mail archivé', 'Après archivage enregistré d’un e-mail.', ['agent_id', 'subject', 'status']),
  event('maillyhub', 'MaillyHub', 'email_sent', 3, 'E-mail envoyé par l’agent', 'Après passage enregistré de l’e-mail au statut envoyé.', ['agent_id', 'contact_id', 'conversation_id', 'subject', 'status']),
  event('maillyhub', 'MaillyHub', 'email_failed', 4, 'Échec d’envoi de l’agent', 'Après passage enregistré de l’e-mail au statut en échec.', ['agent_id', 'contact_id', 'conversation_id', 'subject', 'status']),
  event('sendy', 'Sendy Mail', 'draft_saved', 1, 'Brouillon enregistré', 'Après enregistrement d’un brouillon Sendy.', ['folder', 'to_addresses', 'subject']),
  event('sendy', 'Sendy Mail', 'message_sent', 3, 'Message envoyé', 'Après enregistrement du message envoyé.', ['folder', 'to_addresses', 'subject', 'provider_message_id']),
  event('skytalky', 'SkyTalky', 'message_posted', 1, 'Message publié', 'Après enregistrement d’un message dans un canal.', ['channel_id', 'content', 'created_at']),
  event('pulsesupport', 'PulseSupport', 'call_recorded', 1, 'Appel enregistré', 'Après enregistrement d’un appel.', ['status', 'created_at']),
  event('pulsesupport', 'PulseSupport', 'summary_saved', 3, 'Résumé d’appel enregistré', 'Après enregistrement du résumé IA de l’appel.', ['status', 'ai_summary']),
  event('guny', 'Mailcraft', 'schedule_created', 1, 'Planification créée', 'Après création enregistrée d’une planification de campagne.', ['campaign_id', 'status', 'scheduled_at']),
  event('guny', 'Mailcraft', 'workflow_status_changed', 2, 'Statut du workflow modifié', 'Après changement de statut enregistré d’un workflow de diffusion.', ['name', 'status']),
  event('guny', 'Mailcraft', 'campaign_sent', 3, 'Campagne envoyée', 'Après enregistrement d’un envoi avec au moins un e-mail parti.', ['name', 'status', 'sent_count', 'failed_count', 'sent_at']),
  event('guny', 'Mailcraft', 'campaign_failed', 4, 'Échecs d’envoi de campagne', 'Après enregistrement d’un envoi comportant au moins un échec.', ['name', 'status', 'sent_count', 'failed_count', 'error']),
  event('ocktavus', 'Ocktavus', 'conversation_replied', 3, 'Réponse de conversation enregistrée', 'Après enregistrement des messages d’une conversation.', ['title', 'updated_at']),
];
