/* Design gallery: a gently curved wall you scroll sideways, plus lobby/room switching
   with circular reveals. design.js still runs every room. */
(function gallery() {
  const root = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lobby = $('#lobby'), stage = $('#gstage'), ov = $('#reveal'), announce = $('#announce');
  const items = $$('.exhibit'), dots = $$('.g-dots button'), bar = $('.g-progress i');
  const wl1 = $('.wl1'), wl2 = $('.wl2');
  const N = items.length;
  const WALL = '#f4efe5', EASE = 'cubic-bezier(.7, 0, .2, 1)';
  const brandId = () => { const id = location.hash.slice(1); return BRANDS[id] ? id : null; };
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  let busy = false;

  /* ── Lobby / room ── */
  function setView(view) {
    root.dataset.view = view;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', view === 'lobby' ? WALL : BRANDS[brandId() || 'pawfect'].colors.bg);
    document.title = view === 'lobby' ? 'Design — Yashika Sharma' : BRANDS[brandId() || 'pawfect'].name + ' — Yashika Sharma';
    if (view === 'lobby') requestAnimationFrame(layout);
  }

  /* ── The curved wall ── */
  let pos = 0, target = 0, W = 800, last = 0, raf = 0, snapT = 0, running = false;
  const mobile = () => innerWidth <= 760;
  const ANGLE = () => (mobile() ? 7 : 11);      // degrees of Y rotation per exhibit of distance, kept small on purpose
  const SPACING = () => W * (mobile() ? 1.04 : 1.07);

  function size() {
    const h = stage.clientHeight || innerHeight * 0.7;
    // frame plus plaque must fit the stage: plaque ~170px (150 on phones), frame padding ~24px
    const w = mobile()
      ? Math.min(innerWidth * 0.7, (h - 150 - 30) * 13 / 20, 320)
      : Math.min(innerWidth * 0.56, (h - 200 - 28) * 1.6, 880);
    W = Math.max(200, w);
    lobby.style.setProperty('--w', W + 'px');
  }
  function layout() {
    if (root.dataset.view !== 'lobby') return;
    size();
    if (calm) return;
    const sp = SPACING(), ang = ANGLE();
    items.forEach((el, i) => {
      const d = i - pos, ad = Math.abs(d);
      const rot = -clamp(d, -1.6, 1.6) * ang;                       // neighbours turn gently to face the visitor
      const z = -Math.min(ad, 2) * 80;                               // and sit a little further back
      const sc = 1 - Math.min(ad, 1.5) * 0.045;
      const y = Math.min(ad, 2) * 12;
      el.style.transform = `translate3d(${(d * sp).toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
      el.style.zIndex = String(10 - Math.round(ad * 3));
      const o = clamp(1 - ad * 0.7, 0.28, 1);
      el.style.setProperty('--po', o.toFixed(2));
      $('.plaque-card', el).style.opacity = o.toFixed(2);
      el.classList.toggle('is-active', ad < 0.5);
    });
    bar.style.transform = `scaleX(${((pos / (N - 1)) * 0.9 + 0.1).toFixed(3)})`;
    wl1.style.transform = `translate3d(${(-pos * 36).toFixed(1)}px, 0, 0)`;
    wl2.style.transform = `translate3d(${(-pos * 70).toFixed(1)}px, 0, 0)`;
    const a = Math.round(pos);
    dots.forEach((b, i) => b.setAttribute('aria-current', i === a));
  }
  function tick(now) {
    raf = 0;
    const dt = Math.min(48, now - (last || now)); last = now;
    const k = 1 - Math.pow(0.0025, dt / 1000);                       // frame-rate independent easing
    pos += (target - pos) * k;
    if (Math.abs(target - pos) < 0.0006) pos = target;
    layout();
    if (pos !== target) raf = requestAnimationFrame(tick); else { running = false; last = 0; }
  }
  function kick() { if (!running) { running = true; last = 0; } if (!raf) raf = requestAnimationFrame(tick); }
  function goTo(i) { target = clamp(Math.round(i), 0, N - 1); kick(); }
  function nudge(by) { target = clamp(Math.round(target) + by, 0, N - 1); kick(); }
  function snapSoon() { clearTimeout(snapT); snapT = setTimeout(() => { target = clamp(Math.round(target), 0, N - 1); kick(); }, 140); }

  if (!calm) {
    /* mouse wheel and trackpad: vertical or horizontal both move the wall */
    stage.addEventListener('wheel', (e) => {
      e.preventDefault();
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      target = clamp(target + d * 0.0018 * (e.deltaMode === 1 ? 16 : 1), -0.12, N - 1 + 0.12);
      kick(); snapSoon();
    }, { passive: false });

    /* drag and swipe */
    let down = null;
    stage.addEventListener('pointerdown', (e) => {
      if (e.button) return;
      down = { x: e.clientX, t: target, moved: 0, v: 0, lx: e.clientX, lt: performance.now(), id: e.pointerId, cap: false };
    });
    stage.addEventListener('pointermove', (e) => {
      if (down) {
        const dx = e.clientX - down.x;
        down.moved = Math.max(down.moved, Math.abs(dx));
        if (down.moved > 6) { stage.classList.add('drag'); if (!down.cap) { down.cap = true; try { stage.setPointerCapture(down.id); } catch (_) {} } }
        const now = performance.now();
        down.v = (e.clientX - down.lx) / Math.max(1, now - down.lt); down.lx = e.clientX; down.lt = now;
        target = clamp(down.t - dx / SPACING(), -0.15, N - 1 + 0.15);
        kick();
      } else {
        tilt(e);
      }
    });
    const up = () => {
      if (!down) return;
      const v = down.v;
      target = clamp(Math.round(target - v * 2.2), Math.round(down.t) - 1, Math.round(down.t) + 1);
      target = clamp(target, 0, N - 1); kick();
      window.__dragged = down.moved > 6;
      setTimeout(() => { window.__dragged = false; }, 0);
      down = null; stage.classList.remove('drag');
    };
    stage.addEventListener('pointerup', up);
    stage.addEventListener('pointercancel', up);

    /* tilt the centred frame toward the cursor */
    function tilt(e) {
      const ex = items[Math.round(pos)];
      if (!ex) return;
      const f = $('.frame', ex), r = f.getBoundingClientRect();
      f.style.setProperty('--tx', clamp(((e.clientX - r.left) / r.width - 0.5) * 2, -1, 1).toFixed(2));
      f.style.setProperty('--ty', clamp(((e.clientY - r.top) / r.height - 0.5) * 2, -1, 1).toFixed(2));
    }
    stage.addEventListener('pointerleave', () => $$('.frame').forEach((f) => { f.style.setProperty('--tx', 0); f.style.setProperty('--ty', 0); }));
  } else {
    lobby.classList.add('flat');
    stage.addEventListener('scroll', () => {
      const max = stage.scrollWidth - stage.clientWidth || 1;
      const p = stage.scrollLeft / max;
      bar.style.transform = `scaleX(${(p * 0.9 + 0.1).toFixed(3)})`;
      const a = Math.round(p * (N - 1)); dots.forEach((b, i) => b.setAttribute('aria-current', i === a));
    }, { passive: true });
  }

  /* keyboard */
  addEventListener('keydown', (e) => {
    if (root.dataset.view !== 'lobby' || busy || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); calm ? flatGo(Math.round(flatPos()) + 1) : nudge(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); calm ? flatGo(Math.round(flatPos()) - 1) : nudge(-1); }
    else if (e.key === 'Home') { e.preventDefault(); calm ? flatGo(0) : goTo(0); }
    else if (e.key === 'End') { e.preventDefault(); calm ? flatGo(N - 1) : goTo(N - 1); }
  });
  const flatPos = () => (stage.scrollLeft / Math.max(1, stage.scrollWidth - stage.clientWidth)) * (N - 1);
  const flatGo = (i) => { items[clamp(i, 0, N - 1)].scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'instant' }); };
  dots.forEach((b) => b.addEventListener('click', () => (calm ? flatGo(+b.dataset.go) : goTo(+b.dataset.go))));
  items.forEach((el, i) => $('.frame-link', el).addEventListener('focus', () => { if (!calm) goTo(i); else flatGo(i); }));
  addEventListener('resize', () => { layout(); });

  /* ── Circular reveals ── */
  const circle = (r, x, y) => `circle(${r} at ${x}px ${y}px)`;
  function clearOverlay() { ov.getAnimations().forEach((a) => a.cancel()); ov.hidden = true; ov.style.clipPath = ''; busy = false; }
  const point = (e, el) => {
    if (!e.detail || (!e.clientX && !e.clientY)) { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }
    return [e.clientX, e.clientY];
  };

  function enterRoom(id, x, y) {
    if (busy) return;
    const done = () => { setView('room'); if (location.hash !== '#' + id) location.hash = id; window.scrollTo({ top: 0, behavior: 'instant' }); announce.textContent = `Entered the ${BRANDS[id].name} room`; };
    if (calm) { done(); return; }
    busy = true;
    ov.style.background = BRANDS[id].colors.bg; ov.hidden = false;
    ov.animate([{ clipPath: circle('0px', x, y) }, { clipPath: circle('150vmax', x, y) }], { duration: 680, easing: EASE, fill: 'forwards' }).onfinish = () => {
      done();
      ov.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 520, delay: 320, easing: 'ease-out', fill: 'forwards' }).onfinish = clearOverlay;
    };
  }

  function leaveRoom(x, y) {
    if (busy) return;
    const id = brandId() || 'pawfect';
    const idx = items.findIndex((el) => el.dataset.brand === id);
    const show = () => {
      setView('lobby');
      history.pushState(null, '', location.pathname + location.search);
      pos = target = idx; layout();
      const r = $('.frame', items[idx]).getBoundingClientRect();
      return [r.left + r.width / 2, r.top + r.height / 2];
    };
    if (calm) { show(); flatGo(idx); return; }
    busy = true;
    ov.style.background = BRANDS[id].colors.bg; ov.style.clipPath = circle('150vmax', x, y); ov.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const [cx, cy] = show();
      ov.style.clipPath = '';
      ov.animate([{ clipPath: circle('150vmax', cx, cy) }, { clipPath: circle('0px', cx, cy) }], { duration: 760, easing: EASE, fill: 'forwards' }).onfinish = () => { announce.textContent = 'Back in the gallery'; clearOverlay(); };
    }));
  }

  items.forEach((el, i) => $('.frame-link', el).addEventListener('click', (e) => {
    e.preventDefault();
    if (window.__dragged) return;
    if (!calm && Math.round(pos) !== i) { goTo(i); return; }       // first click brings it to the centre
    enterRoom(el.dataset.brand, ...point(e, e.currentTarget));
  }));
  [$('#back-gallery'), $('#plaque-back')].forEach((a) => a && a.addEventListener('click', (e) => { e.preventDefault(); leaveRoom(...point(e, a)); }));
  $('#next-room').addEventListener('click', (e) => { e.preventDefault(); enterRoom(e.currentTarget.dataset.to, ...point(e, e.currentTarget)); });

  /* leaving the gallery for the portfolio: same circle, in the cream of the main site */
  $$('a[data-reveal]', lobby).forEach((a) => a.addEventListener('click', (e) => {
    if (calm || busy || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault(); busy = true;
    const [x, y] = point(e, a);
    ov.style.background = '#f5f2e4'; ov.hidden = false;
    ov.animate([{ clipPath: circle('0px', x, y) }, { clipPath: circle('150vmax', x, y) }], { duration: 600, easing: EASE, fill: 'forwards' }).onfinish = () => { location.href = a.href; };
  }));
  addEventListener('pageshow', (e) => { if (e.persisted) clearOverlay(); });

  /* browser back/forward and direct links like /design/#orbit */
  addEventListener('hashchange', () => { if (busy) return; setView(brandId() ? 'room' : 'lobby'); });
  addEventListener('popstate', () => { if (!busy && !brandId()) setView('lobby'); });

  setView(root.dataset.view);
  if (!brandId()) { size(); layout(); }
  (document.fonts?.ready || Promise.resolve()).then(layout);
})();
