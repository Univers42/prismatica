/* Agent roster: one stage, one scrolling rail. The list in the HTML is the data; this script only
   adds the stage, the filters and the search, so the page still lists every robot without it.
   Built to hold many robots: the rail scrolls, filters and search narrow it, arrows walk it. */
(() => {
  const team = document.querySelector('.team'), list = team && team.querySelector('.bots');
  if (!list || !list.animate) return;
  const calm = document.documentElement.classList.contains('still');   // "Pause animations" or the system reduced-motion setting (set in <head>)
  const EASE = 'cubic-bezier(.2, .8, .2, 1)', GROUPS = { agent: 'Agents', feature: 'Skills and memory', planned: 'Planned' };
  // Portraits are canvases (img-src allows 'self' only, so no data: URLs): copy pixels from one to another.
  const copy = (dst, src) => { const c = dst.getContext('2d'); c.clearRect(0, 0, dst.width, dst.height); c.drawImage(src, 0, 0, dst.width, dst.height); };
  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = asapHTML(html); return n; };

  // layout test only: ?robots=100 repeats the real cards so the rail can be tried at size
  const want = Math.min(400, +new URLSearchParams(location.search).get('robots') || 0), seed = [...list.children];
  for (let i = seed.length; i < want; i++) { const c = seed[i % seed.length].cloneNode(true); c.querySelector('strong').textContent += ' ' + (i + 1); c.dataset.copy = ''; list.append(c); }

  const items = [...list.children].map((li, i) => { const b = li.querySelector('.bot'), q = s => b.querySelector(s), st = q('.st');
    return { i, li, b, form: b.dataset.form, group: b.dataset.group || 'agent', tint: b.dataset.tint || '#5b7cff', pic: q('canvas[data-portrait]'), name: q('strong').textContent, role: q('.bot-role').textContent,
      mood: q('.bot-mood').textContent, line: q('.bot-line').textContent, st: st.textContent, stc: st.className, text: b.textContent.toLowerCase() }; });

  const root = el('div', 'roster');
  root.innerHTML = asapHTML(`
    <div class="rs" aria-live="polite">
      <div class="rs-art"><span class="rs-glow"></span><span class="rs-floor"></span><canvas class="rs-img" width="400" height="400" aria-hidden="true" hidden></canvas><canvas class="rs-img" width="400" height="400" aria-hidden="true" hidden></canvas><span class="rs-letter" aria-hidden="true"></span><span class="rs-doing" aria-hidden="true"></span></div>
      <div class="rs-info">
        <p class="rs-role" data-k></p><h3 class="rs-name" data-k></h3>
        <p class="rs-tags" data-k><span class="bot-mood"></span><span class="st"></span></p>
        <p class="rs-line" data-k></p>
        <p class="rs-act" data-k><button type="button" class="rs-move" data-form="guide">Show a move</button>
          <button type="button" class="rs-step" data-step="-1" aria-label="Previous robot"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5"/></svg></button>
          <button type="button" class="rs-step" data-step="1" aria-label="Next robot"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5"/></svg></button>
          <span class="rs-count"></span></p>
      </div>
    </div>
    <div class="rbar">
      <div class="rchips" role="group" aria-label="Show"></div>
      <label class="rfind"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/></svg><span class="vh">Find a robot</span><input type="search" name="robot" title="Find a robot: type any word from its card" placeholder="Find a robot" autocomplete="off" spellcheck="false"></label>
    </div>
    <div class="rrail"><button type="button" class="rpad" data-pad="-1" aria-label="Scroll robots back" hidden><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5"/></svg></button>
      <button type="button" class="rpad" data-pad="1" aria-label="Scroll robots forward" hidden><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5"/></svg></button></div>
    <p class="rnone" hidden>No robot matches. <button type="button">Show all</button></p>`);
  list.before(root);
  const $ = s => root.querySelector(s), rail = $('.rrail'), art = $('.rs-art'), imgs = [...root.querySelectorAll('.rs-img')], info = $('.rs-info'), find = $('.rfind input'), chips = $('.rchips'), none = $('.rnone'), pads = [...root.querySelectorAll('.rpad')];
  rail.prepend(list);   // the sliding highlight is the list's ::before (CSS), placed through --rind-* variables: no empty <li> (RGAA 8.9)
  team.classList.add('roster-on'); list.removeAttribute('data-reveal'); list.classList.add('in');
  items.forEach(it => { it.b.style.setProperty('--tint', it.tint); it.b.title = it.name + ', ' + it.role; });

  // filters, with live counts
  const count = g => items.filter(it => g === 'all' || it.group === g).length;
  let group = 'all', sel = -1, shown = items, face = 0;
  ['all', ...Object.keys(GROUPS).filter(g => count(g)), ...[...new Set(items.map(it => it.group))].filter(g => !GROUPS[g])].forEach(g => {
    const c = el('button', 'rchip', `${g === 'all' ? 'All' : GROUPS[g] || g} <span class="i">${count(g)}</span>`); c.type = 'button'; c.dataset.g = g; c.setAttribute('aria-pressed', String(g === 'all')); chips.append(c); });

  const place = (smooth) => { const it = items[sel]; if (!it || it.li.hidden) { list.style.setProperty('--rind-o', 0); return; }
    list.style.setProperty('--rind-o', 1); list.style.setProperty('--rind-x', it.li.offsetLeft + 'px'); list.style.setProperty('--rind-w', it.li.offsetWidth + 'px');
    const to = it.li.offsetLeft - (list.clientWidth - it.li.offsetWidth) / 2; list.scrollTo({ left: to, behavior: smooth && !calm ? 'smooth' : 'auto' }); };
  const edges = () => { const max = list.scrollWidth - list.clientWidth; pads[0].hidden = list.scrollLeft < 4; pads[1].hidden = list.scrollLeft > max - 4; rail.classList.toggle('more-l', !pads[0].hidden); rail.classList.toggle('more-r', !pads[1].hidden); };

  const show = (it, dir) => {
    const inn = imgs[face ^= 1], out = imgs[face ^ 1], has = !!(it.pic && !it.pic.hidden);
    if (has) copy(inn, it.pic); inn.hidden = !has; $('.rs-letter').textContent = has ? '' : it.name[0]; inn.dataset.of = it.i;
    if (!calm) {
      if (!out.hidden) { const ghost = out.cloneNode(); copy(ghost, out); art.append(ghost); ghost.animate([{ opacity: 1, transform: 'translateX(0) scale(1)' }, { opacity: 0, transform: `translateX(${-dir * 56}px) scale(.9)` }], { duration: 320, easing: EASE }).onfinish = () => ghost.remove(); setTimeout(() => ghost.remove(), 400); }
      inn.animate([{ opacity: 0, transform: `translateX(${dir * 64}px) scale(.9)` }, { opacity: 1, transform: 'translateX(0) scale(1)' }], { duration: 520, easing: EASE });
      info.querySelectorAll('[data-k]').forEach((n, k) => n.animate([{ opacity: 0, transform: `translateY(12px)` }, { opacity: 1, transform: 'none' }], { duration: 460, delay: 40 + k * 45, easing: EASE, fill: 'backwards' }));
    }
    out.hidden = true; if ($('.rs-doing')) $('.rs-doing').classList.remove('on');
    root.style.setProperty('--tint', it.tint);
    $('.rs-role').textContent = it.role; $('.rs-name').textContent = it.name; $('.rs-tags .bot-mood').textContent = it.mood; $('.rs-line').textContent = it.line;
    const st = $('.rs-tags .st'); st.textContent = it.st; st.className = it.stc;
    $('.rs-move').dataset.form = it.form; $('.rs-count').textContent = `${shown.indexOf(it) + 1} of ${shown.length}`;
  };
  const pick = (i, opt = {}) => { const it = items[i]; if (!it) return; const dir = opt.dir || (i > sel ? 1 : -1), same = i === sel;
    items.forEach(o => { const on = o === it; o.b.classList.toggle('is-on', on); o.b.tabIndex = on ? 0 : -1; on ? o.b.setAttribute('aria-current', 'true') : o.b.removeAttribute('aria-current'); });
    sel = i; if (!same || opt.force) show(it, dir); place(!opt.jump); if (opt.focus) it.b.focus({ preventScroll: true }); };
  const step = (d, focus) => { if (!shown.length) return; const at = shown.indexOf(items[sel]); pick(shown[(at + d + shown.length) % shown.length].i, { dir: d, focus }); };

  const apply = () => { const q = find.value.trim().toLowerCase();
    shown = items.filter(it => (group === 'all' || it.group === group) && (!q || it.text.includes(q)));
    items.forEach(it => { it.li.hidden = !shown.includes(it); });
    none.hidden = shown.length > 0; rail.hidden = !shown.length;
    if (!calm) shown.slice(0, 24).forEach((it, k) => it.li.animate([{ opacity: 0, transform: 'translateY(10px) scale(.86)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: k * 22, easing: EASE, fill: 'backwards' }));
    if (shown.length && !shown.includes(items[sel])) pick(shown[0].i, { dir: 1, jump: true }); else { place(false); if (items[sel]) $('.rs-count').textContent = shown.length ? `${shown.indexOf(items[sel]) + 1} of ${shown.length}` : ''; }
    edges(); };

  chips.addEventListener('click', e => { const c = e.target.closest('.rchip'); if (!c) return; group = c.dataset.g; chips.querySelectorAll('.rchip').forEach(o => o.setAttribute('aria-pressed', String(o === c))); apply(); });
  find.addEventListener('input', apply);
  none.querySelector('button').addEventListener('click', () => { find.value = ''; chips.querySelector('.rchip').click(); find.focus(); });
  items.forEach(it => { it.b.addEventListener('click', () => pick(it.i));
  });
  // agent3d.js draws the portraits after this script has run; show the current one as soon as it exists.
  document.addEventListener('asap:portraits', () => { const it = items[sel]; if (it && it.pic && !it.pic.hidden) { const cur = imgs[face]; copy(cur, it.pic); cur.hidden = false; $('.rs-letter').textContent = ''; } });
  list.addEventListener('keydown', e => { const k = e.key; if (k === 'ArrowRight' || k === 'ArrowDown') step(1, true); else if (k === 'ArrowLeft' || k === 'ArrowUp') step(-1, true);
    else if (k === 'Home' && shown.length) pick(shown[0].i, { focus: true }); else if (k === 'End' && shown.length) pick(shown[shown.length - 1].i, { focus: true }); else return; e.preventDefault(); });
  root.querySelectorAll('.rs-step').forEach(b => b.addEventListener('click', () => step(+b.dataset.step)));
  pads.forEach(p => p.addEventListener('click', () => list.scrollBy({ left: +p.dataset.pad * list.clientWidth * 0.8, behavior: calm ? 'auto' : 'smooth' })));
  list.addEventListener('scroll', edges, { passive: true }); addEventListener('resize', () => { place(false); edges(); });

  // swipe the stage to walk the team
  let sx = null; art.addEventListener('pointerdown', e => { sx = e.clientX; });
  art.addEventListener('pointerup', e => { if (sx != null && Math.abs(e.clientX - sx) > 44) step(e.clientX < sx ? 1 : -1); else if (sx != null) $('.rs-move').click(); sx = null; }); art.addEventListener('pointercancel', () => { sx = null; });
  // the stage leans a little toward the pointer
  if (!calm && matchMedia('(hover: hover)').matches) { art.addEventListener('pointermove', e => { const r = art.getBoundingClientRect(); art.style.setProperty('--rx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3)); art.style.setProperty('--ry', ((e.clientY - r.top) / r.height - 0.5).toFixed(3)); });
    art.addEventListener('pointerleave', () => { art.style.setProperty('--rx', 0); art.style.setProperty('--ry', 0); }); }

  // a caption for what the live robot is doing
  const doing = $('.rs-doing'); let dt = 0;
  addEventListener('asap:move', e => { if (!e.detail.label || !root.classList.contains('live')) return; doing.textContent = e.detail.label; doing.classList.add('on'); clearTimeout(dt); dt = setTimeout(() => doing.classList.remove('on'), 2600); });
  pick(0, { jump: true, force: true, dir: 1 }); edges();
})();
