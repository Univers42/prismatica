// Inner pages: reveal on scroll, the section chips that follow the reader, and videos that open in place.
// Without this script everything is visible and each video link opens its file.
(() => {
  const calm = document.documentElement.classList.contains('still');   // "Pause animations" or the system reduced-motion setting (set in <head>)

  // Reveal: anything at or above the lower edge of the screen is shown, so a jump to an anchor
  // or a fast flick can never leave a block invisible.
  let hidden = [...document.querySelectorAll('[data-reveal]')];
  if (calm) hidden.forEach(n => n.classList.add('in'));
  else {
    let due = false;
    const sweep = () => { due = false; hidden = hidden.filter(n => n.getBoundingClientRect().top < innerHeight * 0.94 ? (n.classList.add('in'), false) : true); if (!hidden.length) { removeEventListener('scroll', ask); removeEventListener('resize', ask); } };
    const ask = () => { if (!due) { due = true; requestAnimationFrame(sweep); } };
    addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); addEventListener('load', ask); sweep();
  }

  // Section chips: mark the section being read and keep its chip in view.
  const toc = document.querySelector('.toc ul');
  if (toc && 'IntersectionObserver' in window) {
    const links = [...toc.querySelectorAll('a[href^="#"]')];
    const secs = links.map(a => document.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
    let on = null;
    const set = id => {
      if (id === on) return; on = id;
      links.forEach(a => { const hit = a.getAttribute('href') === '#' + id; a.classList.toggle('on', hit); if (hit) { a.setAttribute('aria-current', 'true'); toc.scrollTo({ left: a.offsetLeft - toc.clientWidth / 2 + a.offsetWidth / 2, behavior: calm ? 'auto' : 'smooth' }); } else a.removeAttribute('aria-current'); });
    };
    const io = new IntersectionObserver(() => {
      const line = innerHeight * 0.35; let best = null;
      secs.forEach(s => { if (s.getBoundingClientRect().top <= line) best = s; });
      set(best ? best.id : null);
    }, { rootMargin: '-35% 0px -64% 0px' });
    secs.forEach(s => io.observe(s));
  }
})();
