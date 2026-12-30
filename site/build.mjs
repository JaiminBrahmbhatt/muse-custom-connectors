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
import {Page, Solo} from './page.mjs';

const SITE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.dirname(SITE), DOCS = path.join(ROOT, 'docs');
const REPO = 'https://github.com/JaiminBrahmbhatt/muse-custom-connectors';
const HOME = 'https://muse-custom-connectors.vercel.app'; // an entry whose source is this site has no source to check
const read = (...p) => fs.readFileSync(path.join(...p), 'utf8');
const pkg = name => path.join(SITE, 'node_modules/@astryxdesign', name);
const json = (...p) => JSON.parse(read(...p));
const TINTS = ['#d9f5ef', '#dfe8ff', '#eae2ff', '#ffe1f3'];
// An app without a logo gets a letter on one of these, always the same one.
const tint = text => TINTS[[...text].reduce((n, ch) => n + ch.codePointAt(0), 0) % TINTS.length];
const THEMES = [['muse', 'Muse'], ['neutral', 'Neutral'], ['stone', 'Stone'], ['matcha', 'Matcha'], ['butter', 'Butter'], ['chocolate', 'Chocolate'], ['y2k', 'Y2K'], ['gothic', 'Gothic', 'dark']];

/* ---- Connectors ---- */

// A packaged recipe keeps its complete prompt in a file, so put that on the page.
const fullPrompt = e => {
  if (path.basename(e.recipe) !== 'setup-prompt.md') return e.prompt;
  return `${read(ROOT, e.recipe).split('\n').slice(1).join('\n').trim()}\n\nThe package mentioned above is this folder: ${REPO}/tree/main/${path.dirname(e.recipe)}`;
};
// Who suggested the recipe, as a link when there is an address. The date and notes on our own lists stay in the catalog.
const credit = text => {
  const [, words, url] = /^(.*?)(?:,?\s*(https?:\/\/[^\s,]+))?(?:,\s*\d{4}-\d\d-\d\d)?$/.exec(text ?? '');
  return !words || words.startsWith('Added ') ? {} : {credit: words, creditUrl: url};
};
const extras = json(SITE, 'connectors.json'), officialList = json(SITE, 'official.json'), searchWords = json(SITE, 'search-words.json');
const connectors = Object.fromEntries(json(DOCS, 'catalog.json').connectors.map(e => {
  const x = extras[e.id] ?? {};
  return [e.id, {
    title: x.name ?? e.name, does: x.does ?? e.summary, ask: x.ask ?? '', need: x.need ?? e.auth, note: x.note ?? e.risk,
    scope: {'read-only': 'Read-only', 'read-write': 'Read + write', 'you-decide': 'You decide the scope'}[x.scope] ?? '',
    keys: '', logo: x.logo ? `/logos/${x.logo}` : '', size: x.size ?? '100%',
    tile: x.tile ?? (x.logo ? '#fff' : tint(e.id)),
    prompt: fullPrompt(e), source: e.source.startsWith('http') && !e.source.startsWith(HOME) ? e.source : '',
    category: e.category, status: e.maturity, ...credit(e.attribution),
    // The longer summary says more, unless it only repeats the short line.
    about: !x.does || /^Use .* from Muse\.$/.test(e.summary) ? x.does ?? e.summary : e.summary,
  }];
}));
const official = Object.fromEntries(officialList.connectors.map(c => [`o-${c.name.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '')}`, {
  title: c.name, does: c.does, official: true, category: c.category, keys: 'official', logo: c.logo && !c.logo.startsWith('http') ? `/${c.logo}` : c.logo, size: '80%',
  tile: c.tile ?? (c.logo ? '#fff' : tint(c.name)),
}]));
// Everyday words that should find an app, such as "fitness" for Garmin. A name that is no longer listed is skipped.
for (const {words, apps} of searchWords) for (const app of apps) {
  const c = connectors[app] ?? Object.values(official).find(o => o.title.toLowerCase() === app.toLowerCase());
  if (c) c.keys += ` ${words}`;
}
// Similar apps share everyday words. A small group, such as sleep, says more than a big one.
const near = {};
{
  const ids = new Map([...Object.keys(connectors).map(id => [id, id]), ...Object.entries(official).map(([id, c]) => [c.title.toLowerCase(), id])]);
  for (const {apps} of searchWords) {
    const group = [...new Set(apps.map(a => ids.get(a) ?? ids.get(a.toLowerCase())).filter(Boolean))];
    for (const a of group) for (const b of group) if (a !== b) (near[a] ??= {})[b] = (near[a][b] ?? 0) + 1 / group.length;
  }
  for (const id in near) near[id] = Object.entries(near[id]).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([other]) => other);
}
// One list, A to Z. Symbols at the start of a name don't count.
const order = c => c.title.normalize('NFD').replace(/^[^\p{L}\p{N}]+/u, '').toLowerCase();
for (const c of [...Object.values(connectors), ...Object.values(official)]) if (c.logo && !c.logo.startsWith('http') && !fs.existsSync(path.join(SITE, 'static', c.logo))) throw new Error(`${c.title}: ${c.logo} does not exist.`);
const sorted = apps => Object.entries(apps).sort(([, a], [, b]) => order(a) < order(b) ? -1 : 1);
const all = sorted({...connectors, ...official});
if (all.length !== Object.keys(connectors).length + officialList.connectors.length) throw new Error('Two apps share the same address.');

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

