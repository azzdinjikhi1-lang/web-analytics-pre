/* ═══════════ PRESENTER — notes panel (oral script, vocabulary, transitions) ═══════════ */
(function () {
  'use strict';

  /* Notes are ONLY visible via the Notes panel (button or N key) —
     they never appear on the audience-facing slides. */
  const NOTES = {
    s01: {
      title: 'Couverture',
      oral: [
        'Saluer le jury et se présenter : « Nous allons vous présenter notre travail de Bachelor Sciences des Données sur les plateformes d\u2019analyse Web. »',
        'Lire lentement la question de recherche — c\u2019est le fil rouge de toute la présentation.',
        'Préciser le cadre : un scénario e-commerce unique, trois plateformes comparées.'
      ],
      vocab: ['Web analytics = mesure des comportements en ligne', 'Audience / Engagement / Conversion : les trois axes de l\u2019étude'],
      shot: 'Aucune capture ici — la couverture est typographique.',
      transition: 'Commençons par l\u2019essentiel : à quoi sert l\u2019analyse Web ?'
    },
    s02: {
      title: 'Introduction',
      oral: [
        'Expliquer la chaîne de valeur : chaque visiteur laisse des traces (clics, pages vues), ces traces deviennent des indicateurs, les indicateurs soutiennent des décisions marketing.',
        'Insister : les trois cartes A / B / C correspondent exactement aux trois axes de la question de recherche.'
      ],
      vocab: ['Trace numérique', 'Indicateur (KPI)', 'Entonnoir de conversion'],
      shot: 'Diagramme conceptuel VISITEURS → INTERACTIONS → CONVERSIONS → DÉCISIONS (création propre, aucune donnée).',
      transition: 'Cette chaîne nous amène directement à notre problématique.'
    },
    s03: {
      title: 'Problématique & Objectifs',
      oral: [
        'Relire la question de recherche à voix haute — c\u2019est la diapositive de référence.',
        'Présenter les 5 objectifs dans l\u2019ordre : découvrir, comparer, explorer l\u2019audience et l\u2019engagement, comprendre les conversions, tirer avantages et limites.',
        'Souligner la contrainte méthodologique : UN scénario commun pour une comparaison fidèle.'
      ],
      vocab: ['Problématique', 'Périmètre de comparaison', 'Critères : audience, engagement, conversion'],
      shot: 'Aucune capture — diapositive éditoriale.',
      transition: 'Pour comparer trois outils, il faut leur donner le même problème à résoudre : voici notre scénario.'
    },
    s04: {
      title: 'Scénario commun',
      oral: [
        'Dérouler le parcours : recherche Google → visite → consultation produit → ajout au panier → achat.',
        'Montrer comment le parcours se traduit en 3 dimensions d\u2019analyse : acquisition (d\u2019où vient le trafic), engagement (ce que fait le visiteur), conversion (l\u2019achat finalisé).',
        'Être clair : le scénario est FICTIF, il structure la comparaison ; aucune donnée mesurée du groupe n\u2019est présentée ici.'
      ],
      vocab: ['Parcours client', 'Entonnoir (funnel)', 'Dimension d\u2019analyse'],
      shot: 'Diagramme de parcours + entonnoir (création propre).',
      transition: 'Appliquons ce scénario à la première plateforme : Google Analytics 4.'
    },
    s05: {
      title: 'Google Analytics 4',
      oral: [
        'Positionner GA4 : le standard du marché, pensé autour de l\u2019événement — chaque interaction (page_view, click, purchase) est un événement avec des paramètres.',
        'Annoncer la nouveauté : le compte de démonstration officiel Google (Google Merchandise Store) nous a donné un accès direct à une interface GA4 réelle — période 7–13 déc. 2026.',
        'Dérouler la galerie : Accueil (27 K utilisateurs actifs, sessions, key events), Traffic acquisition (sessions par groupe de canaux), Pages and screens (vues par page), Ecommerce purchases (produits et revenu).',
        'Expliquer les key events : n\u2019importe quel événement peut être marqué « clé » et devenir une conversion.'
      ],
      vocab: ['Événement (event)', 'Paramètre d\u2019événement', 'Key event = conversion', 'Dimension « session default channel group »', 'Data stream (flux de données)'],
      shot: 'Galerie de 4 captures RÉALISÉES PAR LE GROUPE dans le compte de démonstration officiel GA4 — Google Merchandise Store (réalisation pratique, période 7–13 déc. 2026). Cliquez pour agrandir, flèches ←/→ pour naviguer.',
      transition: 'Passons à l\u2019alternative open source que nous avons pu manipuler directement : Matomo.'
    },
    s06: {
      title: 'Matomo Analytics',
      oral: [
        'Positionner Matomo : plateforme open source, auto-hébergeable — la donnée appartient à l\u2019organisation, argument RGPD fort.',
        'Dérouler la galerie de 6 captures : Acquisition › Channel Types (moteurs, sites, direct, campagnes), Comportement › Pages, puis les 3 rapports d\u2019événements (catégories, actions, noms) et l\u2019e-commerce.',
        'Commenter l\u2019e-commerce : évolution sur la période, taux de conversion (7,45 %), revenu (~25 949 $) et objectif commande — chaque chiffre est lisible dans la capture agrandie.',
        'Souligner le vocabulaire : Matomo dit « Visite » là où GA4 dit « Session ».'
      ],
      vocab: ['Visite (vs Session)', 'Widget', 'Goal', 'E-commerce : addOrder, panier abandonné', 'Auto-hébergement'],
      shot: 'Galerie de 6 captures RÉALISÉES PAR LE GROUPE sur la démo publique officielle demo.matomo.cloud (réalisation pratique, semaine au 8 déc. 2026) : Channel Types, Pages, Event Categories / Actions / Names, e-commerce.',
      transition: 'Troisième plateforme : Adobe Analytics, l\u2019outil des grandes organisations.'
    },
    s07: {
      title: 'Adobe Analytics',
      oral: [
        'Positionner Adobe Analytics : réservé aux clients licenciés (Experience Cloud), orienté grandes entreprises.',
        'Dérouler la galerie de 8 captures documentaires : vue d\u2019ensemble de l\u2019interface Workspace, panneau Composants, types de segments, aperçu des dimensions, périodes (date ranges), annotations, dictionnaire de données, métrique calculée.',
        'Insister sur la logique : tout se construit à la main dans le canevas — composants glissés-déposés dans des tables Freeform et visualisations.',
        'Expliquer eVars/props : variables de conversion à persistance réglable / variables de trafic — une granularité que GA4 et Matomo n\u2019exposent pas ainsi.'
      ],
      vocab: ['Analysis Workspace', 'Freeform table', 'eVar / prop', 'Success event', 'Segment (conteneurs Visiteur / Visite / Hit)'],
      shot: 'Galerie de 8 captures issues d\u2019Adobe Experience League (étude documentaire — produit sous licence, aucune démo publique) : interfaces réelles, données de démonstration Adobe.',
      transition: 'Trois plateformes, trois philosophies — mettons-les maintenant face à face.'
    },
    s08: {
      title: 'Comparaison fonctionnelle',
      oral: [
        'Ne PAS lire le tableau ligne à ligne : choisir 3 lignes fortes — Collecte (cloud Google / chez vous / Experience Cloud), Conversions (key events / goals / success events), Rapports (pré-configurés / widgets / tout à construire).',
        'Conclure la ligne « Exploration » : GA4 encadre, Matomo simplifie, Adobe libère.',
        'Mentionner que la terminologie est celle des éditeurs, issue de leurs documentations officielles.'
      ],
      vocab: ['Terminologie éditeur', 'Attribution', 'Portée (scope) : événement / visite / utilisateur'],
      shot: 'Tableau de synthèse du groupe — aucune capture.',
      transition: 'Le tableau compare les fonctions ; voyons comment chaque outil PRÉSENTE visuellement le même scénario.'
    },
    s09: {
      title: 'Comparaison visuelle',
      oral: [
        'Pour chaque carte : montrer comment le même axe (acquisition, engagement, conversion) change de nom et de forme selon l\u2019outil.',
        'Bandeau « Même idée, autre mot » : Session ≈ Visite ≈ Visit ; User ≈ Unique Visitor ; Key event ≈ Goal ≈ Success event.',
        'Insister : les concepts convergent, les vocabulaires et les interfaces divergent — c\u2019est le cœur de notre question de recherche.'
      ],
      vocab: ['Mapping de vocabulaire', 'Channel group / All Channels / Marketing Channel'],
      shot: 'Une capture représentative par plateforme : GA4 Traffic acquisition (compte de démonstration officiel — pratique), Matomo Channel Types (démo publique — pratique), Adobe Analysis Workspace (Experience League — documentaire).',
      transition: 'Voyons maintenant concrètement ce que le groupe a manipulé.'
    },
    s10: {
      title: 'Démonstration pratique',
      oral: [
        'Décrire les deux manipulations réelles : demo.matomo.cloud (Acquisition › Channel Types, Comportement › Pages, Événements, E-commerce — semaine au 8 déc. 2026) et le compte de démonstration officiel GA4 (Accueil, Traffic acquisition, Ecommerce purchases — 7–13 déc. 2026).',
        'Observation : canaux (Search Engines, Websites, Direct Entry, Campaigns) avec visites et taux de rebond ; événements détaillés en catégories / actions / noms ; produits e-commerce avec revenu.',
        'Takeaway : la logique menus + widgets de Matomo et les rapports cadrés de GA4 rendent la lecture immédiate ; à contraster avec Adobe où tout se construit à la main.',
        'Transparence : GA4 et Matomo explorés en direct (réalisation pratique) ; Adobe sans démo publique — étude documentaire.'
      ],
      vocab: ['Réalisation pratique vs Étude documentaire', 'Période d\u2019analyse', 'Taux de rebond (bounce rate)'],
      shot: 'Preuves de la manipulation : Channel Types + e-commerce Matomo (captures du groupe). Les galeries des diapositives 5 et 6 contiennent les 10 autres captures pratiques.',
      transition: 'Ce mélange pratique / documentaire structure nos résultats et leurs limites.'
    },
    s11: {
      title: 'Résultats & Limites',
      oral: [
        'Points communs : les trois couvrent audience, engagement, conversion avec balise + événements + segments.',
        'Différences : philosophie d\u2019interface (rapports cadrés / widgets / atelier libre) et possession des données.',
        'Limites : Adobe sans démo publique (documentation uniquement) ; deux plateformes explorées en pratique — GA4 via le compte de démonstration officiel, Matomo via la démo publique ; définitions non identiques (Session ≠ Visite) — une même métrique n\u2019est pas toujours comparable.',
        'Conclusion comparative : la présentation des mêmes données change selon l\u2019outil.'
      ],
      vocab: ['Vocabulaire éditeur', 'Périmètre de mesure', 'Comparabilité des métriques'],
      shot: 'Grille de synthèse du groupe — aucune capture.',
      transition: 'Concluons en répondant à la question de recherche.'
    },
    s12: {
      title: 'Conclusion & Références',
      oral: [
        'Répondre à la question : les trois plateformes présentent les mêmes données d\u2019audience, d\u2019engagement et de conversion, mais avec trois langages — le cadre guidé de GA4, la possession et la simplicité de Matomo, la liberté d\u2019atelier d\u2019Adobe.',
        'Retenir : scénario commun obligatoire pour comparer ; vérifier la définition d\u2019une métrique avant de comparer un chiffre ; la documentation officielle est une source fiable si elle est signalée comme telle.',
        'Citer les références officielles, remercier le jury et ouvrir les questions.'
      ],
      vocab: ['Synthèse comparative', 'Souveraineté des données'],
      shot: 'Diapositive de clôture — liens cliquables vers les sources officielles.',
      transition: 'Merci — nous sommes à votre disposition pour vos questions.'
    }
  };

  const panel = document.getElementById('notesPanel');
  const toggleBtn = document.getElementById('notesToggle');
  const closeBtn = document.getElementById('notesClose');
  const notesSlide = document.getElementById('notesSlide');
  const notesContent = document.getElementById('notesContent');

  function esc(s) { const d = document.createElement('div'); d.textContent = s; return d.innerHTML; }

  function render(slideId) {
    const n = NOTES[slideId];
    if (!n) { notesContent.innerHTML = '<p>Aucune note pour cette diapositive.</p>'; return; }
    notesSlide.textContent = n.title.toUpperCase() + ' — notes';
    notesContent.innerHTML =
      '<h4>À expliquer à l\u2019oral</h4><ul>' + n.oral.map((o) => '<li>' + esc(o) + '</li>').join('') + '</ul>' +
      '<h4>Vocabulaire technique</h4><ul>' + n.vocab.map((v) => '<li>' + esc(v) + '</li>').join('') + '</ul>' +
      '<h4>La capture d\u2019écran</h4><p>' + esc(n.shot) + '</p>' +
      '<h4>Transition</h4><p>' + esc(n.transition) + '</p>';
  }

  function open() {
    panel.classList.add('is-open');
    panel.setAttribute('aria-hidden', 'false');
    toggleBtn.setAttribute('aria-pressed', 'true');
    const active = document.querySelector('.slide.is-active');
    if (active) render(active.id);
  }
  function close() {
    panel.classList.remove('is-open');
    panel.setAttribute('aria-hidden', 'true');
    toggleBtn.setAttribute('aria-pressed', 'false');
  }
  function toggle() { panel.classList.contains('is-open') ? close() : open(); }

  toggleBtn.addEventListener('click', toggle);
  closeBtn.addEventListener('click', close);
  document.addEventListener('toggle-notes', toggle);
  document.addEventListener('ui-escape', () => {
    if (panel.classList.contains('is-open')) close();
  });
  document.addEventListener('slidechange', (e) => {
    if (panel.classList.contains('is-open')) render(e.detail.slide.id);
  });
})();
