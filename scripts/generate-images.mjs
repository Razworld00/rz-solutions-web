// Generates the abstract AI/tech background SVGs used by the corporate website theme layout.
// Usage: node scripts/generate-images.mjs
import { writeFileSync } from 'node:fs';

const OUT = new URL('../public/images/', import.meta.url);

function hexGrid(width, height, col, row) {
  // Hexagonal grid lines in dark teal.
  const cols = Math.ceil(width / col), rows = Math.ceil(height / row);
  const lines = [];
  const r = col / 1.5;
  for (let j = 0; j <= rows; j++) {
    const y = j * row;
    const x0 = j % 2 ? col / 2 : 0;
    for (let i = -1; i <= cols + 1; i++) {
      const x = x0 + i * col;
      if (x > -col && x < width + col) lines.push(`M${x} ${y} L${x + col * 0.6} ${y - r} L${x + col * 0.6 + col * 0.9} ${y - r}`);
      if (x > -col && x < width + col) lines.push(`M${x} ${y} L${x + col * 0.6} ${y + r} L${x + col * 0.6 + col * 0.9} ${y + r}`);
    }
  }
  return lines.join('');
}

const heroTechBg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" width="1600" height="900">
  <defs>
    <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#070d1a"/>
      <stop offset="0.55" stop-color="#081230"/>
      <stop offset="1" stop-color="#070d1a"/>
    </linearGradient>
    <radialGradient id="tealGlow" cx="0.5" cy="0.3" r="0.6">
      <stop offset="0" stop-color="#2ed4bf" stop-opacity="0.5"/>
      <stop offset="1" stop-color="#2ed4bf" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="violetGlow" cx="0.5" cy="0.55" r="0.5">
      <stop offset="0" stop-color="#b28dff" stop-opacity="0.4"/>
      <stop offset="1" stop-color="#b28dff" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="nodeGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#f4f6fb"/>
      <stop offset="0.4" stop-color="#f4f6fb" stop-opacity="0.6"/>
      <stop offset="1" stop-color="#f4f6fb" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1600" height="900" fill="url(#bgGrad)"/>
  <circle cx="340" cy="150" r="340" fill="url(#tealGlow)"/>
  <circle cx="1280" cy="760" r="340" fill="url(#violetGlow)"/>
  <g stroke="#3ed4bf" stroke-opacity="0.18" stroke-width="1.2" fill="none">${hexGrid(1600, 900, 95, 52)}</g>
  <g stroke="#7ab3ff" stroke-opacity="0.45" stroke-width="2">
    <path d="M420 340 L560 400 L680 460"/>
    <path d="M700 300 L800 340 L900 400"/>
    <path d="M200 520 L300 600"/>
    <path d="M1000 130 L1120 210 L1240 280"/>
    <path d="M1350 500 L1430 570"/>
  </g>
  <g fill="#2ed4bf" filter="url(#nodeGlow)">
    <circle cx="420" cy="340" r="14"/>
    <circle cx="560" cy="400" r="10"/>
    <circle cx="680" cy="460" r="8"/>
    <circle cx="700" cy="300" r="12"/>
    <circle cx="800" cy="340" r="7"/>
    <circle cx="900" cy="400" r="9"/>
    <circle cx="200" cy="520" r="11"/>
    <circle cx="300" cy="600" r="8"/>
    <circle cx="1000" cy="130" r="10"/>
    <circle cx="1120" cy="210" r="8"/>
    <circle cx="1240" cy="280" r="7"/>
    <circle cx="1350" cy="500" r="10"/>
    <circle cx="1430" cy="570" r="7"/>
    <circle cx="560" cy="160" r="9"/>
    <circle cx="1050" cy="690" r="9"/>
  </g>
</svg>`;

const aboutAiVision = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" width="1600" height="900">
  <defs>
    <linearGradient id="aiGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0b3b3b"/>
      <stop offset="1" stop-color="#081c2a"/>
    </linearGradient>
    <radialGradient id="t1" cx="0.25" cy="0.35" r="0.45">
      <stop offset="0" stop-color="#2ed4bf" stop-opacity="0.6"/>
      <stop offset="1" stop-color="#2ed4bf" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="t2" cx="0.75" cy="0.65" r="0.4">
      <stop offset="0" stop-color="#b28dff" stop-opacity="0.5"/>
      <stop offset="1" stop-color="#b28dff" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="node1" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#f4f6fb"/>
      <stop offset="0.35" stop-color="#f4f6fb" stop-opacity="0.7"/>
      <stop offset="1" stop-color="#f4f6fb" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="lineA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3ed4bf"/><stop offset="1" stop-color="#7ab3ff" stop-opacity="0.4"/></linearGradient>
    <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
  </defs>
  <rect width="1600" height="900" fill="url(#aiGrad)"/>
  <circle cx="340" cy="300" r="430" fill="url(#t1)"/>
  <circle cx="1240" cy="700" r="430" fill="url(#t2)"/>
  <g stroke="#3ed4bf" stroke-opacity="0.22" stroke-width="1.5">
    <path d="M430 260 L610 340 L760 420 L900 300"/>
    <path d="M420 380 L560 460 L700 540"/>
    <path d="M880 250 L1010 330 L1150 410"/>
    <path d="M500 700 L650 780"/>
  </g>
  <g fill="#2ed4bf" filter="url(#softGlow)"><circle cx="430" cy="260" r="16"/><circle cx="560" cy="460" r="11"/><circle cx="700" cy="540" r="8"/><circle cx="880" cy="250" r="12"/><circle cx="1010" cy="330" r="10"/><circle cx="1150" cy="410" r="7"/><circle cx="420" cy="380" r="9"/><circle cx="760" cy="420" r="7"/><circle cx="500" cy="700" r="10"/></g>
</svg>`;

const razcodeConcept = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" width="1600" height="900">
  <defs>
    <linearGradient id="vGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1a0a30"/>
      <stop offset="0.6" stop-color="#1c1032"/>
      <stop offset="1" stop-color="#0e0620"/>
    </linearGradient>
    <radialGradient id="vGlow" cx="0.7" cy="0.6" r="0.55">
      <stop offset="0" stop-color="#b28dff" stop-opacity="0.5"/>
      <stop offset="1" stop-color="#b28dff" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="tealHub" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#3ed4bf" stop-opacity="0.9"/>
      <stop offset="1" stop-color="#3ed4bf" stop-opacity="0.2"/>
    </radialGradient>
    <filter id="ghost" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="18"/></filter>
    <filter id="ghost2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>
  </defs>
  <rect width="1600" height="900" fill="url(#vGrad)"/>
  <circle cx="1220" cy="700" r="430" fill="url(#vGlow)"/>
  <g fill="#b28dff" filter="url(#ghost)"><path d="M420 300 L520 360 L620 300 L720 360 L780 300"/><path d="M420 520 L520 460 L620 520"/></g>
  <g fill="#3ed4bf" filter="url(#ghost2)"><path d="M800 380 L880 420 L940 380"/><path d="M800 520 L880 560 L940 520"/></g>
  <circle cx="500" cy="450" r="30" fill="#f4f6fb" filter="url(#ghost2)"/>
  <circle cx="880" cy="640" r="24" fill="#f4f6fb" filter="url(#ghost2)"/>
  <circle cx="1020" cy="520" r="10" fill="#f4f6fb" filter="url(#ghost2)"/>
  <circle cx="500" cy="450" r="16" fill="#b28dff" filter="url(#ghost2)"><animateTransform attributeName="transform" type="rotate" from="0 500 450" to="360 500 450" dur="9s" repeatCount="indefinite"/></circle>
  <circle cx="880" cy="640" r="12" fill="#7ab3ff" filter="url(#ghost2)"/>
</svg>`;

const servicesCollage = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" width="1600" height="900">
  <defs>
    <linearGradient id="sGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0a1324"/>
      <stop offset="1" stop-color="#070f21"/>
    </linearGradient>
    <radialGradient id="panelBg" cx="0.5" cy="0.5" r="0.8">
      <stop offset="0" stop-color="#13203a"/>
      <stop offset="1" stop-color="#0d1730"/>
    </radialGradient>
    <filter id="panelGlow" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="8"/></filter>
  </defs>
  <rect width="1600" height="900" fill="url(#sGrad)"/>
  <g stroke="#2ed4bf" stroke-opacity="0.08" stroke-width="1">
    <path d="M260 120 L520 120" /><path d="M1040 120 L1290 120"/>
    <path d="M180 220 L340 220 L360 320"/>
    <path d="M580 200 L740 200 L760 300"/>
    <path d="M900 260 L1060 260 L1090 360"/>
    <path d="M1240 150 L1380 150"/>
  </g>
  <!-- six floating panels -->
  <g>
    <rect x="180" y="330" width="300" height="360" rx="16" fill="url(#panelBg)" filter="url(#panelGlow)"/>
    <rect x="580" y="320" width="290" height="380" rx="16" fill="url(#panelBg)" filter="url(#panelGlow)"/>
    <rect x="1000" y="280" width="310" height="420" rx="16" fill="url(#panelBg)" filter="url(#panelGlow)"/>
    <rect x="220" y="540" width="330" height="340" rx="16" fill="url(#panelBg)" filter="url(#panelGlow)"/>
    <rect x="640" y="600" width="280" height="300" rx="16" fill="url(#panelBg)" filter="url(#panelGlow)"/>
    <rect x="1030" y="620" width="330" height="280" rx="16" fill="url(#panelBg)" filter="url(#panelGlow)"/>
  </g>
  <g fill="#3ed4bf" opacity="0.2">
    ${(() => {
      const dots = [];
      let seed = 7;
      const rnd = (n) => ((seed = (seed * 1103515245 + 12345) % 2147483648) % n);
      for (let i = 0; i < 60; i++) {
        dots.push(`<circle cx="${400 + rnd(1500)}" cy="${120 + rnd(660)}" r="2"/>`);
      }
      return dots.join('');
    })()}
  </g>
  <g fill="#b28dff" opacity="0.15">
    <circle cx="200" cy="80" r="8"/><circle cx="1400" cy="150" r="6"/><circle cx="150" cy="500" r="5"/>
  </g>
</svg>`;

const files = {
  'hero-tech-bg.svg': heroTechBg,
  'about-ai-vision.svg': aboutAiVision,
  'razcode-concept.svg': razcodeConcept,
  'services-collage.svg': servicesCollage,
};

for (const [name, content] of Object.entries(files)) {
  writeFileSync(new URL(name, OUT), content);
  console.log(`wrote public/images/${name} (${content.length} bytes)`);
}
