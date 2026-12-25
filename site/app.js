(() => {
  const data = JSON.parse(document.getElementById('data').textContent);
  const $ = s => document.querySelector(s);
  const dialog = $('dialog'), input = $('.search input'), rows = [...document.querySelectorAll('.list li')];
  const open = $('.actions .primary'), copy = $('.copy'), fail = $('.fail'), title = $('#sheet-title');
  let current, pushed = false;

  // The address holds the open connector, so each one can be linked to and Back closes it.
  const sync = () => {
    const c = data[decodeURIComponent(location.hash.slice(1))];
    if (!c) { pushed = false; if (dialog.open) dialog.close(); return; }
    current = c;
    title.textContent = c.title;
    dialog.querySelectorAll('[data-f]').forEach(n => { n.textContent = c[n.dataset.f]; });
    const tile = $('.sheet .tile');
    tile.style.background = c.tile; tile.textContent = '';
    if (c.logo) {
      const img = new Image(72, 72);
      img.alt = ''; img.src = c.logo; img.style.width = img.style.height = c.size; tile.append(img);
    } else tile.textContent = c.title[0];
    open.textContent = c.prompt ? 'Open in Muse' : 'Read the source';
    open.href = c.prompt ? 'https://muse.ai/?prompt=' + encodeURIComponent(c.prompt) : c.source;
    copy.textContent = 'Copy prompt';
    copy.hidden = $('.prompt').hidden = !c.prompt;
    $('.swap').hidden = !/<[^>]+>/.test(c.prompt);
    $('.text').scrollTop = 0; fail.hidden = true;
    const source = $('.source'); source.hidden = !c.prompt || !c.source; source.href = c.source;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0; title.focus();
  };
  const show = id => { pushed = true; location.hash = id; };

  addEventListener('hashchange', sync);
  dialog.addEventListener('close', () => {
    if (!data[decodeURIComponent(location.hash.slice(1))]) return;
    if (pushed) history.back(); else history.replaceState(null, '', location.pathname + location.search);
  });
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  $('.list').addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); show(a.dataset.id);
  });
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(current.prompt); copy.textContent = 'Prompt copied'; }
    catch { fail.hidden = false; }
  });

  $('.search').hidden = false;
  const filter = () => {
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    rows.forEach(r => { r.hidden = !words.every(w => r.dataset.text.includes(w)); });
    $('.none').hidden = rows.some(r => !r.hidden);
  };
  input.addEventListener('input', filter);
  input.addEventListener('keydown', e => {
    const first = [...$('.list').children].find(r => !r.hidden);
    if (e.key === 'Enter' && input.value.trim() && first) { input.blur(); show(first.firstElementChild.dataset.id); }
  });
  filter(); sync();

  // Likes are shared between visitors. If the counter can't be reached, the page stays without them.
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const list = $('.list'), sort = $('.sort');
  const likes = async () => {
    const r = await fetch('/api/likes');
    if (!r.ok) return;
    const {counts} = await r.json(), mine = new Set(load('liked', []));
    let visitor = load('visitor', ''); if (!visitor) save('visitor', visitor = crypto.randomUUID());
    const draw = (b, id) => {
      const n = counts[id] || 0, on = mine.has(id);
      b.setAttribute('aria-pressed', on); b.lastElementChild.textContent = n || '';
      b.setAttribute('aria-label', `Like ${data[id].title}, ${n} ${n === 1 ? 'like' : 'likes'}`);
    };
    rows.forEach(row => {
      const id = row.firstElementChild.dataset.id, b = row.querySelector('.like');
      draw(b, id); b.hidden = false;
      b.addEventListener('click', async () => {
        if (b.busy) return;
        b.busy = true;
        const on = !mine.has(id), before = counts[id] || 0;
        const set = (liked, n) => { mine[liked ? 'add' : 'delete'](id); counts[id] = n; draw(b, id); };
        set(on, Math.max(0, before + (on ? 1 : -1)));
        try {
          const r = await fetch('/api/likes', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({id, visitor, on})});
          if (!r.ok) throw 0;
          set(on, (await r.json()).count);
        } catch { set(!on, before); }
        save('liked', [...mine]); b.busy = false;
      });
    });
    sort.hidden = false;
    sort.addEventListener('click', e => {
      const by = e.target.dataset.sort; if (!by) return;
      sort.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === e.target));
      const order = [...rows];
      if (by === 'likes') order.sort((x, y) => (counts[y.firstElementChild.dataset.id] || 0) - (counts[x.firstElementChild.dataset.id] || 0));
      list.append(...order);
    });
  };
  likes().catch(() => {});
})();
