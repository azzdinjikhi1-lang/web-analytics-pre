# WEB ANALYTICS — GA4, Matomo & Adobe Analytics

Présentation académique **interactive plein écran** (12 diapositives) pour le Bachelor *Sciences des Données* — École Supérieure de Technologie de Kelâa des Sraghna, Université Cadi Ayyad.

> **Question de recherche** — « Comment les plateformes d'analyse Web présentent-elles les données d'audience, d'engagement et de conversion ? »

**Version 2.1** — audit académique complet, logo institutionnel officiel intégré (fichier fourni), membres du groupe nommés sur la page de garde, corrections scientifiques Sujet 7 (modèle événementiel GA4, conteneurs de segmentation Adobe, hébergement Matomo, remarque sur le vocabulaire, conclusion reformulée), références officielles en 3 catégories (16 liens, consultés le 14 décembre 2026), motion design premium. **Aucune note de présentation** (consigne : présentation finale propre, sans notes). Voir `CHANGELOG.md` et `AUDIT-REPORT.md`.

---

## 🚀 Lancer la présentation

**Option 1 — VS Code + Live Server (recommandée)**

1. Ouvrir le dossier `web-analytics-presentation/` dans VS Code.
2. Installer l'extension **Live Server** (ritwickdey.LiveServer).
3. Clic droit sur `index.html` → **Open with Live Server**.
4. La présentation s'ouvre sur `http://127.0.0.1:5500` — cliquer sur le bouton **Plein écran** (ou `F`).

**Option 2 — Ouverture directe**

Double-cliquer sur `index.html` : tout fonctionne aussi en local sans serveur (aucune dépendance de build, aucune dépendance JS externe). Les polices Google Fonts se chargent via Internet ; sans connexion, une police système de secours est utilisée.

> Le **nom de l'enseignant·e** reste modifiable directement dans la diapositive 1 (zone pointillée orange — cliquer et taper ; sauvegarde automatique dans le navigateur). Les **cinq membres du groupe** sont affichés sur la page de garde : CHTAIBI Ahmed · JIKHI Azeddine · EL MOADINE Soufiane · EL OUAHIDY Mohammed-elhabib · MAGACHE Abdelouahed.

---

## ⌨️ Commandes

| Touche / action | Effet |
|---|---|
| `→` / `Espace` / `PageDown` / glisser (tactile) | Diapositive suivante |
| `←` / `PageUp` | Diapositive précédente |
| `↑` / `↓` | Navigation verticale |
| `Home` / `End` | Première / dernière diapositive |
| `F` ou bouton **Plein écran** | Mode plein écran |
| `Échap` | Fermer l'aperçu |
| Clic sur une capture d'écran | Aperçu agrandi (lightbox) avec légende et source |
| `←` / `→` **dans la lightbox** | Capture précédente / suivante (compteur intégré) |
| Bouton ⛶ ou double-clic **dans la lightbox** | Plein écran de la capture |
| Clic sur les pastilles | Aller directement à une diapositive |
| Molette | Navigation (diapositives ajustées) |

Lien direct vers une diapositive : ajouter `#/5` à l'URL (ex. `index.html#/5` = diapositive 5).

---

## 🖼️ Contenu et honnêteté académique

Chaque capture d'écran porte une **mention de méthode** :

- **Réalisation pratique** (badge orange) — interface réelle manipulée par le groupe :
  - **GA4** via le **compte de démonstration officiel Google** (Google Merchandise Store, période 7–13 déc. 2026) — 4 captures.
  - **Matomo** via la **démo publique officielle** `demo.matomo.cloud` (semaine au 8 déc. 2026) — 6 captures.
- **Étude documentaire** (badge noir) — interface réelle illustrée dans la documentation officielle : **Adobe Analytics** est un produit sous licence sans démo publique → 8 captures issues d'**Adobe Experience League**. Aucune authentification n'a jamais été contournée.

Les 18 captures du groupe (vague 2, fichiers `assets/screenshots/user/`) sont tracées dans **`EVIDENCE-REGISTER.md`** (fichier original ↔ fichier intégré, rapport, méthode, ce que la capture démontre). Les captures de la première exploration (vague 1, `assets/screenshots/*.png`) restent archivées.

**Aucune statistique n'a été inventée** : les chiffres visibles dans les captures appartiennent aux données de démonstration des éditeurs. Les données GA4, Matomo et Adobe proviennent d'environnements différents : **elles ne sont pas comparables chiffre à chiffre** — seul le scénario est commun.

---

## 🏛️ Identité institutionnelle

Le **logo officiel** de l'École Supérieure de Technologie de Kelâa des Sraghna (Université Cadi Ayyad) est intégré tel que fourni (`assets/logos/logo-estk.jpg`, couleurs et proportions d'origine) :

- **Diapositive 1 (couverture)** — carte logo proéminente au-dessus des informations institutionnelles ;
- **En-tête** — signature discrète présente sur toutes les diapositives ;
- **Diapositive 12 (clôture)** — logo dans la composition finale « MERCI POUR VOTRE ATTENTION ».

---

## 🎬 Motion design (v2)

Transitions d'entrée **cinématiques par diapositive** (`data-anim`) : zoom éditorial (couverture, clôture), montée (introduction, scénario, démonstration), balayage masqué (problématique, tableau), zoom doux (plateformes), fondu en couches (comparaison visuelle, résultats) — 700–820 ms, une seule fois par activation.

