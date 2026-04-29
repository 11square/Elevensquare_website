// Per-slug image generator. Returns inline SVG data URIs so:
//  - every page gets a guaranteed-unique illustration (deterministic from slug+slot),
//  - no humans, no stock-photo lottery, no network dependency,
//  - topic-relevant via category-based icon glyphs.

const SLOTS = ['hero', 'a', 'b', 'c'];
const SIZE = {
  hero: [1200, 900],
  a: [960, 720],
  b: [960, 720],
  c: [1200, 750],
};

// ---------- deterministic hash ----------
function hash(str) {
  let h = 5381;
  for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) >>> 0;
  return h;
}
function rand(seed) {
  // mulberry32
  let t = seed >>> 0;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = t;
    r = Math.imul(r ^ (r >>> 15), r | 1);
    r ^= r + Math.imul(r ^ (r >>> 7), r | 61);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------- palettes (interior / studio tones, no skin tones) ----------
const PALETTES = [
  ['#0F172A', '#1E293B', '#F97316'], // navy -> slate -> orange
  ['#1F2937', '#111827', '#F59E0B'], // graphite -> amber
  ['#0B132B', '#1C2541', '#F97316'], // deep blue -> orange
  ['#3F2A1D', '#5B3A29', '#E8A87C'], // walnut -> tan
  ['#264653', '#2A9D8F', '#E9C46A'], // teal -> mustard
  ['#1A1A2E', '#16213E', '#E94560'], // midnight -> coral
  ['#22223B', '#4A4E69', '#F2E9E4'], // plum -> cream
  ['#1B1B1B', '#2E2E2E', '#D4A373'], // charcoal -> camel
  ['#0E3B43', '#357266', '#FFC15E'], // forest -> gold
  ['#3A2618', '#7B4B3A', '#E6B89C'], // rosewood -> peach
  ['#102A43', '#243B53', '#FFB703'], // ink -> sun
  ['#2B2D42', '#8D99AE', '#EF233C'], // steel -> red
];

// ---------- topic icons (lucide path strings, no humans) ----------
const ICONS = {
  blueprint: 'M3 3h18v18H3z M3 9h18 M9 3v18',
  ruler: 'M3 17l4-4 2 2 4-4 2 2 4-4 2 2 v4z M3 17h18',
  layers: 'M12 3l9 5-9 5-9-5 9-5z M3 14l9 5 9-5 M3 19l9 5 9-5',
  hammer: 'M14 6l6 6-3 3-6-6 3-3z M3 21l8-8',
  warehouse: 'M3 21V9l9-5 9 5v12 M7 21v-7h10v7',
  workshop: 'M4 21V8l8-4 8 4v13 M9 21v-6h6v6',
  workers: 'M3 21l4-7h10l4 7 M9 14V6h6v8',
  tools: 'M14 4l6 6-4 4-6-6 4-4z M3 21l9-9',
  finance: 'M3 21h18 M5 17V8 M10 17V5 M15 17V10 M20 17V7',
  desk: 'M3 6h18v3H3z M5 9v9 M19 9v9',
  dashboard: 'M3 3h8v10H3z M13 3h8v6h-8z M13 11h8v10h-8z M3 15h8v6H3z',
  home: 'M3 11l9-7 9 7v10H3z M9 21v-6h6v6',
  office: 'M4 21V4h16v17 M8 8h2v2H8z M14 8h2v2h-2z M8 14h2v2H8z M14 14h2v2h-2z',
  kitchen: 'M4 4h16v16H4z M4 12h16 M9 4v8 M15 4v8',
  hotel: 'M3 21V8h18v13 M7 13h4v4H7z M13 13h4v4h-4z M3 8l9-5 9 5',
  team: 'M3 21V14h18v7 M7 14V8h10v6',
  briefcase: 'M3 8h18v12H3z M9 8V5h6v3',
  doc: 'M6 3h9l5 5v13H6z M14 3v6h6',
  compare: 'M3 6h18 M3 12h12 M3 18h6',
  calc: 'M5 3h14v18H5z M8 7h8 M8 11h2 M12 11h2 M16 11h0 M8 15h2 M12 15h2 M16 15h0',
  book: 'M4 19V5l8 3 8-3v14l-8 3-8-3z M12 8v14',
};

const SLUG_ICON = {
  planning: 'blueprint',
  'sales-management': 'briefcase',
  'design-management': 'layers',
  budgeting: 'finance',
  'progress-tracking': 'dashboard',
  'quality-management': 'ruler',
  'procurement-management': 'warehouse',
  'production-management': 'workshop',
  'labour-management': 'workers',
  'subcon-management': 'team',
  'asset-equipment': 'tools',
  'material-management': 'layers',
  'project-pl': 'finance',
  'vendor-billing': 'doc',
  'client-invoicing': 'desk',
  'reports-analytics': 'dashboard',
  'residential-interiors': 'home',
  'commercial-fit-outs': 'office',
  'modular-kitchen-wardrobe': 'kitchen',
  'turnkey-design-build': 'hammer',
  'hospitality-retail': 'hotel',
  about: 'team',
  'case-studies': 'doc',
  'whats-new': 'briefcase',
  'feature-comparisons': 'compare',
  'interior-calculators': 'calc',
  'interior-glossary': 'book',
};

// ---------- pretty title from slug ----------
function titleFromSlug(slug) {
  return slug
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

// ---------- SVG factory ----------
function svgFor(slug, slot) {
  const [w, h] = SIZE[slot];
  const seed = hash(`${slug}::${slot}`);
  const r = rand(seed);
  const palette = PALETTES[(seed + SLOTS.indexOf(slot)) % PALETTES.length];
  const [c1, c2, accent] = palette;
  const angle = Math.floor(r() * 360);
  const iconKey = SLUG_ICON[slug] || 'layers';
  const iconPath = ICONS[iconKey];
  const title = titleFromSlug(slug);

  // background blobs
  const blobs = Array.from({ length: 4 }, () => ({
    cx: Math.floor(r() * w),
    cy: Math.floor(r() * h),
    rad: Math.floor(w * (0.18 + r() * 0.22)),
    op: 0.10 + r() * 0.18,
  }));

  // grid lines (architectural feel)
  const lines = [];
  const step = Math.floor(h / 10);
  for (let y = step; y < h; y += step) {
    lines.push(`<line x1="0" y1="${y}" x2="${w}" y2="${y}" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>`);
  }
  for (let x = step; x < w; x += step) {
    lines.push(`<line x1="${x}" y1="0" x2="${x}" y2="${h}" stroke="rgba(255,255,255,0.04)" stroke-width="1"/>`);
  }

  const iconSize = Math.floor(Math.min(w, h) * 0.42);
  const iconX = Math.floor(w * 0.5 - iconSize / 2);
  const iconY = Math.floor(h * 0.42 - iconSize / 2);

  const labelY = Math.floor(h * 0.82);
  const labelFs = Math.max(22, Math.floor(w * 0.034));
  const slotFs = Math.max(13, Math.floor(w * 0.014));

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1" gradientTransform="rotate(${angle} 0.5 0.5)">
      <stop offset="0%" stop-color="${c1}"/>
      <stop offset="100%" stop-color="${c2}"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <rect width="100%" height="100%" fill="url(#glow)"/>
  ${blobs
    .map(
      (b) =>
        `<circle cx="${b.cx}" cy="${b.cy}" r="${b.rad}" fill="${accent}" opacity="${b.op.toFixed(2)}"/>`,
    )
    .join('')}
  ${lines.join('')}
  <g transform="translate(${iconX},${iconY}) scale(${iconSize / 24})" fill="none" stroke="${accent}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" opacity="0.95">
    <path d="${iconPath}"/>
  </g>
  <text x="${w / 2}" y="${labelY}" text-anchor="middle" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="${labelFs}" font-weight="700" fill="#ffffff" opacity="0.96">${title}</text>
  <text x="${w / 2}" y="${labelY + labelFs + 8}" text-anchor="middle" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="${slotFs}" letter-spacing="3" fill="${accent}" opacity="0.85">ELEVENSQUARE · ${slot.toUpperCase()}</text>
</svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function pickImages(slug) {
  const out = {};
  SLOTS.forEach((s) => {
    const src = svgFor(slug, s);
    out[s] = { src, fallback: src };
  });
  return out;
}

export const __SLOTS = SLOTS;
