/** Only confirmed persistence producers; unsupported types are recorded in roadmap.md. */
export const bloc5Events = [
  {
    "event": "cml:post_created",
    "module": "trigger.cml.post_created",
    "app": "cml",
    "appName": "Holo CM",
    "canonicalType": 1,
    "label": "Post créé",
    "description": "Après confirmation de l’enregistrement en base.",
    "outputs": [
      "body.id",
      "body.title",
      "body.content",
      "body.status",
      "body.created_at",
      "now"
    ]
  },
  {
    "event": "cml:post_published",
    "module": "trigger.cml.post_published",
    "app": "cml",
    "appName": "Holo CM",
    "canonicalType": 2,
    "label": "Post publié",
    "description": "Après confirmation de l’enregistrement en base.",
    "outputs": [
      "body.id",
      "body.title",
      "body.status",
      "body.published_at",
      "body.linkedin_urn",
      "now"
    ]
  },
  {
    "event": "cml:post_content_updated",
    "module": "trigger.cml.post_content_updated",
    "app": "cml",
    "appName": "Holo CM",
    "canonicalType": 3,
    "label": "Contenu du post enregistré",
    "description": "Après confirmation de l’enregistrement en base.",
    "outputs": [
      "body.id",
      "body.title",
      "body.content",
      "body.hook",
      "body.hashtags",
      "now"
    ]
  },
  {
    "event": "cml:publication_alert_created",
    "module": "trigger.cml.publication_alert_created",
    "app": "cml",
    "appName": "Holo CM",
    "canonicalType": 4,
    "label": "Alerte de publication enregistrée",
    "description": "Après confirmation de l’enregistrement en base.",
    "outputs": [
      "body.id",
      "body.kind",
      "body.title",
      "body.body",
      "body.meta",
      "body.created_at",
      "now"
    ]
  },
  {
    "event": "coussel:carousel_created",
    "module": "trigger.coussel.carousel_created",
    "app": "coussel",
    "appName": "Coussel",
    "canonicalType": 1,
    "label": "Carrousel créé",
    "description": "Après confirmation de l’enregistrement en base.",
    "outputs": [
      "body.id",
      "body.title",
      "body.topic",
      "body.status",
      "body.created_at",
      "now"
    ]
  },
  {
    "event": "coussel:carousel_completed",
    "module": "trigger.coussel.carousel_completed",
    "app": "coussel",
    "appName": "Coussel",
    "canonicalType": 2,
    "label": "Carrousel terminé",
    "description": "Après confirmation de l’enregistrement en base.",
    "outputs": [
      "body.id",
      "body.title",
      "body.status",
      "now"
    ]
  },
  {
    "event": "etudedemarche:study_created",
    "module": "trigger.etudedemarche.study_created",
    "app": "etudedemarche",
    "appName": "Étude de marché",
    "canonicalType": 1,
    "label": "Étude créée",
    "description": "Après confirmation de l’enregistrement en base.",
    "outputs": [
      "body.id",
      "body.title",
      "body.brief",
      "body.status",
      "body.created_at",
      "now"
    ]
  },
  {
    "event": "etudedemarche:study_completed",
    "module": "trigger.etudedemarche.study_completed",
    "app": "etudedemarche",
    "appName": "Étude de marché",
    "canonicalType": 2,
    "label": "Étude terminée",
    "description": "Après confirmation de l’enregistrement en base.",
    "outputs": [
      "body.id",
      "body.title",
      "body.status",
      "body.progress",
      "body.report",
      "now"
    ]
  },
  {
    "event": "dyap:presentation_created",
    "module": "trigger.dyap.presentation_created",
    "app": "dyap",
    "appName": "Dyap",
    "canonicalType": 1,
    "label": "Présentation créée",
    "description": "Après confirmation de l’enregistrement en base.",
    "outputs": [
      "body.id",
      "body.title",
      "body.status",
      "body.version",
      "body.created_at",
      "now"
    ]
  },
  {
    "event": "dyap:presentation_updated",
    "module": "trigger.dyap.presentation_updated",
    "app": "dyap",
    "appName": "Dyap",
    "canonicalType": 3,
    "label": "Présentation révisée",
    "description": "Après confirmation de l’enregistrement en base.",
    "outputs": [
      "body.id",
      "body.title",
      "body.version",
      "body.slide_data",
      "now"
    ]
  },
  {
    "event": "dnamuse:brand_created",
    "module": "trigger.dnamuse.brand_created",
    "app": "dnamuse",
    "appName": "DNA Muse",
    "canonicalType": 1,
    "label": "Marque créée",
    "description": "Après confirmation de l’enregistrement en base.",
    "outputs": [
      "body.id",
      "body.name",
      "body.brief",
      "body.created_at",
      "now"
    ]
  },
  {
    "event": "dnamuse:kit_updated",
    "module": "trigger.dnamuse.kit_updated",
    "app": "dnamuse",
    "appName": "DNA Muse",
    "canonicalType": 3,
    "label": "Kit de marque enregistré",
    "description": "Après confirmation de l’enregistrement en base.",
    "outputs": [
      "body.id",
      "body.name",
      "body.brief",
      "body.kit",
      "now"
    ]
  },
  {
    "event": "skyqrcode:code_created",
    "module": "trigger.skyqrcode.code_created",
    "app": "skyqrcode",
    "appName": "SkyQRCode",
    "canonicalType": 1,
    "label": "QR code créé",
    "description": "Après confirmation de l’enregistrement en base.",
    "outputs": [
      "body.id",
      "body.url",
      "body.slug",
      "body.dynamic",
      "body.created_at",
      "now"
    ]
  },
  {
    "event": "skylynk:link_created",
    "module": "trigger.skylynk.link_created",
    "app": "skylynk",
    "appName": "SkyLynk",
    "canonicalType": 1,
    "label": "Lien court créé",
    "description": "Après confirmation de l’enregistrement en base.",
    "outputs": [
      "body.id",
      "body.title",
      "body.code",
      "body.original_url",
      "body.created_at",
      "now"
    ]
  },
  {
    "event": "skylynk:link_renamed",
    "module": "trigger.skylynk.link_renamed",
    "app": "skylynk",
    "appName": "SkyLynk",
    "canonicalType": 3,
    "label": "Lien renommé",
    "description": "Après confirmation de l’enregistrement en base.",
    "outputs": [
      "body.id",
      "body.title",
      "now"
    ]
  },
  {
    "event": "ecoflux:process_created",
    "module": "trigger.ecoflux.process_created",
    "app": "ecoflux",
    "appName": "Ecoflux",
    "canonicalType": 1,
    "label": "Processus créé",
    "description": "Après confirmation de l’enregistrement en base.",
    "outputs": [
      "body.id",
      "body.title",
      "body.client_id",
      "body.status",
      "body.created_at",
      "now"
    ]
  },
  {
    "event": "ecoflux:process_reengineering",
    "module": "trigger.ecoflux.process_reengineering",
    "app": "ecoflux",
    "appName": "Ecoflux",
    "canonicalType": 2,
    "label": "Processus en reconstruction",
    "description": "Après confirmation de l’enregistrement en base.",
    "outputs": [
      "body.id",
      "body.title",
      "body.status",
      "now"
    ]
  },
  {
    "event": "ecoflux:ecosystem_updated",
    "module": "trigger.ecoflux.ecosystem_updated",
    "app": "ecoflux",
    "appName": "Ecoflux",
    "canonicalType": 3,
    "label": "Écosystème enregistré",
    "description": "Après confirmation de l’enregistrement en base.",
    "outputs": [
      "body.id",
      "body.title",
      "body.lab_ecosystem",
      "now"
    ]
  }
];
