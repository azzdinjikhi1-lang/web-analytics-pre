/* ═══════════ MAIN — boot, lightbox, fullscreen, brand dot theme ═══════════ */
(function () {
  'use strict';

  /* ─────────── LIGHTBOX (screenshot viewer + gallery navigation) ─────────── */
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbCap = document.getElementById('lightboxCap');
  const lbClose = document.getElementById('lightboxClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');
  const lbCount = document.getElementById('lbCount');
  const lbFull = document.getElementById('lbFull');

  let lbList = [];
  let lbIndex = 0;

  function lbRender() {
    const img = lbList[lbIndex];
    if (!img) return;
    const figure = img.closest('figure') || img.closest('.vcard__shot');
    const captionEl = figure ? figure.querySelector('figcaption') : null;
    const source = figure ? (figure.dataset.source || '') : '';
    const alt = img.alt || '';

    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = alt;
    const capTitle = captionEl ? captionEl.innerHTML : '';
    lbCap.innerHTML = capTitle +
      (source ? '<br><span style="opacity:.75">Source&nbsp;: ' + source + '</span>' : '') +
      (alt && !capTitle ? '<br>' + alt : '');
    lbCount.textContent = (lbIndex + 1) + ' / ' + lbList.length;
    lbImg.classList.remove('lb-swap');
    void lbImg.offsetWidth;
    lbImg.classList.add('lb-swap');
  }

  function lbGo(step) {
    if (!lbList.length) return;
    lbIndex = (lbIndex + step + lbList.length) % lbList.length;
    lbRender();
  }

  function openLightbox(img) {
    const slide = img.closest('.slide');
    lbList = Array.from((slide || document).querySelectorAll('.shot img, .gcell img, .vcard__shot img'));
    lbIndex = Math.max(0, lbList.indexOf(img));
    lbRender();
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  }
  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  }

  document.querySelectorAll('.shot img, .gcell img, .vcard__shot img').forEach((img) => {
    img.addEventListener('click', () => openLightbox(img));
    img.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(img); }
    });
  });
  lbClose.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', () => lbGo(-1));
  lbNext.addEventListener('click', () => lbGo(1));
  lbImg.addEventListener('dblclick', () => lbFull.click());
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('ui-escape', closeLightbox);

  /* Lightbox ouvert : les flèches naviguent entre les captures (phase de
     capture → la navigation du deck ne change pas de diapositive) */
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    const k = e.key;
    if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'PageDown' || k === ' ' || k === 'Spacebar') {
      e.preventDefault(); e.stopPropagation(); lbGo(1);
    } else if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 'PageUp') {
      e.preventDefault(); e.stopPropagation(); lbGo(-1);
    } else if (k === 'Home') {
      e.preventDefault(); e.stopPropagation(); lbIndex = 0; lbRender();
    } else if (k === 'End') {
      e.preventDefault(); e.stopPropagation(); lbIndex = lbList.length - 1; lbRender();
    }
  }, true);

  /* Plein écran de la capture ouverte (bouton ou double-clic sur l'image) */
  lbFull.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      (lightbox.requestFullscreen || function () {}).
        call(lightbox).catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  });

  /* ─────────── FULLSCREEN ─────────── */
  const fsBtn = document.getElementById('fullscreenToggle');
  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      (document.documentElement.requestFullscreen || function () {}).
        call(document.documentElement).catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }
  fsBtn.addEventListener('click', toggleFullscreen);
  document.addEventListener('toggle-fullscreen', toggleFullscreen);
  document.addEventListener('fullscreenchange', () => {
    fsBtn.setAttribute('aria-pressed', document.fullscreenElement ? 'true' : 'false');
  });

  /* ─────────── editable placeholder memory (localStorage) ─────────── */
  document.querySelectorAll('.editable').forEach((el, i) => {
    const key = 'wapres-name-' + i;
    const saved = window.localStorage.getItem(key);
    if (saved) el.textContent = saved;
    el.addEventListener('blur', () => window.localStorage.setItem(key, el.textContent.trim()));
  });

  /* ─────────── dark-slide chrome contrast ─────────── */
  const style = document.createElement('style');
  style.textContent =
    '.on-dark.chrome--top .toolbtn{background:rgba(32,32,32,.7);color:#FFFDF6;border-color:rgba(255,253,246,.25)}' +
    '.on-dark.chrome--top .toolbtn:hover{background:#FFC928;color:#202020;border-color:#FFC928}' +
    '.on-dark.chrome--top .chrome__brandtext{color:rgba(255,253,246,.7)}' +
    '.on-dark.chrome--bottom .chrome__counter{color:rgba(255,253,246,.7)}' +
    '.on-dark .dot{background:rgba(255,253,246,.28)}' +
    '.on-dark .dot:hover{background:#FFC928}' +
    '.on-dark .dot.is-active{background:#FFC928}' +
    '.on-dark .navbtn{background:#FFFDF6;color:#202020}' +
    '.on-dark .navbtn--next{background:#F36B35;color:#FFFDF6}';
  document.head.appendChild(style);
})();
