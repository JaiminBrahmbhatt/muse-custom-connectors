(() => {
  // A logo that fails to load becomes a full letter tile, same as connectors without one.
  document.addEventListener('error', e => {
    const img = e.target;
    if (img.tagName !== 'IMG' || !img.dataset.letter) return;
    const tile = img.parentElement;
    tile.style.background = ['#d9f5ef', '#dfe8ff', '#eae2ff', '#ffe1f3'][[...img.dataset.letter].reduce((n, ch) => n + ch.codePointAt(0), 0) % 4];
    tile.textContent = img.dataset.letter;
  }, true);
  const HOME = 'Muse Custom Connectors: connect your apps to Muse';
  const wide = matchMedia('(min-width: 861px)'), still = matchMedia('(prefers-reduced-motion: reduce)');
  const initTheme = () => {
  // Theme and light/dark choices, remembered on this device. early.js applies them on the next visit.
  const root = document.documentElement, looks = [...document.querySelectorAll('[data-theme-choice]')], modes = [...document.querySelectorAll('[data-mode-choice]')];
  if (!looks.length) return;
  const store = (key, value) => { try { value ? localStorage.setItem(key, value) : localStorage.removeItem(key); } catch {} };
  const load = key => { try { return localStorage.getItem(key) || ''; } catch { return ''; } };
  const press = buttons => chosen => buttons.forEach(b => b.setAttribute('aria-pressed', b === chosen));
  const pressLook = press(looks), pressMode = press(modes);
  let mode = load('mode');
  const paint = () => {
    const look = looks.find(b => b.dataset.themeChoice === root.dataset.astryxTheme), only = look.dataset.only;
    if (only || mode) root.dataset.theme = only || mode; else delete root.dataset.theme;
    pressLook(look);
    pressMode(modes.find(b => b.dataset.modeChoice === (only || mode)) || modes[0]);
    modes.forEach(b => { b.disabled = !!only && b.dataset.modeChoice !== only; });
    document.querySelector('meta[name=theme-color]').content = getComputedStyle(document.body).backgroundColor;
  };
  looks.forEach(b => b.addEventListener('click', () => {
    const name = b.dataset.themeChoice, apply = () => { if (wanted === name) { root.dataset.astryxTheme = name; paint(); } };
    wanted = name; store('theme', name === 'muse' ? '' : name);
    if (name === 'muse' || document.querySelector(`link[data-look=${name}]`)) return apply();
    const link = Object.assign(document.createElement('link'), {rel: 'stylesheet', href: `/themes/${name}.css`, onload: apply});
    link.dataset.look = name; document.head.append(link);
  }));
  let wanted;
  modes.forEach(b => b.addEventListener('click', () => { mode = b.dataset.modeChoice; store('mode', mode); paint(); }));
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', paint);
  paint();
  };
  const start = () => {
    initTheme();
    if (!document.getElementById('data')) return; // changelog: header and Theme only
    const data = JSON.parse(document.getElementById('data').textContent);
    // A connector's own page holds that one connector and no list.
    const solo = document.documentElement.classList.contains('solo');
    const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
    const dialog = $('dialog'), input = $('.search input');
    const open = $('[data-act=open]'), copy = $('[data-act=copy]'), share = $('[data-act=share]'), fail = $('.fail'), title = $('#sheet-title');
    const source = $('.source'), swap = $('.swap'), prompt = $('.sheet .text');
    const label = (button, text) => { button.querySelector('span[dir]').textContent = text; };
    const blocked = what => { fail.textContent = `Your browser blocked copying. ${what}`; fail.hidden = false; };
    const PROMPT_HELP = 'Select the setup prompt below and copy it.';
    // Confirm on the button without changing its width, so the buttons never move under a finger.
    const done = button => { button.style.width = `${button.offsetWidth}px`; button.style.flex = 'none'; button.style.minWidth = 0; label(button, 'Copied'); };
    const undone = (button, text) => { button.removeAttribute('style'); label(button, text); };
    // Meta's link settings (muse.ai/.well-known/apple-app-site-association) hand /chat to the Muse app, but not the home page.
    // The Android app fills in the prompt from the link. The iPhone app ignores it, so there people paste.
    const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1);
    const phone = apple || /Android/.test(navigator.userAgent);
    const paste = $('.paste');

    // The list. A wide screen shows the chosen app beside it; a narrow one opens the app over the page.
    const list = $('.list'), rows = [...(list?.children ?? [])], byId = new Map(rows.map(r => [r.dataset.id, r]));
    const parts = row => row.querySelectorAll('a > span'), nameOf = row => row.querySelector('.name').textContent, lineOf = row => parts(row)[1].textContent;
    const info = id => {
      const row = byId.get(id), known = Object.hasOwn(data, id) ? data[id] : null;
      if (known?.title) return {...known, id};
      return row ? {id, official: true, title: nameOf(row), does: lineOf(row), about: lineOf(row), ask: '', prompt: `Connect my ${nameOf(row)} account`, near: known?.near} : null;
    };
    const pathOf = id => `/connectors/${encodeURIComponent(id)}/`;
    const fromPath = () => { const m = location.pathname.match(/^\/connectors\/([^/]+)\/?$/); try { return m ? info(decodeURIComponent(m[1])) : null; } catch { return null; } };
    // Old links used /#immich. Move them to the path form, once, without adding a history entry.
    if (location.hash.length > 1) { try { const old = info(decodeURIComponent(location.hash.slice(1))); if (old) history.replaceState(null, '', pathOf(old.id)); } catch {} }
    const over = () => dialog.matches(':modal');
    const named = () => { const c = fromPath(); document.title = c ? `${c.title} connector for Muse` : HOME; };
    let current, pushed = false;

    const fill = c => {
      current = c;
      title.textContent = c.title;
      dialog.querySelectorAll('[data-f]').forEach(n => { n.textContent = c[n.dataset.f] ?? ''; });
      const paint = (tile, id) => {
        const from = byId.get(id).querySelector('.tile');
        tile.style.background = from.style.background; tile.replaceChildren(...[...from.childNodes].map(n => n.cloneNode(true)));
        tile.querySelector('img')?.removeAttribute('loading');
        return tile;
      };
      if (!solo) {
        paint($('.sheet .tile'), c.id);
        const near = (c.near ?? []).filter(id => byId.has(id)), make = (tag, kids) => { const n = document.createElement(tag); n.append(...kids); return n; };
        $('.near').hidden = !near.length;
        $('.near ul').replaceChildren(...near.map(id => {
          const tile = document.createElement('span'); tile.className = 'tile';
          const a = make('a', [paint(tile, id), make('span', [make('b', [nameOf(byId.get(id))]), make('span', [lineOf(byId.get(id))])])]);
          a.href = pathOf(id); a.dataset.id = id;
          return make('li', [a]);
        }));
      }
      // An app with nothing to say about permissions doesn't show the heading.
      $('.setup [data-f=scope]').closest('dd').parentElement.hidden = !c.scope;
      $('.try-asking').hidden = !c.ask;
      $('.sheet .official').hidden = $('.ready').hidden = !c.official; $('.setup').hidden = c.official;
      $('[data-pill=category]').hidden = c.official || !c.category;
      $('[data-pill=scope]').hidden = !c.scope;
      label(open, !c.prompt ? 'Read the source' : apple ? 'Copy and open Muse' : c.official ? 'Connect in Muse' : 'Open in Muse');
      open.href = c.prompt ? `https://muse.ai/${phone ? 'chat' : ''}?prompt=${encodeURIComponent(c.prompt)}` : c.source;
      if (phone && c.prompt) open.removeAttribute('target'); else open.target = '_blank';
      const what = c.official ? 'a short message' : 'the prompt';
      paste.textContent = apple ? `This copies ${what} and opens Muse. Then paste it into the chat.` : `${c.official ? 'Connect' : 'Open'} in Muse also copies ${what}. If the chat is empty, paste it in.`;
      paste.hidden = !phone || !c.prompt;
      undone(copy, 'Copy prompt'); undone(share, 'Share');
      copy.hidden = c.official || !c.prompt; $('.prompt').hidden = !c.prompt;
      swap.firstElementChild.hidden = !/<[^>]+>/.test(c.prompt);
      fail.hidden = true;
      source.firstElementChild.hidden = !c.prompt || !c.source; source.firstElementChild.href = c.source || '#';
      const credit = $('.credit'); credit.hidden = !c.credit; credit.textContent = c.creditUrl ? '' : c.credit ?? '';
      if (c.creditUrl) credit.append(Object.assign(document.createElement('a'), {href: c.creditUrl, target: '_blank', rel: 'noopener', textContent: c.credit}));
      rows.forEach(r => { const on = r.dataset.id === c.id; r.classList.toggle('chosen', on); const a = r.querySelector('a'); if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      dialog.querySelectorAll('*').forEach(n => { if (n.scrollTop) n.scrollTop = 0; });
    };
    // Copy before the app takes over. This way finishes at once; the newer way can be cut off by the switch, so it is the backup.
    const copyNow = (text, from) => {
      const put = e => { e.preventDefault(); e.clipboardData.setData('text/plain', text); };
      const chosen = getSelection();
      let ok = false;
      chosen.selectAllChildren(from);
      document.addEventListener('copy', put);
      try { ok = document.execCommand('copy'); } catch {}
      document.removeEventListener('copy', put);
      chosen.removeAllRanges();
      if (!ok) navigator.clipboard?.writeText(text).catch(() => { blocked(PROMPT_HELP); });
    };
    open.addEventListener('click', () => { if (phone && current.prompt) copyNow(current.prompt, title); });
    copy.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(current.prompt); done(copy); }
      catch { blocked(PROMPT_HELP); }
    });
    // Share the direct link to this connector. Phones get the share sheet; elsewhere the link is copied.
    share.addEventListener('click', async () => {
      const url = `${location.origin}/connectors/${encodeURIComponent(current.id)}/`;
      if (navigator.share) {
        try { await navigator.share({title: `${current.title} for Muse`, text: current.does, url}); return; }
        catch (e) { if (e.name === 'AbortError') return; }
      }
      try { await navigator.clipboard.writeText(url); done(share); }
      catch { blocked('Copy the link from your browser’s address bar instead.'); }
    });

    if (solo) {
      fill(fromPath());
      $('meta[name=theme-color]').content = getComputedStyle(document.body).backgroundColor;
      return;
    }

    // Bring the chosen row into view, for a link that points at one app.
    const reveal = id => {
      // Rows out of view have a guessed height. Give the ones around this row their real one first, so nothing moves afterwards.
      const target = byId.get(id), at = rows.indexOf(target);
      rows.slice(Math.max(0, at - 20), at + 20).forEach(r => { r.style.contentVisibility = 'visible'; });
      const row = target.getBoundingClientRect();
      if (row.top < $('.search').offsetHeight || row.bottom > $('footer').getBoundingClientRect().top) scrollTo({top: scrollY + Math.max(row.top - innerHeight * .4, $('.split').getBoundingClientRect().top), behavior: 'instant'});
    };

    // The address holds the open connector, so each one can be linked to. On a narrow screen Back closes it.
    const sync = () => {
      const c = fromPath();
      named();
      if (wide.matches) {
        if (over()) dialog.close();
        dialog.open = true; dialog.setAttribute('role', 'region');
        fill(c ?? current ?? info(rows.find(r => data[r.dataset.id]?.title).dataset.id));
        if (c) reveal(c.id);
        return;
      }
      dialog.removeAttribute('role');
      dialog.open = false;
      pushed = false;
    };
    let place = null;
    const show = (id, how = {}) => {
      if (!wide.matches) { location.href = pathOf(id); return; }
      const from = byId.get(id).querySelector('.tile').getBoundingClientRect();
      history.replaceState(null, '', pathOf(id));
      fill(info(id)); named();
      if (how.keyboard) title.focus({preventScroll: true});
      // The logo travels from the list to its place beside it.
      const tile = $('.sheet .tile'), to = tile.getBoundingClientRect();
      if (!still.matches && !how.keyboard) tile.animate([{transform: `translate(${from.x - to.x}px, ${from.y - to.y}px) scale(${from.width / to.width})`, transformOrigin: '0 0'}, {transform: 'none', transformOrigin: '0 0'}], {duration: 410, easing: 'cubic-bezier(.24, 1, .4, 1)'});
    };

    // Back closes the sheet on a narrow screen; return to where the visitor was.
    addEventListener('popstate', () => {
      sync();
      if (!over() && place !== null) {
        const top = place; place = null;
        const stay = () => scrollTo({top, behavior: 'instant'});
        stay(); requestAnimationFrame(stay);
      }
    });
    wide.addEventListener('change', sync);
    dialog.addEventListener('close', () => {
      if (wide.matches || !fromPath()) return;
      if (pushed) history.back(); else { history.replaceState(null, '', '/'); named(); }
    });
    // A similar app takes the place of the open one. Back still returns to the list.
    $('.near').addEventListener('click', e => {
      const a = e.target.closest('a');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || !wide.matches) return;
      e.preventDefault();
      const id = a.dataset.id;
      show(id, {keyboard: true});
      if (byId.get(id).offsetHeight) reveal(id);
    });
    // The whole row opens its connector, not just the words in it.
    list.addEventListener('click', e => {
      const row = e.target.closest('li');
      if (!row || e.metaKey || e.ctrlKey || e.shiftKey || !wide.matches) return;
      e.preventDefault(); show(row.dataset.id, {keyboard: e.detail === 0});
    });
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
    const topics = $$('.topics button'), about = Object.fromEntries(topics.map(b => [b.dataset.topic, b.dataset.words]));
    const apps = rows.map(row => ({row, topics: cut(row.dataset.topics.split(' ').map(t => about[t]).join(' ')), names: cut(nameOf(row)), keys: cut(row.dataset.keys ?? ''), rest: cut(`${lineOf(row)} ${row.dataset.more ?? ''}`)}));
    const rate = (a, w) => {
      const s = stem(w), same = x => x === w || stem(x) === s, starts = x => w.length > 1 && x.startsWith(w);
      if (a.names.some(same) || a.names.join('') === w) return 100;
      if (a.keys.some(same)) return 80;
      if (a.names[0]?.startsWith(w)) return 60;
      if (a.names.some(starts)) return 45;
      if (a.rest.some(same)) return 30;
      if (a.topics.some(same)) return 20;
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

    $('.search').hidden = $('.topics').hidden = false;
    const none = $('.none'), found = $('.found');
    let topic = '', expanded = false, hits = rows, last = '';
    const filter = () => {
      const text = input.value.trim(), split = $('.split');
      // Typing looks through every app, so it takes over from a chosen topic.
      if (text) topic = '';
      const r = topic ? {hits: rows.filter(row => row.dataset.topics.split(' ').includes(topic)), words: []} : search(text), now = text || topic;
      topics.forEach(b => b.setAttribute('aria-pressed', b.dataset.topic === topic));
      hits = r.hits;
      const shown = new Set(hits);
      rows.forEach(row => { row.hidden = !shown.has(row); });
      list.append(...hits);
      list.classList.toggle('short', !expanded && !now);
      found.lastElementChild.hidden = !now; none.hidden = !!hits.length;
      found.firstElementChild.textContent = !now ? 'All apps, A to Z' : topic ? `${hits.length} apps in ${topics.find(b => b.dataset.topic === topic).textContent}` : !hits.length ? 'Nothing found' : r.guess ? `Showing results for “${r.guess}”` : `${hits.length} found, best match first`;
      mark(hits, r.words);
      if (now !== last && split.getBoundingClientRect().top < 0) scrollTo({top: scrollY + split.getBoundingClientRect().top, behavior: 'instant'});
      last = now;
      if (!wide.matches || !current) return;
      if (now && hits.length && !shown.has(byId.get(current.id))) fill(info(hits[0].dataset.id));
    };
    $('.all button').addEventListener('click', () => { expanded = true; filter(); rows[30].querySelector('a').focus({preventScroll: true}); });
    input.addEventListener('input', filter);
    input.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' && hits.length) { e.preventDefault(); hits[0].querySelector('a').focus(); }
      if (e.key === 'Enter' && input.value.trim() && hits.length) { if (!wide.matches) input.blur(); show(hits[0].dataset.id); }
    });
    $('.topics').addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      topic = topic === b.dataset.topic ? '' : b.dataset.topic; input.value = ''; filter();
    });
    found.querySelector('button').addEventListener('click', () => {
      const typed = input.value; input.value = topic = ''; filter();
      // Don't bring up a phone's keyboard for someone who was only browsing.
      if (typed || wide.matches) input.focus({preventScroll: true});
    });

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
      const on = !paused && seen && !still.matches && !document.hidden && !over();
      if (on !== playing) { if (on) play(now); else settle(now); }
    };
    examples.forEach((b, i) => b.addEventListener('click', () => { if (still.matches) return settle(i); paused = false; paintPause(); play(i); }));
    pauses.forEach(b => b.addEventListener('click', () => { paused = !paused; watch(); }));
    document.addEventListener('visibilitychange', watch);
    still.addEventListener('change', watch);
    dialog.addEventListener('close', watch); dialog.addEventListener('toggle', watch);
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; watch(); }).observe(hero);

    filter(); sync(); watch();
  };

  start();
  // On a wide screen, a connector's own page brings in the whole site and shows the connector beside the list, as a click there would.
  const root = document.documentElement;
  const settle = async () => {
    if (!wide.matches || !root.classList.contains('solo')) return;
    try {
      const page = new DOMParser().parseFromString(await (await fetch('/')).text(), 'text/html');
      if (!page.querySelector('.list') || !root.classList.contains('solo')) return;
      document.body.replaceChildren(...page.body.childNodes);
      root.classList.remove('solo');
    } catch { return; } // offline: this page works on its own
    start();
  };
  if (root.classList.contains('solo')) { settle(); wide.addEventListener('change', settle); }
})();
