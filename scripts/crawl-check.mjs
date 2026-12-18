// Crawls every URL in a running site's sitemap and checks SEO fundamentals.
// Usage: node scripts/crawl-check.mjs http://localhost:3111
const base = (process.argv[2] || 'http://localhost:3111').replace(/\/$/, '');
const PROD = 'https://uscontainersolutions.com';

const get = async (path) => {
  const r = await fetch(base + path, { redirect: 'manual' });
  return { status: r.status, text: await r.text(), headers: r.headers };
};

const sitemap = await get('/sitemap.xml');
const urls = [...sitemap.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const known = new Set(urls.map((u) => new URL(u).pathname));

const attr = (html, re) => (html.match(re) || [])[1] || '';
const issues = [];
const linkTargets = new Set();
const titles = new Map();
const descs = new Map();
let jsonldBlocks = 0;

for (const u of urls) {
  const path = new URL(u).pathname;
  const { status, text: html } = await get(path);
  const row = [];
  const title = attr(html, /<title>([^<]*)<\/title>/);
  const desc = attr(html, /<meta name="description" content="([^"]*)"/);
  const canonical = attr(html, /<link rel="canonical" href="([^"]*)"/);
  if (status !== 200) row.push(`status ${status}`);
  if (!title) row.push('no title');
  if (!desc) row.push('no description');
  if (!canonical || canonical.replace(/\/$/, '') !== u.replace(/\/$/, '')) row.push(`canonical ${canonical || 'missing'}`);
  if ((html.match(/<h1[\s>]/g) || []).length !== 1) row.push('h1 count');
  if (!/<html[^>]*lang="en/.test(html)) row.push('lang');
  if (!/<meta name="viewport"/.test(html)) row.push('viewport');
  if (/<meta name="robots" content="[^"]*noindex/.test(html)) row.push('noindex');
  for (const k of ['og:title', 'og:description', 'og:image', 'og:url', 'og:type', 'og:site_name']) {
    if (!new RegExp(`<meta property="${k}"`).test(html)) row.push(`missing ${k}`);
  }
  for (const k of ['twitter:card', 'twitter:title', 'twitter:description', 'twitter:image']) {
    if (!new RegExp(`<meta name="${k}"`).test(html)) row.push(`missing ${k}`);
  }
  const ogUrl = attr(html, /<meta property="og:url" content="([^"]*)"/);
  if (ogUrl && ogUrl.replace(/\/$/, '') !== u.replace(/\/$/, '')) row.push(`og:url ${ogUrl}`);
  const ogTitle = attr(html, /<meta property="og:title" content="([^"]*)"/);
  if (ogTitle && ogTitle !== title) row.push('og:title differs from title');
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    jsonldBlocks++;
    try {
      JSON.parse(m[1]);
    } catch {
      row.push('invalid JSON-LD');
    }
  }
  if (!/application\/ld\+json/.test(html)) row.push('no JSON-LD');
  const imgNoAlt = (html.match(/<img(?![^>]*\balt=)[^>]*>/g) || []).length;
  if (imgNoAlt) row.push(`img without alt ${imgNoAlt}`);
  const imgEmptyAlt = (html.match(/<img[^>]*\balt=""[^>]*>/g) || []).length;
  for (const m of html.matchAll(/<a [^>]*href="(\/[^"#?]*)/g)) linkTargets.add(m[1]);
  if (titles.has(title)) row.push(`duplicate title with ${titles.get(title)}`);
  titles.set(title, path);
  if (descs.has(desc)) row.push(`duplicate description with ${descs.get(desc)}`);
  descs.set(desc, path);
  void imgEmptyAlt;
  if (row.length) issues.push(`${path} -> ${row.join('; ')}`);
}

const broken = [];
for (const p of linkTargets) {
  if (known.has(p) || p === '' || p === '/') continue;
  if (/^\/(admin|order|api|_next|images)/.test(p) || /\.(png|jpg|webp|ico|svg|css|js|xml|txt)$/.test(p)) continue;
  const r = await get(p);
  if (r.status !== 200) broken.push(`${p} ${r.status}`);
}

const robots = await get('/robots.txt');
const checks = {
  'robots.txt has sitemap': robots.text.includes(`${PROD}/sitemap.xml`),
  'robots.txt blocks admin': /Disallow: \/admin\//.test(robots.text),
  'llms.txt': (await get('/llms.txt')).status === 200,
  'favicon.ico': (await get('/favicon.ico')).status === 200,
  '404 returns 404': (await get('/definitely-not-a-page')).status === 404,
};

console.log(`${urls.length} URLs crawled, ${jsonldBlocks} JSON-LD blocks parsed`);
console.log(`${issues.length} pages with issues`);
for (const i of issues.slice(0, 40)) console.log('  ' + i);
console.log(`broken internal links: ${broken.length}`, broken.slice(0, 10));
console.log(checks);
process.exit(issues.length || broken.length || Object.values(checks).includes(false) ? 1 : 0);
