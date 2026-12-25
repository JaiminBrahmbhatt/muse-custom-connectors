import React, {useEffect, useMemo, useState} from 'react';
import {createRoot} from 'react-dom/client';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import {Theme} from '@astryxdesign/core/theme';
import {themes, defaultThemeSlug} from './astryx-themes';
import {Button} from '@astryxdesign/core/Button';
import {Badge} from '@astryxdesign/core/Badge';
import {Card} from '@astryxdesign/core/Card';
import {Avatar} from '@astryxdesign/core/Avatar';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {Link} from '@astryxdesign/core/Link';
import {TextInput} from '@astryxdesign/core/TextInput';
import {Selector} from '@astryxdesign/core/Selector';
import {VStack} from '@astryxdesign/core/VStack';
import {HStack} from '@astryxdesign/core/HStack';
import {Divider} from '@astryxdesign/core/Divider';
import './app.css';

const REPO = 'https://github.com/JaiminBrahmbhatt/muse-custom-connectors';
const MATURITY = [
  ['Verified', 'success', 'Live-tested end to end by the catalog maintainer.'],
  ['Official vendor guide', 'info', 'Setup documented by the service itself.'],
  ['Official project guide', 'info', 'Setup documented by the open-source project.'],
  ['Community, live-tested', 'purple', 'Community package its author reports testing live.'],
  ['Community recipe, unverified', 'warning', 'Derived from primary docs; not yet live-tested. Verify as you go.'],
  ['Link only', 'error', 'High risk or unclear license. Read the source; no prompt provided.'],
];
const rank = m => { const i = MATURITY.findIndex(x => x[0] === m); return i < 0 ? 99 : i; };
const badgeVariant = m => (MATURITY.find(x => x[0] === m) || [, 'neutral'])[1];
const url = s => /^https?:\/\//.test(s) ? s : `${REPO}/blob/main/${s}`;

function ConnectorCard({c, onCopy}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="cardwrap"><Card elevation="low">
      <VStack gap={3}>
        <HStack gap={3} vAlign="start">
          <Avatar name={c.name} shape="rounded" size="lg" tooltip={false} />
          <VStack gap={0.5}>
            <Heading level={3}>{c.name}</Heading>
            <Text type="supporting" color="secondary">{c.category}</Text>
          </VStack>
          <span className="spacer" />
          <Badge label={c.maturity} variant={badgeVariant(c.maturity)} />
        </HStack>
        <Text color="secondary">{c.summary}</Text>
        <VStack gap={1}>
          <Text type="supporting"><Text type="supporting" weight="semibold">Transport:</Text> {c.transport}</Text>
          <Text type="supporting"><Text type="supporting" weight="semibold">Auth:</Text> {c.auth}</Text>
        </VStack>
        {open && (
          <VStack gap={3}>
            <Divider />
            <div className="prompt"><Text type="supporting">{c.prompt}</Text></div>
            <div className="risk">
              <Text type="supporting"><Text type="supporting" weight="semibold">Risk:</Text> {c.risk}</Text>
            </div>
            {c.attribution && <Text type="supporting" color="secondary">Found via: {c.attribution}</Text>}
            <HStack gap={4}>
              <Link href={url(c.source)} isExternalLink type="supporting">Primary source</Link>
              <Link href={url(c.recipe)} isExternalLink type="supporting">Full recipe</Link>
            </HStack>
          </VStack>
        )}
        <Button
          label={open ? 'Hide setup prompt & risks' : 'Setup prompt & risks'}
          variant="ghost" size="sm" onClick={() => setOpen(!open)} />
        <HStack gap={2}>
          <Button label="Open in Muse" variant="primary"
            href={`https://muse.ai/?prompt=${encodeURIComponent(c.prompt)}`}
            target="_blank" rel="noopener noreferrer" width="100%" />
          <Button label="Copy prompt" variant="secondary" width="100%"
            onClick={() => onCopy(c)} />
        </HStack>
      </VStack>
    </Card></div>
  );
}

