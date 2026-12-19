#!/usr/bin/env node
// Generates the social-card PNGs from SVG templates, using the site's own
// design tokens. Run: `node scripts/og.mjs` (requires devDependency
// @resvg/resvg-js). Output: public/og.png (1200x630, og:image /
// twitter:card summary_large_image) and public/og-square.png (800x800,
// the square variant AI-agent crawlers prefer).
//
// Edit the SVG templates below and re-run to regenerate the images.

import { Resvg } from '@resvg/resvg-js';
import { readFileSync, writeFileSync } from 'node:fs';

const logo = readFileSync('public/logo.png').toString('base64');
const logoHref = `data:image/png;base64,${logo}`;

// Site tokens (src/pages/index.astro)
const C = {
  bg: '#0a0a0b',
  soft: '#101012',
  text: '#ededed',
  dim: '#a0a0a6',
  faint: '#6e6e76',
  accent: '#4ade80',
  hairline: 'rgba(255,255,255,0.08)',
};

const installCmd =
  'curl -fsSL https://raw.githubusercontent.com/modelworks-ai/quack/main/install/install.sh | bash';

// Corner "+" mark (the site's hairline-frame corner detail).
function plus(x, y) {
  return `<path d="M${x - 9} ${y}h18M${x} ${y - 9}v18" fill="none" stroke="${C.faint}" stroke-width="1.5" stroke-linecap="round"/>`;
}

const wide = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="${C.bg}"/>
  <rect x="20" y="20" width="1160" height="590" fill="none" stroke="${C.hairline}" stroke-width="1"/>
  ${plus(20, 20)}${plus(1180, 20)}${plus(20, 610)}${plus(1180, 610)}
  <image x="84" y="92" width="128" height="128" href="${logoHref}"/>
  <text x="84" y="288" font-family="Helvetica, Arial" font-weight="700" font-size="76" fill="${C.text}" letter-spacing="-1">xRouter</text>
  <text x="84" y="338" font-family="Helvetica, Arial" font-size="27" fill="${C.dim}">local-first routing for AI coding agents</text>
  <rect x="84" y="392" width="920" height="62" rx="10" fill="${C.soft}" stroke="rgba(255,255,255,0.09)"/>
  <text x="110" y="430" font-family="Menlo, Courier New" font-size="19" fill="${C.accent}">${installCmd}</text>
  <text x="84" y="552" font-family="Helvetica, Arial" font-size="22" fill="${C.faint}">xrouter.modelworks.ai</text>
</svg>`;

const square = `
<svg width="800" height="800" viewBox="0 0 800 800" xmlns="http://www.w3.org/2000/svg">
  <rect width="800" height="800" fill="${C.bg}"/>
  <image x="310" y="188" width="180" height="180" href="${logoHref}"/>
  <text x="400" y="482" text-anchor="middle" font-family="Helvetica, Arial" font-weight="700" font-size="72" fill="${C.text}" letter-spacing="-1">xRouter</text>
  <text x="400" y="534" text-anchor="middle" font-family="Helvetica, Arial" font-size="26" fill="${C.dim}">local-first routing for AI coding agents</text>
  <text x="400" y="648" text-anchor="middle" font-family="Helvetica, Arial" font-size="22" fill="${C.faint}">xrouter.modelworks.ai</text>
</svg>`;

for (const [svg, out] of [
  [wide, 'public/og.png'],
  [square, 'public/og-square.png'],
]) {
  const png = new Resvg(svg).render().asPng();
  writeFileSync(out, png);
  console.log(`wrote ${out}`);
}
