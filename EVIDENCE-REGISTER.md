# Registre des preuves — Exploration des plateformes d'analyse Web

**Projet :** Découvrir et comparer GA4, Matomo et Adobe Analytics
**Question de recherche :** « Comment les plateformes d'analyse Web présentent-elles les données d'audience, d'engagement et de conversion ? »
**Date d'exploration :** 14 décembre 2026

Méthodes d'accès :
- **Réalisation pratique** = navigation directe dans l'interface réelle par les étudiants/agent.
- **Étude documentaire** = captures issues de la documentation officielle du fournisseur (aucun accès direct disponible).

---

## 1. MATOMO — Réalisation pratique (interface réelle, démo publique)

Environnement : `https://demo.matomo.cloud/` — site de démonstration officiel « Demo – Médiathèque Lumière » (idSite 3, période consultée : jour, date 2026-12-13). Navigation complète dans le menu latéral : Dashboard, Visitors, Behaviour, Acquisition, Goals, Ecommerce.

| # | Page / rapport exploré | Fichier | URL source | Méthode | Ce que la capture démontre |
|---|---|---|---|---|---|
| 1 | Tableau de bord (Dashboard) | `matomo-dashboard.png` | https://demo.matomo.cloud/ | Réalisation pratique | Tableau de bord personnalisable : widgets « Visits in real-time », « Visits Over Time », « Visitor Map », « Channel Types », « Movers and Shakers » |
| 2 | Visitors › Overview | `matomo-visitors.png` | https://demo.matomo.cloud/index.php?…category=General_Visitors&subcategory=General_Overview | Réalisation pratique | Audiences : courbe « Visits Over Time », indicateurs Visits / Pageviews / durée moyenne |
| 3 | Acquisition › All Channels | `matomo-acquisition.png` | https://demo.matomo.cloud/index.php?…category=Referrers_Referrers | Réalisation pratique | Canaux d'acquisition (Direct Entry, Search Engines, Campaigns, Websites, Social Networks…) avec Visits / Unique visitors / Actions / taux de rebond |
| 4 | Behaviour › Pages | `matomo-actions.png` | https://demo.matomo.cloud/index.php?…category=General_Actions | Réalisation pratique | Pages les plus vues : Pageviews, temps moyen par page, taux de sortie |
| 5 | Behaviour › Events | `matomo-events.png` | https://demo.matomo.cloud/index.php?…category=Events_Events | Réalisation pratique | Suivi d'événements par Category / Action / Name avec Event rate |
| 6 | Goals › Overview | `matomo-goals.png` | https://demo.matomo.cloud/index.php?…category=Goals_Goals | Réalisation pratique | Conversions par objectif, taux de conversion, revenu, évolution dans le temps |
| 7 | Ecommerce › Overview | `matomo-ecommerce.png` | https://demo.matomo.cloud/index.php?…category=Goals_Ecommerce | Réalisation pratique | Spécificité e-commerce : commandes, panier abandonné, revenu total, produits achetés, panier moyen |

## 2. GOOGLE ANALYTICS 4 — Étude documentaire (accès à la démo bloqué par connexion Google)

**Tentative d'accès pratique :** ouverture de `https://analytics.google.com/` → redirection vers `accounts.google.com` (connexion requise). Le compte de démonstration « Google Merchandise Store » exige un compte Google actif ; **aucune manipulation directe n'a donc été possible**. Conformément aux consignes, l'authentification n'a pas été contournée : les captures proviennent du **Centre d'aide officiel Google Analytics** (interface réelle de GA4 illustrée par Google).

