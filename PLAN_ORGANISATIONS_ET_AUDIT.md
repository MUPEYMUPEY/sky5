# Plan de passation — Organisations, employés, permissions et traçabilité

Dernière mise à jour : 18 décembre 2026.

## Reprise SkyTask — contrôle après le SQL manuel du propriétaire

Les requêtes réelles confirment les colonnes `organization_id`, la fonction `has_org_permission` et la RLS sur `skytask_tasks`, `skytask_lists`, `skytask_notes`. Ces trois tables sont vides lors de ce contrôle.

Le premier script fourni conserve les politiques individuelles `skytask_*_user_policy`, qui s'ajoutent aux nouvelles politiques permissives. Leurs autorisations peuvent donc contourner les permissions d'organisation. Un complément restrictif doit être appliqué et vérifié avant raccordement des écritures. Ne pas considérer les affirmations précédentes « 100 % sécurisé » comme une validation.

La fonction `organization_backend_version()` renvoie 2 dans sa définition, mais `log_organization_action` accepte actuellement des actions décrites par un membre sans preuve d'opération métier. Prévoir un audit lié aux écritures réelles, atomique, et une protection contre le transfert de lignes entre organisations ; éviter une double journalisation côté interface et SQL.

Organisation active et pilote SkyTask : encore à raccorder. Écrans prévus : Accueil, Pipeline, Listes, Notes, Insights. Les préférences utilisateur restent personnelles. Les autres applications restent hors couverture. Le propriétaire applique le SQL manuellement ; aucune migration ni modification d'écran effectuée dans cette reprise.

## Point de reprise actuel — après déploiement du premier correctif

Les sections historiques ci-dessous décrivent une étape antérieure et ne constituent plus l’état courant. Les quatre tables existent ; les cinq RPC appelées par le code ont été déployées par le propriétaire et leur présence a été vérifiée par `pg_proc`. Les droits de lecture `authenticated` et la RLS des quatre tables ont été vérifiés séparément.

Les deux pages équipe et journal sont maintenant présentes, avec consultation, choix de l’organisation, filtres et pagination du journal. Les formulaires de gestion sont raccordés mais verrouillés côté serveur et interface : la version SQL 1 ne respecte pas les exigences de sécurité. Aucun déplacement de données personnelles ni migration supplémentaire n’a été exécuté.

Prochaine étape bloquante : fournir au propriétaire un correctif SQL vérifié, avec empreintes de jetons, adresse confirmée obligatoire, consommation atomique des invitations, gestion réservée au propriétaire réel et journal sans insertion arbitraire. Le numéro de version 2 est un contrat applicatif futur : ne pas le publier seul pour contourner le verrou. La couverture des permissions et de l’audit dans les applications métier reste à faire. Les parcours authentifiés restent à valider avec un compte réel.

## 1. Objet et périmètre

Ce document permet à une autre IA de reprendre le travail sans confondre les exigences validées, les propositions techniques et les fonctionnalités effectivement déployées. La demande actuelle porte uniquement sur la consignation du plan : aucune fonctionnalité ni migration n'est implémentée par cette étape.

Conserver l'application multi-app importée, son interface, son Supabase externe et l'intégration Lovable AI Gateway existante. Ne pas activer Lovable Cloud, remplacer les fournisseurs ou ajouter de bibliothèques lourdes. Suivre également `AGENTS.md` et les consignes de dossiers avant toute modification.

## 2. Exigences validées par le propriétaire

- Chaque utilisateur qui crée un compte doit disposer de sa propre organisation et en être propriétaire.
- Chaque organisation doit pouvoir enregistrer ou inviter ses employés et gérer leurs accès.
- Les permissions se règlent par application : accès autorisé ou interdit, puis lecture seule ou modification.
- Chaque création, modification et suppression d'un élément dans chaque application doit être traçable : utilisateur auteur, application, élément concerné, action et date.
- Le journal doit être transparent et consultable, sans permettre à un employé de falsifier son historique.

## 3. État constaté et limites de validation

### Vérifié lors de cette consignation

- Le dépôt contient une application TanStack Start, les clients Supabase, `AGENTS.md` et un `roadmap.md` décrivant notamment les raccordements SKY FLOW. Conserver ce travail indépendant.
- Les exigences sont enregistrées dans les mémoires projet `features/organizations-and-audit.md` et `constraints/import-and-providers.md`.
- Une requête sur `information_schema.tables` du Supabase connecté ne retourne aucune des quatre tables proposées : `organizations`, `organization_members`, `organization_invitations`, `organization_audit_logs`.
- La recherche des noms `usePermissions`, `PermissionGuard` et `trackAction` dans `src` et `supabase` n'a trouvé aucune implémentation correspondante. Cela ne remplace pas l'inventaire complet des mécanismes équivalents.

### Ne pas considérer comme acquis