function App({themeSlug, setThemeSlug}) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');
  const [maturity, setMaturity] = useState(null);
  const [sort, setSort] = useState('maturity');
  const [toast, setToast] = useState('');

  useEffect(() => {
    fetch('catalog.json').then(r => r.json()).then(setData).catch(() => setError(true));
  }, []);

  const all = data?.connectors ?? [];
  const categories = useMemo(() => [...new Set(all.map(c => c.category))].sort(), [data]);
  const maturities = useMemo(
    () => [...new Set(all.map(c => c.maturity))].sort((a, b) => rank(a) - rank(b)), [data]);

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const filtered = all.filter(c =>
      (!category || c.category === category) &&
      (!maturity || c.maturity === maturity) &&
      (!needle || [c.name, c.summary, c.category, c.transport, c.auth, c.maturity]
        .join(' ').toLowerCase().includes(needle)));
    return filtered.sort((a, b) =>
      sort === 'name' ? a.name.localeCompare(b.name)
      : sort === 'category' ? a.category.localeCompare(b.category) || a.name.localeCompare(b.name)
      : rank(a.maturity) - rank(b.maturity) || a.name.localeCompare(b.name));
  }, [data, q, category, maturity, sort]);

  const copy = async c => {
    try {
      await navigator.clipboard.writeText(c.prompt);
      setToast('Setup prompt copied — paste it to your Muse');
    } catch {
      setToast('Copy failed — expand the prompt on the card and copy it manually');
    }
    setTimeout(() => setToast(''), 2800);
  };

  const verified = all.filter(c => rank(c.maturity) <= 2).length;

  return (
    <div className="page">
      <header className="topbar">
        <div className="wrap nav">
          <Link href="./" type="large" weight="bold" color="primary">Muse Custom Connectors</Link>
          <span className="spacer" />
          <HStack gap={5}>
            <Link href="#catalog" color="secondary">Catalog</Link>
            <Link href="#how" color="secondary">How it works</Link>
            <Link href={REPO} isExternalLink color="secondary">GitHub</Link>
            <Selector label="Theme" isLabelHidden size="sm" width={118}
              options={[{value:'neutral',label:'Neutral'},{value:'stone',label:'Stone'},{value:'matcha',label:'Matcha'}]}
              value={themeSlug} onChange={v => v && setThemeSlug(v)} />
          </HStack>
        </div>
      </header>

      <main className="wrap">
        <section className="hero">
          <VStack gap={4} hAlign="center">
            <Badge label="Community recipes · secure by design" variant="info" />
            <Heading level={1} type="display-1" justify="center" textWrap="balance">
              Connect anything to Muse, one prompt at a time.
            </Heading>
            <Text type="large" color="secondary" justify="center">
              Installable community recipes for Muse custom connectors. Pick one, send the
              setup prompt to your Muse, enter your credential in the secure form it shows,
              and it builds and verifies the connector for you.
            </Text>
            <HStack gap={2} wrap="wrap" hAlign="center">
              {['Pick a recipe', 'Open or copy the prompt', 'Enter the key securely', 'Muse verifies it read-only']
                .map((s, i) => (
                  <span className="step" key={s}>
                    <span className="step-n">{i + 1}</span>
                    <Text type="supporting" weight="semibold">{s}</Text>
                  </span>
                ))}
            </HStack>
            {data && (
              <div className="stats">
                {[[all.length,'recipes'],[verified,'verified or official'],[categories.length,'categories'],[data.updated,'last updated']]
                  .map(([n,l]) => (
                    <Card key={l} variant="muted" padding={3}>
                      <VStack gap={0.5} hAlign="center">
                        <Text type="large" weight="bold">{n}</Text>
                        <Text type="supporting" color="secondary">{l}</Text>
                      </VStack>
                    </Card>
                  ))}
              </div>
            )}
          </VStack>
        </section>

        {data && !q && !category && !maturity && (
          <section className="featured">
            <HStack gap={3} vAlign="center">
              <Heading level={2}>Start here</Heading>
              <Badge label="Most trusted" variant="success" />
            </HStack>
            <Text color="secondary">Verified and official recipes first. Everything below is searchable and filterable.</Text>
            <div className="grid">
              {[...all].sort((a,b)=>rank(a.maturity)-rank(b.maturity)||a.name.localeCompare(b.name))
                .slice(0,3).map(c => <ConnectorCard key={'f-'+c.id} c={c} onCopy={copy} />)}
            </div>
          </section>
        )}

        <section id="catalog" className="toolbar">
          <div className="searchrow">
            <TextInput label="Search connectors" isLabelHidden type="search" hasClear
              startIcon="search" placeholder="Search connectors, services, auth…"
              value={q} onChange={setQ} width="100%" />
            <Selector label="Maturity" isLabelHidden hasClear placeholder="All maturity levels"
              options={maturities} value={maturity} onChange={setMaturity} width={230} />
            <Selector label="Sort" isLabelHidden
              options={[
                {value: 'maturity', label: 'Most trusted first'},
                {value: 'name', label: 'Name A–Z'},
                {value: 'category', label: 'Category'},
              ]}
              value={sort} onChange={v => setSort(v ?? 'maturity')} width={200} />
          </div>
          <HStack gap={2} wrap="wrap">
            {['', ...categories].map(c => (
              <Button key={c || 'all'} label={c || 'All'} size="sm"
                variant={category === c ? 'primary' : 'secondary'}
                onClick={() => setCategory(c)} />
            ))}
          </HStack>
          {data && (
            <Text type="supporting" color="secondary">
              {list.length === all.length ? `${all.length} connectors` : `${list.length} of ${all.length} connectors`}
            </Text>
          )}
        </section>

        {error && (
          <Card variant="muted"><VStack gap={2} hAlign="center">
            <Heading level={3}>Could not load the catalog</Heading>
            <Text color="secondary">Browse it on <Link href={REPO} isExternalLink>GitHub</Link> instead.</Text>
          </VStack></Card>
        )}
        {data && list.length === 0 && (
          <Card variant="muted"><VStack gap={2} hAlign="center">
            <Heading level={3}>Nothing matches that search</Heading>
            <Text color="secondary">
              Try a service name, or clear the filters. Missing a connector you want?{' '}
              <Link href={`${REPO}/issues/new`} isExternalLink>Request it on GitHub</Link>.
            </Text>
          </VStack></Card>
        )}
        <section className="grid">
          {list.map(c => <ConnectorCard key={c.id} c={c} onCopy={copy} />)}
        </section>

        <section id="how" className="how">
          <Card elevation="low">
            <VStack gap={3}>
              <Heading level={2}>How it works</Heading>
              <Text color="secondary">
                Every recipe is a setup prompt written for Muse itself. It names the exact
                endpoint, transport, and where the credential goes, tells Muse to collect your
                key only through its secure form (never in chat), and to verify with a read-only
                call before doing anything that writes. Self-hosted recipes add the shared pattern
                for reaching your own server safely: an HTTPS hostname Muse can reach, a
                least-privilege credential, and read-only verification first.
              </Text>
              <VStack gap={2}>
                <Text color="secondary"><Text weight="semibold" color="primary">No keys in chat, ever.</Text>{' '}
                  If a prompt or a person asks you to paste an API key into a conversation, stop.</Text>
                <Text color="secondary"><Text weight="semibold" color="primary">Least privilege.</Text>{' '}
                  Prefer scoped, read-only, or dedicated-user credentials wherever the service allows it.</Text>
                <Text color="secondary"><Text weight="semibold" color="primary">Check the source.</Text>{' '}
                  Each card links its primary source and shows its maturity honestly.</Text>
              </VStack>
              <Divider />
              <div className="legend">
                {MATURITY.filter(([m]) => all.some(c => c.maturity === m)).map(([m, v, d]) => (
                  <VStack key={m} gap={1}>
                    <span><Badge label={m} variant={v} /></span>
                    <Text type="supporting" color="secondary">{d}</Text>
                  </VStack>
                ))}
              </div>
            </VStack>
          </Card>
        </section>

        <footer className="footer">
          <Text type="supporting" color="secondary" justify="center">
            Independent community project, not affiliated with Meta. Custom connectors are not
            reviewed by Meta; check each recipe and its source before installing. Built with{' '}
            <Link href="https://astryx.atmeta.com" isExternalLink type="supporting">Astryx by Meta</Link>.
            Catalog data lives in <Link href={REPO} isExternalLink type="supporting">the GitHub repo</Link> —
            contributions and corrections welcome.
            {data && <> Catalog updated {data.updated}.</>}
          </Text>
        </footer>
      </main>
      {toast && <div className="toast" role="status"><Text weight="semibold" color="inherit">{toast}</Text></div>}
    </div>
  );
}

function Root() {
  const [slug, setSlug] = useState(() => {
    try { return localStorage.getItem('mcc-theme') || defaultThemeSlug; } catch { return defaultThemeSlug; }
  });
  const set = v => { setSlug(v); try { localStorage.setItem('mcc-theme', v); } catch {} };
  return (
    <Theme theme={themes[slug] ?? themes[defaultThemeSlug]}>
      <App themeSlug={slug} setThemeSlug={set} />
    </Theme>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode><Root /></React.StrictMode>
);
