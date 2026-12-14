#!/usr/bin/env node
// Gera os JPG de compartilhamento (OG/WhatsApp/Discover) a partir dos SVG
// com JPEG embutido versionados no repo, e os icones web-app-manifest do
// pacote RealFavicon a partir dos PNG existentes. Roda antes do build:spa
// para o Vite copiar os arquivos gerados de public/ para dist/.
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
let generated = 0;

function extractJpeg(svgPath) {
  const svg = fs.readFileSync(svgPath, 'utf8');
  const match = svg.match(/data:image\/jpeg;base64,([A-Za-z0-9+/=]+)/);
  if (!match) throw new Error(`JPEG embutido nao encontrado em ${svgPath}`);
  const out = svgPath.replace(/\.svg$/, '.jpg');
  fs.writeFileSync(out, Buffer.from(match[1], 'base64'));
  generated += 1;
  console.log(`[raster] ${path.relative(root, out)}`);
}

extractJpeg(path.join(root, 'public/og-carplus.svg'));
const blogDir = path.join(root, 'public/images/blog');
for (const name of fs.readdirSync(blogDir).filter(n => n.endsWith('.svg')).sort()) {
  extractJpeg(path.join(blogDir, name));
}

for (const size of [192, 512]) {
  const src = path.join(root, `public/favicon-${size}x${size}.png`);
  const out = path.join(root, `public/web-app-manifest-${size}x${size}.png`);
  fs.copyFileSync(src, out);
  generated += 1;
  console.log(`[raster] ${path.relative(root, out)}`);
}

console.log(`[raster] ${generated} arquivos gerados.`);
