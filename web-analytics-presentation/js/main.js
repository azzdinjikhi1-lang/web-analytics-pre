/* ═══════════ MAIN — boot, lightbox, fullscreen, brand dot theme ═══════════ */
(function () {
  'use strict';

  /* ─────────── LIGHTBOX (screenshot viewer) ─────────── */
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbCap = document.getElementById('lightboxCap');
  const lbClose = document.getElementById('lightboxClose');

  function openLightbox(img) {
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
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  }
  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.shot img, .vcard__shot img').forEach((img) => {
    img.addEventListener('click', () => openLightbox(img));
    img.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(img); }
    });
  });
  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('ui-escape', closeLightbox);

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
