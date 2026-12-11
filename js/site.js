/* Portfolio v2 behaviour: character eyes, small greeting, header state, scroll reveals. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;

  // Header gets a hairline once you scroll.
  const top = document.querySelector('.top');
  const onScroll = () => top && top.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Avatar: eyes and head follow the cursor (or the last tap on touch screens).
  const av = document.getElementById('avatar');
  if (av && !reduce) {
    const head = av.querySelector('#av-head');
    const eyes = [...av.querySelectorAll('.av-eye')].map((g) => ({ w: g.querySelector('.eye-white'), p: g.querySelector('.pupil') }));
    let mx = 0, my = 0, raf = 0, on = false;
    const MAX = 5.5;
    const update = () => {
      raf = 0;
      const box = av.getBoundingClientRect();
      const sc = box.width / 320;
      const cx = box.left + box.width / 2, cy = box.top + box.height * 0.45;
      const nx = Math.max(-1, Math.min(1, (mx - cx) / (innerWidth * 0.45)));
      const ny = Math.max(-1, Math.min(1, (my - cy) / (innerHeight * 0.45)));
      head.style.transform = `translate(${(nx * 7).toFixed(1)}px, ${(ny * 4).toFixed(1)}px) rotate(${(nx * 6).toFixed(1)}deg)`;
      eyes.forEach(({ w, p }) => {
        const r = w.getBoundingClientRect();
        const dx = mx - (r.left + r.width / 2), dy = my - (r.top + r.height / 2);
        const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 140);
        p.style.transform = `translate(${(dx / d * MAX * k).toFixed(2)}px, ${(dy / d * MAX * k).toFixed(2)}px)`;
      });
    };
    const move = (e) => { mx = e.clientX; my = e.clientY; if (!raf) raf = requestAnimationFrame(update); };
    addEventListener('pointermove', move, { passive: true });
    addEventListener('pointerdown', move, { passive: true });
    // Says hi when clicked or tapped.
    const card = av.closest('.av-card');
    let t;
    av.addEventListener('click', () => { card.classList.add('hi'); clearTimeout(t); t = setTimeout(() => card.classList.remove('hi'), 1600); });
  }

  // Circular reveal into the design gallery, from the cursor.
  const ov = document.getElementById('rv-ov');
  document.querySelectorAll('a[data-reveal]').forEach((a) => a.addEventListener('click', (e) => {
    if (reduce || !ov || !ov.animate || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    const r = a.getBoundingClientRect();
    const x = e.detail ? e.clientX : r.left + r.width / 2, y = e.detail ? e.clientY : r.top + r.height / 2;
    ov.hidden = false;
    ov.animate([{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(150vmax at ${x}px ${y}px)` }], { duration: 600, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' })
      .onfinish = () => { location.href = a.href; };
  }));
  addEventListener('pageshow', (e) => { if (e.persisted && ov) { ov.getAnimations().forEach((x) => x.cancel()); ov.hidden = true; } });

  // Scroll reveals (once). Content is never left hidden if the observer fails.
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