- **Typographie** : titres révélés par balayage masqué, lignes de la couverture et du « MERCI » montées depuis un masque, concepts clés de la question surlignés progressivement.
- **Captures** : révélation clip-path gauche→droite + zoom doux, en cascade ; numéros de galerie en pop ressort.
- **Tableau** : 9 lignes révélées progressivement.
- **Parcours** : flèches poussées dans le sens de la lecture (diapos 2 et 4).
- **Système de révélation** en fill `backwards` : les effets de survol (élévation des cartes, zoom d'image) restent actifs après l'animation.
- `prefers-reduced-motion` : toutes les animations sont neutralisées (durées ~0, contenus affichés).
- Implémentation **100 % CSS + Web Animations API** — aucun framework d'animation externe, fonctionne hors-ligne.

---

## 📁 Structure

```
web-analytics-presentation/
├── index.html                  # 12 diapositives plein écran
├── README.md
├── CHANGELOG.md                # journal des modifications (v2 + v2.1)
├── AUDIT-REPORT.md             # rapport d'audit académique et technique
├── EVIDENCE-REGISTER.md        # registre des preuves (sources + méthodes)
├── assets/
│   ├── screenshots/            # captures vague 1 (archivées) + user/ (18 captures du groupe)
│   ├── logos/                  # logo officiel EST Kelâa des Sraghna (fichier fourni, tel quel)
│   ├── icons/                  # favicon SVG
│   └── images/
├── css/
│   ├── style.css               # système de design (palette, composants)
│   ├── animations.css          # révélations + motion design premium
│   └── responsive.css          # laptop / tablette / téléphone / projecteur
└── js/
    ├── navigation.js           # moteur de diapositives, clavier, pastilles, deep-link
    ├── animations.js           # orchestration des révélations
    └── main.js                 # lightbox + navigation d'images, plein écran, zone éditable
```

### Diapositives

1. **Couverture** — logo officiel fourni, titre, question de recherche, module + **les 5 membres du groupe** (CHTAIBI Ahmed, JIKHI Azeddine, EL MOADINE Soufiane, EL OUAHIDY Mohammed-elhabib, MAGACHE Abdelouahed), encadrant modifiable
2. **Introduction** — VISITEURS → INTERACTIONS → ANALYSE → DÉCISIONS
3. **Problématique & objectifs** — la question + 5 objectifs
4. **Scénario commun** — parcours e-commerce fictif + entonnoir Acquisition / Engagement / Conversion + précision sur les environnements de démonstration
5. **Google Analytics 4** — galerie 2×2 des captures du groupe (compte de démonstration officiel)
6. **Matomo Analytics** — galerie 3×2 (démo publique), On-Premise vs Cloud + confidentialité (configuration, consentement, conservation)
7. **Adobe Analytics** — galerie 4×2 (Experience League, étude documentaire), segments Visiteur / Visite / Hit
8. **Comparaison fonctionnelle** — tableau 9 fonctions × 3 plateformes (modèle événementiel GA4 détaillé, conteneurs de segmentation Adobe), révélé ligne à ligne
9. **Comparaison visuelle** — mêmes axes, vocabulaires différents + **remarque : équivalences indicatives et non strictes**
10. **Démonstration pratique** — preuves GA4 + Matomo, 4 étapes (Action / Rapport / Observation / Interprétation) + transparence d'accès
11. **Résultats & limites** — points communs, différences, limites, conclusion reformulée Sujet 7
12. **Conclusion & références** — réponse à la question + **16 références officielles en 3 catégories (GA4 / Matomo / Adobe), consultées le 14 décembre 2026** + MERCI POUR VOTRE ATTENTION

---

## 🎨 Identité visuelle

Palette stricte : blanc chaud `#FFFDF6` · orange `#F36B35` · jaune `#FFC928` · noir profond `#202020` · crème `#FFF3DC` · gris clair `#F1EFE9` · gris foncé `#66615B`.
Typographies : **Fraunces** (titres éditoriaux), **Space Grotesk** (texte), **JetBrains Mono** (étiquettes). Aucun framework, aucun build — HTML/CSS/JS natifs.

## ✅ Tests réalisés (14 déc. 2026, Chrome 158 headless — 1280×720, 768×1024, 375×667)

- Navigation complète des 12 diapositives via boutons, clavier, pastilles, molette et deep-link `#/n`
- Chargement vérifié de toutes les captures (aucune cassée)
- Aucun débordement vertical à 1280×720 sur les 12 diapositives (tableau 9 lignes et grille de références vérifiés par mesure) ; tablette 768×1024 vérifiée ; à 375×667 la diapositive 12 devient déroulante (références complètes conservées)
- **Liens : les 6 URL de la version originale sont conservées à l'identique** (diff automatique original ↔ final : 0 modifié, 0 supprimé, 13 liens complémentaires ajoutés) ; 3 des URL fournies en complément renvoyaient « Page not found » → 2 remplacées par la page officielle équivalente vérifiée, 1 conservée telle quelle (voir AUDIT-REPORT §9)
- Lightbox : ouverture, compteur, navigation ←/→ entre captures, Échap testés
- Effets de survol vérifiés après animation (système fill `backwards`)
- Aucune erreur JavaScript en console sur l'ensemble du parcours ; système de notes supprimé sans erreur (aucune référence restante)
- `prefers-reduced-motion` : neutralisation implémentée (règle CSS globale) ; non émulée dans le navigateur de test — à vérifier si besoin dans les DevTools (Rendering › Emulate CSS media)