const render = (component, props) => renderToStaticMarkup(React.createElement(Theme, {theme: museTheme}, React.createElement(component, props)))
  .replace(/<link rel="preload"[^>]*>/g, '') // React's image hints; the page is small enough without them
  .replace(/^<div[^>]*data-astryx-theme=[^>]*>([\s\S]*)<\/div>$/, '$1'); // the theme sits on <html> instead of a wrapper
const app = render(Page, {connectors, all, themes, repo: REPO, master: read(SITE, 'master-prompt.txt').trim()});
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

const facts = (id, {title, ask, does, about, need, note, scope, status, credit, creditUrl, prompt, source}) => ({title, ask, does, about, need, note, scope, status, credit, creditUrl, prompt, source, near: near[id]});
const inline = value => JSON.stringify(value).replaceAll('<', '\\u003c');
const data = inline(Object.fromEntries(all.map(([id, c]) => [id, c.official ? {near: near[id]} : facts(id, c)]).filter(([, c]) => c.title || c.near)));
const js = s => s.split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('//')).join('\n');
const early = js(read(SITE, 'early.js')), script = js(appJs);
const pageOf = id => `${HOME}/connectors/${id}/`, nameOf = c => `${c.title} connector for Muse`;
// Structured data and crawl files, so search engines can index the catalog.
const jsonld = inline({'@context': 'https://schema.org', '@graph': [
  {'@type': 'WebSite', name: 'Muse Custom Connectors', url: `${HOME}/`,
    description: 'Community setup prompts that connect your apps to Muse.'},
  {'@type': 'ItemList', name: 'Muse custom connectors', numberOfItems: all.length,
    itemListElement: all.map(([id, c], i) => ({'@type': 'ListItem', position: i + 1, name: nameOf(c), url: pageOf(id)}))},
]});
const page = Object.entries({css, app, data, jsonld, early, js: script})
  .reduce((html, [key, value]) => html.replace(`{{${key}}}`, () => value), read(SITE, 'shell.html'));
