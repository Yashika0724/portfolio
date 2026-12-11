/* ═══════════════════════════════════════════════════
   Design page — original SVG artwork
   Mascots are layered groups so ears, flame, arms and pupils can move.
   ═══════════════════════════════════════════════════ */

/* One trackable eye. `.pupil` is moved by design.js. */
function eye(cx, cy, r, pr, ink, lid = '') {
  return `
  <g class="eye">
    <circle class="eye-white" cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${ink}" stroke-width="5"/>
    <g class="pupil" data-travel="${r - pr - 3}">
      <circle cx="${cx}" cy="${cy}" r="${pr}" fill="${ink}"/>
      <circle cx="${cx + pr * 0.34}" cy="${cy - pr * 0.36}" r="${pr * 0.34}" fill="#fff"/>
      <circle cx="${cx - pr * 0.38}" cy="${cy + pr * 0.38}" r="${pr * 0.16}" fill="#fff"/>
    </g>
    ${lid}
  </g>`;
}

const MASCOTS = {

  /* Biscuit — fluffy pup fresh out of the bath */
  pawfect: () => {
    const ink = '#3b2b52';
    return `
    <svg viewBox="0 0 400 400" aria-hidden="true" focusable="false">
      <ellipse class="m-shadow" cx="200" cy="372" rx="105" ry="14" fill="${ink}" opacity=".12"/>
      <g class="m-tail"><path d="M290 300c42 0 62-26 52-50-6-14-26-8-20 6 4 12-10 22-36 18z" fill="#f6c690" stroke="${ink}" stroke-width="6" stroke-linejoin="round"/></g>
      <path d="M112 372c-8-62 22-104 88-104s96 42 88 104z" fill="#f9d5a7" stroke="${ink}" stroke-width="6" stroke-linejoin="round"/>
      <ellipse cx="164" cy="365" rx="30" ry="18" fill="#fff6ea" stroke="${ink}" stroke-width="6"/>
      <ellipse cx="236" cy="365" rx="30" ry="18" fill="#fff6ea" stroke="${ink}" stroke-width="6"/>
      <g class="m-ear m-ear-l"><path d="M112 108C62 98 32 150 46 214c8 36 46 40 64 6 18-34 30-78 2-112z" fill="#c98a5e" stroke="${ink}" stroke-width="6"/></g>
      <g class="m-ear m-ear-r"><path d="M288 108c50-10 80 42 66 106-8 36-46 40-64 6-18-34-30-78-2-112z" fill="#c98a5e" stroke="${ink}" stroke-width="6"/></g>
      <path d="M200 62c26-2 40 8 50 18 34 6 62 40 62 92 0 74-48 118-112 118S88 246 88 172c0-52 28-86 62-92 10-10 24-20 50-18z" fill="#f9d5a7" stroke="${ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M170 76c-6-24 18-36 30-22 4-22 38-18 32 8 18-4 24 20 4 26-20 4-52 2-66-12z" fill="#fff6ea" stroke="${ink}" stroke-width="6" stroke-linejoin="round"/>
      <ellipse cx="200" cy="232" rx="62" ry="46" fill="#fff6ea"/>
      ${eye(153, 170, 32, 21, ink)}
      ${eye(247, 170, 32, 21, ink)}
      <ellipse cx="116" cy="222" rx="18" ry="11" fill="#ff93ae" opacity=".7"/>
      <ellipse cx="284" cy="222" rx="18" ry="11" fill="#ff93ae" opacity=".7"/>
      <g class="m-tongue"><path d="M184 244c0 36 32 36 32 0z" fill="#ff7d9c" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/></g>
      <path d="M200 224v16m0 0c-6 14-30 14-36 0m36 0c6 14 30 14 36 0" fill="none" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>
      <path d="M181 210c0-14 38-14 38 0 0 9-13 17-19 17s-19-8-19-17z" fill="${ink}"/>
      <g class="m-bow" stroke="${ink}" stroke-width="6" stroke-linejoin="round" fill="#bfead9">
        <path d="M200 296l-44-18v38zM200 296l44-18v38z"/><circle cx="200" cy="296" r="13" fill="#ffe39a"/>
      </g>
      <g fill="#fff" stroke="${ink}" stroke-width="4">
        <g class="m-bubble"><circle cx="62" cy="76" r="20"/><circle cx="55" cy="69" r="5" fill="#d9ccfa" stroke="none"/></g>
        <g class="m-bubble b2"><circle cx="340" cy="62" r="13"/></g>
        <g class="m-bubble b3"><circle cx="356" cy="108" r="8"/></g>
      </g>
    </svg>`;
  },

  /* Fizz — a soda can that cannot sit still */
  zap: () => {
    const ink = '#17062b';
    return `
    <svg viewBox="0 0 400 400" aria-hidden="true" focusable="false">
      <ellipse class="m-shadow" cx="200" cy="378" rx="110" ry="13" fill="${ink}" opacity=".22"/>
      <g stroke="${ink}" stroke-width="13" stroke-linecap="round" fill="none">
        <path d="M164 326l-10 34M236 326l10 34"/>
      </g>
      <g fill="#fffdf2" stroke="${ink}" stroke-width="7" stroke-linejoin="round">
        <path d="M158 350c-30-4-52 8-50 22h58zM242 350c30-4 52 8 50 22h-58z"/>
      </g>
      <g class="m-arm m-arm-l" fill="none" stroke="${ink}" stroke-width="13" stroke-linecap="round">
        <path d="M118 218c-40 6-58-20-54-52"/><circle cx="62" cy="152" r="19" fill="#fffdf2" stroke-width="7"/>
      </g>
      <g class="m-arm m-arm-r" fill="none" stroke="${ink}" stroke-width="13" stroke-linecap="round">
        <path d="M282 232c38 4 52 26 50 48"/><circle cx="334" cy="294" r="19" fill="#fffdf2" stroke-width="7"/>
      </g>
      <g class="m-straw"><path d="M244 88l30-62 40-8" fill="none" stroke="${ink}" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/><path d="M244 88l30-62 40-8" fill="none" stroke="#18e08b" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></g>
      <path d="M112 96c0-18 40-30 88-30s88 12 88 30v208c0 18-40 30-88 30s-88-12-88-30z" fill="#ff3d8f" stroke="${ink}" stroke-width="8"/>
      <ellipse cx="200" cy="96" rx="88" ry="28" fill="#d9d4ea" stroke="${ink}" stroke-width="8"/>
      <ellipse cx="200" cy="96" rx="52" ry="13" fill="#aaa3c4" stroke="${ink}" stroke-width="5"/>
      <path d="M114 262c40 22 132 22 172 0v36c-40 24-132 24-172 0z" fill="#3b1fe8" stroke="${ink}" stroke-width="6"/>
      <path d="M132 128v112" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".55"/>
      <g class="m-bolt"><path d="M148 20l-34 58h24l-10 40 46-62h-26l18-36z" fill="#ffe21f" stroke="${ink}" stroke-width="7" stroke-linejoin="round"/></g>
      ${eye(165, 172, 35, 21, ink)}
      ${eye(240, 168, 41, 25, ink)}
      <path d="M146 224c14 52 96 52 112-4-34 14-78 16-112 4z" fill="${ink}" stroke="${ink}" stroke-width="7" stroke-linejoin="round"/>
      <path d="M176 254c14-14 42-14 52-2-12 14-38 16-52 2z" fill="#ff7a1a"/>
      <path d="M168 232c20 6 46 6 68-1l-4 10c-18 5-42 5-60 1z" fill="#fff"/>
      <text x="200" y="312" text-anchor="middle" font-family="'Dela Gothic One', sans-serif" font-size="30" fill="#ffe21f">ZAP!</text>
      <g fill="#fffdf2" stroke="${ink}" stroke-width="5">
        <circle class="m-bubble" cx="344" cy="118" r="16"/><circle class="m-bubble b2" cx="66" cy="272" r="11"/><circle class="m-bubble b3" cx="360" cy="186" r="8"/>
      </g>
    </svg>`;
  },
};

