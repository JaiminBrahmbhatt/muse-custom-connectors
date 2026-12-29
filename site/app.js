(() => {
  // A logo that fails to load becomes a full letter tile, same as connectors without one.
  document.addEventListener('error', e => {
    const img = e.target;
    if (img.tagName !== 'IMG' || !img.dataset.letter) return;
    const tile = img.parentElement;
    tile.style.background = ['#d9f5ef', '#dfe8ff', '#eae2ff', '#ffe1f3'][[...img.dataset.letter].reduce((n, ch) => n + ch.codePointAt(0), 0) % 4];
    tile.textContent = img.dataset.letter;
  }, true);
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const input = $('.search input');
  const label = (button, text) => { button.querySelector('span[dir]').textContent = text; };
  // Confirm on the button without changing its width, so the buttons never move under a finger.
  const done = button => { button.style.width = `${button.offsetWidth}px`; button.style.flex = 'none'; button.style.minWidth = 0; label(button, 'Copied'); };
  const undone = (button, text) => { button.removeAttribute('style'); label(button, text); };
  // Meta's link settings (muse.ai/.well-known/apple-app-site-association) hand /chat to the Muse app, but not the home page.
  // The Android app fills in the prompt from the link. The iPhone app ignores it, so there people paste.
  const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1);
  const phone = apple || /Android/.test(navigator.userAgent);

  // The list. Every row is a plain link to that connector's full page.
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const list = $('.list'), rows = [...list.children], byId = new Map(rows.map(r => [r.dataset.id, r]));
  const parts = row => row.querySelectorAll('a > span'), nameOf = row => row.querySelector('.name').textContent, lineOf = row => parts(row)[1].textContent;
  // Old links used /#immich. Send them to the full page, without adding a history entry.
  const wide = matchMedia('(min-width: 1024px)');
  let hashId = '';
  if (location.hash.length > 1) {
    try { const old = decodeURIComponent(location.hash.slice(1)); if (byId.has(old)) hashId = old; } catch {}
    if (hashId && !wide.matches) { location.replace(`/connectors/${encodeURIComponent(hashId)}/`); return; }
  }
  // Browsing state (search, expanded list, scroll) survives a trip to a connector page and back,
  // but a fresh visit starts clean. Back/forward navigation and the page's back link both count as returning.
  const returning = performance.getEntriesByType('navigation')[0]?.type === 'back_forward'
    || (() => { try { const f = sessionStorage.getItem('mcc-return'); sessionStorage.removeItem('mcc-return'); return !!f; } catch { return false; } })();
  let saved = null, expanded = false, hits = rows, last = '';
  try {
    if (returning) saved = JSON.parse(sessionStorage.getItem('mcc-browse') || 'null');
    else sessionStorage.removeItem('mcc-browse');
  } catch {}
  const saveState = () => { try { sessionStorage.setItem('mcc-browse', JSON.stringify({q: input.value, expanded, y: scrollY})); } catch {} };
  if (saved) { input.value = saved.q || ''; expanded = !!saved.expanded; }
  let ticking = false;
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; saveState(); }); } }, {passive: true});
  addEventListener('pagehide', saveState);
  list.addEventListener('click', saveState);
  list.addEventListener('keydown', e => {
    const step = {ArrowDown: 'nextElementSibling', ArrowUp: 'previousElementSibling'}[e.key];
    if (!step) return;
    let row = e.target.closest('li')[step];
    while (row && !row.offsetHeight) row = row[step];
    e.preventDefault(); row?.querySelector('a').focus();
  });
  // The master prompt asks Muse to pick connectors. It is too long for a link, so it is copied, then the page offers to open Muse.
  const master = $('[data-act=master]'), masterNote = $('.master-note'), masterText = $('.master .text');
  if (phone) { const a = masterNote.querySelector('a'); a.href = 'https://muse.ai/chat'; a.removeAttribute('target'); }
  master.addEventListener('click', async () => {
    let ok = true;
    try { await navigator.clipboard.writeText(masterText.textContent); } catch { ok = false; }
    if (ok) done(master); else $('.master').open = true;
    masterNote.classList.toggle('copied', ok);
    masterNote.firstElementChild.textContent = ok ? 'Copied. Now paste it into a new chat in Muse.' : 'Your browser blocked copying. Select the prompt below and copy it.';
    masterNote.querySelector('a').hidden = !ok;
  });

  // Search. Whole words come first, then everyday words from search-words.json, then beginnings of words, then a spelling guess.
  const cut = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  const stem = w => w.length > 4 ? w.replace(/ies$/, 'y').replace(/(ing|es|s)$/, '') : w.replace(/s$/, '');
  const FILLER = new Set(cut('a an the my me i in on of for to and or is are do does did can could will would how what where which who when with from it that this get show find see have has want need help some any today tonight tomorrow now'));
  const apps = rows.map(row => ({row, names: cut(nameOf(row)), keys: cut(row.dataset.keys ?? ''), rest: cut(`${lineOf(row)} ${row.dataset.more ?? ''}`)}));
  const rate = (a, w) => {
    const s = stem(w), same = x => x === w || stem(x) === s, starts = x => w.length > 1 && x.startsWith(w);
    if (a.names.some(same) || a.names.join('') === w) return 100;
    if (a.keys.some(same)) return 80;
    if (a.names[0]?.startsWith(w)) return 60;
    if (a.names.some(starts)) return 45;
    if (a.rest.some(same)) return 30;
    return w.length > 2 && (a.keys.some(starts) || a.rest.some(starts)) ? 12 : 0;
  };
  const rank = words => apps.map(a => { const r = words.map(w => rate(a, w)); return [a.row, r.every(Boolean) ? r.reduce((x, y) => x + y) : 0]; })
    .filter(x => x[1]).sort((x, y) => y[1] - x[1]).map(x => x[0]);
  const near = (a, b, max) => {
    if (Math.abs(a.length - b.length) > max) return false;
    let line = [...Array(b.length + 1).keys()];
    for (let i = 1; i <= a.length; i++) {
      const next = [i];
      for (let j = 1; j <= b.length; j++) next[j] = Math.min(next[j - 1] + 1, line[j] + 1, line[j - 1] + (a[i - 1] !== b[j - 1]));
      line = next;
    }
    return line[b.length] <= max;
  };
  const known = [...new Set(apps.flatMap(a => [...a.names, ...a.keys]))].filter(w => w.length > 3);
  const search = text => {
    let words = cut(text.replace(/\bto[ -]do\b/i, 'todo'));
    const meant = words.filter(w => !FILLER.has(w));
    if (meant.length) words = meant;
    if (!words.length) return {hits: rows, words: []};
    const hits = rank(words);
    if (hits.length) return {hits, words};
    const guess = words.map(w => w.length < 4 || apps.some(a => rate(a, w)) ? w : known.find(k => near(w, k, 1)) ?? known.find(k => w.length > 5 && near(w, k, 2)) ?? w);
    const again = rank(guess);
    return {hits: again, words: guess, guess: again.length ? guess.join(' ') : ''};
  };
  // Mark what matched, where the browser can do it without touching the page's elements.
  const mark = (hits, words) => {
    if (!window.Highlight || !CSS.highlights) return;
    const ranges = [];
    if (words.length) hits.slice(0, 60).forEach(row => parts(row).forEach(part => {
      const walk = document.createTreeWalker(part, NodeFilter.SHOW_TEXT);
      for (let node; (node = walk.nextNode());) for (const m of node.data.matchAll(/[\p{L}\p{N}]+/gu)) {
        const low = m[0].toLowerCase(), w = words.find(w => low.startsWith(w) || stem(low) === stem(w));
        if (w) ranges.push(new StaticRange({startContainer: node, startOffset: m.index, endContainer: node, endOffset: m.index + (low.startsWith(w) ? w.length : low.length)}));
      }
    }));
    CSS.highlights.set('match', new Highlight(...ranges));
  };

  $('.search').hidden = false;
  const none = $('.none'), found = $('.found'), tries = $('.tries');
  const filter = () => {
    const text = input.value.trim(), r = search(text), split = $('.browse');
    hits = r.hits;
    const shown = new Set(hits);
    rows.forEach(row => { row.hidden = !shown.has(row); });
    list.append(...hits);
    list.classList.toggle('short', !expanded && !text);
    tries.hidden = !!text; found.hidden = !text; none.hidden = !!hits.length;
    found.firstElementChild.textContent = !hits.length ? 'Nothing found' : r.guess ? `Showing results for “${r.guess}”` : `${hits.length} found, best match first`;
    mark(hits, r.words);
    if (text !== last && split.getBoundingClientRect().top < 0) scrollTo({top: scrollY + split.getBoundingClientRect().top, behavior: 'instant'});
    last = text;
    saveState();
  };
  $('.all button').addEventListener('click', () => { expanded = true; filter(); saveState(); rows[30].querySelector('a').focus({preventScroll: true}); });
  input.addEventListener('input', filter);
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' && hits.length) { e.preventDefault(); hits[0].querySelector('a').focus(); }
    if (e.key === 'Enter' && input.value.trim() && hits.length) { saveState(); if (wide.matches) showDetail(hits[0].dataset.id, true); else location.href = hits[0].querySelector('a').href; }
  });
  tries.addEventListener('click', e => { if (e.target.tagName === 'BUTTON') { input.value = e.target.textContent; filter(); } });
  found.querySelector('button').addEventListener('click', () => { input.value = ''; filter(); input.focus({preventScroll: true}); });

  // Theme and light/dark choices, remembered on this device. early.js applies them on the next visit.
  const root = document.documentElement, looks = $$('[data-theme-choice]'), modes = $$('[data-mode-choice]');
  const store = (key, value) => { try { value ? localStorage.setItem(key, value) : localStorage.removeItem(key); } catch {} };
  const load = key => { try { return localStorage.getItem(key) || ''; } catch { return ''; } };
  // Astryx draws pressed and unpressed buttons with different classes, so borrow both sets from the page.
  const press = buttons => {
    const parts = b => [b, ...b.querySelectorAll('*')];
    const look = pressed => parts(buttons.find(b => b.getAttribute('aria-pressed') === pressed)).map(n => n.className);
    const on = look('true'), off = look('false');
    return chosen => buttons.forEach(b => {
      parts(b).forEach((n, i) => { n.className = (b === chosen ? on : off)[i]; });
      b.setAttribute('aria-pressed', b === chosen);
    });
  };
  const pressLook = press(looks), pressMode = press(modes);
  let mode = load('mode');
  const paint = () => {
    const look = looks.find(b => b.dataset.themeChoice === root.dataset.astryxTheme), only = look.dataset.only;
    if (only || mode) root.dataset.theme = only || mode; else delete root.dataset.theme;
    pressLook(look);
    pressMode(modes.find(b => b.dataset.modeChoice === (only || mode)) || modes[0]);
    modes.forEach(b => { b.disabled = !!only && b.dataset.modeChoice !== only; });
    $('meta[name=theme-color]').content = getComputedStyle(document.body).backgroundColor;
  };
  looks.forEach(b => b.addEventListener('click', () => {
    const name = b.dataset.themeChoice, apply = () => { if (wanted === name) { root.dataset.astryxTheme = name; paint(); } };
    wanted = name; store('theme', name === 'muse' ? '' : name);
    if (name === 'muse' || $(`link[data-look=${name}]`)) return apply();
    const link = Object.assign(document.createElement('link'), {rel: 'stylesheet', href: `themes/${name}.css`, onload: apply});
    link.dataset.look = name; document.head.append(link);
  }));
  let wanted;
  modes.forEach(b => b.addEventListener('click', () => { mode = b.dataset.modeChoice; store('mode', mode); paint(); }));
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', paint);

  // Hero: the example chat sets an app up, then asks it something. The steps below light up along with it.
  const hero = $('.hero'), log = $('.log'), typed = $('.typed'), caret = $('.caret'), send = $('.send'), pauses = $$('[data-act=pause]');
  const examples = $$('.examples button[data-app]'), names = $$('.chat-app > span'), how = $$('.how li'), part = name => log.querySelector(`[data-chat=${name}]`);
  const EASE = 'cubic-bezier(.24, 1, .4, 1)';
  const steps = ['build', 'access', 'check'].map(name => log.querySelector(`[data-step=${name}]`));
  const words = (node, text) => { node.querySelector('.astryx-chat-message-bubble').textContent = text; };
  let now = 0, timers = [], paused = false, seen = true, playing = false;
  const later = (ms, run) => timers.push(setTimeout(run, ms));
  const stop = () => { timers.forEach(clearTimeout); timers = []; };
  const compose = text => { typed.textContent = text; caret.hidden = text === 'Message Muse'; send.classList.toggle('hot', !!text && caret.hidden === false); };
  // Stages: 1 prompt sent, 2 to 4 one setup step each, 5 all done, 6 question asked, 7 answered.
  const draw = stage => {
    part('say').hidden = stage < 1; part('steps').hidden = stage < 2; part('ask').hidden = stage < 6; part('reply').hidden = stage < 7;
    const at = stage < 1 ? 0 : stage < 3 ? 1 : 2;
    how.forEach((li, i) => { li.classList.toggle('past', i <= at); li.classList.toggle('on', i === at); });
    steps.forEach((s, i) => {
      s.hidden = stage < i + 2;
      s.querySelector('.doing').hidden = stage > i + 2; s.querySelector('.did').hidden = stage <= i + 2;
    });
  };
  const pick = i => {
    const d = examples[now = i].dataset, key = !('signIn' in d);
    examples.forEach((b, n) => { b.setAttribute('aria-pressed', n === i); });
    names.forEach((s, n) => { s.hidden = n !== i; });
    ['say', 'ask', 'reply'].forEach(name => words(part(name), d[name]));
    const say = (s, doing, did) => { s.querySelector('.doing span[dir]').textContent = doing; s.querySelector('.did span[dir]').textContent = did; };
    say(steps[0], `Building the ${d.app} connector`, `Built the ${d.app} connector`);
    say(steps[1], key ? 'Waiting for your key in the secure form' : 'Waiting for your sign-in', key ? 'Key saved in the secure form' : 'Signed in securely');
  };
  const settle = i => { stop(); playing = false; pick(i); draw(7); compose('Message Muse'); };
  const go = stage => {
    const shown = [...log.children].filter(n => !n.hidden).map(n => [n, n.getBoundingClientRect().top]);
    draw(stage); compose('Message Muse');
    [...log.children].filter(n => !n.hidden).forEach(n => {
      const was = shown.find(s => s[0] === n);
      if (was) { const up = was[1] - n.getBoundingClientRect().top; if (up) n.animate([{transform: `translateY(${up}px)`}, {transform: 'none'}], {duration: 410, easing: EASE}); }
      else n.animate([{opacity: 0, transform: 'translateY(24px) scale(.96)'}, {opacity: 1, transform: 'none'}], {duration: 410, easing: EASE});
    });
  };
  const play = i => {
    stop(); playing = true; pick(i); draw(0); compose('');
    const {say, ask} = examples[i].dataset;
    const type = (text, from) => { for (let n = 2; n < text.length + 2; n += 2) later(from + n * 17, () => compose(text.slice(0, n))); return text.length * 17 + 350; };
    let t = 700 + type(say, 700);
    [400, 900, 1000, 900, 500, 900, 4800].forEach((wait, n) => { later(t, () => go(n + 1)); t += wait; if (n === 4) t += type(ask, t); });
    later(t, () => play((i + 1) % examples.length));
  };
  // Play only while someone can see it. Otherwise show the finished chat, which costs nothing.
  const paintPause = () => pauses.forEach(b => {
    b.style.visibility = still.matches ? 'hidden' : '';
    b.dataset.paused = paused;
    b.setAttribute('aria-label', paused ? 'Play example' : 'Pause example');
    b.title = paused ? 'Play example' : 'Pause example';
  });
  const watch = () => {
    paintPause();
    const on = !paused && seen && !still.matches && !document.hidden;
    if (on !== playing) { if (on) play(now); else settle(now); }
  };
  examples.forEach((b, i) => b.addEventListener('click', () => { if (still.matches) return settle(i); paused = false; paintPause(); play(i); }));
  pauses.forEach(b => b.addEventListener('click', () => { paused = !paused; watch(); }));
  document.addEventListener('visibilitychange', watch);
  still.addEventListener('change', watch);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; watch(); }).observe(hero);


  // Wide screens: side-by-side list and detail. The panel embeds the connector's full page content,
  // and the address bar carries its path, so share, reload and search engines all land on the page.
  const detail = $('.detail'), detailBody = $('.detail-body'), detailEmpty = $('.detail-empty');
  let current = '';
  const markCurrent = () => rows.forEach(r => r.dataset.id === current ? r.setAttribute('aria-current', 'true') : r.removeAttribute('aria-current'));
  const closeDetail = push => {
    current = ''; detailBody.hidden = true; detailBody.innerHTML = ''; detailEmpty.hidden = false; markCurrent();
    if (push) history.pushState(null, '', '/');
  };
  const showDetail = async (id, push) => {
    if (!byId.has(id)) return;
    current = id; markCurrent();
    if (push) history.pushState(null, '', `/connectors/${encodeURIComponent(id)}/`);
    detailEmpty.hidden = true; detailBody.hidden = false;
    detailBody.innerHTML = '<p class="muted">Loading…</p>';
    try {
      const html = await (await fetch(`/connectors/${encodeURIComponent(id)}/`)).text();
      if (current !== id) return;
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const main = doc.querySelector('main');
      main.querySelectorAll('script').forEach(n => n.remove());
      main.querySelectorAll('[src],[href]').forEach(n => {
        for (const a of ['src', 'href']) { const v = n.getAttribute(a); if (v?.startsWith('../../')) n.setAttribute(a, '/' + v.slice(6)); }
      });
      detailBody.innerHTML = '<button type="button" class="detail-close" aria-label="Close details">✕</button>' + main.innerHTML;
      detail.scrollTop = 0;
    } catch { if (current === id) detailBody.innerHTML = `<p>Could not load. <a href="/connectors/${encodeURIComponent(id)}/">Open the full page</a>.</p>`; }
  };
  list.addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a || !wide.matches || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault(); saveState(); showDetail(a.closest('li').dataset.id, true);
  });
  detail.addEventListener('click', async e => {
    if (e.target.closest('.detail-close')) return closeDetail(true);
    const rel = e.target.closest('a[href^="/connectors/"]');
    if (rel && wide.matches) { const id = decodeURIComponent(rel.getAttribute('href').split('/')[2]); if (byId.has(id)) { e.preventDefault(); showDetail(id, true); return; } }
    if (e.target.id === 'copy') { try { await navigator.clipboard.writeText(detailBody.querySelector('#prompt').textContent); e.target.textContent = 'Copied'; } catch { e.target.textContent = 'Select the prompt and copy it'; } }
    if (e.target.id === 'share') {
      const url = location.href;
      if (navigator.share) { try { await navigator.share({title: document.title, url}); return; } catch (err) { if (err.name === 'AbortError') return; } }
      try { await navigator.clipboard.writeText(url); e.target.textContent = 'Link copied'; } catch { e.target.textContent = 'Copy the link from the address bar'; }
    }
  });
  addEventListener('popstate', () => {
    const m = location.pathname.match(/^\/connectors\/([^/]+)\/$/);
    if (m && wide.matches) showDetail(decodeURIComponent(m[1]), false);
    else if (!m) closeDetail(false);
    else location.reload();
  });
  wide.addEventListener('change', () => { if (!wide.matches && current) location.href = `/connectors/${encodeURIComponent(current)}/`; });
  if (hashId && wide.matches) { history.replaceState(null, '', `/connectors/${encodeURIComponent(hashId)}/`); showDetail(hashId, false); }

  filter(); paint(); watch();
  if (saved?.y) { const y = saved.y; scrollTo({top: y, behavior: 'instant'}); requestAnimationFrame(() => scrollTo({top: y, behavior: 'instant'})); }
})();