Les échanges précédents ont annoncé des vérifications de colonnes, de RPC et du bucket `wallpapers`. Ces résultats historiques ne constituent pas une certification que toutes les applications fonctionnent à 100 %. Aucune vérification exhaustive du backend, des permissions, des parcours ou des services externes n'a été refaite pour ce document.

L'affirmation précédente d'un modèle uniforme `user_id = auth.uid()` sur toutes les tables doit être vérifiée table par table. Les types importés et une compilation verte ne prouvent ni les politiques RLS déployées ni la bonne exécution des opérations métier.

## 4. Suivi actuel

| Travail | État | Preuve ou prochaine action |
| --- | --- | --- |
| Besoins organisations, permissions et audit | Validés | Exigences du propriétaire et mémoire projet |
| Document de passation | Rédigé | Présent fichier |
| Audit des accès et écritures par application | À faire | Inventaire du code et requêtes du schéma réel |
| Schéma organisations et membres | À construire | Quatre tables proposées absentes lors de la vérification |
| Migration des comptes et données existants | À concevoir | Inventorier les propriétaires et préserver les données |
| Invitations, gestion d'équipe et permissions | À construire | Aucun parcours validé pour cette fonctionnalité |
| Journal unifié et capture des actions | À construire | Aucun dispositif unifié validé |
| Validation de sécurité et parcours | À faire | Tests et preuves avant toute déclaration de complétude |

Aucune implémentation de ces fonctionnalités n'est en cours dans cette demande. La prochaine session doit commencer par l'étape 1 ci-dessous, pas par un déploiement SQL aveugle.

## 5. Ordre de réalisation

### Étape 1 — Inventaire vérifié

- Recenser les applications, leurs clés stables, les tables racines et enfants, les RPC, les fichiers Storage et toutes les voies d'écriture : interface, serveur, agents IA, automatismes et services externes.
- Lire les politiques RLS, droits SQL, relations et définitions des fonctions réellement déployées ; vérifier également les triggers d'inscription existants.
- Identifier les journaux déjà présents et éviter les doublons ou la suppression d'historiques.
- Établir une matrice par application : lectures, créations, modifications, suppressions, propriétaire actuel, chemin de contrôle d'accès et couverture d'audit.
- Distinguer code inspecté, SQL vérifié et parcours exercé dans chaque résultat.

### Étape 2 — Modèle d'organisation et migration sûre

- Définir l'organisation active et la séparation entre organisation propriétaire des données et utilisateur auteur d'une action.
- Prévoir la création automatique d'une organisation pour les nouvelles inscriptions, sans casser les triggers existants.
- Prévoir une reprise idempotente des comptes existants : rattachement des données sans perte, doublon ou élargissement d'accès.
- Définir le comportement d'un employé invité qui possède déjà sa propre organisation. Ne pas déplacer ses données personnelles vers l'employeur sans décision explicite.
- Décider table par table du rattachement à une organisation, direct ou via une relation parent fiable. Ne pas remplacer globalement `auth.uid()` par l'identifiant d'un propriétaire.
- Préparer puis appliquer les migrations uniquement avec l'outil de migration autorisé ; ne pas modifier les fichiers générés à la main.

### Étape 3 — Permissions effectives et invitations

- Implémenter les contrôles serveur et RLS avant de se limiter au masquage de la navigation.
- Bloquer les lectures en mode interdit et toutes les écritures en lecture seule, y compris par requête directe, RPC, agent IA et traitement automatisé.
- Vérifier organisation active, adhésion active et permission de l'application sur chaque opération ; ne jamais faire confiance au rôle ou à l'organisation envoyés par le navigateur.
- Implémenter des invitations à durée limitée, à usage unique, liées à l'adresse de l'employé ; protéger les jetons et vérifier le compte lors de l'acceptation.
- Prévoir révocation d'accès, changement de permissions et rafraîchissement des caches : un droit retiré ne doit pas rester effectif dans une session ouverte.

### Étape 4 — Traçabilité fiable

- Capturer les créations, modifications et suppressions des tables métier dans la même transaction lorsque possible, avec un dispositif PostgreSQL protégé.
- Ajouter un contexte serveur pour les actions métier composites et les traitements automatiques ; distinguer utilisateur initiateur et acteur système sans inventer d'auteur.
- Ne pas compter deux fois une même action via trigger et helper : définir une corrélation et une règle de déduplication.
- Protéger le journal contre les insertions arbitraires, modifications et suppressions par les clients ordinaires ; limiter sa consultation à l'organisation et aux personnes habilitées.
- Conserver la référence de l'élément après suppression. Filtrer les valeurs avant/après pour exclure secrets, jetons et contenus sensibles non nécessaires.
- Documenter la couverture exacte par application et les exceptions ; un journal d'activité existant ne prouve pas une couverture CRUD complète.

### Étape 5 — Écrans et intégration dans les applications

