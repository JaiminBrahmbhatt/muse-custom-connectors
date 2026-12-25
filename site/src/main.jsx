import React, {useEffect, useMemo, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {friendly} from './friendly';
import './app.css';

const REPO = 'https://github.com/JaiminBrahmbhatt/muse-custom-connectors';
const url = s => /^https?:\/\//.test(s) ? s : `${REPO}/blob/main/${s}`;
const order = Object.keys(friendly);
const place = id => { const i = order.indexOf(id); return i < 0 ? order.length : i; };

// Catalog entry plus its plain-language copy, falling back to the catalog's own text.
const present = c => ({
  ...c, title: c.name, does: c.summary, need: c.auth, note: c.risk, size: '74%', tile: '#ffffff',
  ...(({name, ...rest}) => ({...rest, ...(name && {title: name})}))(friendly[c.id] ?? {}),
});

const CHARACTERS = {
  bubble: {
    colors: ['#8ff0c4', '#17b98a'], face: 60,
    body: 'M60 14C90 14 110 34 110 60S90 104 62 104C56 104 50 103 45 101L27 111Q22 113 23 107L26 92C16 84 10 74 10 60C10 34 30 14 60 14Z',
  },
  bag: {
    colors: ['#ffb0a8', '#ff5c78'], face: 78,
    body: 'M30 42H90Q97 42 98 49L104 102Q105 112 95 112H25Q15 112 16 102L22 49Q23 42 30 42Z',
    handle: 'M42 46V34A18 18 0 0 1 78 34V46',
  },
};

function Character({kind = 'bubble', id}) {
  const {colors: [light, deep], face, body, handle} = CHARACTERS[kind];
  return (
    <svg viewBox="0 0 120 120" className="character" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0.15" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor={light} /><stop offset="1" stopColor={deep} />
        </linearGradient>
      </defs>
      {handle && <path d={handle} fill="none" stroke={deep} strokeWidth="10" strokeLinecap="round" />}
      <path d={body} fill={`url(#${id})`} />
      <g transform={`translate(0 ${face})`} fill="#0c1440">
        <ellipse cx="46" cy="0" rx="4.6" ry="6.6" /><ellipse cx="74" cy="0" rx="4.6" ry="6.6" />
        <path d="M54 8Q60 14 66 8" fill="none" stroke="#0c1440" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function Tile({c, where}) {
  return (
    <span className="tile" style={{background: c.tile}}>
      {c.logo
        ? <img src={`logos/${c.logo}`} alt="" style={{width: c.size, height: c.size}} />
        : <Character kind={c.character} id={`${where}-${c.id}`} />}
    </span>
  );
}

function Stage({c, stageRef}) {
  const [copied, setCopied] = useState('');
  const copy = async () => {
    try { await navigator.clipboard.writeText(c.prompt); setCopied('yes'); }
    catch { setCopied('failed'); }
  };
  return (
    <section className="stage" ref={stageRef} aria-live="polite">
      <div className="stage-logo"><Tile c={c} where="stage" /></div>
      <div className="stage-text">
        <h2>{c.title}</h2>
        <p className="does">{c.does}</p>
        <p><strong>You’ll need:</strong> {c.need}</p>
        <p><strong>Good to know:</strong> {c.note}</p>
        {c.prompt ? (
          <>
            <div className="actions">
              <a className="button primary" href={`https://muse.ai/?prompt=${encodeURIComponent(c.prompt)}`}
                target="_blank" rel="noopener noreferrer">Open in Muse</a>
              <button className="button" onClick={copy}>{copied === 'yes' ? 'Prompt copied' : 'Copy prompt'}</button>
            </div>
            {copied === 'failed' && <p className="hint" role="status">Your browser blocked copying. Use “Open in Muse” instead.</p>}
            <p className="hint"><a href={url(c.recipe)} target="_blank" rel="noopener noreferrer">Read the full recipe</a></p>
          </>
        ) : (
          <div className="actions">
            <a className="button primary" href={url(c.source)} target="_blank" rel="noopener noreferrer">Read the source</a>
          </div>
        )}
      </div>
    </section>
  );
}

function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);
  const [q, setQ] = useState('');
  const [selected, setSelected] = useState('');
  const stage = useRef(null);

  useEffect(() => {
    fetch('catalog.json')
      .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(setData).catch(() => setError(true));
  }, []);

  const all = useMemo(() => (data?.connectors ?? []).map(present)
    .sort((a, b) => place(a.id) - place(b.id) || a.title.localeCompare(b.title)), [data]);
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const list = all.filter(c => {
    const text = [c.name, c.title, c.summary, c.does].join(' ').toLowerCase();
    return words.every(w => text.includes(w));
  });
  const current = all.find(c => c.id === selected) ?? all[0];

  const pick = id => {
    setSelected(id);
    if (stage.current && stage.current.getBoundingClientRect().top < 0) {
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      stage.current.scrollIntoView({block: 'start', behavior: still ? 'auto' : 'smooth'});
    }
  };
  const onKeyDown = e => {
    if (e.key === 'Enter' && words.length && list.length) { e.currentTarget.blur(); pick(list[0].id); }
  };

  return (
    <div className="page">
      <header className="topbar">
        <a className="brand" href="./">Muse Custom Connectors</a>
        <a href={REPO} target="_blank" rel="noopener noreferrer">GitHub</a>
      </header>

      <main>
        <div className="hero">
          <h1>Connect your apps to Muse</h1>
          <p>Pick one, send its setup prompt, and Muse builds the connection for you.</p>
        </div>

        {error && (
          <p className="message" role="alert">
            The connectors didn’t load. Refresh the page, or <a href={REPO}>browse them on GitHub</a>.
          </p>
        )}

        {current && (
          <>
            <Stage key={current.id} c={current} stageRef={stage} />

            <label className="search">
              <span className="sr-only">Search connectors</span>
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5L20.5 20.5" /></svg>
              <input type="search" value={q} onChange={e => setQ(e.target.value)} onKeyDown={onKeyDown}
                placeholder="Search apps or photos…" autoComplete="off" />
            </label>

            {list.length === 0 && (
              <p className="message" role="status">
                Nothing matches “{q.trim()}”. Try an app name, or{' '}
                <a href={`${REPO}/issues/new`} target="_blank" rel="noopener noreferrer">request it on GitHub</a>.
              </p>
            )}
            <section className="shelves" aria-label="Connectors">
              {list.map(c => (
                <button key={c.id} className="item" aria-pressed={c.id === current.id} onClick={() => pick(c.id)}>
                  <Tile c={c} where="shelf" />
                  <span className="shelf" aria-hidden="true" />
                  <span className="label">{c.title}</span>
                </button>
              ))}
            </section>
          </>
        )}

        <section className="how">
          <h2>How it works</h2>
          <ol>
            <li><strong>1. Pick a connector</strong>Tap one on the shelf to see what it does and what you’ll need.</li>
            <li><strong>2. Send the prompt to Muse</strong>Open it in Muse, or copy it and paste it in.</li>
            <li><strong>3. Add your key in the secure form</strong>Muse checks that it works. Never paste a key into a chat.</li>
          </ol>
        </section>
      </main>

      <footer>
        Independent community project, not affiliated with Meta or the apps shown. Logos belong to their owners.
        Meta doesn’t review custom connectors, so check each one before you install it.
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
