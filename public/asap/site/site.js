// ASAP homepage concept: small enhancements only. Everything readable works without this file.
(() => {
  const calm = document.documentElement.classList.contains('still');   // "Pause animations" or the system reduced-motion setting (set in <head>)

  // Hero film: a short seamless loop rendered in Blender. The still image is the page; the film is an enhancement.
  // It never starts for visitors who ask for reduced motion or data saving, it pauses off screen, and it can be paused by hand.
  const film = document.querySelector('.hero-art .film'), fig = film && film.closest('.hero-art'), toggle = document.querySelector('.film-toggle');
  const saver = navigator.connection && navigator.connection.saveData;
  // The 3D guide owns the hero when it can run (agent3d.js); the film is what shows when it cannot.
  let filmOn = false;
  window.asapFilm = () => {
    if (filmOn || !(film && !calm && !saver && film.canPlayType)) return; filmOn = true;
    const base = film.dataset.src + (innerWidth <= 700 ? '-960' : '');
    for (const [ext, type] of [['.mp4', 'video/mp4; codecs="avc1.640028"'], ['.webm', 'video/webm; codecs="vp9"']]) {
      const so = document.createElement('source'); so.src = base + ext; so.type = type; film.appendChild(so);
    }
    let wanted = true, seen = true;
    const run = () => { if (wanted && seen && !document.hidden) film.play().catch(() => {}); else film.pause(); };
    film.addEventListener('playing', () => { fig.classList.add('on'); toggle.hidden = false; }, { once: true });
    toggle.addEventListener('click', () => { wanted = !wanted; toggle.setAttribute('aria-pressed', String(!wanted)); toggle.textContent = wanted ? 'Pause animation' : 'Play animation'; run(); });
    if ('IntersectionObserver' in window) new IntersectionObserver(([en]) => { seen = en.isIntersecting; run(); }).observe(fig);
    document.addEventListener('visibilitychange', run);
    film.load(); run();
  };
  setTimeout(() => { if (!document.documentElement.classList.contains('mascot')) window.asapFilm(); }, 1500);

  // Navigation glass switches tone when it sits over a dark section.
  const nav = document.querySelector('.nav');
  const darks = [...document.querySelectorAll('.journey, .hero, .tools, .keys, .ext, .infra')];
  const tone = () => {
    const y = nav.getBoundingClientRect().bottom;
    const over = darks.some(el => { const r = el.getBoundingClientRect(); return r.top <= y && r.bottom >= y; });
    nav.dataset.over = over ? 'dark' : 'light';
  };
  addEventListener('scroll', tone, { passive: true }); tone();

  // Hero render: follows the pointer a little and drifts slower than the page, like an object on a desk.
  const art = document.querySelector('[data-tilt]');
  if (art && !calm) {
    let rx = 0, ry = 0, sy = 0, queued = false;
    const paint = () => {
      queued = false;
      const lift = Math.min(sy, innerHeight);
      art.style.transform = `perspective(1400px) translateY(${(lift * 0.12).toFixed(1)}px) rotateX(${(rx + lift * 0.004).toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${(1 + lift * 0.00004).toFixed(4)})`;
    };
    const ask = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
    addEventListener('pointermove', e => { rx = -(e.clientY / innerHeight - 0.5) * 3; ry = (e.clientX / innerWidth - 0.5) * 4; ask(); }, { passive: true });
    addEventListener('scroll', () => { sy = scrollY; ask(); }, { passive: true });
  }

  // Sections rise into place once, as they enter the viewport.
  const io = 'IntersectionObserver' in window && new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('[data-reveal]').forEach(el => io ? io.observe(el) : el.classList.add('in'));

  // Product tabs.
  const tabs = [...document.querySelectorAll('.tabs [role="tab"]')];
  const img = document.querySelector('#view img'), cap = document.querySelector('[data-cap]'), st = document.querySelector('.cap .st');
  tabs.forEach(t => { new Image().src = t.dataset.src; });
  const panel = document.getElementById('view');
  const select = t => {
    tabs.forEach(o => { o.setAttribute('aria-selected', String(o === t)); o.tabIndex = o === t ? 0 : -1; });
    if (panel && t.id) panel.setAttribute('aria-labelledby', t.id);
    img.style.opacity = calm ? 1 : 0;
    setTimeout(() => { img.src = t.dataset.src; img.alt = t.textContent + ' view of the ASAP workspace.'; img.style.opacity = 1; }, calm ? 0 : 150);
    cap.textContent = t.dataset.cap;
    st.className = 'st ' + t.dataset.st; st.textContent = t.dataset.st === 'ok' ? 'Available' : 'In development';
  };
  tabs.forEach((t, i) => {
    t.tabIndex = i ? -1 : 0;
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', e => {
      const j = e.key === 'ArrowRight' ? (i + 1) % tabs.length : e.key === 'ArrowLeft' ? (i - 1 + tabs.length) % tabs.length : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : -1;
      if (j < 0) return; e.preventDefault();
      const n = tabs[j]; n.focus(); select(n);
    });
  });

  // Rows that scroll sideways can be grabbed with the mouse and thrown; touch already scrolls them natively.
  document.querySelectorAll('#rail, .bots, .mk-row').forEach(el => {
    let x0 = 0, s0 = 0, on = false, moved = false, v = 0, lx = 0, lt = 0, raf = 0;
    const end = () => { el.classList.remove('dragging'); };
    const glide = () => { if (Math.abs(v) < 0.02) { end(); return; } el.scrollLeft -= v * 16; v *= 0.94; raf = requestAnimationFrame(glide); };
    el.classList.add('grab');
    el.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button || el.scrollWidth <= el.clientWidth + 2) return; on = true; moved = false; x0 = lx = e.clientX; s0 = el.scrollLeft; lt = e.timeStamp; v = 0; cancelAnimationFrame(raf); });
    addEventListener('pointermove', e => { if (!on) return; const dx = e.clientX - x0; if (!moved && Math.abs(dx) < 6) return;
      if (!moved) { moved = true; el.classList.add('dragging'); }
      el.scrollLeft = s0 - dx; const dtm = Math.max(1, e.timeStamp - lt); v = 0.7 * v + 0.3 * (e.clientX - lx) / dtm; lx = e.clientX; lt = e.timeStamp; });
    const up = () => { if (!on) return; on = false; if (!moved) return; if (calm) { end(); return; } raf = requestAnimationFrame(glide); };
    addEventListener('pointerup', up); addEventListener('pointercancel', up);
    el.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    el.addEventListener('dragstart', e => e.preventDefault());
  });

  // Card rail arrows.
  const rail = document.getElementById('rail'), arrows = [...document.querySelectorAll('.arr')];
  if (rail) {
    const sync = () => {
      arrows[0].disabled = rail.scrollLeft < 8;
      arrows[1].disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 8;
    };
    arrows.forEach(a => a.addEventListener('click', () => {
      const card = rail.querySelector('.kcard'); const step = card ? card.getBoundingClientRect().width + 20 : 380;
      rail.scrollBy({ left: +a.dataset.dir * step * (innerWidth > 900 ? 2 : 1), behavior: calm ? 'auto' : 'smooth' });
    }));
    rail.addEventListener('scroll', sync, { passive: true }); addEventListener('resize', sync); sync();
  }
})();
