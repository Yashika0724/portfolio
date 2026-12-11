/* Portfolio v2 behaviour: character eyes, small greeting, header state, scroll reveals. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;

  // Header gets a hairline once you scroll.
  const top = document.querySelector('.top');
  const onScroll = () => top && top.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Eyes follow the cursor (mouse and trackpad only).
  const pupils = [...document.querySelectorAll('.pupil')];
  if (pupils.length && !reduce && matchMedia('(hover: hover)').matches) {
    let mx = 0, my = 0, raf = 0;
    const MAX = 4.5;
    const update = () => {
      raf = 0;
      pupils.forEach((p) => {
        const r = p.parentNode.querySelector('.eye-white').getBoundingClientRect();
        const dx = mx - (r.left + r.width / 2), dy = my - (r.top + r.height / 2);
        const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 160);
        p.style.transform = `translate(${(dx / d * MAX * k).toFixed(2)}px, ${(dy / d * MAX * k).toFixed(2)}px)`;
      });
    };
    addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
  }

  // Says "hi!" once on load, hops when clicked, leans toward the hero buttons.
  const svg = document.querySelector('.photo-frame svg');
  const bubble = document.querySelector('.bubble-text');
  if (svg && bubble) {
    let t;
    const greet = (cls, ms) => {
      svg.classList.remove('hop', 'greet-load', 'greet');
      void svg.getBBox();
      if (!reduce) svg.classList.add(cls);
      svg.classList.add('greet');
      bubble.textContent = 'hi!';
      clearTimeout(t);
      t = setTimeout(() => { bubble.textContent = '{ }'; svg.classList.remove('hop', 'greet-load', 'greet'); }, ms);
    };
    svg.addEventListener('click', () => greet('hop', 1400));
    document.querySelectorAll('.hero-cta .btn, .proof').forEach((b) => {
      ['pointerenter', 'focus'].forEach((ev) => b.addEventListener(ev, () => svg.classList.add('curious')));
      ['pointerleave', 'blur'].forEach((ev) => b.addEventListener(ev, () => svg.classList.remove('curious')));
    });
    const hello = () => setTimeout(() => greet('greet-load', 2200), 700);
    if (document.readyState === 'complete') hello(); else addEventListener('load', hello, { once: true });
  }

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
