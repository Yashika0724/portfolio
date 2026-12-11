/* Portfolio: character that reacts to the cursor, circular reveals between pages,
   project slider with a handle, scroll reveals. No libraries. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s);

  // ── Character: head, eyes and the sun in the letter follow the cursor; she smiles when you hover her. ──
  const av = $('#avatar');
  const stage = $('.stage');
  if (!reduce) {
    let mx = innerWidth / 2, my = innerHeight / 3, raf = 0;
    const head = av && av.querySelector('#av-head');
    const eyes = av ? [...av.querySelectorAll('.av-eye')].map((g) => ({ w: g.querySelector('.eye-white'), p: g.querySelector('.pupil') })) : [];
    const sun = [...document.querySelectorAll('.sf-pupil')];
    const update = () => {
      raf = 0;
      if (av) {
        const box = av.getBoundingClientRect();
        const cx = box.left + box.width / 2, cy = box.top + box.height * 0.45;
        const nx = Math.max(-1, Math.min(1, (mx - cx) / (innerWidth * 0.4)));
        const ny = Math.max(-1, Math.min(1, (my - cy) / (innerHeight * 0.4)));
        head.style.transform = `translate(${(nx * 9).toFixed(1)}px, ${(ny * 5).toFixed(1)}px) rotate(${(nx * 6).toFixed(1)}deg)`;
        eyes.forEach(({ w, p }) => {
          const r = w.getBoundingClientRect();
          const dx = mx - (r.left + r.width / 2), dy = my - (r.top + r.height / 2);
          const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 120);
          p.style.transform = `translate(${(dx / d * 3.6 * k).toFixed(2)}px, ${(dy / d * 3.6 * k).toFixed(2)}px)`;
        });
      }
      sun.forEach((p) => {
        const r = p.getBoundingClientRect();
        const dx = mx - (r.left + r.width / 2), dy = my - (r.top + r.height / 2);
        const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 160);
        p.style.transform = `translate(${(dx / d * 2.4 * k).toFixed(2)}px, ${(dy / d * 2.4 * k).toFixed(2)}px)`;
      });
      if (stage) {
        const s = stage.getBoundingClientRect();
        stage.style.setProperty('--px', Math.max(-1, Math.min(1, (mx - (s.left + s.width / 2)) / (s.width / 2))).toFixed(3));
        stage.style.setProperty('--py', Math.max(-1, Math.min(1, (my - (s.top + s.height / 2)) / (innerHeight / 2))).toFixed(3));
      }
    };
    const move = (e) => { mx = e.clientX; my = e.clientY; if (!raf) raf = requestAnimationFrame(update); };
    addEventListener('pointermove', move, { passive: true });
    addEventListener('pointerdown', move, { passive: true });
    update();
  }
  const card = $('.av-card');
  if (card) {
    let t;
    const glad = (on) => card.classList.toggle('glad', on);
    card.addEventListener('pointerenter', () => glad(true));
    card.addEventListener('pointerleave', () => glad(false));
    card.addEventListener('click', () => { card.classList.add('hi', 'glad'); clearTimeout(t); t = setTimeout(() => card.classList.remove('hi', 'glad'), 1600); });
  }

  // ── Circular reveal: between pages and into the design gallery. ──
  const ov = $('#rv-ov');
  const ease = 'cubic-bezier(.7,0,.2,1)';
  const circle = (x, y, r) => `circle(${r} at ${x}px ${y}px)`;
  const origin = (a, e) => { const r = a.getBoundingClientRect(); return e.detail ? [e.clientX, e.clientY] : [r.left + r.width / 2, r.top + r.height / 2]; };
  const plain = (e) => !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button);

  document.querySelectorAll('a[data-reveal]').forEach((a) => a.addEventListener('click', (e) => {
    if (reduce || !ov || !ov.animate || !plain(e)) return;
    e.preventDefault();
    const [x, y] = origin(a, e);
    ov.style.background = '#f5ddd4';
    ov.hidden = false;
    ov.animate([{ clipPath: circle(x, y, '0px') }, { clipPath: circle(x, y, '150vmax') }], { duration: 600, easing: ease, fill: 'forwards' })
      .onfinish = () => { location.href = a.href; };
  }));
  addEventListener('pageshow', (e) => { if (e.persisted && ov) { ov.getAnimations().forEach((x) => x.cancel()); ov.hidden = true; } });

  // In-page "rooms": cover with the next page's colour, jump while covered, then open from the same point.
  document.querySelectorAll('a[data-room]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    const go = () => { scrollTo({ top: target.getBoundingClientRect().top + scrollY, behavior: 'instant' }); history.replaceState(null, '', '#' + id); target.setAttribute('tabindex', '-1'); target.focus({ preventScroll: true }); };
    if (reduce || !ov || !ov.animate || !plain(e)) { e.preventDefault(); go(); return; }
    e.preventDefault();
    const [x, y] = origin(a, e);
    ov.style.background = getComputedStyle(target).backgroundColor;
    ov.hidden = false;
    ov.animate([{ clipPath: circle(x, y, '0px') }, { clipPath: circle(x, y, '150vmax') }], { duration: 480, easing: ease, fill: 'forwards' }).onfinish = () => {
      go();
      ov.animate([{ clipPath: circle(innerWidth / 2, innerHeight / 2, '150vmax') }, { clipPath: circle(innerWidth / 2, innerHeight / 2, '0px') }], { duration: 560, easing: ease, fill: 'forwards' }).onfinish = () => { ov.getAnimations().forEach((x) => x.cancel()); ov.hidden = true; };
    };
  }));

  // ── Story: she walks the dotted trail from step to step as you scroll. ──
  const path = $('#path'), trail = $('#trail-path'), walker = $('#walker');
  if (path && trail && walker) {
    const steps = [...path.querySelectorAll('.step')];
    let len = 0, marks = [], last = -1, idle = 0;
    const build = () => {
      const pr = path.getBoundingClientRect();
      const pts = steps.map((st) => { const r = st.querySelector('.marker').getBoundingClientRect(); return [r.left + r.width / 2 - pr.left, r.top + r.height / 2 - pr.top]; });
      let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
      for (let i = 1; i < pts.length; i++) {
        const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], dx = x1 - x0, dy = y1 - y0;
        const side = i % 2 ? 30 : -30;
        d += Math.abs(dx) > Math.abs(dy) * 0.6
          ? ` C${(x0 + dx / 2).toFixed(1)} ${y0.toFixed(1)} ${(x1 - dx / 2).toFixed(1)} ${y1.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`
          : ` C${(x0 + side).toFixed(1)} ${(y0 + dy / 3).toFixed(1)} ${(x1 - side).toFixed(1)} ${(y1 - dy / 3).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
      }
      trail.setAttribute('d', d);
      len = trail.getTotalLength();
      marks = pts.map(([x, y]) => { let best = 0, bd = 1e9; for (let l = 0; l <= len; l += len / 240) { const p = trail.getPointAtLength(l); const q = (p.x - x) ** 2 + (p.y - y) ** 2; if (q < bd) { bd = q; best = l; } } return best; });
      place(true);
    };
    const place = (force) => {
      const r = path.getBoundingClientRect();
      let p = reduce ? 1 : Math.max(0, Math.min(1, (innerHeight * 0.85 - r.top) / (innerHeight * 0.62)));
      const at = p * len, pt = trail.getPointAtLength(at);
      walker.style.transform = `translate(${(pt.x - 32).toFixed(1)}px, ${(pt.y - 86).toFixed(1)}px)`;
      steps.forEach((st, i) => st.classList.toggle('on', at >= marks[i] - 2));
      if (!reduce && !force && p !== last) {
        walker.classList.toggle('back', p < last);
        walker.classList.add('walking'); clearTimeout(idle); idle = setTimeout(() => walker.classList.remove('walking'), 160);
      }
      last = p;
    };
    let ticking = false;
    const onScroll = () => { if (ticking) return; ticking = true; requestAnimationFrame(() => { ticking = false; place(false); }); };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', build);
    addEventListener('load', build);
    if ('ResizeObserver' in window) new ResizeObserver(build).observe(path);
    build();
  }

  // ── Scroll reveals (once). Content is never left hidden if the observer fails. ──
  if (!reduce && 'IntersectionObserver' in window) {
    root.classList.add('js');
    const els = [...document.querySelectorAll('.rv')];
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach((el) => io.observe(el));
    const check = () => els.forEach((el) => { if (!el.classList.contains('in') && el.getBoundingClientRect().top < innerHeight) el.classList.add('in'); });
    addEventListener('scroll', check, { passive: true });
    addEventListener('load', () => setTimeout(check, 300));
  }

  // Open every "More details" section when printing or saving as PDF.
  addEventListener('beforeprint', () => document.querySelectorAll('details.more').forEach((d) => { d.dataset.wasOpen = d.open; d.open = true; }));
  addEventListener('afterprint', () => document.querySelectorAll('details.more').forEach((d) => { d.open = d.dataset.wasOpen === 'true'; }));
})();
