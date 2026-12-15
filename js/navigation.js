/* ═══════════ NAVIGATION — slide engine, keyboard, progress, dots ═══════════ */
(function () {
  'use strict';

  const deck = document.getElementById('deck');
  const slides = Array.from(deck.querySelectorAll('.slide'));
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const dotsWrap = document.getElementById('dots');
  const progressBar = document.getElementById('progressBar');
  const slideNow = document.getElementById('slideNow');
  const slideTotal = document.getElementById('slideTotal');
  const bottomChrome = document.querySelector('.chrome--bottom');

  let current = 0;
  let isAnimating = false;

  slideTotal.textContent = String(slides.length).padStart(2, '0');

  /* Build clickable dot indicators */
  slides.forEach((slide, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'dot' + (i === 0 ? ' is-active' : '');
    dot.setAttribute('aria-label', 'Aller à la diapositive ' + (i + 1) + ' — ' + (slide.dataset.title || ''));
    dot.dataset.index = String(i);
    dot.addEventListener('click', () => go(i));
    dotsWrap.appendChild(dot);
  });

  const dots = Array.from(dotsWrap.children);

  function pad(n) { return String(n + 1).padStart(2, '0'); }

  function go(target) {
    if (target < 0 || target >= slides.length || target === current || isAnimating) return;
    isAnimating = true;

    const oldSlide = slides[current];
    const newSlide = slides[target];

    oldSlide.classList.remove('is-active');
    oldSlide.classList.add('is-leaving');
    window.setTimeout(() => oldSlide.classList.remove('is-leaving'), 620);

    /* Force reflow so the entering slide restarts its CSS animations */
    void newSlide.offsetWidth;
    newSlide.classList.add('is-active');
    newSlide.scrollTop = 0;

    current = target;
    updateChrome();
    document.dispatchEvent(new CustomEvent('slidechange', { detail: { index: current, slide: newSlide } }));
    window.setTimeout(() => { isAnimating = false; }, 500);
  }

  function updateChrome() {
    const n = current;
    slideNow.textContent = pad(n);
    progressBar.style.width = ((n + 1) / slides.length * 100) + '%';
    dots.forEach((d, i) => d.classList.toggle('is-active', i === n));
    prevBtn.disabled = n === 0;
    nextBtn.disabled = n === slides.length - 1;

    /* Dark slide → light chrome accents for contrast */
    const dark = slides[n].classList.contains('slide--end');
    document.body.classList.toggle('on-dark', dark);
    bottomChrome.classList.toggle('on-dark', dark);
    document.querySelector('.chrome--top').classList.toggle('on-dark', dark);
  }

  const next = () => go(current + 1);
  const prev = () => go(current - 1);

  nextBtn.addEventListener('click', next);
  prevBtn.addEventListener('click', prev);

  /* Keyboard: arrows, space, page keys, home/end, N notes, F fullscreen, Esc */
  document.addEventListener('keydown', (e) => {
    if (e.target && (e.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))) return;
    switch (e.key) {
      case 'ArrowRight':
      case 'PageDown':
      case ' ':
      case 'Spacebar':
        e.preventDefault(); next(); break;
      case 'ArrowLeft':
      case 'PageUp':
        e.preventDefault(); prev(); break;
      case 'Home':
        e.preventDefault(); go(0); break;
      case 'End':
        e.preventDefault(); go(slides.length - 1); break;
      case 'ArrowDown':
        e.preventDefault(); next(); break;
      case 'ArrowUp':
        e.preventDefault(); prev(); break;
      case 'n': case 'N':
        document.dispatchEvent(new CustomEvent('toggle-notes')); break;
      case 'f': case 'F':
        document.dispatchEvent(new CustomEvent('toggle-fullscreen')); break;
      case 'Escape':
        document.dispatchEvent(new CustomEvent('ui-escape')); break;
      default: break;
    }
  });

  /* Deep-linking: #/5 opens slide 5 ; hash updates on navigation */
  function fromHash() {
    const m = window.location.hash.match(/^#\/(\d+)/);
    if (m) {
      const idx = Math.min(Math.max(parseInt(m[1], 10) - 1, 0), slides.length - 1);
      if (idx !== current) go(idx);
    }
  }
  window.addEventListener('hashchange', fromHash);

  /* Touch swipe */
  let touchX = null, touchY = null;
  deck.addEventListener('touchstart', (e) => {
    touchX = e.changedTouches[0].clientX;
    touchY = e.changedTouches[0].clientY;
  }, { passive: true });
  deck.addEventListener('touchend', (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    const dy = e.changedTouches[0].clientY - touchY;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) (dx < 0 ? next() : prev());
    touchX = touchY = null;
  }, { passive: true });

  /* Mouse wheel navigation (throttled) */
  let wheelLock = false;
  deck.addEventListener('wheel', (e) => {
    /* allow internal scrolling of tall slides on small screens */
    const active = slides[current];
    if (active.scrollHeight > active.clientHeight + 4) return;
    if (wheelLock || Math.abs(e.deltaY) < 24) return;
    wheelLock = true;
    window.setTimeout(() => { wheelLock = false; }, 700);
    (e.deltaY > 0 ? next() : prev());
  }, { passive: true });

  /* Boot from hash if present */
  fromHash();
  updateChrome();

  /* Public API for other modules */
  window.WAPres = { go, next, prev, slides, get current() { return current; } };
})();