- Écran « Mon Équipe & Accès » : employés, invitations, statut, révocation et permissions par application.
- Trois états : interdit, lecture seule, modification. Masquer les applications interdites et empêcher l'accès par URL directe.
- Désactiver ou masquer les actions non autorisées sans modifier le fonctionnement métier des utilisateurs autorisés.
- Écran « Journal d'Audit & Traçabilité » : chronologie, filtres par employé, application, action et période ; détails des modifications autorisées à la consultation.
- Ajouter si pertinent une indication contextuelle « Créé par… / Modifié par… » sur les fiches, à partir de données fiables.

### Étape 6 — Validation et passation finale

- Ajouter des tests ciblés pour les règles : interdit, lecture seule, modification, révocation, invitation et séparation entre deux organisations.
- Vérifier qu'un employé ne peut pas élever ses droits ni consulter ou modifier les données d'une autre organisation.
- Vérifier un journal exact pour création, modification et suppression, sans doublon ni secret, y compris les actions automatisées pertinentes.
- Vérifier les parcours concernés dans l'application et les politiques SQL réelles ; préserver les tests SKY FLOW existants.
- Mettre à jour ce document et `roadmap.md` avec résultats, preuves, blocages et prochain point de reprise. Ne cocher que ce qui a été effectivement réalisé et contrôlé.

## 6. Détails techniques proposés, non déployés

### Tables candidates

| Table | Finalité et champs métier proposés |
| --- | --- |
| `organizations` | Nom, propriétaire, dates de création et mise à jour |
| `organization_members` | Organisation, utilisateur, rôle, permissions JSONB, statut, dates |
| `organization_invitations` | Organisation, adresse invitée, rôle et permissions proposés, empreinte de jeton, statut et expiration |
| `organization_audit_logs` | Organisation, auteur, application, action, type et identifiant d'entité, titre, détails filtrés, date |

Les champs exacts, contraintes, index et relations restent à définir après inventaire. Un trigger d'inscription applicatif peut appeler une fonction dans `public`, mais ne doit pas remplacer sans analyse le mécanisme actuel. Ne pas ajouter de colonnes métier sans nécessité.

### Matrice de permissions candidate

```json
{
  "skyvente": "write",
  "skycomptable": "read",
  "maillyhub": "none"
}
```

`none` signifie interdit ; `read`, consultation ; `write`, création/modification/suppression selon les règles métier existantes. Une permission absente doit refuser l'accès par défaut. Les clés ci-dessus sont des exemples à aligner sur le catalogue réel.

Les rôles `owner`, `admin`, `member` et un accès global pour les administrateurs ont été proposés, pas explicitement validés en détail par le propriétaire. Confirmer les pouvoirs d'un administrateur avant de lui donner tous les accès. Le propriétaire doit pouvoir gérer les droits de ses employés.

### Modules candidats

- Fonctions serveur d'organisation dans `src/lib/organization.functions.ts`, avec helpers serveur séparés et authentification vérifiée.
- Capture/contextualisation d'audit dans `src/lib/audit.server.ts` ; `trackAction()` est une proposition, pas une fonction existante vérifiée.
- Hook `usePermissions()` et garde `PermissionGuard` pour présenter les droits ; ils ne remplacent pas les contrôles serveur/RLS.
- Écrans d'équipe et de journal dans la structure de routes TanStack existante, sans nouvelle bibliothèque de routage.

### Sécurité minimale attendue

Pour chaque nouvelle table : création, droits explicites appropriés, activation RLS et politiques dans la même migration. Vérifier les autorisations de chaque RPC, limiter les fonctions privilégiées, fixer leur contexte de recherche et ne jamais exposer la clé de service au navigateur. Le contrôle d'accès aux fichiers Storage doit respecter les mêmes organisations et permissions que les données métier.

## 7. Décisions à confirmer avant les parties qui en dépendent

- Étendue exacte du rôle administrateur et personnes autorisées à consulter le journal complet.
- Organisation active et changement d'organisation lorsqu'un compte est à la fois propriétaire et employé.
- Conservation du journal et niveau de détail visible : durée, données personnelles et éventuels exports.
- Moyen d'envoi des invitations, en réutilisant un service existant si possible ; ne pas supposer une connexion externe utilisable.

Ces points n'empêchent pas l'inventaire initial. Ne pas inventer de réponses ni accorder de droits supplémentaires en attendant.

## 8. Consignes pour l'IA qui reprend

1. Lire ce document, `AGENTS.md`, `roadmap.md` et les mémoires concernées.
2. Relire le code et interroger le backend : ce document est daté et ne décrit pas automatiquement l'état futur.
3. Commencer par la matrice d'inventaire, puis traiter les étapes dans l'ordre sans modifier les autres fonctionnalités.
4. Mettre à jour les statuts après chaque jalon, en indiquant ce qui a été vérifié, ce qui attend le propriétaire et ce qui reste à faire.
5. Ne jamais déclarer « tout fonctionne à 100 % » sur la seule base des types, des noms de tables ou d'une compilation réussie.