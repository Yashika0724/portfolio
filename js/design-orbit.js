/* ═══════════════════════════════════════════════════
   Orbit — futuristic gadget and sneaker drops
   Own page structure (css/design-orbit.css): one full-viewport stage with a
   chrome object that tilts in 3D toward the cursor, a countdown, and a
   horizontal drop timeline below.
   ═══════════════════════════════════════════════════ */

COMPONENTS.orbit = {
  mount(stage, brand, ctx) {
    const c = brand.copy;

    /* Chrome product art. Gradients are namespaced so ids never clash. */
    const chrome = (id) => `<linearGradient id="oc-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f8fc"/><stop offset=".38" stop-color="#8fa1b6"/><stop offset=".5" stop-color="#1b212b"/><stop offset=".62" stop-color="#6d7f94"/><stop offset="1" stop-color="#dbe5f0"/></linearGradient>`;
    const art = {
      core: `<svg viewBox="0 0 200 160" aria-hidden="true"><defs><radialGradient id="oc-core" cx=".34" cy=".28" r=".9"><stop offset="0" stop-color="#fff"/><stop offset=".18" stop-color="#cdd9e8"/><stop offset=".5" stop-color="#65778c"/><stop offset=".8" stop-color="#1a2029"/><stop offset="1" stop-color="#0b0e13"/></radialGradient></defs><ellipse cx="100" cy="146" rx="52" ry="5" fill="#000" opacity=".5"/><circle cx="100" cy="76" r="58" fill="url(#oc-core)"/><path d="M52 92a58 58 0 0 0 96 0" fill="none" stroke="#a9cdf2" stroke-opacity=".4" stroke-width="1"/><circle cx="100" cy="76" r="58" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width=".8"/></svg>`,
      halo: `<svg viewBox="0 0 200 160" aria-hidden="true"><defs>${chrome('halo')}</defs><ellipse cx="100" cy="146" rx="60" ry="5" fill="#000" opacity=".5"/><g transform="rotate(-18 100 78)"><ellipse cx="100" cy="78" rx="62" ry="40" fill="none" stroke="url(#oc-halo)" stroke-width="16"/><ellipse cx="100" cy="78" rx="62" ry="40" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width=".8" transform="translate(0 -7)"/></g></svg>`,
      vector: `<svg viewBox="0 0 200 160" aria-hidden="true"><defs>${chrome('vector')}</defs><ellipse cx="100" cy="146" rx="78" ry="5" fill="#000" opacity=".5"/><path d="M18 112c0-8 6-12 14-12l24-3 20-26c4-5 10-6 15-2l10 8c12 8 26 12 44 16 14 3 24 8 24 18v6c0 4-3 7-7 7H25c-4 0-7-3-7-7z" fill="url(#oc-vector)"/><path d="M18 118h164" stroke="#0b0e13" stroke-width="5"/><path d="M60 97l20-26M84 79l-8 12M104 86l-10 14" stroke="#0b0e13" stroke-opacity=".55" stroke-width="1.2" fill="none"/><path d="M18 122h164" stroke="#a9cdf2" stroke-opacity=".5" stroke-width="1"/></svg>`,
      next: `<svg viewBox="0 0 200 160" aria-hidden="true"><g fill="none" stroke="#a9cdf2" stroke-opacity=".55" stroke-width="1"><circle cx="100" cy="78" r="18" stroke-dasharray="2 5"/><circle cx="100" cy="78" r="38" stroke-dasharray="1 6"/><circle cx="100" cy="78" r="58" stroke-dasharray="1 9"/></g><circle cx="100" cy="78" r="3" fill="#a9cdf2"/></svg>`,
    };

    stage.innerHTML = `
    <div class="orb">
      <section class="orb-stage" aria-label="Orbit, ${c.label}">
        <p class="orb-ghost" aria-hidden="true">${c.label.toUpperCase()}</p>

        <div class="orb-scene" aria-hidden="true">
          <div class="orb-obj">
            <i class="orb-ring r1"></i>
            <i class="orb-ring r2"></i>
            <div class="orb-sphere"><i class="orb-gloss"></i><i class="orb-irid"></i><i class="orb-horizon"></i></div>
          </div>
          <i class="orb-shadow"></i>
          <ul class="orb-specs">${c.specs.map((s, i) => `<li style="--k:${i}">${s}</li>`).join('')}</ul>
        </div>

        <div class="orb-copy">
          <p class="orb-tag">${c.label}</p>
          <h1>${c.headline.map((l) => `<span>${l}</span>`).join('')}</h1>
          <p class="orb-sub">${c.sub}</p>
        </div>

        <div class="orb-clock glass" role="timer" aria-label="${c.countdownLabel}">
          <p class="orb-clock-label">${c.countdownLabel}</p>
          <div class="orb-digits">
            ${c.units.map((u, i) => `<div><b data-u="${i}">00</b><span>${u}</span></div>`).join('')}
          </div>
        </div>
      </section>

      <section class="orb-line" aria-labelledby="orbLine">
        <header class="orb-line-head">
          <div><h2 id="orbLine">${c.timelineTitle}</h2><p>${c.timelineHint}</p></div>
          <div class="orb-nav">
            <button type="button" class="glass" data-dir="-1" aria-label="Previous release">&#8592;</button>
            <button type="button" class="glass" data-dir="1" aria-label="Next release">&#8594;</button>
          </div>
        </header>
        <div class="orb-track" tabindex="0" role="region" aria-label="Release timeline, scrollable">
          <ol class="orb-rail">
            ${c.releases.map((r, i) => `
            <li class="orb-card glass${r.price ? '' : ' is-next'}" style="--i:${i}">
              <p class="orb-when"><b>${r.when}</b><span>${r.time}</span></p>
              <i class="orb-dot" aria-hidden="true"></i>
              <div class="orb-art">${art[r.art]}</div>
              <h3>${r.name}</h3>
              <p class="orb-desc">${r.desc}</p>
              ${r.price ? `<div class="orb-buy"><p class="orb-price">${r.price}</p><button type="button" class="orb-btn" aria-label="${c.reserve} ${r.name}">${c.reserve}</button></div>` : ''}
            </li>`).join('')}
          </ol>
        </div>
        <div class="orb-progress" aria-hidden="true"><i></i></div>
      </section>

      <footer class="orb-foot"><p>${c.footer}</p></footer>
    </div>`;

    const root = stage.firstElementChild;
    const cleanups = [];
    const scene = root.querySelector('.orb-stage');

    /* Entrance and scroll-in: slow, weighty fades */
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    root.querySelectorAll('.orb-stage, .orb-line-head, .orb-card, .orb-foot').forEach((el) => io.observe(el));
    cleanups.push(() => io.disconnect());

    /* Countdown to the next Friday 18:00 (local time) */
    const digits = [...root.querySelectorAll('.orb-digits b')];
    const nextDrop = () => {
      const d = new Date();
      d.setHours(18, 0, 0, 0);
      d.setDate(d.getDate() + ((5 - d.getDay() + 7) % 7));
      if (d <= new Date()) d.setDate(d.getDate() + 7);
      return d;
    };
    let target = nextDrop();
    const tickClock = () => {
      let ms = target - Date.now();
      if (ms <= 0) { target = nextDrop(); ms = target - Date.now(); }
      const s = Math.floor(ms / 1000);
      [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]
        .forEach((v, i) => { digits[i].textContent = String(v).padStart(2, '0'); });
    };
    tickClock();
    const clock = setInterval(tickClock, 1000);
    cleanups.push(() => clearInterval(clock));

    /* Pointer-driven tilt and reflections. Smoothed, heavy, never snappy. */
    if (!ctx.calm) {
      const goal = { x: 0, y: 0 }, now = { x: 0, y: 0 };
      let raf = 0, last = 0, onScreen = true, pointerSeen = false;
      const vis = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; }, { threshold: 0 });
      vis.observe(scene);
      cleanups.push(() => vis.disconnect());

      const onMove = (e) => {
        if (e.pointerType === 'touch') return;
        const r = scene.getBoundingClientRect();
        goal.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
        goal.y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
        pointerSeen = true;
      };
      window.addEventListener('pointermove', onMove, { passive: true });
      cleanups.push(() => window.removeEventListener('pointermove', onMove));

      const loop = (t) => {
        raf = requestAnimationFrame(loop);
        if (!onScreen) return;
        if (!pointerSeen || t - last > 0) {
          if (!pointerSeen) { goal.x = Math.sin(t / 3800) * 0.55; goal.y = Math.cos(t / 5200) * 0.35; } // idle drift, also for touch
        }
        last = t;
        now.x += (goal.x - now.x) * 0.05;
        now.y += (goal.y - now.y) * 0.05;
        scene.style.setProperty('--mx', now.x.toFixed(4));
        scene.style.setProperty('--my', now.y.toFixed(4));
      };
      raf = requestAnimationFrame(loop);
      cleanups.push(() => cancelAnimationFrame(raf));
    }

    /* Timeline: prev/next, progress, keyboard scroll */
    const track = root.querySelector('.orb-track');
    const bar = root.querySelector('.orb-progress i');
    const step = () => (track.querySelector('.orb-card')?.offsetWidth || 320) + 20;
    const progress = () => {
      const max = track.scrollWidth - track.clientWidth;
      bar.style.transform = `scaleX(${max > 0 ? Math.max(0.12, track.scrollLeft / max) : 1})`;
    };
    track.addEventListener('scroll', progress, { passive: true });
    window.addEventListener('resize', progress);
    cleanups.push(() => window.removeEventListener('resize', progress));
    progress();
    root.querySelectorAll('.orb-nav button').forEach((b) => b.addEventListener('click', () => {
      track.scrollBy({ left: step() * Number(b.dataset.dir), behavior: ctx.calm ? 'auto' : 'smooth' });
    }));
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        track.scrollBy({ left: step() * (e.key === 'ArrowRight' ? 1 : -1), behavior: ctx.calm ? 'auto' : 'smooth' });
      }
    });

    /* Reserve buttons: a quiet confirmation, no bounce */
    root.querySelectorAll('.orb-btn').forEach((b) => b.addEventListener('click', () => {
      const label = b.textContent;
      b.textContent = 'Reserved';
      b.classList.add('done');
      document.getElementById('announce').textContent = `${b.getAttribute('aria-label').replace('Reserve', 'Reserved')}.`;
      setTimeout(() => { b.textContent = label; b.classList.remove('done'); }, 1800);
    }));

    return () => cleanups.forEach((fn) => fn());
  },
};
