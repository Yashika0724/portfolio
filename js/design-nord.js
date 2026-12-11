/* ═══════════════════════════════════════════════════
   Studio Nord — Swiss-minimal ceramics studio
   Own page structure (css/design-nord.css). No shared skeleton.
   ═══════════════════════════════════════════════════ */

COMPONENTS.nord = {
  mount(stage, brand, ctx) {
    const c = brand.copy;

    /* Ceramic silhouettes. Flat, geometric, one colour. */
    const shapes = {
      vessel: '<path d="M44 4h32v30l30 30v52H14V64l30-30z"/><path d="M14 64h92" stroke="var(--bg)" stroke-width="1.5" fill="none"/>',
      bowl: '<path d="M6 36h108a54 54 0 0 1-108 0z"/><path d="M42 90h36v12H42z"/>',
      plate: '<circle cx="60" cy="60" r="54"/><circle cx="60" cy="60" r="36" fill="none" stroke="var(--bg)" stroke-width="1.5"/>',
    };
    const shape = (key, cls = '') => `<svg class="${cls}" data-shape="${key}" viewBox="0 0 120 120" aria-hidden="true" focusable="false">${shapes[key]}</svg>`;

    stage.innerHTML = `
    <div class="nord${ctx.canHover && !ctx.calm ? '' : ' n-inline'}">
      <div class="n-guides" aria-hidden="true">${'<i></i>'.repeat(12)}</div>

      <header class="n-grid n-meta">
        ${c.meta.map((m, i) => `<p class="n-cap n-reveal" style="--d:${i * 140}ms">${m}</p>`).join('')}
        <i class="n-rule"></i>
      </header>

      <h1 class="n-name" aria-label="${c.name.join(' ')}">
        ${c.name.map((w, i) => `<span class="mask" aria-hidden="true"><span style="--d:${i * 140}ms">${w}</span></span>`).join('')}
      </h1>

      <section class="n-grid n-intro" aria-label="Introduction">
        <p class="n-statement n-reveal" style="--d:200ms">${c.statement}</p>
        <i class="n-rule"></i>
      </section>

      <section class="n-index" aria-labelledby="nIndex">
        <div class="n-grid n-head">
          <h2 id="nIndex" class="n-cap n-reveal">${c.indexTitle}</h2>
        </div>
        <ol class="n-table">
          ${c.products.map((p, i) => `
          <li class="n-row" data-shape="${p.shape}" style="--i:${i}">
            <i class="n-rule"></i>
            <span class="n-n">${p.no}</span>
            <div class="n-obj"><h3>${p.name} <span class="n-arr" aria-hidden="true">&rarr;</span></h3></div>
            <p class="n-cap n-mat">${p.material}</p>
            <p class="n-price"><small>from</small> ${p.price}</p>
            ${shape(p.shape, 'n-thumb')}
          </li>`).join('')}
          <li class="n-end" aria-hidden="true"><i class="n-rule"></i></li>
        </ol>
      </section>

      <footer class="n-grid n-foot">
        <i class="n-rule"></i>
        <p class="n-visit n-reveal">${c.visit.title}</p>
        <address class="n-cap n-reveal n-addr" style="--d:120ms">${c.visit.lines.join('<br>')}</address>
        <p class="n-cap n-reveal n-next" style="--d:200ms"><b>${c.next.title}</b><br>${c.next.lines.join('<br>')}</p>
      </footer>
    </div>`;

    const root = stage.firstElementChild;
    const cleanups = [];

    /* Lines draw and text fades in as each part scrolls into view */
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.2, rootMargin: '0px 0px -4% 0px' });
    root.querySelectorAll('.n-reveal, .n-rule, .n-name, .n-row').forEach((el) => io.observe(el));
    cleanups.push(() => io.disconnect());

    /* Hover an index row: a flat shape follows the cursor (mouse only) */
    if (!root.classList.contains('n-inline')) {
      const float = document.createElement('div');
      float.className = 'n-float';
      float.setAttribute('aria-hidden', 'true');
      float.innerHTML = Object.keys(shapes).map((k) => shape(k)).join('');
      document.body.appendChild(float);
      cleanups.push(() => float.remove());

      const table = root.querySelector('.n-table');
      const at = { x: 0, y: 0 }, goal = { x: 0, y: 0 };
      let raf = 0, started = false;

      const tick = () => {
        at.x += (goal.x - at.x) * 0.13;
        at.y += (goal.y - at.y) * 0.13;
        float.style.transform = `translate3d(${at.x}px, ${at.y}px, 0)`;
        raf = float.classList.contains('on') || Math.abs(goal.x - at.x) > 0.5 ? requestAnimationFrame(tick) : 0;
      };
      const show = (key) => {
        float.querySelectorAll('svg').forEach((s) => s.classList.toggle('on', s.dataset.shape === key));
        float.classList.add('on');
      };
      table.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'touch') return;
        goal.x = e.clientX + 28;
        goal.y = e.clientY - 80;
        if (!started) { at.x = goal.x; at.y = goal.y; started = true; }
        const row = e.target.closest('.n-row');
        if (row) show(row.dataset.shape); else float.classList.remove('on');
        if (!raf) raf = requestAnimationFrame(tick);
      });
      table.addEventListener('pointerleave', () => { float.classList.remove('on'); started = false; });
      cleanups.push(() => cancelAnimationFrame(raf));
    }

    return () => cleanups.forEach((fn) => fn());
  },
};
