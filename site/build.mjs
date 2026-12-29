// Renders the site into docs/: one ready-made page, plus one small stylesheet per extra theme.
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import postcss from 'postcss';
import parseSelector from 'postcss-selector-parser';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {Theme} from '@astryxdesign/core/theme';
import {Page} from './page.mjs';

const SITE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.dirname(SITE), DOCS = path.join(ROOT, 'docs');
const REPO = 'https://github.com/JaiminBrahmbhatt/muse-custom-connectors';
const HOME = 'https://muse-custom-connectors.vercel.app'; // an entry whose source is this site has no source to check
const read = (...p) => fs.readFileSync(path.join(...p), 'utf8');
const pkg = name => path.join(SITE, 'node_modules/@astryxdesign', name);
const TINTS = ['#d9f5ef', '#dfe8ff', '#eae2ff', '#ffe1f3'];
const THEMES = [['muse', 'Muse'], ['neutral', 'Neutral'], ['stone', 'Stone'], ['matcha', 'Matcha'], ['butter', 'Butter'], ['chocolate', 'Chocolate'], ['y2k', 'Y2K'], ['gothic', 'Gothic', 'dark']];

/* ---- Connectors ---- */

// A packaged recipe keeps its complete prompt in a file, so put that on the page.
const fullPrompt = e => {
  if (path.basename(e.recipe) !== 'setup-prompt.md') return e.prompt;
  return `${read(ROOT, e.recipe).split('\n').slice(1).join('\n').trim()}\n\nThe package mentioned above is this folder: ${REPO}/tree/main/${path.dirname(e.recipe)}`;
};
const extras = JSON.parse(read(SITE, 'connectors.json'));
const connectors = Object.fromEntries(JSON.parse(read(ROOT, 'catalog.json')).connectors.map(e => {
  const x = extras[e.id] ?? {};
  return [e.id, {
    title: x.name ?? e.name, does: x.does ?? e.summary, ask: x.ask ?? '', need: x.need ?? e.auth, note: x.note ?? e.risk,
    scope: {'read-only': 'Read-only', 'read-write': 'Read + write', 'you-decide': 'You decide the scope'}[x.scope] ?? '',
    keys: '', logo: x.logo ? `logos/${x.logo}` : '', size: x.size ?? '100%',
    tile: x.tile ?? (x.logo ? '#fff' : TINTS[[...e.id].reduce((n, ch) => n + ch.codePointAt(0), 0) % TINTS.length]),
    prompt: fullPrompt(e), source: e.source.startsWith('http') && !e.source.startsWith(HOME) ? e.source : '',
    category: e.category, summary: e.summary, maturity: e.maturity, attribution: e.attribution ?? '',
  }];
}));
const official = Object.fromEntries(JSON.parse(read(SITE, 'official.json')).connectors.map(c => [`o-${c.name.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '')}`, {
  title: c.name, does: c.does, official: true, category: c.category, keys: 'official', logo: c.logo, size: '80%',
  tile: c.tile ?? (c.logo ? '#fff' : TINTS[[...c.name].reduce((n, ch) => n + ch.codePointAt(0), 0) % TINTS.length]),
}]));
// Everyday words that should find an app, such as "fitness" for Garmin. A name that is no longer listed is skipped.
for (const {words, apps} of JSON.parse(read(SITE, 'search-words.json'))) for (const app of apps) {
  const c = connectors[app] ?? Object.values(official).find(o => o.title.toLowerCase() === app.toLowerCase());
  if (c) c.keys += ` ${words}`;
}
// One list, A to Z. Symbols at the start of a name don't count.
const order = c => c.title.normalize('NFD').replace(/^[^\p{L}\p{N}]+/u, '').toLowerCase();
const all = Object.entries({...connectors, ...official}).sort(([, a], [, b]) => order(a) < order(b) ? -1 : 1);
if (all.length !== Object.keys(connectors).length + JSON.parse(read(SITE, 'official.json')).connectors.length) throw new Error('Two apps share the same address.');

/* ---- Themes ---- */

