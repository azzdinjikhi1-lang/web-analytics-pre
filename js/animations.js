/* ═══════════ ANIMATIONS — reveal orchestration & ambient helpers ═══════════ */
(function () {
  'use strict';

  /* Slide activation (and reveal animations) are handled by CSS classes
     toggled in navigation.js — .is-active triggers the .r keyframes with
     per-element --d delays. This module adds the extra layer:
     1. re-triggering safety (Safari bfcache / tab restore),
     2. animated progress bar shimmer on slide change,
     3. kicker underline sweep. */

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  document.addEventListener('slidechange', (e) => {
    if (reduced.matches) return;
    const slide = e.detail.slide;

    /* Safari sometimes skips CSS animations on class re-add — force reflow */
    slide.querySelectorAll('.r, .r-deco, .gimg img, .shot img, .vcard__shot img').forEach((el) => {
      el.style.animation = 'none';
      void el.offsetHeight;
      el.style.animation = '';
    });

    /* Subtle title emphasis: sweep the kicker underline */
    slide.querySelectorAll('.kicker').forEach((k) => {
      k.animate(
        [{ transform: 'translateX(-8px)', opacity: .4 }, { transform: 'translateX(0)', opacity: 1 }],
        { duration: 600, easing: 'cubic-bezier(.22,.7,.3,1)', fill: 'both' }
      );
    });

    /* Screenshot cards: gentle settle-in is CSS; add parallax-free shine */
    slide.querySelectorAll('.shot img, .gcell img').forEach((img) => {
      img.animate(
        [{ filter: 'saturate(.7) contrast(.95)' }, { filter: 'saturate(1) contrast(1)' }],
        { duration: 1100, easing: 'ease-out', fill: 'both', delay: 250 }
      );
    });
  });

  /* First paint: hint the user about keyboard navigation */
  window.addEventListener('load', () => {
    const hint = document.getElementById('kbdHint');
    if (!hint || reduced.matches) return;
    window.setTimeout(() => hint.classList.add('is-visible'), 1200);
    window.setTimeout(() => hint.classList.remove('is-visible'), 7200);
  });
})();
