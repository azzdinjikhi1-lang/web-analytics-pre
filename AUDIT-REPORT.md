# Rapport d'audit académique et technique — v2

**Projet :** Présentation interactive « Découvrir et comparer les plateformes d'analyse Web : GA4, Matomo et Adobe Analytics »
**Institution :** École Supérieure de Technologie de Kelâa des Sraghna — Université Cadi Ayyad · Bachelor Sciences des Données · Module Analyse de données Web
**Date de l'audit :** 14 décembre 2026
**Périmètre :** audit de la présentation existante (12 diapositives), corrections, vérifications documentaires, amélioration visuelle et motion design, tests navigateur.

---

## 1. Verdict général de conformité

**CONFORME, avec corrections appliquées lors de l'audit.** La structure en 12 diapositives répond au sujet officiel : les trois plateformes sont présentées et comparées sur un scénario e-commerce commun ; le travail pratique (GA4 + Matomo) est distingué de l'étude documentaire (Adobe) ; aucune statistique n'est inventée. Les écarts détectés (critère « Organisation des données » absent du tableau, chaîne d'introduction non conforme, nuances Matomo Cloud/On-Premise et RGPD, preuves GA4 absentes de la diapositive de démonstration, logo institutionnel non intégré) ont été corrigés pendant la mission — voir §3.

## 2. Matrice de conformité aux exigences du professeur

