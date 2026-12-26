(() => {
  const data = JSON.parse(document.getElementById('data').textContent);
  // A logo that fails to load becomes a full letter tile, same as connectors without one.
  document.addEventListener('error', e => {
    const img = e.target;
    if (img.tagName !== 'IMG' || !img.dataset.letter) return;
    const tile = img.parentElement;
    tile.style.background = ['#d9f5ef', '#dfe8ff', '#eae2ff', '#ffe1f3'][[...img.dataset.letter].reduce((n, ch) => n + ch.codePointAt(0), 0) % 4];
    tile.textContent = img.dataset.letter;
  }, true);
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const dialog = $('dialog'), input = $('.search input');
  const open = $('[data-act=open]'), copy = $('[data-act=copy]'), share = $('[data-act=share]'), fail = $('.fail'), title = $('#sheet-title');
  const source = $('.source'), swap = $('.swap'), prompt = $('.prompt');
  const label = (button, text) => { button.querySelector('span[dir]').textContent = text; };
  const blocked = what => { fail.textContent = `Your browser blocked copying. ${what}`; fail.hidden = false; };
  const PROMPT_HELP = 'Select the prompt above and copy it.';
  // Confirm on the button without changing its width, so the buttons never move under a finger.
  const done = button => { button.style.width = `${button.offsetWidth}px`; button.style.flex = 'none'; button.style.minWidth = 0; label(button, 'Copied'); };
  const undone = (button, text) => { button.removeAttribute('style'); label(button, text); };
  const id = a => a.getAttribute('href').slice(1);
  // Meta's link settings (muse.ai/.well-known/apple-app-site-association) hand /chat to the Muse app, but not the home page.
  // The Android app fills in the prompt from the link. The iPhone app ignores it, so there people paste.
  const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1);
  const phone = apple || /Android/.test(navigator.userAgent);
  const paste = $('.paste');
  if (apple) paste.textContent = 'This copies the prompt and opens Muse. Then paste it into the chat.';
  let current, pushed = false;

  // The address holds the open connector, so each one can be linked to and Back closes it.
  const sync = () => {
    const c = data[decodeURIComponent(location.hash.slice(1))];
    if (!c) { pushed = false; if (dialog.open) dialog.close(); return; }
    current = {...c, id: decodeURIComponent(location.hash.slice(1))};
    title.textContent = c.title;
    dialog.querySelectorAll('[data-f]').forEach(n => { n.textContent = c[n.dataset.f]; });
    const tile = $('.sheet .tile');
    tile.style.background = c.tile; tile.textContent = '';
    if (c.logo) {
      const img = new Image(72, 72);
      img.alt = ''; img.src = c.logo; img.style.width = img.style.height = c.size; tile.append(img);
    } else tile.textContent = c.title[0];
    label(open, !c.prompt ? 'Read the source' : apple ? 'Copy and open Muse' : 'Open in Muse');
    open.href = c.prompt ? `https://muse.ai/${phone ? 'chat' : ''}?prompt=${encodeURIComponent(c.prompt)}` : c.source;
    if (phone && c.prompt) open.removeAttribute('target'); else open.target = '_blank';
    paste.hidden = !phone || !c.prompt;
    undone(copy, 'Copy prompt'); undone(share, 'Share');
    copy.hidden = prompt.hidden = !c.prompt;
    swap.hidden = !/<[^>]+>/.test(c.prompt);
    fail.hidden = true;
    source.hidden = !c.prompt || !c.source; source.firstElementChild.href = c.source || '#';
    if (!dialog.open) dialog.showModal();
    dialog.querySelectorAll('*').forEach(n => { if (n.scrollTop) n.scrollTop = 0; });
    title.focus({preventScroll: true});
  };
  let place = null;
  const show = name => { pushed = true; place = scrollY; location.hash = name; };

  // Going back to an address like #connectors would scroll to it, so return to where the visitor was.
  addEventListener('hashchange', () => {
    const wasOpen = dialog.open;
    sync();
    if (wasOpen && !dialog.open && place !== null) {
      const top = place; place = null;
      const stay = () => scrollTo({top, behavior: 'instant'});
      stay(); requestAnimationFrame(stay);
    }
  });
  dialog.addEventListener('close', () => {
    if (!data[decodeURIComponent(location.hash.slice(1))]) return;
    if (pushed) history.back(); else history.replaceState(null, '', location.pathname + location.search);
  });
  dialog.addEventListener('click', e => { if (e.target === dialog || e.target.closest('.close button')) dialog.close(); });
  // The whole row opens its connector, not just the words in it.
  $('.list').addEventListener('click', e => {
    const a = e.target.closest('li')?.querySelector('a');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); show(id(a));
  });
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
  open.addEventListener('click', () => { if (phone && current.prompt) copyNow(current.prompt, $('.text')); });
  // Official apps: phones open the Muse app, and iPhones copy the message too because the app starts with an empty chat.
  if (phone) $$('.official-list a').forEach(a => {
    a.href = a.href.replace('muse.ai/?', 'muse.ai/chat?'); a.removeAttribute('target');
    if (apple) a.addEventListener('click', () => copyNow(new URL(a.href).searchParams.get('prompt'), a.closest('li')));
  });
  if (apple) $('.official-how').textContent = 'Tap Connect to copy a short message and open Muse, then paste it into the chat.';
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(current.prompt); done(copy); }
    catch { blocked(PROMPT_HELP); }
  });
  // Share the direct link to this connector. Phones get the share sheet; elsewhere the link is copied.
  share.addEventListener('click', async () => {
    const url = `${location.origin}${location.pathname}#${current.id}`;
    if (navigator.share) {
      try { await navigator.share({title: `${current.title} for Muse`, text: current.does, url}); return; }
      catch (e) { if (e.name === 'AbortError') return; }
    }
    try { await navigator.clipboard.writeText(url); done(share); }
    catch { blocked('Copy the link from your browser’s address bar instead.'); }
  });

  $('.search').hidden = false;
  const tabs = $$('[data-tab]'), none = $('.none'), elsewhere = $('.elsewhere');
  const lists = Object.fromEntries(tabs.map(t => [t.dataset.tab, $$(`[data-panel=${t.dataset.tab}] li[data-text]`)]));
  const officialList = $('.official-list');
  let tab = 'community', expanded = false;
  $('.all button').addEventListener('click', () => { expanded = true; filter(); officialList.querySelector('.more a').focus({preventScroll: true}); });
  // Search covers both tabs: each tab shows how many matches it has, and an empty one points to the other.
  const filter = () => {
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean), found = {};
    tabs.forEach(t => {
      const name = t.dataset.tab;
      lists[name].forEach(r => { r.hidden = !words.every(w => r.dataset.text.includes(w)); });
      found[name] = lists[name].filter(r => !r.hidden).length;
      t.textContent = `${t.dataset.label} (${found[name]})`;
    });
    // The long Official list starts short. Searching looks through all of it.
    officialList.classList.toggle('full', expanded || !!words.length);
    $('.all').hidden = expanded || !!words.length;
    const other = tabs.find(t => t.dataset.tab !== tab);
    none.hidden = !!found[tab] || !!found[other.dataset.tab];
    elsewhere.hidden = !!found[tab] || !found[other.dataset.tab];
    if (!elsewhere.hidden) elsewhere.firstElementChild.textContent = `Show ${found[other.dataset.tab]} in ${other.dataset.label}`;
  };
  const choose = t => {
    tab = t.dataset.tab;
    tabs.forEach(o => { o.setAttribute('aria-selected', o === t); o.tabIndex = o === t ? 0 : -1; });
    $$('[data-panel]').forEach(panel => { panel.hidden = panel.dataset.panel !== tab; });
    filter();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => choose(t));
    t.addEventListener('keydown', e => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      const next = tabs[(i + 1) % tabs.length];
      e.preventDefault(); choose(next); next.focus();
    });
  });
  elsewhere.firstElementChild.addEventListener('click', () => { const t = tabs.find(o => o.dataset.tab !== tab); choose(t); t.focus(); });
  input.addEventListener('input', filter);
  input.addEventListener('keydown', e => {
    const first = lists[tab].find(r => !r.hidden)?.querySelector('a');
    if (e.key === 'Enter' && input.value.trim() && first) {
      // Community opens the first match. Official links leave the site, so only move to the first one.
      if (tab === 'official') first.focus(); else { input.blur(); show(id(first)); }
    }
  });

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

  filter(); paint(); sync();
})();
