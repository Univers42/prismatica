// Shared header. Wide screens: each top-level link opens a large panel under the bar (hover, the small
// disclosure button, or Arrow Down). Narrow screens: the menu button opens a full-screen sheet built from
// the same panels, so the two menus can never drift apart. Without this script every link still works.
// "Pause animations" (RGAA 13.8): stops every moving or blinking part of the page. The choice is kept for the
// next visits and overrides the system reduced-motion setting; the page reloads in still mode and focus comes
// back to the button.
(() => {
  const d = document.documentElement, still = d.classList.contains('still');
  document.querySelectorAll('[data-motion]').forEach(b => {
    b.setAttribute('aria-pressed', String(still));
    b.title = still ? 'Animations are paused. Press to play them.' : 'Pause animations';
    b.addEventListener('click', () => {
      try { localStorage.setItem('asap-motion', still ? 'on' : 'off'); sessionStorage.setItem('asap-motion-focus', '1'); } catch (e) {}
      location.reload();
    });
  });
  try { if (sessionStorage.getItem('asap-motion-focus')) { sessionStorage.removeItem('asap-motion-focus'); const b = document.querySelector('header.nav [data-motion]'); if (b && b.offsetParent) b.focus({ preventScroll: true }); } } catch (e) {}
})();

(() => {
  const nav = document.querySelector('header.nav'), mega = nav && nav.querySelector('.mega');
  if (!mega) return;
  const wide = matchMedia('(min-width: 1021px)');
  const tops = [...nav.querySelectorAll('.nav-top[data-menu]')];
  const panels = new Map([...mega.querySelectorAll('.mg')].map(p => [p.dataset.menu, p]));
  const top = id => tops.find(a => a.dataset.menu === id);
  const btn = id => nav.querySelector(`.nav-x[data-menu="${id}"]`);
  const dim = Object.assign(document.createElement('div'), { className: 'mega-dim' });
  document.body.append(dim);

  let cur = null, tIn = 0, tOut = 0, tEnd = 0, touch = false;
  const mark = (id, on) => { top(id).parentElement.classList.toggle('on', on); btn(id).setAttribute('aria-expanded', String(on)); };

  function show(id) {
    clearTimeout(tIn); clearTimeout(tOut); clearTimeout(tEnd);
    if (!wide.matches || !panels.has(id) || cur === id) return;
    panels.forEach((p, k) => { if (k !== id) { p.classList.remove('on'); mark(k, false); } });
    cur = id; mark(id, true);
    const p = panels.get(id); p.classList.add('on');
    nav.classList.add('mega-open'); dim.classList.add('on');
    mega.style.height = Math.min(p.offsetHeight, innerHeight - 110) + 2 + 'px';
  }
  function hide() {
    clearTimeout(tIn); clearTimeout(tOut);
    if (!cur) return;
    const was = cur; cur = null; mark(was, false);
    nav.classList.remove('mega-open'); dim.classList.remove('on'); mega.style.height = '0px';
    tEnd = setTimeout(() => panels.get(was).classList.remove('on'), 360);   // after the panel has folded away
  }

  addEventListener('pointerdown', e => { touch = e.pointerType !== 'mouse'; }, true);
  tops.forEach(a => {
    const id = a.dataset.menu, li = a.parentElement;
    li.addEventListener('pointerenter', e => { if (e.pointerType !== 'mouse') return; clearTimeout(tOut); clearTimeout(tIn); tIn = setTimeout(() => show(id), cur ? 70 : 130); });
    li.addEventListener('pointerleave', () => clearTimeout(tIn));
    // A finger cannot hover: the first tap opens the panel, the second follows the link.
    a.addEventListener('click', e => { if (touch && wide.matches && cur !== id) { e.preventDefault(); show(id); } });
    a.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown') { e.preventDefault(); show(id); panels.get(id).querySelector('a').focus(); }
      else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); const n = tops[(tops.indexOf(a) + (e.key === 'ArrowRight' ? 1 : tops.length - 1)) % tops.length]; n.focus(); if (cur) show(n.dataset.menu); }
    });
    btn(id).addEventListener('click', () => { if (cur === id) hide(); else { show(id); panels.get(id).querySelector('a').focus(); } });
  });
  nav.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { clearTimeout(tIn); tOut = setTimeout(hide, 260); } });
  nav.addEventListener('pointerenter', () => clearTimeout(tOut));
  nav.addEventListener('focusout', e => { if (cur && e.relatedTarget && !nav.contains(e.relatedTarget)) hide(); });
  mega.addEventListener('click', e => { if (e.target.closest('a')) hide(); });
  mega.addEventListener('keydown', e => {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
    const links = [...panels.get(cur).querySelectorAll('a')], i = links.indexOf(document.activeElement);
    if (i < 0) return;
    e.preventDefault();
    if (e.key === 'ArrowUp' && i === 0) top(cur).focus(); else links[Math.max(0, Math.min(links.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1)))].focus();
  });
  dim.addEventListener('click', hide);
  addEventListener('keydown', e => { if (e.key === 'Escape' && cur) { const a = top(cur), inside = nav.contains(document.activeElement); hide(); if (inside) a.focus(); } });
  addEventListener('scroll', () => { if (cur) hide(); }, { passive: true });
  addEventListener('resize', () => { if (cur) mega.style.height = Math.min(panels.get(cur).offsetHeight, innerHeight - 110) + 2 + 'px'; });
  wide.addEventListener('change', () => { hide(); if (wide.matches && sheet && sheet.open) sheet.close(); });

  // ---------- phone menu ----------
  const burger = nav.querySelector('.nav-burger');
  let sheet = null;
  function build() {
    const d = document.createElement('dialog'); d.className = 'mnav'; d.setAttribute('aria-label', 'Menu');
    const here = nav.querySelector('.nav-top[aria-current="page"]');
    const groups = tops.map((a, i) => {
      const p = panels.get(a.dataset.menu); let html = '';
      p.querySelectorAll('.mg-big a').forEach((l, j) => { html += `<a${j ? '' : ' class="first"'} href="${l.getAttribute('href')}">${l.innerHTML}</a>`; });
      p.querySelectorAll('.mg-col').forEach(c => { html += `<p class="mnav-h">${c.querySelector('.mg-h').textContent}</p>`; c.querySelectorAll('a').forEach(l => { html += `<a href="${l.getAttribute('href')}">${l.innerHTML}</a>`; }); });
      return `<details name="mnav"${a === here ? ' open' : ''}><summary>${a.textContent}</summary><div class="mnav-list">${html}</div></details>`;
    }).join('');
    const cta = nav.querySelector('.nav-end .pill'), sign = nav.querySelector('.nav-link');
    d.innerHTML = asapHTML(`<div class="mnav-top">${nav.querySelector('.logo').outerHTML}<button type="button" class="mnav-x" aria-label="Close the menu">✕</button></div>
      <div class="mnav-body">${groups}</div>
      <div class="mnav-end"><a class="pill glass" href="${sign.getAttribute('href')}">${sign.textContent}</a><a class="pill" href="${cta.getAttribute('href')}">${cta.textContent}</a></div>`);
    d.querySelectorAll('details').forEach((x, i) => x.style.setProperty('--i', i));
    document.body.append(d);
    d.querySelector('.mnav-x').addEventListener('click', () => d.close());
    d.addEventListener('click', e => { if (e.target.closest('a')) d.close(); });
    d.addEventListener('close', () => { document.documentElement.classList.remove('mnav-open'); burger.setAttribute('aria-expanded', 'false'); burger.focus({ preventScroll: true }); });
    // Browsers without <details name> would leave several sections open; keep it to one.
    d.querySelectorAll('details').forEach(x => x.addEventListener('toggle', () => { if (x.open) d.querySelectorAll('details[open]').forEach(o => { if (o !== x) o.open = false; }); }));
    return d;
  }
  if (burger && typeof HTMLDialogElement !== 'undefined') {
    burger.setAttribute('role', 'button'); burger.setAttribute('aria-haspopup', 'dialog'); burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Open the menu');
    const open = e => {
      e.preventDefault();
      sheet = sheet || build();
      document.documentElement.classList.add('mnav-open'); burger.setAttribute('aria-expanded', 'true');
      sheet.showModal(); sheet.querySelector('.mnav-body').scrollTop = 0;
    };
    burger.addEventListener('click', open);
    burger.addEventListener('keydown', e => { if (e.key === ' ') open(e); });
  }
})();