const out = path.join(SITE, '.build');
fs.mkdirSync(out, {recursive: true});
execFileSync(process.execPath, [path.join(SITE, 'node_modules/.bin/astryx'), 'theme', 'build', 'theme.js', '--out', '.build/muse.css'], {cwd: SITE, stdio: 'pipe'});
const {museTheme} = await import(pathToFileURL(path.join(out, 'muse.js')));
const themeCss = slug => slug === 'muse' ? read(out, 'muse.css') : read(pkg(`theme-${slug}`), 'dist/theme.css');

const swatch = slug => {
  const vars = {};
  postcss.parse(themeCss(slug)).walkDecls(/^--color-/, d => { vars[d.prop] ??= d.value; });
  const value = n => vars[n].replace(/var\((--[\w-]+)\)/g, (_, v) => value(v));
  return {body: value('--color-background-body'), accent: value('--color-accent')};
};
const themes = THEMES.map(([slug, name, only]) => ({slug, name, only, ...swatch(slug)}));

/* ---- Page ---- */

const app = renderToStaticMarkup(React.createElement(Theme, {theme: museTheme}, React.createElement(Page, {connectors, all, themes, repo: REPO, master: read(SITE, 'master-prompt.txt').trim()})))
  .replace(/<link rel="preload"[^>]*>/g, '') // React's image hints; the page is small enough without them
  .replace(/^<div[^>]*data-astryx-theme=[^>]*>([\s\S]*)<\/div>$/, '$1'); // the theme sits on <html> instead of a wrapper
if (app.includes('data-astryx-theme=')) throw new Error('The theme wrapper is still on the page, so other themes would not apply.');

/* ---- Styles: keep only what this page uses ---- */

const classes = new Set([...app.matchAll(/class="([^"]*)"/g)].flatMap(m => m[1].split(/\s+/)));
const tags = new Set(['html', 'body', ...[...app.matchAll(/<([a-z][\w-]*)/gi)].map(m => m[1].toLowerCase())]);
const used = selector => {
  // Every part of the selector must be on the page; inside :is(), :where() and :not() anything goes unless all of it is missing.
  const has = n => n.type === 'class' ? classes.has(n.value)
    : n.type === 'tag' ? tags.has(n.value.toLowerCase())
    : n.type === 'attribute' && /^data-(astryx-(?!theme)|variant|size$|type$|level$)/.test(n.attribute) ? app.includes(n.value ? `${n.attribute}="${n.value}"` : n.attribute)
    : n.type === 'pseudo' && /^:(is|where)$/.test(n.value) ? n.nodes.some(part => part.nodes.every(has)) : true;
  let ok;
  parseSelector(s => { ok = s.nodes.every(part => part.nodes.every(has)); }).processSync(selector);
  return ok;
};
// Older browsers lack @scope, so write each theme's scope into its selectors.
const flattenScope = root => root.walkAtRules('scope', at => {
  const scope = at.params.match(/\[data-astryx-theme="[^"]+"\]/)[0];
  at.walkRules(rule => {
    rule.selectors = rule.selectors.map(s => s.includes(':scope') ? s.replaceAll(':scope', scope) : `:where(${scope}) ${s}`);
  });
  at.replaceWith(at.nodes);
});
const purge = css => {
  const root = postcss.parse(css);
  root.walkComments(c => { c.remove(); });
  flattenScope(root);
  root.walkRules(rule => {
    if (rule.parent.type === 'atrule' && /keyframes$/.test(rule.parent.name)) return;
    const keep = rule.selectors.filter(used);
    if (keep.length) rule.selectors = keep; else rule.remove();
  });
  return root;
};
const siteCss = read(SITE, 'site.css'), appJs = read(SITE, 'app.js');
const base = [purge(read(pkg('core'), 'src/reset.css')), purge(read(pkg('core'), 'dist/astryx.css'))];
const tidy = (roots, extra) => {
  // Drop unused variables, animations and then-empty blocks, until nothing more goes.
  for (let changed = true; changed;) {
    changed = false;
    const text = [...roots, ...extra].map(String).join('\n') + app;
    const refs = new Set([...text.matchAll(/var\(\s*(--[\w-]+)/g)].map(m => m[1]));
    const drop = n => { n.remove(); changed = true; };
    for (const root of roots) {
      root.walkDecls(/^--/, d => { if (!refs.has(d.prop)) drop(d); });
      root.walkAtRules(a => {
        if (a.name === 'property' ? !refs.has(a.params) : /keyframes$/.test(a.name) ? !new RegExp(`[:\\s,]${a.params}[\\s,;}]`).test(text.replaceAll(`keyframes ${a.params}`, '')) : a.nodes?.length === 0) drop(a);
      });
      root.walkRules(r => { if (!r.nodes.length) drop(r); });
    }
  }
};
const squeeze = css => String(css).replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};])\s*/g, '$1').replace(/,\s+/g, ',').replace(/;}/g, '}').trim();