| # | Rapport illustré | Fichier | URL source | Méthode | Ce que la capture démontre |
|---|---|---|---|---|---|
| 1 | Reports snapshot (vue d'ensemble) | `ga4-reports-overview.png` | https://support.google.com/analytics/answer/10668965 | Étude documentaire | Vue d'ensemble des rapports : cartes récapitulatives (Active users, New users, durée d'engagement…) et tableau par dimension |
| 2 | Rapport d'acquisition (table des canaux, session-scoped) | `ga4-traffic-acquisition.png` | https://support.google.com/analytics/answer/10445879 | Étude documentaire | Dimension « Session default channel group » : Direct, Organic Search, Cross-network, Paid Search… avec Users / Sessions / Engaged sessions / Engagement rate |
| 3 | Rapport Events | `ga4-events.png` | https://support.google.com/analytics/answer/10445879 | Étude documentaire | Mesure événementielle : graphiques « event count by event name », tableau des événements |
| 4 | Key events / Conversions par événement | `ga4-key-events.png` | https://support.google.com/analytics/answer/10445879 | Étude documentaire | « Conversions by Event name » (ex. `purchase`) : graphiques de conversion par événement |
| 5 | Personnalisation d'un rapport | `ga4-custom-report.png` | https://support.google.com/analytics/answer/10445879 | Étude documentaire | Panneau « Customize report » : dimensions, métriques, filtres, graphiques, summary cards |
| 6 | Bibliothèque de rapports (Library) | `ga4-report-library.png` | https://support.google.com/analytics/answer/12949349 | Étude documentaire | Rapport library : collections de rapports personnalisables |
| 7 | Tendance d'engagement | `ga4-engagement-trend.png` | https://support.google.com/analytics/answer/13391283 | Étude documentaire | Courbe d'activité : Views, Event count dans le temps |
| 8 | Administration / collecte de données | `ga4-admin-datacollection.png` | https://support.google.com/analytics/answer/12966437 | Étude documentaire | Menu Admin : Data collection and modification (data streams, events, conversions…) |

## 3. ADOBE ANALYTICS — Étude documentaire (produit réservé aux clients licenciés)

**Tentative d'accès pratique :** Adobe Analytics nécessite un compte Adobe ID avec licence Experience Cloud ; aucune démonstration publique interactive n'existe. **Aucun accès direct n'a été réalisé** — toutes les captures proviennent de la **documentation officielle Adobe Experience League**, qui illustre l'interface réelle d'Analysis Workspace.

| # | Rapport illustré | Fichier | URL source | Méthode | Ce que la capture démontre |
|---|---|---|---|---|---|
| 1 | Analysis Workspace — nouveau projet | `adobe-workspace.png` | https://experienceleague.adobe.com/en/docs/analytics/analyze/analysis-workspace/home | Étude documentaire | Canevas Workspace : rail de composants (Dimensions, Metrics, Segments, Dates), panneau et table Freeform |
| 2 | Table Freeform (comparaison de segments) | `adobe-freeform.png` | https://experienceleague.adobe.com/en/docs/analytics/analyze/analysis-workspace/visualizations/freeform-table/freeform-table | Étude documentaire | Table libre avec colonnes comparatives (Visits, Mobile Customers, Online Orders) et ventilation par page/canal |
| 3 | Panneaux (Panels) et visualisations | `adobe-panels.png` | https://experienceleague.adobe.com/en/docs/analytics/analyze/analysis-workspace/panels/panels | Étude documentaire | Panneaux de travail et bibliothèque de visualisations (table, donut, ligne…) |
| 4 | Gestion des projets | `adobe-projects.png` | https://experienceleague.adobe.com/en/docs/analytics/analyze/analysis-workspace/build-workspace-project/freeform-overview | Étude documentaire | Page Projects : projets Workspace, tags, filtres |
| 5 | Segment Builder | `adobe-segments.png` | https://experienceleague.adobe.com/en/docs/analytics/components/segmentation/segmentation-workflow/seg-build | Étude documentaire | Constructeur de segments : critères Include/Exclude, conteneurs (Visit, Visitor), aperçu des données |

---

## Limites d'accès (transparence académique)

1. **GA4** : le compte démo « Google Merchandise Store » requiert une connexion Google — accès pratique impossible dans le cadre du projet ; la navigation réelle reste à compléter par les étudiants disposant d'un compte Google (voir README).
2. **Adobe Analytics** : produit sous licence, aucune démo publique — étude strictement documentaire via Adobe Experience League.
3. **Matomo** : démo publique officielle accessible — seule plateforme explorée en **réalisation pratique** complète.
4. Les chiffres visibles dans les captures appartiennent aux données de démonstration des éditeurs (GA4 : données du Centre d'aide ; Matomo : site « Médiathèque Lumière » ; Adobe : données de démonstration Adobe). **Aucune statistique n'a été inventée par le groupe.**

---

## 4. MISE À JOUR du 14 décembre 2026 — 18 nouvelles captures intégrées (vague 2)

> **Évolution de l'accès GA4 :** l'accès bloqué documenté en §2 a ensuite été levé — le groupe dispose désormais d'un **accès direct au compte de démonstration officiel Google Analytics** (propriété Google Merchandise Store, identifiant de propriété visible dans les captures : `p213025502`). Les captures GA4 deviennent donc des preuves de **réalisation pratique** ; la diapositive 05 porte désormais le badge « Réalisation pratique ». Les fichiers de la vague 1 (§1–§3) restent archivés dans `assets/screenshots/`.

### 4.1 GOOGLE ANALYTICS 4 — Réalisation pratique (compte de démonstration officiel, 7–13 déc. 2026)

Environnement : `analytics.google.com` — compte de démonstration officiel (Google Merchandise Store), période affichée dans les rapports : 7–13 déc. 2026.

| # | Fichier original (RAR) | Fichier intégré | Rapport capturé | Méthode | Ce que la capture démontre |
|---|---|---|---|---|---|
| 1 | `G4A 1.jpg` | `user-ga4-1.jpg` | Accueil (Home) | Réalisation pratique | 27 K utilisateurs actifs, 34 K sessions, 32 K key events, 97 utilisateurs actifs sur 30 min |
| 2 | `G4A 2.jpg` | `user-ga4-2.jpg` | Traffic acquisition (Session primary channel group) | Réalisation pratique | Courbe + barres + tableau des canaux : Direct, Organic Search, Organic Social, Referral, Email avec Users, Sessions, Engagement rate, Conversions, Revenue |
| 3 | `G4A 3.jpg` | `user-ga4-3.jpg` | Pages and screens (Page path and screen class) | Réalisation pratique | Vues par chemin de page avec Users, Average engagement time, Key events |
| 4 | `G4A 4.jpg` | `user-ga4-4.jpg` | Ecommerce purchases (Item name) | Réalisation pratique | Produits du Google Merchandise Store : Items viewed / added to cart / purchased, Item revenue |

### 4.2 MATOMO — Réalisation pratique (démo publique demo.matomo.cloud, site « Demo Site » idSite 1, semaine au 8 déc. 2026)

| # | Fichier original (RAR) | Fichier intégré | Rapport capturé | Méthode | Ce que la capture démontre |
|---|---|---|---|---|---|
| 5 | `motamo 1.jpg` | `user-matomo-1.jpg` | Acquisition › Channel Types (+ Référents) | Réalisation pratique | Canaux : Search Engines, Social Networks, Direct Entry, Websites, Campaigns avec Visits / Actions / taux de rebond |
| 6 | `motamo 2.jpg` | `user-matomo-2.jpg` | Comportement › Pages | Réalisation pratique | Pageviews, vues uniques, temps moyen, taux de sortie par URL |
| 7 | `motamo 3.jpg` | `user-matomo-3.jpg` | Événements › Catégories | Réalisation pratique | Catégories d'événements (ecommerce, MatomoDemo, adwords…) avec événements et valeurs |
| 8 | `motamo 4.jpg` | `user-matomo-4.jpg` | Événements › Actions | Réalisation pratique | Actions associées aux événements (Cart Change, view, ping…) |
| 9 | `motamo 5.jpg` | `user-matomo-5.jpg` | Événements › Noms | Réalisation pratique | Noms d'événements détaillés avec événements et valeur |
| 10 | `motamo 6.jpg` | `user-matomo-6.jpg` | E-commerce | Réalisation pratique | Évolution sur la période, taux de conversion (7,45 %), revenu (~25 949 $), objectif commande (1 212 conversions) |

### 4.3 ADOBE ANALYTICS — Étude documentaire (documentation officielle Adobe Experience League)

| # | Fichier original (RAR) | Fichier intégré | Page documentaire capturée | Méthode | Ce que la capture démontre |
|---|---|---|---|---|---|
| 11 | `adobe 1.jpg` | `user-adobe-1.jpg` | « Analysis Workspace overview » | Étude documentaire | Interface annotée de Workspace : rail, panneaux, canevas |
| 12 | `adobe 2.jpg` | `user-adobe-2.jpg` | « Analysis Workspace components » | Étude documentaire | Panneau Composants (dimensions, métriques, segments, périodes) et zone de dépôt |
| 13 | `adobe4.jpg` | `user-adobe-4.jpg` | « Select Create metric from selection » | Étude documentaire | Création d'une métrique calculée depuis une sélection de tableau |
| 14 | `adobe 6.jpg` | `user-adobe-6.jpg` | « Date ranges overview » | Étude documentaire | Sélection et personnalisation des périodes d'analyse |
| 15 | `adobe 7.jpg` | `user-adobe-7.jpg` | « Annotations overview » | Étude documentaire | Annotations contextuelles (exemple Visits vs Unique Visitors) |
| 16 | `adobe 8.jpg` | `user-adobe-8.jpg` | « Access the Data Dictionary » | Étude documentaire | Dictionnaire de données et info-bulles de composants |
| 17 | `Screenshot 2026-12-14 185518.jpg` | `user-adobe-9.jpg` | « Preview dimensions » | Étude documentaire | Aperçu d'une dimension avant insertion (table + courbe) |
| 18 | `Screenshot 2026-12-14 190105.jpg` | `user-adobe-10.jpg` | « Segments overview » | Étude documentaire | Types de segments, où les créer et quand les utiliser |

**Classement des deux captures datées du 14 décembre :** les deux montrent des pages de la documentation Adobe Experience League (« Preview dimensions » et « Segments overview ») → **groupe Adobe Analytics, étude documentaire**.

### 4.4 Utilisation dans la présentation

- **Diapositive 05 (GA4)** : galerie 2×2 des captures 1–4 + badge « Réalisation pratique ».
- **Diapositive 06 (Matomo)** : galerie 3×2 des captures 5–10.
- **Diapositive 07 (Adobe)** : galerie 4×2 des captures 11–18 (badge « Étude documentaire » conservé).
- **Diapositive 09 (Comparaison visuelle)** : une capture représentative par plateforme (2, 5 et 11).
- **Diapositive 10 (Démonstration)** : preuves de manipulation des DEUX plateformes explorées — capture 5 (Matomo Channel Types) + capture 2 (GA4 Traffic acquisition) — avec les 4 étapes Action réalisée / Rapport consulté / Observation / Interprétation et l'encadré de transparence.
- Les captures de la vague 1 (§1–§3) restent disponibles dans `assets/screenshots/` comme archives de la première exploration.
- **Logo institutionnel** : `assets/logos/logo-estk.jpg` (fourni par le groupe, utilisé tel quel — sans recolorisation — sur les diapositives 1 et 12 + signature d'en-tête).
- **Mise à jour académique (audit v2)** : nuance ajoutée — les environnements Matomo Cloud et On-Premise n'offrent pas les mêmes fonctions à conditions identiques (Funnels et rapports personnalisés = extensions premium) ; la conformité RGPD dépend de la configuration et du contexte ; les key events GA4 sont des événements sélectionnés (comptage par événement ou par session configurable).
