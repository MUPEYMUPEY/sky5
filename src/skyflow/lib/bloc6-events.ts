/** Bloc 6 (Studio & Web): only confirmed persistence producers; unsupported types are recorded in roadmap.md. */
const t = (event: string, appName: string, canonicalType: 1 | 2 | 3 | 4, label: string, outputs: string[]) => ({
  event,
  module: `trigger.${event.replace(':', '.')}`,
  app: event.split(':')[0]!,
  appName,
  canonicalType,
  label,
  description: 'Après confirmation de l’enregistrement en base.',
  outputs: ['body.id', ...outputs, 'now'],
});

export const bloc6Events = [
  t('duplyless:project_created', 'Duplyless', 1, 'Projet créé', ['body.name', 'body.target_url', 'body.status', 'body.created_at']),
  t('duplyless:project_reconstructed', 'Duplyless', 2, 'Site reconstitué', ['body.name', 'body.target_url', 'body.status']),
  t('duplyless:modification_applied', 'Duplyless', 3, 'Modification du studio appliquée', ['body.project_id', 'body.status', 'body.prompt', 'body.target_selector']),
  t('pageweaver:project_created', 'Page Weaver', 1, 'Projet créé', ['body.name', 'body.created_at']),
  t('pageweaver:project_updated', 'Page Weaver', 3, 'Projet enregistré', ['body.name', 'body.page_html', 'body.updated_at']),
  t('odooweb:site_created', 'Odoo Site Studio', 1, 'Projet de site créé', ['body.name', 'body.status', 'body.created_at']),
  t('odooweb:site_published', 'Odoo Site Studio', 2, 'Site publié dans Odoo', ['body.name', 'body.status', 'body.plan']),
  t('odooweb:plan_generated', 'Odoo Site Studio', 3, 'Plan du site enregistré', ['body.name', 'body.status', 'body.plan']),
  t('yxel:design_created', 'Yxel', 1, 'Design créé', ['body.name', 'body.width', 'body.height', 'body.format_label']),
  t('yxel:design_updated', 'Yxel', 3, 'Design enregistré', ['body.name', 'body.pages', 'body.updated_at']),
  t('studioproduit:shoot_created', 'Studio Produit', 1, 'Séance créée', ['body.source_path', 'body.status', 'body.created_at']),
  t('studioproduit:shoot_completed', 'Studio Produit', 2, 'Séance livrée', ['body.product_name', 'body.status', 'body.drive_upload_status']),
  t('studioproduit:shoot_planned', 'Studio Produit', 3, 'Réglages de séance enregistrés', ['body.product_name', 'body.status', 'body.settings']),
  t('immo:property_created', 'AtelierImmo', 1, 'Bien créé', ['body.title', 'body.city', 'body.price', 'body.published']),
  t('immo:property_published', 'AtelierImmo', 2, 'Bien mis en vitrine', ['body.title', 'body.city', 'body.price', 'body.published']),
  t('chytect:project_created', 'Chytect', 1, 'Projet créé', ['body.name', 'body.created_at']),
  t('chytect:photo_attached', 'Chytect', 3, 'Photo du projet enregistrée', ['body.name', 'body.photo_path']),
  t('agentwebsky:site_created', 'AgentWebSky', 1, 'Site enregistré', ['body.name', 'body.url']),
  t('agentwebsky:task_succeeded', 'AgentWebSky', 2, 'Tâche réussie', ['body.site_id', 'body.status', 'body.result']),
  t('agentwebsky:site_updated', 'AgentWebSky', 3, 'Site modifié', ['body.name', 'body.url', 'body.updated_at']),
];

/** Events relayed from browser writes; the server re-reads each row with the caller's owner filter. */
export const BLOC6_BROWSER_EVENTS = [
  'duplyless:project_created', 'pageweaver:project_created', 'pageweaver:project_updated',
  'odooweb:site_created', 'yxel:design_created', 'yxel:design_updated',
  'studioproduit:shoot_created', 'immo:property_created', 'immo:property_published',
  'chytect:project_created', 'chytect:photo_attached',
] as const;

export const BLOC6_SOURCES: Record<string, { table: string; ownerColumn?: string; ownerThrough?: { table: string; foreignKey: string; ownerColumn: string } }> = {
  'duplyless:project_created': { table: 'dpl_projects', ownerColumn: 'user_id' },
  'duplyless:project_reconstructed': { table: 'dpl_projects', ownerColumn: 'user_id' },
  'duplyless:modification_applied': { table: 'dpl_studio_modifications', ownerThrough: { table: 'dpl_projects', foreignKey: 'project_id', ownerColumn: 'user_id' } },
  'pageweaver:project_created': { table: 'pw_projects', ownerColumn: 'user_id' },
  'pageweaver:project_updated': { table: 'pw_projects', ownerColumn: 'user_id' },
  'odooweb:site_created': { table: 'ow_site_projects', ownerColumn: 'user_id' },
  'odooweb:site_published': { table: 'ow_site_projects', ownerColumn: 'user_id' },
  'odooweb:plan_generated': { table: 'ow_site_projects', ownerColumn: 'user_id' },
  'yxel:design_created': { table: 'yx_designs', ownerColumn: 'user_id' },
  'yxel:design_updated': { table: 'yx_designs', ownerColumn: 'user_id' },
  'studioproduit:shoot_created': { table: 'sp_shoots', ownerColumn: 'user_id' },
  'studioproduit:shoot_completed': { table: 'sp_shoots', ownerColumn: 'user_id' },
  'studioproduit:shoot_planned': { table: 'sp_shoots', ownerColumn: 'user_id' },
  'immo:property_created': { table: 'immo_properties', ownerColumn: 'user_id' },
  'immo:property_published': { table: 'immo_properties', ownerColumn: 'user_id' },
  'chytect:project_created': { table: 'chyt_projects', ownerColumn: 'user_id' },
  'chytect:photo_attached': { table: 'chyt_projects', ownerColumn: 'user_id' },
  'agentwebsky:site_created': { table: 'aws_sites', ownerColumn: 'user_id' },
  'agentwebsky:task_succeeded': { table: 'aws_tasks', ownerColumn: 'user_id' },
  'agentwebsky:site_updated': { table: 'aws_sites', ownerColumn: 'user_id' },
};