fs.writeFileSync(path.join(DOCS, 'index.html'), page);
fs.writeFileSync(path.join(DOCS, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${HOME}/sitemap.xml\n# llms.txt: ${HOME}/llms.txt\n`);
// llms.txt (llmstxt.org): a plain-text map for AI assistants, generated so counts and links stay current.
const communityCount = Object.keys(connectors).length, officialCount = Object.keys(official).length;
const oneLine = s => String(s).replace(/\s+/g, ' ').trim();
const mdLink = (title, url, note) => `- [${oneLine(title).replaceAll(']', '\\]')}](${url})${note ? `: ${oneLine(note)}` : ''}`;
const rowsOf = (apps, note = c => c.does) => sorted(apps).map(([id, c]) => mdLink(`${nameOf(c)}${c.official ? ' (official)' : ''}`, pageOf(id), note(c)));
const intro = [
  '# Muse Custom Connectors',
  '',
  `> Community setup prompts that connect your apps to Muse: ${communityCount} community connectors you add with one prompt, plus a list of ${officialCount} official connectors Muse already supports. Pick an app, send its setup prompt to Muse, and enter your credential in the secure form Muse shows.`,
  '',
  'Muse is Meta\'s personal AI agent. Official connectors are built in under Settings, then Connectors. Custom connectors are different: your Muse builds one in chat for a service with an API or MCP server, and keeps the credential in its secure store. There is no official catalog of those recipes; this site is that catalog.',
  '',
  'How setup works: copy a connector\'s setup prompt (or open it in Muse), let Muse ask you for any `<bracketed>` part, and enter credentials only in Muse\'s secure form, never in chat. Start read-only, verify with a harmless call, and confirm before any write, send, purchase, or delete.',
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
  mdLink('Changelog', `${HOME}/changelog/`, 'how the catalog started and what changed, newest first'),
  mdLink('Request a connector', `${REPO}/issues/new?template=connector-request.yml`),
  mdLink('Vote on open requests', `${REPO}/issues?q=is%3Aissue+is%3Aopen+label%3Aenhancement`),
  '',
];
fs.writeFileSync(path.join(DOCS, 'llms.txt'), [
  ...intro, ...keyLinks,
  '## Community connectors', '',
  ...rowsOf(connectors),
  '',
  '## Official connectors', '',
  'Already supported by Muse; connect them in Settings, then Connectors, or open the page and tap Connect in Muse.',
  '',
  ...rowsOf(official),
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
  ...rowsOf(connectors, c => `${c.does} Category: ${c.category}.${c.scope ? ` Scope: ${c.scope}.` : ''} You will need: ${c.need}`),
  '',
  `## Official connectors (${officialCount})`, '',
  'These are already supported by Muse; connect them in Settings, then Connectors. No setup prompt needed.',
  '',
  ...rowsOf(official),
  '',
].join('\n'));
const urls = [`${HOME}/`, `${HOME}/changelog/`, ...all.map(([id]) => pageOf(id))];
fs.writeFileSync(path.join(DOCS, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(DOCS, 'official.json'), JSON.stringify(officialList) + '\n'); // the master prompt sends Muse here
for (const folder of fs.readdirSync(path.join(SITE, 'static'))) {
  fs.rmSync(path.join(DOCS, folder), {recursive: true, force: true});
  fs.cpSync(path.join(SITE, 'static', folder), path.join(DOCS, folder), {recursive: true});
}

/* ---- One page per connector, official and community, so each can be shared and found in search ---- */

// These show the same details as the list page, from the same component, and share its styles and script as files.
fs.writeFileSync(path.join(DOCS, 'site.css'), css + '\n');
fs.writeFileSync(path.join(DOCS, 'app.js'), script + '\n');
const esc = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const clip = (s, n) => s.length <= n ? s : `${s.slice(0, n - 1).replace(/\s+\S*$/, '')}…`;
const head = read(SITE, 'shell.html').match(/<link rel="icon"[\s\S]*?as="font"[^>]*>/)[0];
fs.rmSync(path.join(DOCS, 'connectors'), {recursive: true, force: true});
for (const [id, c] of all) {
  const url = pageOf(id), name = nameOf(c);
  const desc = clip(c.official ? `${c.does} ${c.title} is an official Muse connector. Connect it in Muse under Settings, then Connectors.` : `${c.does} Connect ${c.title} to Muse with one setup prompt. You will need: ${c.need}`, 158);
  const image = `${HOME}/${c.logo && !c.logo.startsWith('http') ? c.logo.replace(/^\//, '') : 'apple-touch-icon.png'}`;
  const ld = inline({'@context': 'https://schema.org', '@graph': [
    {'@type': 'WebPage', name, url, description: desc},
    {'@type': 'BreadcrumbList', itemListElement: [
      {'@type': 'ListItem', position: 1, name: 'Muse Custom Connectors', item: `${HOME}/`},
      {'@type': 'ListItem', position: 2, name, item: url}]},
  ]});
  const shown = c.official ? {...c, about: c.does, prompt: `Connect my ${c.title} account`} : c;
  const similar = (near[id] ?? []).map(other => [other, connectors[other] ?? official[other]]);
  const body = render(Solo, {c: shown, near: similar, count: all.length})
    .replace('<dialog ', '<dialog open role="region" ')
    .replace(/<h2([^>]*id="sheet-title"[^>]*)>([\s\S]*?)<\/h2>/, '<h1$1>$2</h1>');
  const own = inline({[id]: c.official ? {title: c.title, official: true, does: c.does, about: c.does, ask: '', prompt: shown.prompt} : facts(id, c)});
  fs.mkdirSync(path.join(DOCS, 'connectors', id), {recursive: true});
  fs.writeFileSync(path.join(DOCS, 'connectors', id, 'index.html'), `<!doctype html>
<html lang="en" class="solo" data-astryx-theme="muse" data-astryx-theme-colors>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(name)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#e6f3ff">
<meta name="robots" content="index, follow">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(name)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:site_name" content="Muse Custom Connectors">
<meta property="og:image" content="${esc(image)}">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">${ld}</script>
${head}
<link rel="stylesheet" href="/site.css">
<link rel="preload" href="/" as="fetch" media="(min-width: 861px)" crossorigin>
<script>${early}</script>
</head>
<body>
${body}
<script type="application/json" id="data">${own}</script>
<script src="/app.js"></script>
<script defer src="/_vercel/insights/script.js"></script>
</body>
</html>
`);
}


/* ---- Changelog page, generated from CHANGELOG.md so repo and website never drift ---- */

const mdInline = text => esc(text)
  .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2">$1</a>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/`([^`]+)`/g, '<code>$1</code>');
const mdHtml = md => {
  const out = []; let list = false;
  for (const line of md.split('\n')) {
    if (line.startsWith('- ')) { if (!list) { out.push('<ul>'); list = true; } out.push(`<li>${mdInline(line.slice(2))}</li>`); continue; }
    if (list) { out.push('</ul>'); list = false; }
    if (line.startsWith('## ')) out.push(`<h2>${mdInline(line.slice(3))}</h2>`);
    else if (line.startsWith('# ')) out.push(`<h1>${mdInline(line.slice(2))}</h1>`);
    else if (line.trim()) out.push(`<p>${mdInline(line)}</p>`);
  }
  if (list) out.push('</ul>');
  return out.join('\n');
};
const changelogUrl = `${HOME}/changelog/`;
const changelogDesc = 'How the Muse Custom Connectors catalog started and what changed since, newest first.';
const changelogLd = inline({'@context': 'https://schema.org', '@graph': [
  {'@type': 'WebPage', name: 'Changelog: Muse Custom Connectors', url: changelogUrl, description: changelogDesc},
  {'@type': 'BreadcrumbList', itemListElement: [
    {'@type': 'ListItem', position: 1, name: 'Muse Custom Connectors', item: `${HOME}/`},
    {'@type': 'ListItem', position: 2, name: 'Changelog', item: changelogUrl}]},
]});
fs.mkdirSync(path.join(DOCS, 'changelog'), {recursive: true});
fs.writeFileSync(path.join(DOCS, 'changelog', 'index.html'), `<!doctype html>
<html lang="en" data-astryx-theme="muse" data-astryx-theme-colors>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Changelog: Muse Custom Connectors</title>
<meta name="description" content="${changelogDesc}">
<meta name="theme-color" content="#e6f3ff">
<meta name="robots" content="index, follow">
<link rel="canonical" href="${changelogUrl}">
<meta property="og:title" content="Changelog: Muse Custom Connectors">
<meta property="og:description" content="${changelogDesc}">
<meta property="og:type" content="website">
<meta property="og:url" content="${changelogUrl}">
<meta property="og:site_name" content="Muse Custom Connectors">
<meta property="og:image" content="${HOME}/apple-touch-icon.png">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">${changelogLd}</script>
${head}
<link rel="stylesheet" href="/site.css">
<style>
.changelog{max-width:760px;margin-inline:auto;padding-block:28px 72px}
.changelog h1{font-size:clamp(36px,6vw,54px);margin:0 0 12px}
.changelog h2{font-size:26px;margin:38px 0 10px;padding-top:22px;border-top:1px solid var(--line)}
.changelog p{color:var(--soft);margin:0 0 12px}
.changelog ul{margin:0;padding-left:22px;display:grid;gap:10px}
.changelog li{overflow-wrap:anywhere}
.changelog a{color:var(--color-text-accent)}
.changelog code{font-size:.92em;overflow-wrap:anywhere}
.changelog{padding-top:8px}.top nav a[aria-current]{text-decoration:underline;text-underline-offset:4px}@media(max-width:640px){.top nav{gap:8px}.top nav a[href='/#how']{display:none}}
</style>
<script>${early}</script>
</head>
<body>
<header class="top wrap">
<a class="brand" href="/"><img src="/favicon.svg" alt="" width="36" height="36"><span>Muse Custom Connectors</span></a>
<nav><a href="/#how">How it works</a><a href="/#connectors">Connectors</a><a href="/changelog/" aria-current="page">Changelog</a><a href="${REPO}" aria-label="GitHub repository"><svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M10.226 17.284c-2.965-.36-5.054-2.493-5.054-5.256 0-1.123.404-2.336 1.078-3.144-.292-.741-.247-2.314.09-2.965.898-.112 2.111.36 2.83 1.01.853-.269 1.752-.404 2.853-.404 1.1 0 1.999.135 2.807.382.696-.629 1.932-1.1 2.83-.988.315.606.36 2.179.067 2.942.72.854 1.101 2 1.101 3.167 0 2.763-2.089 4.852-5.098 5.234.763.494 1.28 1.572 1.28 2.807v2.336c0 .674.561 1.056 1.235.786 4.066-1.55 7.255-5.615 7.255-10.646C23.5 6.188 18.334 1 11.978 1 5.62 1 .5 6.188.5 12.545c0 4.986 3.167 9.12 7.435 10.669.606.225 1.19-.18 1.19-.786V20.63a2.9 2.9 0 0 1-1.078.224c-1.483 0-2.359-.808-2.987-2.313-.247-.607-.517-.966-1.034-1.033-.27-.023-.359-.135-.359-.27 0-.27.45-.471.898-.471.652 0 1.213.404 1.797 1.235.45.651.921.943 1.483.943.561 0 .92-.202 1.437-.719.382-.381.674-.718.944-.943"/></svg></a></nav>
</header>
<main class="wrap changelog">
${mdHtml(read(ROOT, 'CHANGELOG.md'))}
</main>
<script defer src="/_vercel/insights/script.js"></script>
</body>
</html>
`);
