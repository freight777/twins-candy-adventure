// Little drawings for the pictures no emoji has: an axolotl, and a squishy (a dumpling toy with a face). Plain SVG, sized by
// the text around them (1em), so they sit in a line of text like an emoji and fill the page picture the same way.
const axolotl = `<svg viewBox="0 0 120 100" width="1.25em" height="1em" aria-hidden="true">
  <g fill="none" stroke="#ff6fae" stroke-width="5" stroke-linecap="round">
    <path d="M38 30 26 16M34 38 18 30M34 48 16 48"/><path d="M78 30 90 16M82 38 98 30M82 48 100 48"/>
  </g>
  <path d="M96 74c14 2 20-8 22-16-8 10-16 8-22 6z" fill="#ffa3cf"/>
  <ellipse cx="74" cy="72" rx="30" ry="16" fill="#ffb8d9"/>
  <ellipse cx="58" cy="44" rx="27" ry="23" fill="#ffc6e1"/>
  <ellipse cx="60" cy="84" rx="6" ry="5" fill="#ffa3cf"/><ellipse cx="88" cy="85" rx="6" ry="5" fill="#ffa3cf"/>
  <circle cx="47" cy="42" r="5" fill="#3b2140"/><circle cx="69" cy="42" r="5" fill="#3b2140"/>
  <circle cx="48.5" cy="40.5" r="1.6" fill="#fff"/><circle cx="70.5" cy="40.5" r="1.6" fill="#fff"/>
  <path d="M50 53q8 7 16 0" fill="none" stroke="#3b2140" stroke-width="3" stroke-linecap="round"/>
  <circle cx="40" cy="52" r="4" fill="#ff8fc0" opacity=".7"/><circle cx="76" cy="52" r="4" fill="#ff8fc0" opacity=".7"/>
</svg>`;
const squishy = `<svg viewBox="0 0 120 100" width="1.2em" height="1em" aria-hidden="true">
  <path d="M10 70C10 38 34 18 60 18s50 20 50 52c0 12-12 16-50 16S10 82 10 70z" fill="#fff6ea" stroke="#f0d2b0" stroke-width="3"/>
  <path d="M40 24q6 10 2 18M60 18v18M80 24q-6 10-2 18" fill="none" stroke="#f0d2b0" stroke-width="3" stroke-linecap="round"/>
  <circle cx="44" cy="58" r="5" fill="#3b2140"/><circle cx="76" cy="58" r="5" fill="#3b2140"/>
  <circle cx="45.5" cy="56.5" r="1.6" fill="#fff"/><circle cx="77.5" cy="56.5" r="1.6" fill="#fff"/>
  <path d="M54 66q6 6 12 0" fill="none" stroke="#3b2140" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="34" cy="68" rx="6" ry="4" fill="#ffb3cf" opacity=".8"/><ellipse cx="86" cy="68" rx="6" ry="4" fill="#ffb3cf" opacity=".8"/>
</svg>`;
// several squishies: three in a heap, a pink and a mint one behind
const squishies = `<svg viewBox="0 0 150 100" width="1.5em" height="1em" aria-hidden="true">
  <g transform="translate(-4 -14) scale(.7)">${squishy.replace(/^<svg[^>]*>|<\/svg>$/g, '').replace(/#fff6ea/g, '#ffd6ea')}</g>
  <g transform="translate(66 -14) scale(.7)">${squishy.replace(/^<svg[^>]*>|<\/svg>$/g, '').replace(/#fff6ea/g, '#d6f5e6')}</g>
  <g transform="translate(28 10) scale(.75)">${squishy.replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>
</svg>`;
export const DRAWINGS = { axolotl, squishy, squishies };
