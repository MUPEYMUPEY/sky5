/** Real Bloc 4 producers only. Missing canonical types are tracked in roadmap.md. */
const event = (app: string, appName: string, name: string, canonicalType: 1 | 2 | 3 | 4, label: string, description: string, fields: string[]) => ({
  event: `${app}:${name}`, module: `trigger.${app}.${name}`, app, appName, canonicalType, label, description,
  outputs: ['body.id', ...fields.map(field => `body.${field}`), 'now'],
});
export const bloc4Events = [
  event('calendsky', 'Calendsky', 'appointment_status_changed', 2, 'Statut du rendez-vous modifié', 'Après changement de statut enregistré d’un rendez-vous.', ['title', 'client', 'start_at', 'status']),
  event('calendsky', 'Calendsky', 'appointment_updated', 3, 'Rendez-vous modifié', 'Après modification enregistrée d’un rendez-vous existant.', ['title', 'client', 'start_at', 'end_at', 'location', 'notes', 'status']),
  event('skydoc', 'SkyDoc', 'document_created', 1, 'Document créé', 'Après création enregistrée d’un document.', ['title', 'created_at']),
  event('skydoc', 'SkyDoc', 'document_updated', 3, 'Document modifié', 'Après enregistrement du contenu d’un document.', ['title', 'updated_at']),
  event('skytab', 'SkyTab', 'sheet_created', 1, 'Projet tableur créé', 'Après création enregistrée d’un projet SkyTab.', ['name', 'created_at']),
  event('skytab', 'SkyTab', 'sheet_updated', 3, 'Données importées dans le tableur', 'Après enregistrement d’un fichier importé ou joint au projet.', ['name', 'current_index', 'updated_at']),
  event('skycloud', 'SkyCloud', 'file_uploaded', 1, 'Fichier déposé', 'Après enregistrement d’un fichier envoyé dans SkyCloud.', ['name', 'size', 'mime_type', 'folder_id', 'encrypted']),
  event('skycloud', 'SkyCloud', 'file_trashed', 2, 'Fichier mis à la corbeille', 'Après mise à la corbeille enregistrée d’un fichier.', ['name', 'deleted_at']),
  event('skycloud', 'SkyCloud', 'file_shared', 3, 'Lien de partage créé', 'Après création enregistrée d’un lien de partage.', ['file_id', 'permission', 'expires_at']),
  event('skytask', 'SKY Task', 'task_created', 1, 'Tâche créée', 'Après création enregistrée d’une tâche.', ['title', 'priority', 'list_id', 'due_at', 'status']),
  event('skytask', 'SKY Task', 'task_completed', 2, 'Tâche terminée', 'Après passage enregistré d’une tâche au statut terminé.', ['title', 'status', 'completed_at']),
  event('skytask', 'SKY Task', 'task_overdue', 4, 'Tâche en retard détectée', 'Détectée à l’enregistrement d’une tâche non terminée dont l’échéance est dépassée ; pas de surveillance planifiée.', ['title', 'due_at', 'status']),
  event('planagenda', 'Planning / Agenda', 'item_created', 1, 'Élément de planning créé', 'Après création enregistrée d’un élément de planning.', ['title', 'kind', 'start_at', 'due_at', 'status']),
  event('planagenda', 'Planning / Agenda', 'item_completed', 2, 'Élément de planning terminé', 'Après déplacement enregistré d’un élément dans la colonne terminée.', ['title', 'kind', 'status', 'board_column']),
  event('planagenda', 'Planning / Agenda', 'item_updated', 3, 'Élément de planning modifié', 'Après modification enregistrée d’un élément de planning.', ['title', 'kind', 'start_at', 'due_at', 'status']),
  event('noject', 'Noject', 'task_created', 1, 'Tâche de projet créée', 'Après création enregistrée d’une tâche de projet.', ['project_id', 'title', 'priority', 'due_date', 'status']),
  event('noject', 'Noject', 'task_completed', 2, 'Tâche de projet terminée', 'Après passage enregistré d’une tâche au statut terminé.', ['project_id', 'title', 'status', 'completed_at']),
  event('noject', 'Noject', 'task_updated', 3, 'Tâche de projet modifiée', 'Après modification enregistrée d’une tâche de projet.', ['project_id', 'title', 'status', 'due_date', 'updated_at']),
  event('noject', 'Noject', 'task_overdue', 4, 'Tâche de projet en retard détectée', 'Détectée à l’enregistrement d’une tâche non terminée dont l’échéance est dépassée ; pas de surveillance planifiée.', ['project_id', 'title', 'due_date', 'status']),
  event('memotrack', 'MemoTrack', 'memo_created', 1, 'Mémo de réunion créé', 'Après enregistrement du mémo analysé d’une réunion.', ['title', 'meeting_date']),
];
