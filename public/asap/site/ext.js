// Extension marketplace. The plain <ul class="store"> in the page is the only data source:
// this script reads it and builds shelves, a filterable grid and a detail sheet on top.
// Without script the list stays as it is. Nothing here invents an extension, a rating or a count.
(() => {
  const store = document.querySelector('.store');
  if (!store || typeof HTMLDialogElement === 'undefined') return;
  const calm = document.documentElement.classList.contains('still');   // "Pause animations" or the system reduced-motion setting (set in <head>)
  const CATS = [['data', 'Databases & APIs', 'Your data stays where it lives.'], ['built', 'Built in', 'Part of every workspace.'],
    ['google', 'Google', 'Your Google account, in your pages.'], ['work', 'Work tools', 'The tools your team already runs.']];
  const ST = { ok: ['Available', 'Works in ASAP today and has passed its checks.'],
    dev: ['In development', 'Being built now. Not ready to use yet, and no date is promised.'],
    plan: ['Planned', 'On the list, not built yet. No date is promised.'] };
  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = asapHTML(html); return n; };
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  let items = [...store.children].map(li => ({
    name: li.querySelector('h3').textContent.trim(), desc: li.querySelector('p').textContent.trim(),
    st: li.dataset.st, cat: li.dataset.cat || 'work', ic: li.querySelector('.ic').innerHTML,
  }));
  // ?ext=N repeats the real entries to check the layout at scale. Testing only.
  const want = +new URLSearchParams(location.search).get('ext');
  if (want > items.length) { const base = items.slice(); for (let i = 0; items.length < want; i++) items.push({ ...base[i % base.length], name: `${base[i % base.length].name} ${Math.floor(i / base.length) + 2}` }); }
  items.forEach((it, i) => { it.i = i; it.hay = `${it.name} ${it.desc} ${CATS.find(c => c[0] === it.cat)[1]} ${ST[it.st][0]}`.toLowerCase(); });
  const catName = id => CATS.find(c => c[0] === id)[1];

  const tile = it => `<button type="button" class="mk-tile" data-i="${it.i}" data-st="${it.st}" aria-haspopup="dialog">
    <span class="ic" aria-hidden="true">${it.ic}</span><span class="mk-name">${esc(it.name)}</span><span class="mk-st ${it.st}">${ST[it.st][0]}</span></button>`;

  const mk = el('div', 'mk');
  mk.innerHTML = asapHTML(`
    <div class="mk-bar">
      <div class="mk-cats" role="group" aria-label="Category"></div>
      <label class="mk-find"><span class="vh">Search extensions</span>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>
        <input type="search" name="extension" title="Search extensions by name, description, category or status" placeholder="Search ${items.length} extensions" autocomplete="off" spellcheck="false"></label>
    </div>
    <div class="mk-sub">
      <div class="mk-sts" role="group" aria-label="Status"></div>
      <p class="mk-count" aria-live="polite"></p>
    </div>
    <div class="mk-shelves"></div>
    <div class="mk-grid" hidden></div>
    <button type="button" class="mk-more" hidden>Show more</button>
    <div class="mk-none" hidden><p>Nothing matches.</p><button type="button">Clear filters</button></div>`);
  const $ = s => mk.querySelector(s);
  const cats = $('.mk-cats'), sts = $('.mk-sts'), find = $('.mk-find input'), count = $('.mk-count'),
    shelves = $('.mk-shelves'), grid = $('.mk-grid'), more = $('.mk-more'), none = $('.mk-none');

  cats.innerHTML = asapHTML([['all', 'All'], ...CATS].filter(c => c[0] === 'all' || items.some(it => it.cat === c[0]))
    .map(c => `<button type="button" class="mk-chip" data-c="${c[0]}" aria-pressed="${c[0] === 'all'}">${esc(c[1])}<span class="i"></span></button>`).join(''));
  sts.innerHTML = asapHTML([['all', 'Any status'], ...Object.entries(ST).map(([k, v]) => [k, v[0]])]
    .map(c => `<button type="button" class="mk-dot ${c[0]}" data-s="${c[0]}" aria-pressed="${c[0] === 'all'}">${c[1]}<span class="i"></span></button>`).join(''));

  CATS.forEach(([id, name, line]) => {
    const list = items.filter(it => it.cat === id); if (!list.length) return;
    const sh = el('section', 'mk-shelf'); sh.dataset.c = id;
    sh.innerHTML = asapHTML(`<header><div><h3>${esc(name)}</h3><p>${esc(line)}</p></div>
      <div class="mk-nav"><button type="button" class="mk-all">See all <span></span></button>
      <button type="button" class="mk-pad" data-d="-1" aria-label="Scroll ${esc(name)} back"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
      <button type="button" class="mk-pad" data-d="1" aria-label="Scroll ${esc(name)} forward"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div></header>
      <div class="mk-row">${list.slice(0, 24).map(tile).join('')}</div>`);
    shelves.append(sh);
    const row = sh.querySelector('.mk-row'), pads = [...sh.querySelectorAll('.mk-pad')];
    const sync = () => { const fits = row.scrollWidth <= row.clientWidth + 2; pads.forEach(p => { p.hidden = fits; });
      pads[0].disabled = row.scrollLeft < 8; pads[1].disabled = row.scrollLeft + row.clientWidth > row.scrollWidth - 8; };
    pads.forEach(p => p.addEventListener('click', () => row.scrollBy({ left: +p.dataset.d * row.clientWidth * 0.8, behavior: calm ? 'auto' : 'smooth' })));
    row.addEventListener('scroll', sync, { passive: true }); addEventListener('resize', sync); sh.sync = sync;
    sh.querySelector('.mk-all').addEventListener('click', () => { S.cat = id; apply(true); cats.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' }); });
  });

  const PAGE = 24;
  const S = { cat: 'all', st: 'all', q: '', shown: PAGE };
  // Deep links from the header panels: ?cat=data|built|google|work and ?st=ok|dev|plan open the list already filtered.
  { const q = new URLSearchParams(location.search), c = q.get('cat'), t = q.get('st');
    if (CATS.some(x => x[0] === c)) S.cat = c;
    if (t in ST) S.st = t; }
  const match = (it, o = {}) => (('cat' in o ? o.cat : S.cat) === 'all' || it.cat === ('cat' in o ? o.cat : S.cat))
    && (('st' in o ? o.st : S.st) === 'all' || it.st === ('st' in o ? o.st : S.st)) && (!S.q || S.q.split(/\s+/).every(w => it.hay.includes(w)));
  const rise = (nodes) => { if (calm) return; [...nodes].slice(0, 30).forEach((n, k) => n.animate(
    [{ opacity: 0, transform: 'translateY(14px) scale(.96)' }, { opacity: 1, transform: 'none' }],
    { duration: 420, delay: k * 22, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' })); };

  function apply(fresh) {
    if (fresh) S.shown = PAGE;
    const hits = items.filter(it => match(it));
    cats.querySelectorAll('.mk-chip').forEach(b => { b.setAttribute('aria-pressed', String(b.dataset.c === S.cat)); b.querySelector('.i').textContent = items.filter(it => match(it, { cat: b.dataset.c })).length; });
    sts.querySelectorAll('.mk-dot').forEach(b => { b.setAttribute('aria-pressed', String(b.dataset.s === S.st)); b.querySelector('.i').textContent = items.filter(it => match(it, { st: b.dataset.s })).length; });
    const browse = S.cat === 'all' && !S.q;
    const was = shelves.hidden;
    shelves.hidden = !browse || !hits.length; grid.hidden = browse || !hits.length; none.hidden = !!hits.length;
    more.hidden = browse || hits.length <= S.shown;
    if (browse) {
      shelves.querySelectorAll('.mk-shelf').forEach(sh => {
        const list = items.filter(it => it.cat === sh.dataset.c && match(it)); sh.hidden = !list.length;
        const row = sh.querySelector('.mk-row'); const html = list.slice(0, 24).map(tile).join('');
        if (row.dataset.k !== S.st) { row.dataset.k = S.st; row.innerHTML = asapHTML(html); row.scrollLeft = 0; if (fresh) rise(row.children); }
        sh.querySelector('.mk-all span').textContent = list.length; sh.sync();
      });
      if (fresh && was && !calm) shelves.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
    } else {
      const from = fresh ? 0 : grid.children.length;
      if (fresh) grid.innerHTML = asapHTML('');
      grid.insertAdjacentHTML('beforeend', asapHTML(hits.slice(from, S.shown).map(tile).join('')));
      rise([...grid.children].slice(from));
      more.textContent = `Show ${Math.min(PAGE, hits.length - S.shown)} more`;
    }
    count.textContent = hits.length === items.length ? `${items.length} extensions` : `${hits.length} of ${items.length} extensions`;
    if (!hits.length) none.querySelector('p').textContent = S.q ? `Nothing matches “${S.q}”.` : 'Nothing in this combination yet.';
  }

  cats.addEventListener('click', e => { const b = e.target.closest('.mk-chip'); if (!b) return; S.cat = b.dataset.c; apply(true); });
  sts.addEventListener('click', e => { const b = e.target.closest('.mk-dot'); if (!b) return; S.st = b.dataset.s; apply(true); });
  find.addEventListener('input', () => { S.q = find.value.trim().toLowerCase(); apply(true); });
  find.addEventListener('keydown', e => { if (e.key === 'Escape' && find.value) { e.preventDefault(); find.value = ''; S.q = ''; apply(true); } });
  more.addEventListener('click', () => { const n = grid.children.length; S.shown += PAGE; apply(false); const f = grid.children[n]; if (f) f.focus({ preventScroll: true }); });
  none.querySelector('button').addEventListener('click', () => { S.cat = S.st = 'all'; S.q = find.value = ''; apply(true); find.focus(); });

  // Arrow keys walk the tiles of a row or of the grid.
  mk.addEventListener('keydown', e => {
    const t = e.target.closest && e.target.closest('.mk-tile'); if (!t) return;
    const all = [...t.parentNode.children]; const i = all.indexOf(t); let j = -1;
    const cols = t.parentNode === grid ? Math.max(1, Math.round(grid.clientWidth / t.getBoundingClientRect().width)) : 0;
    if (e.key === 'ArrowRight') j = i + 1; else if (e.key === 'ArrowLeft') j = i - 1;
    else if (e.key === 'Home') j = 0; else if (e.key === 'End') j = all.length - 1;
    else if (cols && e.key === 'ArrowDown') j = i + cols; else if (cols && e.key === 'ArrowUp') j = i - cols;
    if (j < 0 || j >= all.length || j === i) return;
    e.preventDefault(); all[j].focus(); all[j].scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: calm ? 'auto' : 'smooth' });
  });

  // Detail sheet: the description lives here, not on every tile.
  const sheet = el('dialog', 'mk-sheet'); sheet.setAttribute('aria-labelledby', 'mk-sheet-name');
  sheet.innerHTML = asapHTML(`<div class="mk-card">
      <button type="button" class="mk-x" aria-label="Close"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      <div class="mk-top"><span class="ic big" aria-hidden="true"></span><div><p class="mk-kind">Extension</p><h2 id="mk-sheet-name">Extension</h2><p class="mk-badge">Status</p></div></div>
      <p class="mk-desc">Description</p>
      <div class="mk-facts"><div><span>Status</span><p class="mk-why">Status</p></div></div>
      <div class="mk-rel"><p>More in this category</p><div class="mk-rels"></div></div>
      <div class="mk-step"><button type="button" data-d="-1">Previous</button><span></span><button type="button" data-d="1">Next</button></div>
    </div>`);
  const q = s => sheet.querySelector(s);
  let cur = 0, list = items, opener = null;
  function fill(it, dir) {
    cur = list.indexOf(it); if (cur < 0) { list = items; cur = it.i; }
    q('.ic').innerHTML = asapHTML(it.ic); q('.mk-kind').textContent = catName(it.cat); q('#mk-sheet-name').textContent = it.name;
    q('.mk-badge').className = `mk-badge mk-st ${it.st}`; q('.mk-badge').textContent = ST[it.st][0];
    q('.mk-desc').textContent = it.desc; q('.mk-why').textContent = ST[it.st][1];
    const rel = items.filter(o => o.cat === it.cat && o !== it).slice(0, 5);
    q('.mk-rel').hidden = !rel.length;
    q('.mk-rels').innerHTML = asapHTML(rel.map(o => `<button type="button" data-i="${o.i}" title="${esc(o.name)}"><span class="ic" aria-hidden="true">${o.ic}</span><span>${esc(o.name)}</span></button>`).join(''));
    q('.mk-step span').textContent = `${cur + 1} of ${list.length}`;
    q('.mk-step').hidden = list.length < 2;
    if (dir && !calm) q('.mk-card').animate([{ opacity: .4, transform: `translateX(${dir * 26}px)` }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' });
  }
  function open(it, from) {
    opener = from; list = items.filter(o => match(o)); if (!list.includes(it)) list = items;
    fill(it, 0); sheet.showModal();
    if (!calm) q('.mk-card').animate([{ opacity: 0, transform: 'translateY(26px) scale(.95)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,.9,.2,1)' });
  }
  const step = d => fill(list[(cur + d + list.length) % list.length], d);
  mk.addEventListener('click', e => { const t = e.target.closest('.mk-tile'); if (t) open(items[+t.dataset.i], t); });
  sheet.addEventListener('click', e => {
    if (e.target === sheet || e.target.closest('.mk-x')) return sheet.close();
    const s = e.target.closest('.mk-step button'); if (s) return step(+s.dataset.d);
    const r = e.target.closest('.mk-rels button'); if (r) { list = items.filter(o => o.cat === items[+r.dataset.i].cat); fill(items[+r.dataset.i], 1); }
  });
  sheet.addEventListener('keydown', e => { if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') step(-1); });
  sheet.addEventListener('close', () => { if (opener && opener.isConnected) opener.focus({ preventScroll: true }); });

  store.hidden = true; store.after(mk); document.body.append(sheet);
  store.closest('.ext').classList.add('mk-on');
  apply(false);
})();
