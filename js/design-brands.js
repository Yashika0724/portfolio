/* ═══════════════════════════════════════════════════
   Design page — brand config
   Colors, fonts and copy for every identity live here.
   Edit a value, refresh, done. (If you change a font family, also
   update the Google Fonts link in design/index.html.)

   Category 1, "Playful & Cute": Pawfect and Zap Soda share one page
   skeleton (nav, hero, mascot, ticker, product cards, footer) built from
   `copy` by design.js and css/design.css.

   Category 2, "Editorial & Experimental": every brand is its own
   component with its own page structure and its own stylesheet.
   Studio Nord  -> js/design-nord.js   + css/design-nord.css
   Orbit        -> js/design-orbit.js  + css/design-orbit.css
   Their `colors` and `fonts` below still drive the page background and
   the switcher while the brand is showing.
   ═══════════════════════════════════════════════════ */

const CATEGORIES = {
  playful:   { name: 'Playful & Cute',            brands: ['pawfect', 'zap'] },
  editorial: { name: 'Editorial & Experimental',  brands: ['nord', 'orbit'] },
};

/* Editorial components register themselves here: COMPONENTS.nord = { mount } */
const COMPONENTS = {};

const BRANDS = {

  /* ───────────── 1. Pawfect ───────────── */
  pawfect: {
    category: 'playful',
    name: 'Pawfect',
    colors: {
      bg: '#fff3f1',       // page
      surface: '#ffffff',  // cards
      ink: '#3b2b52',      // text
      muted: '#6b5a82',    // secondary text
      accent: '#ff93ae',   // buttons
      onAccent: '#2d1d45', // text on buttons
      pop1: '#bfead9',     // mint
      pop2: '#ffe39a',     // butter
      pop3: '#d9ccfa',     // lilac
    },
    fonts: { display: "'Fredoka', sans-serif", body: "'Nunito', sans-serif" },
    copy: {
      wordmark: 'pawfect<span aria-hidden="true">.</span>',
      tagline: 'grooming &amp; treats',
      cartLabel: 'Treat bag',
      eyebrow: 'Now booking tail-waggers',
      headline: ['Fluffy in.', '<em>Fabulous</em> out.'],
      sub: 'Bubble baths, gentle trims and oven-baked treats for the goodest member of your family.',
      cta: 'See the goodies',
      mascotName: 'Biscuit the puppy',
      hint: 'boop Biscuit!',
      ticker: ['warm towels', 'no scary dryers', 'treats included', 'belly rubs free'],
      shelfTitle: 'Picked by very good dogs',
      addLabel: 'Add to cart',
      addedLabel: 'Yay! Added',
      products: [
        { art: 'bottle', name: 'Bubble Bath Day', desc: 'Oat shampoo, a warm towel and one very proud pup.', price: '₹899' },
        { art: 'bone', name: 'Peanut Pup Biscuits', desc: 'Baked in small batches. Tail wags guaranteed.', price: '₹349' },
        { art: 'brush', name: 'The Floof Brush', desc: 'Soft bristles for tangles (and drama).', price: '₹549' },
      ],
      footerBig: 'See you at bath time!',
      footerSmall: 'Open Tue–Sun · Walk-ins and wiggles welcome',
    },
  },

  /* ───────────── 3. Zap Soda ───────────── */
  zap: {
    category: 'playful',
    name: 'Zap Soda',
    colors: {
      bg: '#ffe21f',
      surface: '#fffdf2',
      ink: '#17062b',
      muted: '#3d2a55',
      accent: '#ff3d8f',
      onAccent: '#17062b',
      pop1: '#3b1fe8',     // electric blue
      pop2: '#18e08b',     // lime
      pop3: '#ff7a1a',     // orange
    },
    fonts: { display: "'Dela Gothic One', sans-serif", body: "'Archivo', sans-serif" },
    copy: {
      wordmark: 'ZAP!',
      tagline: 'loud soda co.',
      cartLabel: 'Stash',
      eyebrow: '⚡ 100% unbothered fizz',
      headline: ['SIP', '<em>LOUD!</em>'],
      sub: 'Real fruit. Violent bubbles. Zero boring. Your taste buds have been notified.',
      cta: 'Grab a can',
      mascotName: 'Fizz the soda can',
      hint: 'SMACK THE CAN',
      ticker: ['real fruit', 'big fizz', 'no snoozing', 'shake responsibly'],
      shelfTitle: 'Pick your chaos',
      addLabel: 'Add to cart',
      addedLabel: 'BOOM!',
      products: [
        { art: 'mango', name: 'Mango Mayhem', desc: 'A tropical holiday that got out of hand.', price: '₹99' },
        { art: 'berry', name: 'Berry Riot', desc: 'Blue raspberry that refuses to behave.', price: '₹99' },
        { art: 'lime', name: 'Lime Lightning', desc: 'Sour enough to wake your ancestors.', price: '₹99' },
      ],
      footerBig: 'STAY FIZZY',
      footerSmall: 'Best served ice cold and slightly shaken.',
    },
  },

  /* ═══════════════ CATEGORY 2 · EDITORIAL & EXPERIMENTAL ═══════════════ */

  /* ───────────── 3. Studio Nord — Swiss-minimal ceramics ───────────── */
  nord: {
    category: 'editorial',
    component: true,
    name: 'Studio Nord',
    colors: {
      bg: '#efece6',       // off-white
      surface: '#e4e0d8',
      ink: '#0a0a0a',      // black
      muted: '#5d5952',
      accent: '#c2410c',   // burnt orange (the only colour)
      onAccent: '#efece6',
      pop1: '#0a0a0a',
      pop2: '#c2410c',
      pop3: '#cbc6bb',     // hairlines
    },
    fonts: { display: "'Inter Tight', sans-serif", body: "'Inter Tight', sans-serif" },
    copy: {
      name: ['Studio', 'Nord'],
      meta: ['Ceramic studio', 'North Quay'],
      statement: 'Quiet objects for busy kitchens.',
      caption: 'Fig. 01. Every piece is made in editions of forty or fewer.',
      indexTitle: 'Index',
      indexNote: 'Autumn collection, three objects',
      columns: ['No.', 'Object', 'Material', 'Price'],
      products: [
        { no: '01', name: 'Vessel No. 4', note: 'Tall vase, matte glaze', material: 'Stoneware, ed. 40', price: '₹6,400', shape: 'vessel' },
        { no: '02', name: 'Tea Bowl, pair', note: 'Hand-thrown, unglazed foot', material: 'Porcelain, ed. 60', price: '₹3,200', shape: 'bowl' },
        { no: '03', name: 'Plate Series', note: 'Set of four, 22 cm', material: 'Stoneware, ed. 30', price: '₹2,800', shape: 'plate' },
      ],
      visit: { title: 'Visit', lines: ['12 Kiln Lane', 'Thu to Sun, 11 to 17'] },
      next: { title: 'Next firing', lines: ['14 November'] },
      footerSmall: 'A fictional studio. Design and code by Yashika Sharma.',
    },
  },

  /* ───────────── 4. Orbit — futuristic gadget and sneaker drops ───────────── */
  orbit: {
    category: 'editorial',
    component: true,
    name: 'Orbit',
    colors: {
      bg: '#e8ecf0',       // pale silver
      surface: '#f7f9fb',
      ink: '#1e242c',      // graphite (text only)
      muted: '#5a6573',
      accent: '#46688f',   // steel blue
      onAccent: '#ffffff',
      pop1: '#8d9bad',     // silver
      pop2: '#46688f',
      pop3: '#c9d2dc',
    },
    fonts: { display: "'Outfit', sans-serif", body: "'Outfit', sans-serif" },
    copy: {
      label: 'Drop 07',
      headline: ['Weightless', 'by design.'],
      sub: 'Three objects, machined from a single idea. Released once, in numbered batches, then retired.',
      countdownLabel: 'Next release in',
      units: ['Days', 'Hrs', 'Min', 'Sec'],
      specs: ['Cast aluminium', 'Batch of 700', 'Mirror finish'],
      timelineTitle: 'The drop schedule',
      timelineHint: 'Scroll to follow the release',
      releases: [
        { id: 'core', when: 'Fri 14 Nov', time: '18:00', name: 'Core Speaker', desc: 'A 120 mm sphere of sound. Room-filling, with no visible seams.', price: '₹24,900', art: 'core' },
        { id: 'halo', when: 'Fri 21 Nov', time: '18:00', name: 'Halo Band', desc: 'A continuous ring of polished titanium that tracks the day quietly.', price: '₹12,500', art: 'halo' },
        { id: 'vector', when: 'Fri 28 Nov', time: '18:00', name: 'Vector Runner', desc: 'A chrome-plated runner on a single-piece sole. Light enough to forget.', price: '₹18,900', art: 'vector' },
        { id: 'next', when: 'Dec', time: 'TBA', name: 'Drop 08', desc: 'Signal received. Details to follow.', price: '', art: 'next' },
      ],
      reserve: 'Reserve',
      footer: 'A fictional brand. Design and code by Yashika Sharma.',
    },
  },
};
