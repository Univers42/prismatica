// ASAP homepage concept: the page answers to the keyboard, the way the product does.
// Ctrl/⌘ K opens a command bar anywhere on the page; arrows move, Enter runs, Esc closes. There is no single-key
// shortcut (RGAA 12.10): "/" was dropped because it fired while a screen reader user typed in browse mode.
// Every command here does something real on this page. Nothing is simulated.
(() => {
  const mac = /mac|iphone|ipad/i.test((navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '');
  const board = document.getElementById('board');
  setTimeout(() => { if (board && !board.classList.contains('gl')) board.classList.add('flat'); }, 12000);   // never leave the keyboard hidden
  const calm = document.documentElement.classList.contains('still');   // "Pause animations" or the system reduced-motion setting (set in <head>)
  // A section on this page scrolls into view; a section that lives on the home page opens there.
  const go = sel => () => { const el = document.querySelector(sel); if (el) el.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); else location.href = '/' + sel; };
  const page = href => () => { location.href = href; };
  const home = !document.body.classList.contains('inner-page');
  const PAGES = [['Product', '/product/'], ['Platform', '/platform/'], ['Agents', '/agents/'], ['Extensions', '/extensions/'], ['Developers', '/developers/'], ['Company', '/company/']];
  const here = location.pathname.replace(/\/?$/, '/');
  const CMDS = [
    ...(home ? [] : [['Open the home page', 'Page', page('/')]]),
    ...PAGES.filter(p => p[1] !== here).map(p => [`Open ${p[0]}`, 'Page', page(p[1])]),
    // The sections of the page being read.
    ...[...document.querySelectorAll('.toc a[href^="#"]')].map(a => [`Go to ${a.textContent.trim()}`, 'Section', go(a.getAttribute('href'))]),
    ...(home ? [['Go to Product', 'Section', go('#product')], ['Go to Shortcuts', 'Section', go('#speed')], ['Go to Agents', 'Section', go('#agents')], ['Go to Extensions', 'Section', go('#extensions')],
      ['Go to Videos', 'Section', go('#videos')], ['Go to Infrastructure', 'Section', go('#infrastructure')], ['Go to Trust', 'Section', go('#trust')],
      ['Go to Changelog', 'Section', go('#loop')]] : []),
    ['Back to the top', 'Section', () => scrollTo({ top: 0 })],
    ['Go to the site map', 'Section', go('#sitemap')],
    ['Get early access', 'Action', () => { go('#cta')(); setTimeout(() => document.getElementById('em')?.focus({ preventScroll: true }), 700); }],
    ['Play the product tour', 'Action', () => { go('#videos')(); setTimeout(() => document.querySelector('#videos .vid, #videos button, #videos video')?.focus({ preventScroll: true }), 700); }],
    ['Try the shortcut keyboard', 'Action', () => { go('#speed')(); setTimeout(() => board?.focus({ preventScroll: true }), 700); }],
    ['Show only available extensions', 'Filter', () => { const b = document.querySelector('.mk-dot[data-s="ok"]'); if (!b) { location.href = '/extensions/?st=ok#market'; return; } b.closest('section').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); if (b.getAttribute('aria-pressed') !== 'true') b.click(); }],
  ];
  const el = document.createElement('div'); el.className = 'pal'; el.hidden = true;
  el.innerHTML = asapHTML('<div class="pal-box" role="dialog" aria-modal="true" aria-label="Command bar"><div class="pal-in"><label class="pal-lab" for="pal-q">Go to</label><input type="text" id="pal-q" name="command" placeholder="Type a command or a section…" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="true" aria-controls="pal-list" aria-autocomplete="list"><kbd>esc</kbd></div><ul id="pal-list" role="listbox" aria-label="Commands"></ul><div class="vh" role="status" id="pal-n"></div><p class="pal-foot"><span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>↵</kbd> run</span><span>In ASAP the same bar reaches every page, command and setting.</span></p></div>');
  document.body.append(el);
  const input = el.querySelector('input'), list = el.querySelector('ul'), count = el.querySelector('#pal-n'); let shown = [], at = 0, back = null, said = '';
  const draw = () => {
    const q = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    shown = CMDS.filter(c => q.every(w => c[0].toLowerCase().includes(w))); at = Math.min(at, Math.max(0, shown.length - 1));
    list.replaceChildren(...(shown.length ? shown.map((c, i) => { const li = document.createElement('li'); li.setAttribute('role', 'option'); li.id = 'pal-o' + i; li.setAttribute('aria-selected', i === at); li.innerHTML = asapHTML('<span></span><span class="i"></span>'); li.firstChild.textContent = c[0]; li.lastChild.textContent = c[1]; li.onmousemove = () => { if (at !== i) { at = i; draw(); } }; li.onclick = () => run(i); return li; }) : [Object.assign(document.createElement('li'), { className: 'none', id: 'pal-none', textContent: 'No command on this page matches.' })]));
    const none = list.querySelector('.none'); if (none) { none.setAttribute('role', 'option'); none.setAttribute('aria-disabled', 'true'); }
    if (shown.length) input.setAttribute('aria-activedescendant', 'pal-o' + at); else input.removeAttribute('aria-activedescendant');
    const n = shown.length ? `${shown.length} command${shown.length > 1 ? 's' : ''}` : 'No command matches';
    if (n !== said) { said = n; clearTimeout(count.t); count.t = setTimeout(() => { count.textContent = n; }, 400); }
    list.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  };
  const open = () => { if (!el.hidden) return; back = document.activeElement; el.hidden = false; input.value = ''; at = 0; said = ''; count.textContent = ''; draw(); input.focus(); };
  const close = () => { if (el.hidden) return; el.hidden = true; back?.focus?.({ preventScroll: true }); };
  const run = i => { const c = shown[i]; if (!c) return; el.hidden = true; input.blur(); c[2](); };
  input.addEventListener('input', () => { at = 0; draw(); });
  el.addEventListener('mousedown', e => { if (e.target === el) close(); });
  el.addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); at = (at + 1) % Math.max(1, shown.length); draw(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); at = (at - 1 + shown.length) % Math.max(1, shown.length); draw(); }
    else if (e.key === 'Enter') { e.preventDefault(); run(at); }
    else if (e.key === 'Tab') e.preventDefault();
  });
  addEventListener('keydown', e => {
    if (!el.hidden) return;
    const t = e.target;
    if (board && board.contains(t)) return;                                   // the keyboard demo keeps its own shortcuts
    const mod = mac ? e.metaKey : e.ctrlKey;
    if (mod && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 'k') { e.preventDefault(); open(); }
  });
  document.querySelectorAll('[data-palette]').forEach(b => b.addEventListener('click', open));
})();
