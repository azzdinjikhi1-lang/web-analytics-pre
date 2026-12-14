# WEB ANALYTICS — GA4, Matomo & Adobe Analytics

Présentation académique **interactive plein écran** (12 diapositives) pour le Bachelor *Sciences des Données* — École Supérieure de Technologie de Kelâa des Sraghna, Université Cadi Ayyad.

> **Question de recherche** — « Comment les plateformes d'analyse Web présentent-elles les données d'audience, d'engagement et de conversion ? »

---

## 🚀 Lancer la présentation

**Option 1 — VS Code + Live Server (recommandée)**

1. Ouvrir le dossier `web-analytics-presentation/` dans VS Code.
2. Installer l'extension **Live Server** (ritwickdey.LiveServer).
3. Clic droit sur `index.html` → **Open with Live Server**.
4. La présentation s'ouvre sur `http://127.0.0.1:5500` — cliquer sur le bouton **Plein écran** (ou `F`).

**Option 2 — Ouverture directe**

Double-cliquer sur `index.html` : tout fonctionne aussi en local sans serveur (aucune dépendance de build). Les polices Google Fonts se chargent via Internet ; sans connexion, une police système de secours est utilisée.

> Les noms des étudiants et de l'enseignant·e sont **modifiables directement dans la diapositive 1** (zones pointillées orange — cliquer et taper ; sauvegarde automatique dans le navigateur).

---

## ⌨️ Commandes

| Touche / action | Effet |
|---|---|
| `→` / `Espace` / `PageDown` / glisser (tactile) | Diapositive suivante |
| `←` / `PageUp` | Diapositive précédente |
| `↑` / `↓` | Navigation verticale |
| `Home` / `End` | Première / dernière diapositive |
| `N` ou bouton **Notes** | Panneau des notes présentateur (script oral) |
| `F` ou bouton **Plein écran** | Mode plein écran |
| `Échap` | Fermer notes / aperçu |
| Clic sur une capture d'écran | Aperçu agrandi (lightbox) avec source |
| Clic sur les pastilles | Aller directement à une diapositive |
| Molette | Navigation (diapositives ajustées) |

Lien direct vers une diapositive : ajouter `#/5` à l'URL (ex. `index.html#/5` = diapositive 5).

---

## 🖼️ Contenu et honnêteté académique

Chaque capture d'écran porte une **mention de méthode** :

- **Réalisation pratique** (badge orange) — interface réelle manipulée par le groupe sur la démo publique officielle `demo.matomo.cloud` (14 déc. 2026).
- **Étude documentaire** (badge noir) — interface réelle illustrée dans la documentation officielle de l'éditeur (GA4 : Centre d'aide Google ; Adobe : Adobe Experience League), après **échec d'accès pratique** : la démo GA4 exige une connexion Google et Adobe Analytics est un produit sous licence sans démo publique. L'authentification n'a jamais été contournée.

Le détail complet (plateforme, rapport, fichier, URL source, méthode, ce que la capture démontre) figure dans **`EVIDENCE-REGISTER.md`**.

**Aucune statistique n'a été inventée** : les chiffres visibles dans les captures appartiennent aux données de démonstration des éditeurs.

### Pour compléter la réalisation pratique (optionnel)

Les étudiants disposant d'un **compte Google** peuvent explorer le compte de démonstration officiel du *Google Merchandise Store* :
https://support.google.com/analytics/answer/6367342 — puis remplacer les captures documentaires de GA4 (`assets/screenshots/ga4-*.png`) par leurs propres captures et mettre à jour le registre.

---

## 📁 Structure

```
web-analytics-presentation/
├── index.html                  # 12 diapositives plein écran
├── README.md
├── EVIDENCE-REGISTER.md        # registre des preuves (sources + méthodes)
├── assets/
│   ├── screenshots/            # 20 captures authentiques (7 Matomo, 8 GA4, 5 Adobe)
│   ├── icons/                  # favicon SVG
│   └── images/
├── css/
│   ├── style.css               # système de design (palette, composants)
│   ├── animations.css          # révélations + mouvements ambiants
│   └── responsive.css          # laptop / tablette / téléphone / projecteur
└── js/
    ├── navigation.js           # moteur de diapositives, clavier, pastilles, deep-link
    ├── animations.js           # orchestration des révélations
    ├── presenter.js            # notes présentateur (script oral complet)
    └── main.js                 # lightbox, plein écran, placeholders éditables
```

### Diapositives

1. **Couverture** — titre, question de recherche, institution, noms modifiables
2. **Introduction** — VISITEURS → INTERACTIONS → CONVERSIONS → DÉCISIONS
3. **Problématique & objectifs** — la question + 5 objectifs
4. **Scénario commun** — parcours e-commerce fictif + entonnoir Acquisition/Engagement/Conversion
5. **Google Analytics 4** — captures officielles, mesure événementielle, key events
6. **Matomo Analytics** — captures de la démo réelle, widgets, goals, RGPD
7. **Adobe Analytics** — Analysis Workspace (documentaire), segments, freeform
8. **Comparaison fonctionnelle** — tableau 8 fonctions × 3 plateformes
9. **Comparaison visuelle** — mêmes axes, vocabulaires différents
10. **Démonstration pratique** — manipulation Matomo réelle + transparence d'accès
11. **Résultats & limites** — points communs, différences, limites, conclusion
12. **Conclusion & références** — réponse à la question + MERCI POUR VOTRE ATTENTION

---

## 🎨 Identité visuelle

Palette stricte : blanc chaud `#FFFDF6` · orange `#F36B35` · jaune `#FFC928` · noir profond `#202020` · crème `#FFF3DC` · gris clair `#F1EFE9` · gris foncé `#66615B`.
Typographies : **Fraunces** (titres éditoriaux), **Space Grotesk** (texte), **JetBrains Mono** (étiquettes). Aucun framework, aucun build — HTML/CSS/JS natifs.

## ✅ Tests réalisés (14 déc. 2026)

- Navigation complète des 12 diapositives via boutons, clavier, pastilles et molette
- Chargement vérifié des 20 captures (aucune image cassée)
- Panneau notes, lightbox, plein écran, deep-link `#/n` testés
- Aucune erreur JavaScript en console
- Responsive vérifié à 1600×900, 1366×768 et 375×667 (aucun débordement horizontal)
