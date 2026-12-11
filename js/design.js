/* ═══════════════════════════════════════════════════
   Design page — categories, brand switching, eye tracking, cards
   ═══════════════════════════════════════════════════ */

(function initDesignPage() {
  const root = document.documentElement;
  const $ = (sel) => document.querySelector(sel);
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)');

  const bar = $('.bar');
  const mascot = $('#mascot');
  const mascotArt = $('#mascotArt');
  const stage = $('#stage');
  const products = $('#products');
  const switcher = $('.switcher');
  const curtain = $('.curtain');
  const swaps = document.querySelectorAll('.swap');
  const catButtons = [...document.querySelectorAll('.cats button')];

  const cart = {};
  const lastIn = {};   // last brand viewed in each category
  Object.keys(BRANDS).forEach((id) => { cart[id] = 0; });
  Object.entries(CATEGORIES).forEach(([key, cat]) => { lastIn[key] = cat.brands[0]; });

  let current = null;
  let currentCat = null;
  let swapTimer = 0;
  let eyes = [];
  let unmountStage = null;   // cleanup returned by the active editorial component

  const siblings = () => CATEGORIES[BRANDS[current].category].brands;
  const nextBrand = () => { const list = siblings(); return list[(list.indexOf(current) + 1) % list.length]; };

  /* ── Scroll reveal (staggered by --i) ── */
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      reveal.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  /* ── Colors and fonts go onto :root so CSS can transition them ── */
  const cssName = (key) => '--' + key.replace(/[A-Z0-9]/g, (c) => '-' + c.toLowerCase());

  function applyColors(brand) {
    Object.entries(brand.colors).forEach(([key, value]) => root.style.setProperty(cssName(key), value));
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', brand.colors.bg);
  }

  /* ── Brand picker: rebuilt for the active category ── */
  function buildPicker(cat) {
    switcher.querySelectorAll('button').forEach((b) => b.remove());
    switcher.style.setProperty('--count', CATEGORIES[cat].brands.length);
    CATEGORIES[cat].brands.forEach((id) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.to = id;
      b.textContent = BRANDS[id].name;
      b.addEventListener('click', () => show(id));
      switcher.appendChild(b);
    });
  }

  /* ── Everything that can't be transitioned: swapped while faded out ── */
  function applyContent(id) {
    const brand = BRANDS[id];

    root.dataset.brand = id;
    const caseLink = document.getElementById('case-link');
    const ids = Object.keys(BRANDS);
    const nextId = ids[(ids.indexOf(id) + 1) % ids.length];
    const nextLink = document.getElementById('next-room');
    if (nextLink) { nextLink.href = '#' + nextId; nextLink.dataset.to = nextId; nextLink.innerHTML = 'Next project: ' + BRANDS[nextId].name + ' &rarr;'; }
    if (caseLink) { caseLink.href = id + '/case-study/'; caseLink.setAttribute('aria-label', 'Read the ' + brand.name + ' case study'); }
    root.dataset.cat = brand.category;
    root.style.setProperty('--font-display', brand.fonts.display);
    root.style.setProperty('--font-body', brand.fonts.body);

    if (unmountStage) { unmountStage(); unmountStage = null; }
    stage.innerHTML = '';

    /* Editorial brands are self-contained components: they build their own page. */
    if (brand.component) {
      mascotArt.innerHTML = '';
      eyes = [];
      unmountStage = COMPONENTS[id].mount(stage, brand, { calm: calm.matches, canHover: canHover.matches }) || null;
      return;
    }

    const copy = brand.copy;
    document.querySelectorAll('[data-copy]').forEach((el) => { el.innerHTML = copy[el.dataset.copy]; });
    $('#headline').innerHTML = copy.headline.map((line) => `<span>${line}</span> `).join('');
    $('#cartCount').textContent = cart[id];

    const next = BRANDS[nextBrand()];
    mascot.setAttribute('aria-label', `${copy.mascotName}, the ${brand.name} mascot. Switch to ${next.name}.`);
    mascotArt.innerHTML = MASCOTS[id]();
    eyes = [...mascotArt.querySelectorAll('.eye')].map((el) => ({
      white: el.querySelector('.eye-white'),
      pupil: el.querySelector('.pupil'),
      x: 0,
      y: 0,
    }));

    const items = copy.ticker.map((t) => `<span>${t}</span>`).join('');
    $('#ticker').innerHTML = items.repeat(4); // two identical halves for a seamless loop

    products.innerHTML = copy.products.map((p, i) => `
      <li class="slot" style="--i:${i}">
        <article class="card">
          <div class="art"><svg viewBox="0 0 200 160" role="img" aria-label="Illustration of ${p.name}">${ART[p.art]}</svg></div>
          <h3>${p.name}</h3>
          <p class="desc">${p.desc}</p>
          <div class="buy">
            <p class="price">${p.price}</p>
            <button type="button" class="btn add" data-name="${p.name}" aria-label="${copy.addLabel}: ${p.name}">${copy.addLabel}</button>
          </div>
        </article>
      </li>`).join('');
    products.querySelectorAll('.slot').forEach((slot) => reveal.observe(slot));
  }

  /* ── Switch identity: fade/exit → swap → enter ──
     covered: the category curtain is hiding the page, so skip the fade. */
  function show(id, { instant = false, covered = false } = {}) {
    if (id === current) return;
    const cat = BRANDS[id].category;
    current = id;
    lastIn[cat] = id;
    clearTimeout(swapTimer);

    if (cat !== currentCat) {
      currentCat = cat;
      buildPicker(cat);
    }
    switcher.querySelectorAll('button').forEach((b, i) => {
      const on = b.dataset.to === id;
      b.setAttribute('aria-pressed', on);
      if (on) root.style.setProperty('--pill', i);
    });
    catButtons.forEach((b, i) => {
      const on = b.dataset.cat === cat;
      b.setAttribute('aria-pressed', on);
      if (on) root.style.setProperty('--cat-pill', i);
    });
    applyColors(BRANDS[id]);
    if (root.dataset.view !== 'lobby') history.replaceState(null, '', '#' + id);

    const finish = () => {
      applyContent(id);
      swaps.forEach((el) => el.classList.remove('leaving'));
      mascot.classList.remove('entering');
      if (!instant && !calm.matches) {
        void mascot.offsetWidth; // restart the entrance animation
        mascot.classList.add('entering');
      }
      if (!instant) $('#announce').textContent = `Now showing ${BRANDS[id].name}, in ${CATEGORIES[cat].name}`;
    };

    if (instant || covered || calm.matches) return finish();
    swaps.forEach((el) => el.classList.add('leaving'));
    swapTimer = setTimeout(finish, 260); // matches --t-out in design.css
  }

  /* ── Switch category: a circle wipe grows from the tab you pressed ── */
  function showCategory(cat, origin) {
    if (cat === currentCat) return;
    const target = lastIn[cat];
    if (calm.matches) return show(target, { instant: true });

    const box = origin.getBoundingClientRect();
    const at = `${Math.round(box.left + box.width / 2)}px ${Math.round(box.top + box.height / 2)}px`;
    curtain.getAnimations().forEach((a) => a.cancel());
    clearTimeout(swapTimer);
    curtain.style.background = BRANDS[target].colors.bg;

    const grow = curtain.animate(
      [{ clipPath: `circle(0px at ${at})` }, { clipPath: `circle(150vmax at ${at})` }],
      { duration: 520, easing: 'cubic-bezier(.7, 0, .3, 1)', fill: 'forwards' },
    );
    grow.onfinish = () => {
      window.scrollTo({ top: 0, behavior: 'instant' });
      show(target, { covered: true });
      curtain.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 480, delay: 120, easing: 'ease-out', fill: 'forwards' })
        .onfinish = () => curtain.getAnimations().forEach((a) => a.cancel());
    };
  }

  catButtons.forEach((b) => b.addEventListener('click', () => showCategory(b.dataset.cat, b)));
  mascot.addEventListener('click', () => show(nextBrand()));
  mascot.addEventListener('animationend', (e) => {
    if (e.target === mascot) mascot.classList.remove('entering');
  });

  /* The category row folds away once you scroll, leaving just the brand picker */
  window.addEventListener('scroll', () => {
    if (window.scrollY > 90) bar.classList.add('compact');
    else if (window.scrollY < 30) bar.classList.remove('compact');
  }, { passive: true });

  /* ── Eyes follow the cursor / last tap, and drift when idle ── */
  let target = null;
  let lastInput = 0;
  const look = (e) => {
    target = { x: e.clientX, y: e.clientY };
    lastInput = performance.now();
  };
  window.addEventListener('pointermove', look, { passive: true });
  window.addEventListener('pointerdown', look, { passive: true });

  function trackEyes(now) {
    requestAnimationFrame(trackEyes);
    if (calm.matches) {
      eyes.forEach((eye) => eye.pupil.removeAttribute('transform'));
      return;
    }
    const idle = !target || now - lastInput > (canHover.matches ? 6000 : 2500);

    eyes.forEach((eye) => {
      let gx = Math.sin(now / 1300) * 0.7;
      let gy = Math.sin(now / 900) * 0.35;
      if (!idle) {
        const box = eye.white.getBoundingClientRect();
        const dx = target.x - (box.left + box.width / 2);
        const dy = target.y - (box.top + box.height / 2);
        const dist = Math.hypot(dx, dy) || 1;
        const pull = Math.min(1, dist / 160);
        gx = (dx / dist) * pull;
        gy = (dy / dist) * pull;
      }
      eye.x += (gx - eye.x) * 0.16;
      eye.y += (gy - eye.y) * 0.16;
      const travel = Number(eye.pupil.dataset.travel);
      eye.pupil.setAttribute('transform', `translate(${(eye.x * travel).toFixed(2)} ${(eye.y * travel).toFixed(2)})`);
    });
  }
  requestAnimationFrame(trackEyes);

  /* ── Card tilt (mouse only) ── */
  products.addEventListener('pointermove', (e) => {
    const card = e.target.closest('.card');
    if (!card || calm.matches || !canHover.matches) return;
    const box = card.getBoundingClientRect();
    card.style.setProperty('--rx', `${((e.clientY - box.top) / box.height - 0.5) * -8}deg`);
    card.style.setProperty('--ry', `${((e.clientX - box.left) / box.width - 0.5) * 8}deg`);
  });
  products.addEventListener('pointerout', (e) => {
    const card = e.target.closest('.card');
    if (!card || card.contains(e.relatedTarget)) return;
    card.style.removeProperty('--rx');
    card.style.removeProperty('--ry');
  });

  /* ── Add to cart (product shops only) ── */
  function burst(button) {
    if (calm.matches) return;
    const box = button.getBoundingClientRect();
    for (let i = 0; i < 10; i++) {
      const bit = document.createElement('i');
      const angle = (i / 10) * Math.PI * 2;
      bit.className = 'bit';
      bit.setAttribute('aria-hidden', 'true');
      bit.style.left = `${box.left + box.width / 2}px`;
      bit.style.top = `${box.top + box.height / 2}px`;
      bit.style.setProperty('--dx', `${Math.cos(angle) * (50 + (i % 3) * 18)}px`);
      bit.style.setProperty('--dy', `${Math.sin(angle) * (40 + (i % 3) * 14) - 20}px`);
      bit.addEventListener('animationend', () => bit.remove());
      document.body.appendChild(bit);
    }
  }

  products.addEventListener('click', (e) => {
    const button = e.target.closest('.add');
    if (!button) return;
    const copy = BRANDS[current].copy;
    const count = $('#cartCount');

    cart[current] += 1;
    count.textContent = cart[current];
    count.classList.remove('bump');
    void count.offsetWidth;
    count.classList.add('bump');

    button.textContent = copy.addedLabel;
    button.classList.add('added');
    clearTimeout(button.resetTimer);
    button.resetTimer = setTimeout(() => {
      button.textContent = copy.addLabel;
      button.classList.remove('added');
    }, 1400);

    burst(button);
    $('#announce').textContent = `${button.dataset.name} added. ${cart[current]} in your ${copy.cartLabel.toLowerCase()}.`;
  });

  /* ── Boot ── */
  const fromHash = location.hash.slice(1);
  show(BRANDS[fromHash] ? fromHash : CATEGORIES.playful.brands[0], { instant: true });
  window.addEventListener('hashchange', () => {
    const id = location.hash.slice(1);
    if (!BRANDS[id] || id === current) return;
    if (BRANDS[id].category === currentCat) show(id);
    else show(id, { instant: true });
  });
  // Enable transitions only after the first paint, so nothing animates from blank.
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.remove('booting')));
  // Warm up every brand's fonts so the first switch doesn't flash a fallback.
  document.fonts?.ready.then(() => {
    Object.values(BRANDS).forEach(({ fonts }) => {
      document.fonts.load(`1em ${fonts.display}`);
      document.fonts.load(`1em ${fonts.body}`);
    });
  });
})();
