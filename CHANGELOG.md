# CHANGELOG — v2 (14 décembre 2026)

Audit académique complet + logo institutionnel + motion design premium. **Aucune nouvelle présentation créée** — toutes les modifications portent sur le projet existant. Sauvegarde préalable du projet v1 effectuée.

## Contenu académique

- **Diapo 2** : chaîne corrigée en VISITEURS → INTERACTIONS → **ANALYSE** → DÉCISIONS (libellé et sous-texte de l'étape 3).
- **Diapo 8** : ajout de la ligne « Organisation des données » (propriété+flux / installation+idSite / suites de rapports) ; titre « Huit fonctions » → « **Neuf fonctions**, trois philosophies » ; cellule GA4 « Objectifs & conversions » précisée (événements sélectionnés + comptage configurable) ; cellule Matomo « Exploration » corrigée (Funnels & rapports personnalisés = extensions **premium**) ; note de bas de tableau : Cloud/On-Premise et GA4 n'offrent pas les mêmes fonctions à conditions identiques ; compaction typographique du tableau pour tout afficher à 720p.
- **Diapo 5** : chip « Key events » reformulé (événements sélectionnés, pas tous les événements).
- **Diapo 6** : lede corrigé (On-Premise vs Cloud) ; chip « Propriété des données » reformulé (RGPD = configuration + contexte).
- **Diapo 10** : capture GA4 « Traffic acquisition » ajoutée comme preuve (remplace la 2ᵉ capture Matomo, toujours visible en diapo 6) ; étapes restructurées en **Action réalisée / Rapport consulté / Observation / Interprétation**.
- **Diapo 11** : « e-commerce & RGPD natifs » → « e-commerce intégré & données auto-hébergeables ».
- **Diapo 12** : 2 références officielles ajoutées (Centre d'aide GA4 · documentation Matomo) → 5 au total.
- **Couverture** : cellule « Module — Analyse de données Web » ajoutée (grille 4 → 5 colonnes, responsive).
- **Notes présentateur** (12/12) : mises en cohérence — comptage des key events, nuance RGPD/Cloud, ligne Organisation, preuves GA4+Matomo, 5 références.

## Logo institutionnel

- `assets/logos/logo-estk.jpg` (fourni) utilisé **sans recolorisation ni déformation** :
  - couverture : carte logo proéminente (hauteur ~65 px) au-dessus des informations institutionnelles ;
  - en-tête : signature discrète (26 px) sur toutes les diapositives ;
  - diapo 12 : logo dans la composition « MERCI ».

## Motion design (css/animations.css + JS)

- **Transitions d'entrée par diapositive** via `data-anim` : `coverZoom` (1, 12), `slideUp` (2, 4, 10), `maskWipe` (3, 8), `zoomSoft` (5–7), `layeredFade` (9, 11) — 700–820 ms.
- **Titres** : balayage masqué gauche→droite (`titleWipe`) ; lignes de la couverture et du « MERCI » montées depuis un masque (`lineRise`) ; surlignage progressif des concepts (`hlight`).
- **Captures** : révélation `imgReveal` (clip-path + zoom doux) en cascade sur galeries, démo et cartes de comparaison ; numéros de galerie en pop ressort.
- **Diapo 8** : révélation ligne à ligne (`rowIn`, délais échelonnés via `--i`).
- **Diapos 2/4** : flèches de parcours animées (`nudgeX`) ; **diapo 10** : pop chronologique des numéros d'étapes ; **diapo 9** : pop en cascade des pastilles de vocabulaire.
- **Logo** : entrées dédiées (`logoIn`, `popIn`).
- **Refonte du système `.r`** : fill `forwards` + base `opacity:0` remplacés par fill `backwards` → les transformations de survol (élévation de cartes, zoom d'image) fonctionnent après l'animation ; sortie de diapositive plus propre (les contenus restent visibles pendant le fondu du conteneur).
- `js/navigation.js` : verrous de transition ajustés (620 ms / 740 ms) pour accommoder les transitions cinématiques sans casser la réactivité.
- `js/animations.js` : le re-déclenchement Safari s'étend aux images de galerie.
- `prefers-reduced-motion` : toutes les nouvelles animations héritent de la neutralisation globale existante.
- Choix technique : **aucune dépendance GSAP externe** — les timelines sont réalisées en CSS + Web Animations API pour garantir un fonctionnement 100 % hors-ligne.

## Documentation

- `README.md` réécrit (v2 : structure, commandes lightbox, honnêteté académique mise à jour — GA4 désormais « réalisation pratique », logo, motion design, tests).
- `EVIDENCE-REGISTER.md` : §4.4 mis à jour (usage des captures + logo + nuances académiques).
- `AUDIT-REPORT.md` créé (matrice de conformité 17 critères, vérifications documentaires, tests).
- `CHANGELOG.md` créé (ce fichier).

## Fichiers modifiés

`index.html` · `css/style.css` · `css/animations.css` · `css/responsive.css` · `js/navigation.js` · `js/animations.js` · `js/presenter.js` · `README.md` · `EVIDENCE-REGISTER.md` · **nouveaux** : `AUDIT-REPORT.md`, `CHANGELOG.md`, `assets/logos/logo-estk.jpg`.

## Corrections d'affichage liées aux ajouts

- Tableau 9 lignes : compaction (police, paddings, titre) — entièrement visible à 1280×720 sans défilement.
- Diapo 10 : compaction ≤ 760 px de hauteur (4 étapes + encadré sans débordement).
- Grille des meta de couverture : 5 → 3 → 2 → 1 colonnes selon la largeur.

---

# v2.1 — Suppression des notes + corrections Sujet 7 (14 décembre 2026)

Appliquée sur la base du ZIP fourni par le groupe (`web-analytics-presentation (3).zip` = version v1 conservée comme référence des liens originaux) et de la consigne supplémentaire.

## Suppression des notes de présentation (consigne prioritaire)

- **Toutes les anciennes notes ont été supprimées** : contenu `NOTES` (12 diapositives), panneau latéral, bouton « Notes » de l'en-tête, raccourci clavier `N`, feuilles de style `.notes`, fichier `js/presenter.js` supprimé.
- Aucune nouvelle note n'a été créée — la présentation est livrée **propre, sans notes**.
- Les autres interactions sont intactes : lightbox (compteur, ←/→, plein écran), plein écran, pastilles, deep-links, zones éditable, animations et transitions.

## Membres du groupe (diapo 1)

- Bandeau « Réalisé par » ajouté avec les cinq noms **exactement** tels que fournis : CHTAIBI Ahmed · JIKHI Azeddine · EL MOADINE Soufiane · EL OUAHIDY Mohammed-elhabib · MAGACHE Abdelouahed.
- La cellule « Réalisé par » à placeholders a été retirée de la grille ; « Encadré par » reste modifiable en place.

## Logo officiel

- `assets/logos/logo-estk.jpg` remplacé par **le fichier fourni dans cette mission** (même identité officielle EST Kelâa des Sraghna / Université Cadi Ayyad, utilisé tel quel : aucun recoloriage, aucune déformation). Toujours intégré : couverture + en-tête + clôture.

## Corrections scientifiques Sujet 7

- **Diapo 4** : précision ajoutée sous le scénario — scénario fictif de structuration ; résultats issus des environnements de démonstration ou réellement accessibles ; les données des trois plateformes ne représentent pas nécessairement le même site ni la même période.
- **Diapo 6** : lede remplacé par la formulation demandée (« …auto-hébergement (On-Premise) ou une solution Cloud… contrôle adapté sur les données et leur confidentialité ») ; encadré confidentialité : dépend de la configuration, des paramètres de protection des données, du consentement et des règles de conservation (RGPD jamais présenté comme automatique).
- **Diapo 8 (cellule GA4 « Suivi des événements »)** : remplacée par « Modèle basé sur les événements : événements collectés automatiquement, événements de mesure améliorée et événements personnalisés selon la configuration » ; la précision Key events (événements sélectionnés, comptage configurable) est maintenue dans la ligne « Objectifs & conversions ».
- **Diapo 8 (cellule Adobe « Segmentation »)** : conteneurs **Visiteur / Visite / Hit** + conditions et séquences du Segment Builder ; même précision sur la puce « Segments » de la diapo 7.
- **Diapo 9** : remarque ajoutée sous le tableau de vocabulaire — « Attention : ces termes désignent des notions proches, mais leurs définitions, règles de calcul et périmètres de mesure peuvent différer… équivalences indicatives et non strictes » + les rapports d'acquisition et classifications de canaux peuvent différer.
- **Diapo 11** : conclusion remplacée par la formulation demandée (« Les trois plateformes permettent d'analyser l'audience, l'engagement et les conversions… Cependant, leurs méthodes de collecte et leurs modèles de données présentent des différences »), structure et style conservés.

## Diapo 12 — références

- Les **5 liens existants** de la version affichée (dont les 3 liens d'origine du projet) sont conservés **à l'identique** — diff automatique original ↔ final : 0 modifié, 0 supprimé.
- Références complémentaires ajoutées et organisées en **3 catégories** (GA4 / Matomo / Adobe Analytics) avec la mention « Sources consultées le 14 décembre 2026 » :
  - GA4 : 9322688 (événements), 13128484 (key events), 12923437 (Traffic acquisition) ;
  - Matomo : guide/reports/, guide/reports/goals/, guide/reports/ecommerce/ ;
  - Adobe : analysis-workspace/home, composants, seg-build, success-metrics (URL fournie).
- Vérification curl des titres : 2 URL fournies renvoyaient « Page not found » → remplacées par la page officielle équivalente vérifiée (`matomo.org/guide/event-tracking/` = Event Tracking User Guide ; `…/analysis-workspace/components/analysis-workspace-components` = Components Overview). L'URL Adobe `components/metrics/success-metrics` est conservée telle quelle (fournie ; « Page not found » au moment du test — voir AUDIT-REPORT §9).

## Affichage

- Tableau diapo 8 : compacté pour absorber la cellule GA4 étendue sans défilement (1280×720).
- Diapo 12 : grille de références 3 colonnes (desktop), 2 colonnes (≤ 1180 px), diapositive déroulante ≤ 640 px (références complètes conservées, rien de coupé).
- Diapo 1 : bandeau équipe responsive (séparateurs orange), grille meta ramenée à 4 cellules.

## Fichiers modifiés (v2.1)

`index.html` · `css/style.css` · `css/responsive.css` · `js/navigation.js` · `README.md` · **supprimé** : `js/presenter.js` · remplacé : `assets/logos/logo-estk.jpg` (fichier fourni).
