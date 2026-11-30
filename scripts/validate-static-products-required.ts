// Required HTML for the existing indexed product inventory only. No new URLs,
// no new indexing decisions, and no successful deploy on a partial product set.
import fs from 'node:fs';
import { TIRES } from '../src/data';
import { SUSPENSAO_4X4 } from '../src/data/suspensao4x4';
import { suspensionPath } from '../src/data/suspensao4x4Details';
import { IRONMAN_COPY } from '../src/data/ironmanCopy';
import { getStaticRoutes } from './static-routes';
import { resolveShellHtml, getShellTitle, outputFileFor } from './generate-static-pages';
import { validateStaticHtml } from './static-html-validation';

const routes = getStaticRoutes().filter(route => route.type === 'produto');
if (routes.length !== 1350) throw new Error(`Product inventory changed unexpectedly: ${routes.length}, expected existing 1350`);
// Match TireDetail's find(): the first source record wins for duplicated slugs.
const tiresBySlug = new Map<string, typeof TIRES[number]>();
for (const tire of TIRES) if (!tiresBySlug.has(tire.slug)) tiresBySlug.set(tire.slug, tire);
const shell = resolveShellHtml();
const shellTitle = getShellTitle(shell);
function textContent(value: string) {
  return value.replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#(?:39|x27);/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
}
function validate(route: typeof routes[number], html: string) {
  const problems = validateStaticHtml(route.path, html, route.expectedCanonical, shellTitle);
  if ([...html.matchAll(/<h1\b/gi)].length !== 1) problems.push('H1 ausente ou duplicado');
  if ([...html.matchAll(/<link\b[^>]*rel="canonical"/gi)].length !== 1) problems.push('canonical ausente ou duplicada');
  if ([...html.matchAll(/<meta\b[^>]*property="og:image"/gi)].length !== 1) problems.push('og:image ausente ou duplicada');
  try {
    const schemas = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].flatMap(match => { const schema = JSON.parse(match[1]); return schema['@graph'] ?? [schema]; });
    const products = schemas.filter(schema => schema['@type'] === 'Product');
    if (products.length !== 1 || products[0].url !== route.expectedCanonical || products[0].sku !== route.path.slice('/pneu/'.length)) problems.push('Product identity/URL does not match route');
    const tire = tiresBySlug.get(route.path.slice('/pneu/'.length));
    const heading = textContent(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? '');
    if (!tire || products[0]?.name !== tire.nome || products[0]?.description !== tire.descricao || heading !== textContent(tire.nome)) problems.push('Product name/description and visible H1 do not match the catalog source');
    if (products.some(product => product.offers || product.aggregateRating || product.review)) problems.push('unconfirmed product commercial/review schema');
  } catch { problems.push('invalid JSON-LD'); }
  return problems;
}
for (const route of routes) {
  const file = outputFileFor(route);
  const errors = fs.existsSync(file) ? validate(route, fs.readFileSync(file, 'utf8')) : ['HTML missing'];
  if (errors.length) throw new Error(`${route.path}: ${errors.join('; ')}`);
}
console.log(`[required-products] All ${routes.length} existing indexed products have validated route-specific HTML.`);


const suspensionRoutes = new Map(getStaticRoutes().map(route => [route.path, route]));
const ironman = SUSPENSAO_4X4.filter(item => item.brand === 'Ironman');
const control = SUSPENSAO_4X4.find(item => item.ref === 'CP4X4-062');
if (!control || control.brand === 'Ironman' || ironman.length === 0) throw new Error('Missing Ironman or other-brand control');
const sitemap = fs.readFileSync('dist/sitemap-servicos.xml', 'utf8');
for (const item of [...ironman, control]) {
  const route = suspensionRoutes.get(suspensionPath(item));
  if (!route) throw new Error(`Missing static route for ${item.ref}`);
  if (sitemap.split(`<loc>${route.expectedCanonical}</loc>`).length !== 2) throw new Error(`Canonical must appear exactly once in sitemap: ${item.ref}`);
  const html = fs.readFileSync(outputFileFor(route), 'utf8');
  const schemas = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].flatMap(match => {
    const schema = JSON.parse(match[1]);
    return schema['@graph'] ?? [schema];
  });
  if (item.brand !== 'Ironman') {
    if (!html.includes('id="faq-ficha-4x4"')) throw new Error('Existing FAQ was removed from other-brand control');
    continue;
  }
  if (html.includes('id="faq-ficha-4x4"') || schemas.some(schema => schema['@type'] === 'FAQPage')) throw new Error(`Unexpected Ironman FAQ: ${item.ref}`);
  const editorial = IRONMAN_COPY[item.ref];
  if (!editorial) continue;
  const products = schemas.filter(schema => schema['@type'] === 'Product');
  const heading = textContent(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? '');
  const title = textContent(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? '');
  if (heading !== editorial.heading || title !== editorial.title || products.length !== 1 || products[0].url !== route.expectedCanonical ||
      products[0].sku !== item.ref || products[0].name !== editorial.heading || products[0].description !== editorial.meta) {
    throw new Error(`Ironman editorial and metadata mismatch: ${item.ref}`);
  }
  if (products[0].offers || products[0].aggregateRating || products[0].review || products[0].image?.length < 2 ||
      !textContent(html).includes(editorial.lead) || !textContent(html).includes(editorial.check) ||
      !html.includes('id="video-catalogo-ficha"') || !html.includes('wa.me/')) throw new Error(`Incomplete Ironman HTML: ${item.ref}`);
}
console.log(`[ironman] ${ironman.length} fichas Ironman sem FAQ; ${Object.keys(IRONMAN_COPY).length} fichas editoriais e controle de outra marca validados.`);
