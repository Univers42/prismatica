// ASAP homepage concept: the shortcut keyboard, drawn in real time.
// keys.js owns the behaviour and builds a plain CSS keyboard; this module reads that keyboard's state
// (the .down and .hit classes) and draws it as soft, sprung, glossy keycaps. If WebGL is missing, the CSS keyboard stays.
import * as THREE from '../motion/vendor/three.module.js';
import { RoundedBoxGeometry } from '../motion/vendor/RoundedBoxGeometry.js';
import { RoomEnvironment } from '../motion/vendor/RoomEnvironment.js';

const board = document.getElementById('board');
const src = board && board.kb;
if (src) start().catch(() => (board.classList.remove('gl'), board.classList.add('flat')));

async function start() {
  const calm = document.documentElement.classList.contains('still');   // "Pause animations" or the system reduced-motion setting (set in <head>)
  const canvas = document.createElement('canvas'); canvas.setAttribute('aria-hidden', 'true');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  // No graphics card: keep this keyboard (never swap it for the flat one mid-view), draw it lighter and let it sleep when still.
  const glc = renderer.getContext(), dbg = glc.getExtension('WEBGL_debug_renderer_info');
  const softGL = /llvmpipe|swiftshader|softpipe|software|basic render/i.test(String(dbg ? glc.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : glc.getParameter(glc.RENDERER)));
  renderer.setPixelRatio(softGL ? 0.85 : Math.min(devicePixelRatio || 1, 2));
  if (document.fonts && document.fonts.load) await Promise.all([document.fonts.load('600 40px "Schibsted Grotesk"'), document.fonts.load('500 40px "Schibsted Grotesk"')]).catch(() => {});

  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.55;
  const cam = new THREE.PerspectiveCamera(30, 2, 1, 80);
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.6); keyLight.position.set(-6, 12, 8); scene.add(keyLight);
  const rim = new THREE.PointLight(0x4a6bff, 60, 30, 1.6); rim.position.set(0, 2.2, -7.5); scene.add(rim);
  const rig = new THREE.Group(); scene.add(rig);

  // Layout: 15 units wide, 5 rows. One unit is one key pitch.
  const GAP = 0.1, KH = 0.46, COLS = 15, NR = src.rows.length;
  const CASE_W = COLS + 0.62, CASE_D = NR + 0.62;
  const caseMat = new THREE.MeshPhysicalMaterial({ color: 0x0b0c10, roughness: 0.34, metalness: 0.75, clearcoat: 1, clearcoatRoughness: 0.2, emissive: 0x2340c8, emissiveIntensity: 0 });
  const body = new THREE.Mesh(new RoundedBoxGeometry(CASE_W, 0.5, CASE_D, 6, 0.24), caseMat); body.position.y = -0.2; rig.add(body);
  const well = new THREE.Mesh(new RoundedBoxGeometry(CASE_W - 0.3, 0.1, CASE_D - 0.3, 3, 0.05), new THREE.MeshStandardMaterial({ color: 0x030304, roughness: 0.9 })); well.position.y = 0.012; rig.add(well);

  // A puffed, pillow-like top: the cap rises towards its middle.
  const puff = (x, z, w, d) => 0.105 * Math.max(0, 1 - (2 * x / w) ** 2) * Math.max(0, 1 - (2 * z / d) ** 2);
  const capGeo = {}, topGeo = {};
  const geoFor = w => {
    if (capGeo[w]) return;
    const W = w - GAP, D = 1 - GAP;
    const g = new RoundedBoxGeometry(W, KH, D, 8, 0.2); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y > 0) p.setY(i, y + puff(p.getX(i), p.getZ(i), W, D) * (y / (KH / 2))); }
    g.computeVertexNormals(); capGeo[w] = g;
    const t = new THREE.PlaneGeometry(W, D, 10, 10); t.rotateX(-Math.PI / 2); const q = t.attributes.position;
    for (let i = 0; i < q.count; i++) q.setY(i, KH / 2 + 0.004 + puff(q.getX(i), q.getZ(i), W, D));
    topGeo[w] = t;
  };

  const legend = (label, w, dot) => {
    const U = 160, c = document.createElement('canvas'); c.width = Math.round((w - GAP) * U); c.height = Math.round((1 - GAP) * U);
    const x = c.getContext('2d'); x.fillStyle = '#fff';
    if (label.length === 1) { x.font = '600 50px "Schibsted Grotesk", system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(label, c.width / 2, c.height / 2 + 3); }
    else { x.font = '500 28px "Schibsted Grotesk", system-ui, sans-serif'; x.textBaseline = 'alphabetic'; x.fillText(label, 26, c.height - 30); }
    if (dot) { x.fillStyle = '#8EA2FF'; x.beginPath(); x.arc(c.width - 30, 30, 6.5, 0, 7); x.fill(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const glowTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
    const g = x.createRadialGradient(64, 64, 4, 64, 64, 64); g.addColorStop(0, 'rgba(110,140,255,1)'); g.addColorStop(0.45, 'rgba(60,90,255,.35)'); g.addColorStop(1, 'rgba(40,70,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c);
  })();

  const REST = new THREE.Color(0x17191f), HIT = new THREE.Color(0x1f3bd6), GLOW = new THREE.Color(0x2340c8);
  const keys = [], byEl = new Map(), meshes = [];
  src.rows.forEach((row, r) => {
    let x = 0;
    for (const [code, label, w] of row) {
      geoFor(w);
      const mat = new THREE.MeshPhysicalMaterial({ color: REST.clone(), roughness: 0.3, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.1, emissive: GLOW.clone(), emissiveIntensity: 0 });
      const m = new THREE.Mesh(capGeo[w], mat);
      const cx = x + w / 2 - COLS / 2, cz = r + 0.5 - NR / 2;
      m.position.set(cx, KH / 2 + 0.1, cz);
      const lm = new THREE.MeshBasicMaterial({ map: legend(label, w, src.used.has(code)), transparent: true, opacity: 0.6, depthWrite: false, toneMapped: false });
      m.add(new THREE.Mesh(topGeo[w], lm));
      const gl = new THREE.Mesh(new THREE.PlaneGeometry(w + 1.5, 2.5), new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
      gl.rotation.x = -Math.PI / 2; gl.position.set(cx, 0.075, cz); rig.add(gl);
      rig.add(m);
      const k = { code, el: src.caps[code], m, mat, lm, gl, x: cx, z: cz, y: 0, v: 0, down: false, hit: false, glow: 0, hover: 0 };
      m.userData.k = k; keys.push(k); byEl.set(k.el, k); meshes.push(m); x += w;
    }
  });

  // State comes from the CSS keyboard's classes, so both drawings always agree.
  const ripples = [];
  const sync = k => {
    const d = k.el.classList.contains('down'), h = k.el.classList.contains('hit');
    if (h && !k.hit) ripples.push({ x: k.x, z: k.z, t: performance.now() / 1000 });
    if (d && !k.down && !calm) k.v -= 2.2;
    k.down = d; k.hit = h; wake();
  };
  new MutationObserver(list => list.forEach(r => { const k = byEl.get(r.target); if (k) sync(k); })).observe(board, { attributes: true, attributeFilter: ['class'], subtree: true });

  board.classList.add('gl'); board.appendChild(canvas);

  let W = 0, H = 0;
  const size = () => {
    const w = board.clientWidth, h = Math.round(w * 0.47); if (w === W || !w) return;
    W = w; H = h; renderer.setSize(w, h, false); canvas.style.height = h + 'px';
    cam.aspect = w / h; const dist = 19.5; cam.fov = 2 * Math.atan((CASE_W * 1.17 / cam.aspect) / 2 / dist) * 180 / Math.PI;
    cam.position.set(0, dist * 0.8, dist * 0.6); cam.lookAt(0, -0.2, 0.25); cam.updateProjectionMatrix(); wake();
  };
  new ResizeObserver(size).observe(board);

  // Pointer: the board leans towards it; keys rise a little under it and can be pressed.
  const ptr = new THREE.Vector2(0, 0), ndc = new THREE.Vector2(9, 9), ray = new THREE.Raycaster(); let over = null, inside = false;
  const pick = e => { const b = canvas.getBoundingClientRect(); ndc.set((e.clientX - b.left) / b.width * 2 - 1, -((e.clientY - b.top) / b.height * 2 - 1)); ptr.copy(ndc); inside = true; wake(); };
  canvas.addEventListener('pointermove', pick);
  canvas.addEventListener('pointerleave', () => { inside = false; ndc.set(9, 9); over = null; wake(); });
  canvas.addEventListener('pointerdown', e => {
    pick(e); ray.setFromCamera(ndc, cam); const hit = ray.intersectObjects(meshes, false)[0]; if (!hit) return;
    const k = hit.object.userData.k; k.el.classList.add('down'); board.dispatchEvent(new CustomEvent('asap:key', { detail: k.el })); ripples.push({ x: k.x, z: k.z, t: performance.now() / 1000, soft: true });
    const up = () => { k.el.classList.remove('down'); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); };
    addEventListener('pointerup', up); addEventListener('pointercancel', up);
  });

  let visible = false, running = false, last = 0, quiet = 0, lean = new THREE.Vector2(), live = 0, dip = 0, dipV = 0;
  const wake = () => { quiet = 0; if (!running && visible && !dead) { running = true; last = performance.now(); requestAnimationFrame(frame); } };
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) wake(); }, { rootMargin: '120px' }).observe(board);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); });
  ['focus', 'blur'].forEach(n => board.addEventListener(n, wake));

  const probe = { n: 0, ms: 0 }; let dead = false;
  const bail = () => { dead = true; running = false; (board.classList.remove('gl'), board.classList.add('flat')); canvas.remove(); renderer.dispose(); renderer.forceContextLoss(); };
  function frame(now) {
    if (dead) return;
    if (!visible || document.hidden) { running = false; return; }
    const raw = now - last, dt = Math.min(raw / 1000, 1 / 30); last = now; const t = now / 1000;
    // A page about speed must not be slow itself: if this device cannot draw the keyboard smoothly, hand back the CSS one.
    if (probe.n < 14) { if (probe.n++ > 1) probe.ms += raw; if (probe.n === 14 && probe.ms / 12 > 40 && !softGL && !/[?&]gl=force/.test(location.search)) return bail(); }
    if (inside) { ray.setFromCamera(ndc, cam); const h = ray.intersectObjects(meshes, false)[0]; over = h ? h.object.userData.k : null; }
    canvas.style.cursor = over ? 'pointer' : '';
    while (ripples.length && t - ripples[0].t > 1.6) ripples.shift();
    let energy = 0;
    for (const k of keys) {
      // a damped spring: the cap overshoots a little and settles, which is what makes it feel soft
      const target = k.down ? -0.2 : 0;
      if (calm) { k.y = target; k.v = 0; } else {
        k.v += (-(k.y - target) * 620 - k.v * 17) * dt; k.y += k.v * dt;
      }
      let wave = 0;
      if (!calm) {
        for (const r of ripples) {
          const age = t - r.t, d = Math.hypot(k.x - r.x, k.z - r.z), front = age * 13;
          wave += (r.soft ? 0.07 : 0.13) * Math.exp(-((d - front) ** 2) / 2.2) * Math.exp(-age * 2.4) * (d < 0.1 ? 0 : 1);
        }
        wave += 0.022 * Math.sin(k.x * 0.5 + k.z * 0.9 - t * 1.5);  // the board breathes
      }
      k.hover += ((over === k ? 1 : 0) - k.hover) * Math.min(1, dt * 14);
      k.glow += ((k.hit ? 1 : 0) - k.glow) * Math.min(1, dt * (k.hit ? 22 : 5));
      k.m.position.y = KH / 2 + 0.1 + k.y + wave + k.hover * 0.05;
      k.mat.color.lerpColors(REST, HIT, k.glow); k.mat.emissiveIntensity = k.glow * 0.4 + Math.max(0, wave - 0.03) * 1.2 + k.hover * 0.1;
      k.lm.opacity = 0.6 + 0.4 * Math.max(k.glow, k.hover); k.gl.material.opacity = k.glow * 0.7;
      energy += Math.abs(k.v) + Math.abs(k.y - target) + k.glow * (k.hit ? 0 : 1) + Math.abs((over === k ? 1 : 0) - k.hover);
    }
    const anyHit = keys.some(k => k.hit);
    if (!calm) { dipV += (-(dip - (anyHit ? -0.07 : 0)) * 260 - dipV * 14) * dt; dip += dipV * dt; }
    lean.x += ((inside ? ptr.x : 0) - lean.x) * Math.min(1, dt * 5); lean.y += ((inside ? ptr.y : 0) - lean.y) * Math.min(1, dt * 5);
    rig.rotation.y = calm ? 0 : lean.x * 0.16; rig.rotation.x = calm ? 0 : -lean.y * 0.07; rig.position.y = dip;
    const wantLive = board.classList.contains('live') ? 1 : 0; live += (wantLive - live) * Math.min(1, dt * 8);
    caseMat.emissiveIntensity = 0.05 + live * 0.5; rim.intensity = 60 + live * 50 + (anyHit ? 60 : 0);
    renderer.render(scene, cam);
    // with reduced motion there is no idle movement, so stop drawing once everything is at rest
    quiet = (energy + ripples.length + Math.abs(wantLive - live) < 0.004) ? quiet + 1 : 0;
    if ((calm && quiet > 20) || (softGL && quiet > 50)) { running = false; return; }
    requestAnimationFrame(frame);
  }
  size();
}