/* ── Product illustrations ── */
const can = (body, fruit) => `
  <g transform="rotate(-9 100 80)">
    <rect x="62" y="20" width="76" height="122" rx="16" fill="${body}" stroke="#17062b" stroke-width="6"/>
    <rect x="70" y="12" width="60" height="14" rx="6" fill="#d9d4ea" stroke="#17062b" stroke-width="5"/>
    <path d="M74 38v66" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".55"/>
    ${fruit}
  </g>
  <path d="M168 24l-14 26h11l-5 18 22-30h-12l8-14z" fill="#fffdf2" stroke="#17062b" stroke-width="4" stroke-linejoin="round"/>
  <circle cx="34" cy="116" r="9" fill="#fffdf2" stroke="#17062b" stroke-width="4"/>`;

const ART = {
  /* Pawfect */
  bottle: `<g stroke="#3b2b52" stroke-width="5" stroke-linejoin="round">
    <rect x="66" y="52" width="62" height="92" rx="24" fill="#bfead9"/>
    <rect x="84" y="34" width="26" height="20" rx="4" fill="#fff"/>
    <path d="M88 34v-14h36v10h-18v4" fill="#ffe39a"/>
    <circle cx="97" cy="98" r="19" fill="#fff"/>
    <g fill="#fff"><circle cx="150" cy="52" r="14"/><circle cx="166" cy="82" r="8"/><circle cx="44" cy="112" r="11"/></g>
  </g><path d="M89 101q8 8 16 0" fill="none" stroke="#3b2b52" stroke-width="4" stroke-linecap="round"/>`,
  bone: `<g stroke="#3b2b52" stroke-width="5" stroke-linejoin="round" fill="#f2bd7c">
    <path transform="rotate(-18 100 80)" d="M62 64h76c4-26 40-14 27 8 22 13 4 44-17 26l-10-2H62l-10 2c-21 18-39-13-17-26-13-22 23-34 27-8z"/>
    <g fill="#3b2b52" stroke="none"><circle cx="82" cy="86" r="4"/><circle cx="100" cy="80" r="4"/><circle cx="118" cy="74" r="4"/></g>
    <path d="M156 130c-10-12 4-22 10-10 6-12 20-2 10 10l-10 10z" fill="#ff93ae"/>
  </g>`,
  brush: `<g stroke="#3b2b52" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" transform="rotate(-24 100 80)">
    <path d="M58 90v24M76 90v28M94 90v30M112 90v28M130 90v24"/>
    <rect x="44" y="58" width="100" height="36" rx="18" fill="#d9ccfa"/>
    <rect x="130" y="64" width="56" height="22" rx="11" fill="#ff93ae"/>
    <circle cx="74" cy="76" r="7" fill="#fff"/>
  </g>`,

  /* Zap — three cans */
  mango: can('#ff7a1a', '<circle cx="100" cy="86" r="24" fill="#ffe21f" stroke="#17062b" stroke-width="5"/><path d="M100 62c4-14 18-16 24-10-6 10-16 12-24 10z" fill="#18e08b" stroke="#17062b" stroke-width="4"/>'),
  berry: can('#3b1fe8', '<g fill="#ff3d8f" stroke="#17062b" stroke-width="4"><circle cx="88" cy="80" r="14"/><circle cx="114" cy="80" r="14"/><circle cx="101" cy="102" r="14"/></g>'),
  lime: can('#18e08b', '<circle cx="100" cy="86" r="26" fill="#e9ff8a" stroke="#17062b" stroke-width="5"/><path d="M100 62v48M76 86h48M83 69l34 34M117 69l-34 34" stroke="#17062b" stroke-width="3"/>'),
};
