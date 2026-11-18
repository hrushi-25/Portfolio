const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'public', 'landing-pages', 'inner-green-assets');
fs.mkdirSync(dir, { recursive: true });

const svgEthos = Buffer.from(`
<svg width="800" height="1000" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#02130a"/>
      <stop offset="50%" stop-color="#062817"/>
      <stop offset="100%" stop-color="#020c06"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#10b981" stop-opacity="0.4"/>
      <stop offset="60%" stop-color="#059669" stop-opacity="0.1"/>
      <stop offset="100%" stop-color="#02130a" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#bg)"/>
  <circle cx="400" cy="450" r="380" fill="url(#glow)"/>
  
  <g stroke="#34d399" stroke-opacity="0.25" stroke-width="1.5" fill="none">
    <circle cx="400" cy="450" r="240"/>
    <circle cx="400" cy="450" r="160"/>
    <circle cx="400" cy="450" r="80"/>
    <path d="M400 50 L400 850 M50 450 L750 450"/>
  </g>
  
  <path d="M400 200 C480 320 520 480 400 680 C280 480 320 320 400 200 Z" fill="#10b981" fill-opacity="0.2" stroke="#6ee7b7" stroke-width="2"/>
  <path d="M400 250 C450 350 480 470 400 630 C320 470 350 350 400 250 Z" fill="#059669" fill-opacity="0.25" stroke="#34d399" stroke-width="1.5"/>
  <line x1="400" y1="220" x2="400" y2="660" stroke="#a7f3d0" stroke-width="2" stroke-dasharray="4,4"/>
  
  <text x="80" y="120" font-family="sans-serif" font-size="14" letter-spacing="4" fill="#34d399" font-weight="600">SYLVA // LIVING SYSTEMS</text>
  <text x="80" y="170" font-family="sans-serif" font-size="34" fill="#ffffff" font-weight="300">Living Architecture Ethos</text>
  <text x="80" y="820" font-family="sans-serif" font-size="14" fill="#a7f3d0" letter-spacing="2">SPEC: HARMONY • SUSTAINABILITY • SPEED</text>
  <text x="80" y="855" font-family="sans-serif" font-size="12" fill="#6ee7b7" opacity="0.8">BIO-COMPUTATIONAL ECOSYSTEM 2026</text>
</svg>
`);

const svgEcostove = Buffer.from(`
<svg width="800" height="1000" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg2" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#03120b"/>
      <stop offset="50%" stop-color="#0a261a"/>
      <stop offset="100%" stop-color="#020c06"/>
    </linearGradient>
    <radialGradient id="core" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#34d399" stop-opacity="0.5"/>
      <stop offset="50%" stop-color="#059669" stop-opacity="0.15"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#bg2)"/>
  <circle cx="400" cy="480" r="320" fill="url(#core)"/>
  
  <g stroke="#10b981" stroke-opacity="0.3" stroke-width="1.5" fill="none">
    <polygon points="400,220 620,350 620,610 400,740 180,610 180,350"/>
    <polygon points="400,280 560,370 560,590 400,680 240,590 240,370"/>
    <circle cx="400" cy="480" r="100" stroke="#6ee7b7" stroke-width="2"/>
    <circle cx="400" cy="480" r="40" fill="#10b981" fill-opacity="0.4"/>
  </g>
  
  <text x="80" y="120" font-family="sans-serif" font-size="14" letter-spacing="4" fill="#34d399" font-weight="600">SYSTEM // ECOSTOVE NODE</text>
  <text x="80" y="170" font-family="sans-serif" font-size="34" fill="#ffffff" font-weight="300">Sustainable Compute Engine</text>
  <text x="80" y="820" font-family="sans-serif" font-size="14" fill="#34d399" letter-spacing="2">EFFICIENCY: 99.4% • THERMAL: OPTIMAL</text>
  <text x="80" y="855" font-family="sans-serif" font-size="12" fill="#6ee7b7" opacity="0.8">ACTIVE NODE MUMBAI // HIGH PERFORMANCE DIGITAL CORE</text>
</svg>
`);

Promise.all([
  sharp(svgEthos).jpeg({ quality: 95 }).toFile(path.join(dir, 'card-ethos.jpg')),
  sharp(svgEcostove).jpeg({ quality: 95 }).toFile(path.join(dir, 'card-ecostove.jpg'))
]).then(() => {
  console.log('Successfully generated Sylva card assets');
}).catch(err => {
  console.error(err);
  process.exit(1);
});
