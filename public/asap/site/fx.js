// fx.js: three parts found with /ui-sources (deos) and rewritten in plain DOM, no React, no motion library, no request.
//   Data path   mechanism adapted from Magic UI "animated-beam" (https://magicui.design/r/animated-beam.json, MIT,
//               Copyright (c) Magic UI): a path measured between two real elements, redrawn when they move; the
//               choreography (waves, stagger, rest, the target lighting up on arrival) follows affectUI
//               "integration-beam" (https://www.affectui.com/r/integration-beam.json, free item, MIT).
//   Number tick adapted from Magic UI "number-ticker" (MIT): a spring from 0 to the value, started once in view.
//   Beam        Libraries.dev "border-beam" pulse-inner (MIT, Copyright (c) 2026 Jakub Antalik): only switches the
//               CSS glow on while the button is on screen.
// Licence texts and the changes from upstream: ../../TECHNICAL_SPEC.md, "Third-party code".
// html.still (system reduced motion or "Pause animations") stops all three: lines are drawn still, numbers are
// shown as written, the button has no glow. Without this script the page shows the same text.
(() => {
  const calm = document.documentElement.classList.contains('still');
  const IO = 'IntersectionObserver' in window;
  const NS = 'http://www.w3.org/2000/svg';

  // ---------- data path ----------
  document.querySelectorAll('[data-flow]').forEach(fig => {
    const grid = fig.querySelector('.flow-grid');
    const list = fig.querySelector('.flow-src');
    const srcs = [...fig.querySelectorAll('.flow-node')];
    const hub = fig.querySelector('.flow-hub');
    const out = fig.querySelector('.flow-out');
    if (!grid || !hub || !out || !srcs.length) return;
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'flow-lines'); svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('focusable', 'false');
    grid.prepend(svg);
    let links = [];      // { from, to, base, glow, head, len }
    let stacked = false;

    const mk = cls => { const p = document.createElementNS(NS, 'path'); p.setAttribute('class', cls); svg.append(p); return p; };
    const box = (el, g) => { const r = el.getBoundingClientRect(); return { l: r.left - g.left, t: r.top - g.top, r: r.right - g.left, b: r.bottom - g.top, w: r.width, h: r.height }; };
    // Horizontal: right edge of the source to the left edge of the target. Stacked (phones): bottom to top.
    const curve = (a, b) => {
      if (!stacked) { const x1 = a.r, y1 = a.t + a.h / 2, x2 = b.l, y2 = b.t + b.h / 2, k = (x2 - x1) * 0.5; return `M${x1},${y1} C${x1 + k},${y1} ${x2 - k},${y2} ${x2},${y2}`; }
      const x1 = a.l + a.w / 2, y1 = a.b, x2 = b.l + b.w / 2, y2 = b.t, k = (y2 - y1) * 0.5; return `M${x1},${y1} C${x1},${y1 + k} ${x2},${y2 - k} ${x2},${y2}`;
    };
    const layout = () => {
      const g = grid.getBoundingClientRect();
      const H = box(hub, g), O = box(out, g);
      stacked = H.t > box(list, g).b - 2;
      svg.setAttribute('viewBox', `0 0 ${g.width} ${g.height}`);
      svg.replaceChildren(); links = [];
      const add = (from, to, a, b) => { const base = mk('base'), glow = mk('glow'), head = mk('head'); const d = curve(a, b); [base, glow, head].forEach(p => p.setAttribute('d', d)); links.push({ from, to, base, glow, head, len: base.getTotalLength() }); };
      // On a phone the engines wrap in a block, so one trunk leaves the block instead of seven crossing lines.
      if (stacked) add(list, hub, box(list, g), H); else srcs.forEach(s => add(s, hub, box(s, g), H));
      add(hub, out, H, O);
    };
    layout();
    if ('ResizeObserver' in window) new ResizeObserver(layout).observe(grid);
    if (document.fonts) document.fonts.ready.then(layout);
    if (calm) return;   // lines stay, nothing travels

    // Choreography (affectUI integration-beam): one pulse takes TRAVEL ms, pulses of a wave start STAGGER ms apart,
    // then a REST. Odd cycles read (engines → data layer → workspace), even cycles write (workspace → data layer → engines).
    const TRAVEL = 1500, STAGGER = 280, REST = 1500;
    const ease = t => -(Math.cos(Math.PI * t) - 1) / 2;
    const flash = el => { el.classList.add('hit'); setTimeout(() => el.classList.remove('hit'), 420); };
    let t0 = 0, raf = 0, live = false, fired = new Set();
    const plan = () => {
      const ins = links.slice(0, -1), last = links[links.length - 1];
      const waveIn = ins.length > 1 ? (ins.length - 1) * STAGGER + TRAVEL : TRAVEL;
      const read = [...ins.map((l, i) => ({ l, at: i * STAGGER, rev: false })), { l: last, at: waveIn, rev: false }];
      const writeStart = waveIn + TRAVEL + REST;
      const write = [{ l: last, at: writeStart, rev: true }, ...ins.map((l, i) => ({ l, at: writeStart + TRAVEL + (ins.length - 1 - i) * STAGGER, rev: true }))];
      return { steps: [...read, ...write], period: writeStart + TRAVEL + waveIn + REST };
    };
    const frame = now => {
      if (!t0) t0 = now;
      const { steps, period } = plan();
      let t = now - t0;
      if (t > period) { t0 = now; t = 0; fired = new Set(); }
      steps.forEach((s, i) => {
        const p = (t - s.at) / TRAVEL, { l } = s;
        const on = p >= 0 && p <= 1;
        if (!on) { if (l.busy === i) { l.head.style.opacity = 0; l.glow.style.opacity = 0; l.busy = -1; } return; }
        l.busy = i;
        const seg = Math.min(70, l.len * 0.28), e = ease(p);
        // a short bright head and a softer, wider trail travel together; reversed for writes
        const pos = s.rev ? (1 - e) : e;
        const off = seg - pos * (l.len + seg);
        l.head.style.strokeDasharray = `${seg * 0.45} ${l.len + seg}`; l.head.style.strokeDashoffset = off + (s.rev ? 0 : -seg * 0.55);
        l.glow.style.strokeDasharray = `${seg} ${l.len + seg}`; l.glow.style.strokeDashoffset = off;
        const fade = Math.min(1, p * 6, (1 - p) * 6);
        l.head.style.opacity = fade; l.glow.style.opacity = fade;
        if (p > 0.97 && !fired.has(i)) { fired.add(i); const at = s.rev ? l.from : l.to; (at === list ? srcs : [at]).forEach(flash); }
      });
      raf = requestAnimationFrame(frame);
    };
    const start = () => { if (live || document.hidden) return; live = true; t0 = 0; fired = new Set(); raf = requestAnimationFrame(frame); };
    const stop = () => { live = false; cancelAnimationFrame(raf); links.forEach(l => { l.head.style.opacity = 0; l.glow.style.opacity = 0; l.busy = -1; }); };
    if (IO) new IntersectionObserver(es => es.forEach(e => (e.isIntersecting ? start() : stop())), { rootMargin: '120px 0px' }).observe(fig);
    else start();
    document.addEventListener('visibilitychange', () => { const r = fig.getBoundingClientRect(); if (document.hidden) stop(); else if (!IO || (r.top < innerHeight && r.bottom > 0)) start(); });
  });

  // ---------- measured numbers ----------
  const ticks = [...document.querySelectorAll('.num-tick')];
  if (!calm && IO && ticks.length) {
    const run = el => {
      const text = el.textContent.trim(), to = parseFloat(text);
      if (!isFinite(to)) return;
      const dec = (text.split('.')[1] || '').length, done = 0.5 * 10 ** -dec;
      const vis = document.createElement('span');
      vis.className = 'num-tick-v'; vis.setAttribute('aria-hidden', 'true');
      vis.style.minWidth = el.getBoundingClientRect().width + 'px';   // no reflow while the digits change
      vis.textContent = (0).toFixed(dec);
      el.classList.add('vh'); el.after(vis);                          // the real value stays readable by assistive tech
      // Magic UI's spring: stiffness 100, damping 60, mass 1
      let x = 0, v = 0, last = 0;
      const step = now => {
        const dt = last ? Math.min(0.034, (now - last) / 1000) : 0.016; last = now;
        v += (-100 * (x - to) - 60 * v) * dt; x += v * dt;
        if (Math.abs(to - x) < done && Math.abs(v) < 0.5) { vis.remove(); el.classList.remove('vh'); return; }
        vis.textContent = x.toFixed(dec); requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); run(e.target); } }), { threshold: 0.6 });
    ticks.forEach(t => io.observe(t));
  }

  // ---------- call-to-action glow ----------
  const beams = [...document.querySelectorAll('.pill.beam')];
  if (!calm && IO && beams.length) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('beam-on'); io.unobserve(e.target); } }), { threshold: 0.9 });
    beams.forEach(b => io.observe(b));
  }
})();