| Exigence du professeur | État actuel | Observation | Action |
|---|---|---|---|
| Trois plateformes | **Conforme** | GA4 (diapo 5), Matomo (6), Adobe (7) + comparaisons 8/9/11 ; formulation « les plateformes » (pluriel neutre) partout | — |
| Scénario commun | **Conforme** | Diapo 4 : parcours Recherche → Visite → Produit → Panier → Achat, explicitement fictif (« aucune donnée mesurée n'est présentée ») | — |
| Acquisition | **Conforme** | Dimension traitée en diapos 4, 5 (Traffic acquisition), 6 (Channel Types), 8, 9 | — |
| Engagement | **Conforme** | Pages and screens / Pages / Workspace ; événements, engagement rate | — |
| Conversion | **Conforme** | Key events / Goals + e-commerce / Success events ; e-commerce Matomo avec revenu | — |
| Collecte des données | **Conforme** | Ligne « Collecte des données » du tableau + lignes plat-collect par plateforme (gtag/GTM · balise JS ou server-side · SDK Web AEP/AppMeasurement) | — |
| Organisation des données | **Conforme (corrigé)** | Ligne absente en v1 → ajoutée : propriété + flux / installation + idSite / suites de rapports | Ajout d'une ligne au tableau + titre « Neuf fonctions » |
| Événements | **Conforme** | Ligne dédiée ; nuance GA4 « événements automatiques et renforcés » | — |
| Objectifs et conversions | **Conforme (corrigé)** | Ligne dédiée ; précision ajoutée : key events = événements **sélectionnés**, comptage par événement ou par session (support.google.com/analytics/answer/13366706) | Reformulation de la cellule GA4 |
| Dimensions | **Conforme** | Ligne dédiée : prédéfinies/personnalisées (GA4) · par module (Matomo) · eVars/props (Adobe) | — |
| Métriques | **Conforme** | Ligne dédiée avec vocabulaire exact de chaque éditeur | — |
| Segments | **Conforme** | Ligne dédiée + Segment Builder Adobe (conteneurs, séquences) | — |
| Rapports | **Conforme** | Ligne dédiée : pré-configurés / widgets / Analysis Workspace | — |
| Explorations | **Conforme (corrigé)** | Ligne dédiée ; correction : Funnels et rapports personnalisés Matomo = extensions **premium** (plugins.matomo.org/Funnels) et non « natifs » | Correction de la cellule Matomo |
| Manipulation pratique | **Conforme (renforcé)** | GA4 (compte de démonstration officiel, 7–13 déc. 2026) **et** Matomo (démo publique, semaine au 8 déc. 2026) explorés en direct ; preuves des deux sur la diapo 10 | Diapo 10 : preuve GA4 ajoutée + structure Action réalisée / Rapport consulté / Observation / Interprétation |
| Sources officielles | **Conforme (renforcé)** | 5 références officielles citées en diapo 12 (compte de démonstration GA4, Centre d'aide Google Analytics, démo Matomo, documentation Matomo, Experience League) | Ajout de 2 références |
| Limites de l'étude | **Conforme** | Diapo 11 : limites d'accès (Adobe sous licence), limites documentaires (données d'illustration), définitions non identiques (Session ≠ Visite) ; encadré de transparence diapo 10 | Nuance RGPD (§3) |

## 3. Corrections implémentées

1. **Diapo 8 — « Organisation des données » ajoutée** (exigence explicite) : propriété + flux de données (GA4) · installation + sites idSite (Matomo) · suites de rapports (Adobe). Titre mis à jour : « Neuf fonctions, trois philosophies ». Tableau compacté pour rester lisible sans défilement à 720p.
2. **Diapo 10 — preuve GA4 ajoutée** (la capture e-commerce Matomo reste visible en galerie diapo 6) et les trois étapes reformulées en quatre : **Action réalisée → Rapport consulté → Observation → Interprétation**, conformes à la consigne.
3. **Diapo 2 — chaîne corrigée** en VISITEURS → INTERACTIONS → **ANALYSE** → DÉCISIONS (formulation officielle).
4. **Diapo 6 — précision Cloud vs On-Premise** : le lede ne dit plus « données hébergées sur votre serveur » (faux pour Matomo Cloud) mais « auto-hébergées (On-Premise) ou hébergées par Matomo (Cloud) ».
5. **Nuance RGPD** : la conformité « dépend de la configuration et du contexte » (diapo 6, diapo 11, notes) — plus de formulation laissant entendre une garantie automatique.
6. **Diapo 5 — key events clarifiés** : « événements sélectionnés marqués “conversions” — pas tous les événements » ; méthode de comptage précisée dans le tableau et les notes.
7. **Diapo 11 — « e-commerce & RGPD natifs » corrigé** en « e-commerce intégré & données auto-hébergeables ».
8. **Logo institutionnel intégré** (couverture, en-tête de toutes les diapositives, clôture) sans recolorisation ni déformation.
9. **Couverture enrichie** : cellule « Module — Analyse de données Web » ajoutée ; logo proéminent au-dessus des informations institutionnelles.
10. **Diapo 12 — 2 références officielles ajoutées** (Centre d'aide GA4, documentation Matomo) ; logo dans la composition de clôture.

## 4. Affirmations techniques vérifiées (sources officielles ouvertes)

| Affirmation dans la présentation | Source consultée | Résultat |
|---|---|---|
| Key events = événements sélectionnés, comptage « par événement » ou « par session » configurable | support.google.com/analytics/answer/13366706 (« Change the counting method of key events ») | ✓ exact |
| Compte de démonstration officiel = Google Merchandise Store | support.google.com/analytics/answer/6367342 (déjà cité) + produits visibles dans les captures du groupe | ✓ cohérent |
| Funnels Matomo = extension premium (payante) | plugins.matomo.org/Funnels + matomo.org/features/conversion-funnel-tracking (« Funnels available as a premium feature ») | ✓ exact |
| Matomo : On-Premise (auto-hébergé) ou Cloud ; propriété des données | matomo.org (positionnement officiel) | ✓ exact |
| RGPD : dépend de la mise en œuvre/configuration | Principe de conformité RGPD (la garantie n'est pas automatique) | ✓ nuance ajoutée |
| Adobe : produit sous licence, aucune démo publique, étude via Experience League | experienceleague.adobe.com/en/docs/analytics + captures documentaires réelles | ✓ exact, aucun accès Adobe revendiqué |

## 5. Provenance des captures (synthèse)

- **GA4 — 4 captures (réalisation pratique)** : compte de démonstration officiel Google Merchandise Store, période 7–13 déc. 2026 visible dans l'interface (Accueil, Traffic acquisition, Pages and screens, Ecommerce purchases).
- **Matomo — 6 captures (réalisation pratique)** : démo publique demo.matomo.cloud, semaine au 8 déc. 2026 (Channel Types, Pages, Event Categories / Actions / Names, e-commerce).
- **Adobe — 8 captures (étude documentaire)** : pages officielles Adobe Experience League (Workspace overview, Composants, Segments, Preview dimensions, Date ranges, Annotations, Data Dictionary, métrique calculée), y compris les deux fichiers « Screenshot 2026-12-14 » classés Adobe d'après leur contenu réel.
- Traçabilité complète (nom original ↔ nom intégré) dans `EVIDENCE-REGISTER.md`.

## 6. Améliorations visuelles et motion design

- **Palette inchangée** (#FFFDF6, #F36B35, #FFC928, #202020, #FFF3DC, #F1EFE9) ; typographies conservées.
- **Transitions cinématiques par diapositive** (`data-anim`) : zoom éditorial, montée, balayage masqué, zoom doux, fondu en couches — 700–820 ms, déclenchées uniquement à l'activation.
- **Typographie** : balayage masqué des titres, montée masquée des lignes de couverture et du « MERCI », surlignage progressif des concepts de la question de recherche.
- **Captures** : révélation clip-path + zoom doux en cascade, légendes et numéros animés.
- **Tableau** : révélation ligne à ligne (9 lignes) ; **parcours** : flèches poussées dans le sens de lecture.
- **Logo** : entrées dédiées (couverture, clôture) + signature d'en-tête.
- **Refonte du système de révélation** (fill `backwards`) : les effets de survol fonctionnent désormais après l'animation — vérifié par computed style (translateY(-5px) actif au survol d'une carte de galerie).
- Implémentation 100 % CSS + Web Animations API (aucune dépendance externe, fonctionne hors-ligne) ; `prefers-reduced-motion` neutralise tout.

## 7. Tests (résultats réels)

Navigateur headless Chrome 158, fenêtre 1280×720, `file://` local :

- **12/12 diapositives visitées séquentiellement** : aucune erreur JavaScript, aucune image cassée (28 images référencées, toutes chargées).
- **Débordement vertical : 0/12** à l'état final (un artefact transitoire mesuré pendant l'animation d'entrée de la diapo 10 a été confirmé puis éliminé par compaction ciblée ≤ 760 px de hauteur).
- **Tableau 9 lignes** : ajusté pour rester entièrement visible sans défilement à 720p (vérifié par mesure : dernière ligne à 584 px < bas du conteneur, note en dessous à 596 px).
- **Lightbox** : ouverture par clic, compteur « n / N », navigation boutons + flèches clavier sans changer de diapositive, Échap — tous validés.
- **Survol** : transform de survol actif après animation (vérifié par computed style).
- **Logo** : rendu vérifié en couverture (~65 px), en-tête (26 px) et clôture, couleurs d'origine préservées.
- **Reduced-motion** : règle CSS globale implémentée (durées ~0, contenus affichés) ; **non émulée** dans l'environnement de test — à contrôler si besoin via DevTools › Rendering › Emulate CSS media feature.
- Non testé (honnêteté) : plein écran OS natif (requestFullscreen non déclenchable sans geste utilisateur en headless) et tactile/mobile physique.

## 8. Limites restantes (à communiquer au jury)

1. **Adobe Analytics** : aucune manipulation directe — produit sous licence ; toute la matière Adobe est documentaire et signalée comme telle.
2. **Comparabilité** : les données GA4 (Google Merchandise Store) et Matomo (démo publique) proviennent d'environnements différents — le scénario est commun, **pas les jeux de données** ; aucune comparaison chiffrée directe n'est présentée.
3. **Fonctions premium** : Funnels et rapports personnalisés Matomo n'ont pas été manipulés (extensions payantes) — mentionnés sur la base de la documentation officielle.
4. Les définitions éditeurs (Session/Visite, Users/Visiteurs uniques) rendent certaines métriques non comparables terme à terme.

---

## 9. Mise à jour v2.1 — consignes supplémentaires (14 décembre 2026)

### 9.1 Suppression des notes de présentation

Conformément à la consigne supplémentaire, **toutes les notes de présentation de l'ancienne version ont été supprimées** (contenu des 12 diapositives, panneau, bouton, raccourci `N`, styles, `js/presenter.js` supprimé) et **aucune nouvelle note n'a été créée**. Les diapositives, animations, transitions, images et liens hypertextes sont inchangés sur ce point.

### 9.2 Vérification des liens (exigence « aucun lien modifié »)

Diff automatique entre l'`index.html` du ZIP original fourni par le groupe et la version finale :

- **6 URL originales conservées à l'identique** : `support.google.com/analytics/answer/6367342` · `demo.matomo.cloud/` · `experienceleague.adobe.com/en/docs/analytics` · Google Fonts ×3 (preconnect + stylesheet).
- **0 lien modifié, 0 lien supprimé.** 13 liens complémentaires ajoutés (12 demandés + support.google.com/analytics/ déjà présent).
- Vérification des 12 URL complémentaires par requête curl (titres réels) : 9 validées ; `matomo.org/guide/reports/events/` et `…/analysis-workspace/components` renvoyaient « Page not found » → remplacées par les pages officielles équivalentes vérifiées (`matomo.org/guide/event-tracking/` — Event Tracking User Guide ; `…/analysis-workspace/components/analysis-workspace-components` — Components Overview) ; `…/components/metrics/success-metrics` (Adobe) renvoyait « Page not found » au moment du test — **conservée telle que fournie**, à confirmer par l'enseignante.

### 9.3 Conformité Sujet 7 après v2.1

Tous les points de la vérification §10 de la consigne sont satisfaits : trois plateformes découvertes et comparées, scénario commun précisé (fictif, environnements distincts), acquisition / engagement / conversion couverts sur les 9 critères, vocabulaire comparé avec la remarque d'indicativité, fonctionnalités spécifiques signalées, démonstration pratique réelle GA4 + Matomo (captures tracées) distincte de l'étude documentaire Adobe, aucune donnée inventée, aucune propriété payante revendiquée, Adobe jamais présenté comme manipulé, terminologie éditeur vérifiée, lisibilité testée à 1280×720 / 768×1024 / 375×667.