const muse = purge(themeCss('muse'));
tidy([...base, muse], [siteCss]);
const css = '@layer reset,astryx-base,astryx-theme;' + [...base, muse, siteCss].map(squeeze).join('').replaceAll('@layer reset,astryx-base,astryx-theme;', '');

fs.rmSync(path.join(DOCS, 'themes'), {recursive: true, force: true});
fs.mkdirSync(path.join(DOCS, 'themes'), {recursive: true});
// A theme can use an Astryx default that the Muse page itself never needed, so give it the ones it would be missing.
const defaults = {};
postcss.parse(read(pkg('core'), 'dist/astryx.css')).walkRules(/(^|,)\s*:root/, rule => rule.walkDecls(/^--/, d => { defaults[d.prop] ??= d.value; }));
const addDefaults = (theme, slug) => {
  const has = new Set([...`${theme}${css}`.matchAll(/(--[\w-]+)\s*:/g)].map(m => m[1])), extra = {};
  for (let more = String(theme); more;) {
    const missing = [...more.matchAll(/var\(\s*(--[\w-]+)/g)].map(m => m[1]).filter(v => !has.has(v) && defaults[v]);
    missing.forEach(v => { extra[v] = defaults[v]; has.add(v); });
    more = missing.map(v => defaults[v]).join(' ');
  }
  if (Object.keys(extra).length) theme.append(postcss.parse(`@layer astryx-theme{[data-astryx-theme="${slug}"]{${Object.entries(extra).map(([k, v]) => `${k}:${v}`).join(';')}}}`));
};
for (const {slug} of themes.slice(1)) {
  const theme = purge(themeCss(slug));
  tidy([theme], [...base, siteCss]);
  addDefaults(theme, slug);
  const body = squeeze(theme);
  // Ship only the Latin files of the fonts the page uses. Figtree is already on the site.
  const dir = pkg(`theme-${slug}`), fonts = [];
  postcss.parse(read(dir, 'fonts.css')).walkAtRules('font-face', face => {
    const get = p => { let v; face.walkDecls(p, d => { v = d.value; }); return v; };
    const family = get('font-family').replace(/["']/g, ''), file = get('src').match(/fonts\/([\w.-]+woff2)/)[1];
    if (family === 'Figtree' || /-(latin-ext|vietnamese|cyrillic|greek|arabic|devanagari)/.test(file)) return;
    if (!new RegExp(`font-family[\\w-]*:[^;}]*${family}`).test(body)) return;
    // Fonts load from the Fontsource CDN so no binary font files live in the repo.
    const fam = file.split('-latin')[0], rest = file.slice(fam.length + 1).replace('latin-opsz-', 'latin-400-');
    fonts.push(`@font-face{font-family:"${family}";src:url(https://cdn.jsdelivr.net/fontsource/fonts/${fam}@latest/${rest}) format("woff2");font-weight:${get('font-weight')};font-display:swap}`);
  });
  fs.writeFileSync(path.join(DOCS, 'themes', `${slug}.css`), fonts.join('') + body + '\n');
}

/* ---- Write ---- */

const js = s => s.split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('//')).join('\n');
// Structured data and crawl files, so search engines can index the catalog.
const jsonld = JSON.stringify({'@context': 'https://schema.org', '@graph': [
  {'@type': 'WebSite', name: 'Muse Custom Connectors', url: `${HOME}/`,
    description: 'Community setup prompts that connect your apps to Muse.'},
  {'@type': 'ItemList', name: 'Muse custom connectors', numberOfItems: all.length,
    itemListElement: all.map(([id, c], i) => ({'@type': 'ListItem', position: i + 1, name: `${c.title} connector for Muse`, url: `${HOME}/connectors/${id}/`}))},
]}).replaceAll('<', '\\u003c');
const page = Object.entries({css, app, jsonld, early: js(read(SITE, 'early.js')), js: js(appJs)})
  .reduce((html, [key, value]) => html.replace(`{{${key}}}`, () => value), read(SITE, 'shell.html'));
fs.writeFileSync(path.join(DOCS, 'index.html'), page);
fs.writeFileSync(path.join(DOCS, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${HOME}/sitemap.xml\n# llms.txt: ${HOME}/llms.txt\n`);
// llms.txt (llmstxt.org): a plain-text map for AI assistants, generated so counts and links stay current.
const communityCount = Object.keys(connectors).length, officialCount = Object.keys(official).length;
const oneLine = s => String(s).replace(/\s+/g, ' ').trim();
const mdLink = (title, url, note) => `- [${oneLine(title).replaceAll(']', '\\]')}](${url})${note ? `: ${oneLine(note)}` : ''}`;
const sortedCommunity = Object.entries(connectors).sort(([, a], [, b]) => order(a) < order(b) ? -1 : 1);
const sortedOfficial = Object.values(official).sort((a, b) => order(a) < order(b) ? -1 : 1);
const intro = [
  '# Muse Custom Connectors',
  '',
  `> Community setup prompts that connect your apps to Muse: ${communityCount} community connectors you add with one prompt, plus a list of ${officialCount} official connectors Muse already supports. Pick an app, send its setup prompt to Muse, and enter your credential in the secure form Muse shows.`,
  '',
  'Muse is Meta\'s personal AI agent. Official connectors are built in under Settings, then Connectors. Custom connectors are different: your Muse builds one in chat for a service with an API or MCP server, and keeps the credential in its secure store. There is no official catalog of those recipes; this site is that catalog.',
  '',
  'How setup works: copy a connector\'s setup prompt (or open it in Muse), fill in any `<bracketed>` values, and enter credentials only in Muse\'s secure form, never in chat. Start read-only, verify with a harmless call, and confirm before any write, send, purchase, or delete.',
  '',
  'Not sure where to start? The homepage has a master prompt: paste it into Muse and it fetches catalog.json and official.json, then suggests the 10 connectors that fit you best based on what it knows about you. It connects nothing until you pick.',
  '',
  'Permission scopes: "Read-only" means the recipe only reads data. "Read + write" means it can also change data, so confirm before writes. "You decide the scope" means you choose the access when setting it up; start with the least privilege the service offers.',
  '',
  'This is an independent community project, not affiliated with, endorsed by, or operated by Meta. Custom connectors are not reviewed by Meta; review each recipe and its source before installing.',
  '',
];
const keyLinks = [
  '## Key links',
  '',
  mdLink('Homepage', `${HOME}/`, 'browse and search all connectors, copy the master prompt'),
  mdLink('Community catalog (JSON)', `${HOME}/catalog.json`, `${communityCount} community connectors with setup prompts, auth, risk notes, and sources`),
  mdLink('Official connectors (JSON)', `${HOME}/official.json`, `${officialCount} connectors Muse already supports`),
  mdLink('Full connector list', `${HOME}/llms-full.txt`, 'every community and official connector with a one-line summary'),
  mdLink('GitHub repository', REPO, 'source, recipes, and contribution guide'),
  mdLink('Request a connector', `${REPO}/issues/new?template=connector-request.yml`),
  mdLink('Vote on open requests', `${REPO}/issues?q=is%3Aissue+is%3Aopen+label%3Aenhancement`),
  '',
];
fs.writeFileSync(path.join(DOCS, 'llms.txt'), [
  ...intro, ...keyLinks,
  '## Community connectors', '',
  ...sortedCommunity.map(([id, c]) => mdLink(`${c.title} connector for Muse`, `${HOME}/connectors/${id}/`, c.does)),
  '',
  '## Official connectors', '',
  'Already supported by Muse; connect them in Settings, then Connectors, or open the page and tap Connect in Muse.',
  '',
  ...Object.entries(official).sort(([, a], [, b]) => order(a) < order(b) ? -1 : 1)
    .map(([id, c]) => mdLink(`${c.title} connector for Muse (official)`, `${HOME}/connectors/${id}/`, c.does)),
  '',
  '## Optional', '',
  mdLink('Sitemap', `${HOME}/sitemap.xml`),
  '',
].join('\n'));
fs.writeFileSync(path.join(DOCS, 'llms-full.txt'), [
  ...intro, ...keyLinks,
  `## Community connectors (${communityCount})`, '',
  'Each link is a page with what it does, what you need, its permission scope, and the setup prompt to send Muse.',
  '',
  ...sortedCommunity.map(([id, c]) => mdLink(`${c.title} connector for Muse`, `${HOME}/connectors/${id}/`,
    `${c.does} Category: ${c.category}.${c.scope ? ` Scope: ${c.scope}.` : ''} You will need: ${c.need}`)),
  '',
  `## Official connectors (${officialCount})`, '',
  'These are already supported by Muse; connect them in Settings, then Connectors. No setup prompt needed.',
  '',
  ...Object.entries(official).sort(([, a], [, b]) => order(a) < order(b) ? -1 : 1).map(([id, c]) => mdLink(`${c.title} connector for Muse (official)`, `${HOME}/connectors/${id}/`, c.does)),
  '',
].join('\n'));
const urls = [`${HOME}/`, ...all.map(([id]) => `${HOME}/connectors/${id}/`)];
fs.writeFileSync(path.join(DOCS, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(DOCS, 'official.json'), JSON.stringify(JSON.parse(read(SITE, 'official.json'))) + '\n'); // the master prompt sends Muse here
for (const folder of fs.readdirSync(path.join(SITE, 'static'))) {
  fs.rmSync(path.join(DOCS, folder), {recursive: true, force: true});
  fs.cpSync(path.join(SITE, 'static', folder), path.join(DOCS, folder), {recursive: true});
}

/* ---- One page per connector, official and community, so each can be found in search ---- */

const esc = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const linkify = s => esc(s).replace(/https?:\/\/[^\s,]+/g, u => `<a href="${u}" target="_blank" rel="noopener">${u}</a>`);
const clip = (s, n) => s.length <= n ? s : `${s.slice(0, n - 1).replace(/\s+\S*$/, '')}…`;
const pageCss = `:root{color-scheme:light dark}*{box-sizing:border-box}body{margin:0;font:16px/1.55 system-ui,-apple-system,"Segoe UI",sans-serif;background:#f4f8fc;color:#12233a}
@media(prefers-color-scheme:dark){body{background:#0e1622;color:#e8f0fa}a{color:#8fc1ff}.card,pre{background:#16233a!important;border-color:#2a3d5c!important}.muted{color:#a9bcd4!important}.btn.primary{background:#2f6fed;color:#fff}}
main{max-width:760px;margin:0 auto;padding:20px 18px 56px}a{color:#175cd3}.back{display:inline-flex;align-items:center;min-height:44px;font-weight:650;text-decoration:none;margin-bottom:14px}.back:hover{text-decoration:underline}.muted{color:#4c6178}
.head{display:flex;gap:16px;align-items:center}.tile{width:64px;height:64px;border-radius:16px;display:grid;place-items:center;font-size:28px;font-weight:700;flex:none;overflow:hidden}
.tile img{width:80%;height:80%;object-fit:contain}h1{font-size:30px;line-height:1.2;margin:0}h2{font-size:20px;margin:30px 0 10px}
.pill{display:inline-block;border:1px solid #b9cbe0;border-radius:999px;padding:2px 10px;font-size:13px;margin:4px 6px 0 0}
.card{background:#fff;border:1px solid #d8e4f2;border-radius:16px;padding:16px 18px}dl{display:grid;grid-template-columns:150px 1fr;gap:8px 16px;margin:0}
dt{font-weight:650}dd{margin:0}@media(max-width:560px){dl{grid-template-columns:1fr}dt{margin-top:8px}}
pre{background:#fff;border:1px solid #d8e4f2;border-radius:16px;padding:16px;white-space:pre-wrap;word-break:break-word;font:14px/1.5 ui-monospace,monospace;max-height:420px;overflow:auto}
.actions{display:flex;gap:10px;flex-wrap:wrap;margin:16px 0}.btn{display:inline-block;border:1px solid #b9cbe0;border-radius:999px;padding:10px 18px;font:inherit;font-weight:650;cursor:pointer;background:transparent;color:inherit;text-decoration:none;min-height:44px}
.btn.primary{background:#12233a;color:#fff;border-color:#12233a}ul.related{padding-left:20px}footer{margin-top:40px;font-size:14px}`;
const entries = all;
fs.rmSync(path.join(DOCS, 'connectors'), {recursive: true, force: true});
for (const [id, c] of entries) {
  const url = `${HOME}/connectors/${id}/`;
  const desc = clip(c.official ? `${c.does} ${c.title} is an official Muse connector. Connect it in Muse under Settings, then Connectors.` : `${c.does} Connect ${c.title} to Muse with one setup prompt. You will need: ${c.need}`, 158);
  const at = entries.findIndex(([oid]) => oid === id);
  const related = c.official
    ? [...entries.slice(at + 1), ...entries.slice(0, at)].filter(([, o]) => o.official).slice(0, 6)
    : entries.filter(([oid, o]) => oid !== id && o.category === c.category)
      .sort(([, a], [, b]) => order(a) < order(b) ? -1 : 1).slice(0, 6);
  const ld = JSON.stringify({'@context': 'https://schema.org', '@graph': [
    {'@type': 'WebPage', name: `${c.title} connector for Muse`, url, description: desc},
    {'@type': 'BreadcrumbList', itemListElement: [
      {'@type': 'ListItem', position: 1, name: 'Muse Custom Connectors', item: `${HOME}/`},
      {'@type': 'ListItem', position: 2, name: `${c.title} connector for Muse`, item: url}]},
  ]}).replaceAll('<', '\\u003c');
  const open = c.official ? `https://muse.ai/chat?prompt=${encodeURIComponent(`Connect my ${c.title} account`)}` : c.prompt ? `https://muse.ai/chat?prompt=${encodeURIComponent(c.prompt)}` : c.source;
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(c.title)} connector for Muse</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index, follow">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(c.title)} connector for Muse">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:site_name" content="Muse Custom Connectors">
<meta property="og:image" content="${c.logo ? `${HOME}/${c.logo}` : `${HOME}/apple-touch-icon.png`}">
<meta name="twitter:card" content="summary">
<link rel="icon" href="../../favicon.svg" type="image/svg+xml">
<script type="application/ld+json">${ld}</script>
<style>${pageCss}</style>
</head>
<body>
<main>
<a class="back" id="back" href="../../">← All connectors</a>
<div class="head"><span class="tile" style="background:${esc(c.tile)}">${c.logo ? `<img src="../../${esc(c.logo)}" alt="">` : esc(c.title[0])}</span>
<div><h1>${esc(c.title)} connector for Muse</h1>${c.official ? '<span class="pill">Official</span>' : `<span class="pill">${esc(c.category)}</span>`}${c.scope ? `<span class="pill">${esc(c.scope)}</span>` : ''}</div></div>
<p>${esc(c.official ? c.does : c.summary)}</p>
${c.ask ? `<p class="muted">Then you can ask Muse: “${esc(c.ask)}”</p>` : ''}
<div class="actions">${open ? `<a class="btn primary" href="${esc(open)}" target="_blank" rel="noopener">${c.official ? 'Connect in Muse' : c.prompt ? 'Open in Muse' : 'Read the source'}</a>` : ''}${c.prompt ? '<button class="btn" id="copy" type="button">Copy setup prompt</button>' : ''}<button class="btn" id="share" type="button">Share</button></div>
${c.official ? `<h2>How to connect ${esc(c.title)}</h2>
<div class="card"><dl>
<dt>Where</dt><dd>Muse already supports ${esc(c.title)}, so there is no setup prompt to send. Connect it in Muse under Settings, then Connectors, and search for ${esc(c.title)}.</dd>
<dt>Shortcut</dt><dd>Tap Connect in Muse above and Muse starts the connection for you. You sign in on ${esc(c.title)}'s own page; never paste a password or key into chat.</dd>
<dt>Availability</dt><dd>Official connectors vary by country and account, and this list isn't from Meta. If ${esc(c.title)} doesn't appear in Settings, it may not be available to your account yet.</dd>
<dt>Not sure?</dt><dd>The <a href="../../">homepage master prompt</a> asks Muse to look at all ${all.length} official and community connectors and suggest the 10 that fit you best. It connects nothing until you pick.</dd>
</dl></div>
<h2>What Muse can do with it</h2>
<p>${esc(c.does)} Once connected, ask Muse about your ${esc(c.title)} data in plain words and it uses the connector for you. Confirm before Muse changes, sends, or deletes anything.</p>` : `<h2>What you need</h2>
<div class="card"><dl>
<dt>You’ll need</dt><dd>${esc(c.need)}</dd>
${c.scope ? `<dt>Permissions</dt><dd>${esc(c.scope)}</dd>` : ''}
<dt>Good to know</dt><dd>${esc(c.note)}</dd>
<dt>Maturity</dt><dd>${esc(c.maturity)}</dd>
</dl></div>
${c.prompt ? `<h2>Setup prompt</h2>
<p class="muted">Send this to Muse, swapping the parts in &lt;brackets&gt; for your own details. Enter credentials only in the secure form Muse shows, never in chat. Start read-only and verify before any write.</p>
<pre id="prompt">${esc(c.prompt)}</pre>` : `<h2>Setup</h2><p>Link only. Review the source yourself before installing; this catalog intentionally does not copy its setup prompt.</p>`}`}
${c.source ? `<p>Source: <a href="${esc(c.source)}" target="_blank" rel="noopener">${esc(c.source)}</a></p>` : ''}
${c.attribution ? `<p class="muted">Found via: ${linkify(c.attribution)}</p>` : ''}
<h2>Related connectors</h2>
<ul class="related">${related.map(([oid, o]) => `<li><a href="../${oid}/">${esc(o.title)} connector for Muse</a>: ${esc(o.does)}</li>`).join('')}</ul>
<footer class="muted">Part of <a href="../../">Muse Custom Connectors</a>, a community catalog. Not affiliated with Meta or ${esc(c.title)}. ${c.official ? 'Availability varies by country and account.' : 'Meta doesn’t review custom connectors, so check each one before installing.'}</footer>
</main>
<script>document.getElementById('back').addEventListener('click',()=>{try{sessionStorage.setItem('mcc-return','1')}catch{}});document.getElementById('copy')?.addEventListener('click',async e=>{try{await navigator.clipboard.writeText(document.getElementById('prompt').textContent);e.target.textContent='Copied'}catch{e.target.textContent='Select the prompt and copy it'}});document.getElementById('share').addEventListener('click',async e=>{const url=location.href;if(navigator.share){try{await navigator.share({title:document.title,url});return}catch(err){if(err.name==='AbortError')return}}try{await navigator.clipboard.writeText(url);e.target.textContent='Link copied'}catch{e.target.textContent='Copy the link from the address bar'}})</script>
</body>
</html>
`;
  fs.mkdirSync(path.join(DOCS, 'connectors', id), {recursive: true});
  fs.writeFileSync(path.join(DOCS, 'connectors', id, 'index.html'), html);
}
