import { z } from "zod";

// Business meanings for tool parameters (Rule 1). Names are never changed (Rule 4).
const meanings: Record<string, string> = {
  // Gmail
  to: "Adresse(s) e-mail du ou des destinataires, séparées par des virgules",
  cc: "Adresse(s) e-mail en copie, séparées par des virgules",
  bcc: "Adresse(s) e-mail en copie cachée, séparées par des virgules",
  subject: "Objet de l’e-mail",
  body: "Texte du message à envoyer",
  messageId: "Identifiant Gmail du message visé",
  threadId: "Identifiant Gmail de la conversation",
  labelId: "Identifiant du libellé Gmail",
  labels: "Libellés Gmail à appliquer",
  addLabels: "Identifiants des libellés Gmail à ajouter",
  removeLabels: "Identifiants des libellés Gmail à retirer",
  attachmentId: "Identifiant de la pièce jointe Gmail",
  query: "Texte ou filtre de recherche (syntaxe du service Google)",
  q: "Filtre de recherche du service Google",
  maxResults: "Nombre maximal de résultats à renvoyer",
  max: "Nombre maximal de résultats à renvoyer",
  pageSize: "Nombre maximal d’éléments par page",
  prefix: "Préfixe ajouté au nom de chaque fichier envoyé",
  // Calendar
  calendarId: "Identifiant de l’agenda Google (primary pour l’agenda principal)",
  eventId: "Identifiant de l’événement Google Agenda",
  summary: "Titre de l’événement ou résumé affiché",
  description: "Description détaillée à enregistrer",
  location: "Lieu de l’événement",
  startDateTime: "Début au format local AAAA-MM-JJTHH:mm:ss",
  endDateTime: "Fin au format local AAAA-MM-JJTHH:mm:ss",
  startISO: "Début au format ISO 8601",
  endISO: "Fin au format ISO 8601",
  timeMin: "Borne de début de la période (ISO 8601)",
  timeMax: "Borne de fin de la période (ISO 8601)",
  timeZone: "Fuseau horaire IANA (ex. Indian/Reunion)",
  attendees: "Adresses e-mail des participants à inviter",
  calendars: "Identifiants des agendas à consulter",
  patch: "Champs de l’événement à modifier",
  // Drive / Docs / Sheets
  fileId: "Identifiant du fichier Google Drive",
  folderId: "Identifiant du dossier Google Drive de destination",
  parentId: "Identifiant du dossier parent Google Drive",
  newParentId: "Identifiant du nouveau dossier parent",
  oldParentId: "Identifiant de l’ancien dossier parent",
  newParent: "Identifiant du nouveau dossier parent",
  name: "Nom à afficher pour identifier cet élément",
  title: "Titre à afficher pour identifier cet élément",
  mimeType: "Type MIME du fichier (ex. application/pdf)",
  base64: "Contenu du fichier encodé en base64 ou base64url",
  email: "Adresse e-mail de la personne",
  role: "Niveau d’accès accordé",
  type: "Type d’élément à créer",
  documentId: "Identifiant du document Google Docs",
  documentTitle: "Titre du document Google Docs",
  text: "Texte à insérer",
  content: "Contenu à enregistrer",
  find: "Texte à rechercher",
  replace: "Texte de remplacement",
  matchCase: "Respecter la casse lors du remplacement",
  spreadsheetId: "Identifiant de la feuille Google Sheets",
  range: "Plage au format A1 (ex. Feuil1!A1:C10)",
  values: "Valeurs à écrire, ligne par ligne",
  // Tasks / Contacts
  taskListId: "Identifiant de la liste Google Tasks",
  listId: "Identifiant de la liste Google Tasks",
  taskId: "Identifiant de la tâche Google Tasks",
  notes: "Notes complémentaires à conserver",
  due: "Échéance au format ISO 8601",
  showCompleted: "Inclure les tâches terminées",
  resourceName: "Identifiant Google Contacts (people/…)",
  givenName: "Prénom du contact",
  familyName: "Nom de famille du contact",
  phone: "Numéro de téléphone de la personne",
  // Forms / Slides / Blogger
  formId: "Identifiant du formulaire Google Forms",
  responseId: "Identifiant de la réponse au formulaire",
  index: "Position (à partir de 0)",
  required: "Réponse obligatoire",
  options: "Choix de réponse proposés",
  presentationId: "Identifiant de la présentation Google Slides",
  slideObjectId: "Identifiant de la diapositive",
  layout: "Mise en page de la diapositive",
  x: "Position horizontale",
  y: "Position verticale",
  width: "Largeur",
  height: "Hauteur",
  blogId: "Identifiant du blog Blogger",
  postId: "Identifiant de l’article Blogger",
  commentId: "Identifiant du commentaire",
  status: "Statut à appliquer",
  publish: "Publier immédiatement",
  publishDate: "Date de publication (ISO 8601)",
  // Memory, webhooks, Odoo
  key: "Clé stable de mémoire d’idempotence (ex. evt:<id_source>)",
  value: "Identifiant ou empreinte déjà traité(e) à mémoriser",
  params: "Valeurs à insérer dans les {{clés}} de l’URL, des en-têtes et du corps",
  model: "Nom technique du modèle Odoo (ex. res.partner)",
  domain: "Domaine de recherche Odoo",
  fields: "Noms techniques des champs à lire",
  limit: "Nombre maximal d’enregistrements",
  ids: "Identifiants numériques des enregistrements Odoo visés",
  id: "Identifiant de l’enregistrement visé",
  method: "Nom de la méthode Odoo à appeler",
  kwargs: "Arguments nommés de la méthode",
  template_xmlid: "Identifiant XML du modèle d’e-mail Odoo",
  email_to: "Destinataire si différent du client",
  label: "Courte description de l’étape affichée au tableau",
  path: "Chemin de la page à afficher",
  app: "Clé de l’application du laboratoire",
  action: "Nom de l’action de l’application",
  input: "Paramètres de l’action",
  url: "Adresse web HTTP ou HTTPS",
  lines: "Lignes courtes à afficher",
};

/** Explicit business sentence for a parameter; deterministic fallback from its name. */
export function paramMeaning(key: string, extra?: Record<string, string>): string {
  const known = extra?.[key] ?? meanings[key];
  if (known) return known;
  const words = key
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/_/g, " ")
    .toLowerCase()
    .trim();
  if (/(^|\s)id$/.test(words))
    return `Identifiant de l’élément « ${words.replace(/\s?id$/, "") || "visé"} » concerné`;
  if (/(^|\s)(date|at|heure|jour)$/.test(words))
    return `Date ou heure « ${words} » au format attendu par l’action`;
  return `Valeur métier « ${words} » utilisée par cette action`;
}

/** Rule 1 hardening for an existing object schema: strict keys, non-empty required text, descriptions. Keeps names, optionality and defaults. */
export function hardenObjectSchema<T extends z.ZodTypeAny>(
  schema: T,
  context: string,
  extra?: Record<string, string>,
): T {
  if (!(schema instanceof z.ZodObject)) return schema;
  const shape: Record<string, z.ZodType> = {};
  for (const [key, original] of Object.entries(schema.shape as Record<string, z.ZodType>)) {
    let field: z.ZodType = original instanceof z.ZodString ? original.trim().min(1) : original;
    if (original.description && !field.description) field = field.describe(original.description);
    if (!field.description) {
      const optional = original.isOptional();
      field = field.describe(
        `${paramMeaning(key, extra)} — ${context}${optional ? " (facultatif)" : ""}.`,
      );
    }
    shape[key] = field;
  }
  return z.object(shape).strict() as unknown as T;
}
