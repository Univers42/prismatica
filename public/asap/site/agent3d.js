// ASAP homepage concept: the guide. One small robot that stays with the visitor down the page and takes the form of
// ASAP's built-in agents (database architect, doc writer, analyst). It descends from the old Prismatica mascot, a pair of
// round glasses with big eyes: the robot keeps the two round lenses, the big pupils with their shine, the brows, the cheeks
// and the mouth, on a rounded head with a small body, ear pods, an antenna and two floating hands.
// Every form is the same body, reshaped and recoloured, so one turns into the next.
// It draws in its own small canvas that travels with it, so it stays sharp at corner size even without a graphics card.
// An illustration, not a person and not a live agent. Without WebGL the hero film shows instead.
import * as THREE from '../motion/vendor/three.module.js';
import { RoomEnvironment } from '../motion/vendor/RoomEnvironment.js';

const root = document.documentElement, stage = document.querySelector('.rs-art'), rosterEl = document.querySelector('.roster'), chosen = document.querySelector('.rs-move');
const fail = () => { root.classList.remove('mascot'); window.asapFilm && window.asapFilm(); };
try { start(); } catch (e) { fail(); }

function start() {
  const calm = document.documentElement.classList.contains('still');   // "Pause animations" or the system reduced-motion setting (set in <head>)
  const canvas = document.createElement('canvas'); canvas.className = 'agent-canvas'; canvas.setAttribute('aria-hidden', 'true');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.ACESFilmicToneMapping; let pr = Math.min(Math.max(devicePixelRatio || 1, 1.5), 2); renderer.setPixelRatio(pr);
  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.7;
  const DIST = 20, FOV = 22, UNITS = 4.05, cam = new THREE.PerspectiveCamera(FOV, 1, 1, 60); cam.position.z = DIST;
  const BOX = 2 * DIST * Math.tan(FOV * Math.PI / 360) / UNITS;                // canvas side, in widths of the character
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(-4, 7, 9); scene.add(key);
  const rim = new THREE.PointLight(0x4a6bff, 40, 0, 1.4); rim.position.set(0, 1.5, -3); scene.add(rim);
  const fill = new THREE.DirectionalLight(0xbcc8ff, 0.5); fill.position.set(5, -2, 6); scene.add(fill);

  // ---- the four forms: same parts, different numbers ----
  const FORMS = {
    guide:     { name: 'Guide',     e: 2.6, sy: 1.0,  brow: 0.0,   shell: 0xf2f4f8, trim: 0x232838, ink: 0x1a2140, rough: 0.24, metal: 0.0,  iris: 0x5b7cff, bridge: 0x4f6dff },
    architect: { name: 'Architect', e: 4.2, sy: 0.92, brow: -0.2,  shell: 0x39414f, trim: 0xaab4c8, ink: 0xdfe6ff, rough: 0.3,  metal: 0.5,  iris: 0x8ea2ff, bridge: 0x8ea2ff },
    writer:    { name: 'Writer',    e: 2.1, sy: 1.1,  brow: 0.16,  shell: 0xa9a2f5, trim: 0x2a3050, ink: 0x1a2140, rough: 0.2,  metal: 0.0,  iris: 0xb09cff, bridge: 0x6a55f0 },
    analyst:   { name: 'Analyst',   e: 3.0, sy: 1.0,  brow: 0.06,  shell: 0x2747d9, trim: 0xe8ecff, ink: 0xeaf0ff, rough: 0.16, metal: 0.25, iris: 0x9fe8ff, bridge: 0x9fe8ff },
    assistant: { name: 'Assistant', e: 2.4, sy: 1.04, brow: 0.08,  shell: 0x8fc2ff, trim: 0x1d2a4a, ink: 0x14203f, rough: 0.2,  metal: 0.0,  iris: 0xffffff, bridge: 0xffffff },
    apprentice:{ name: 'Apprentice',e: 2.8, sy: 1.06, brow: 0.14,  shell: 0xffc94d, trim: 0x33270f, ink: 0x33270f, rough: 0.22, metal: 0.0,  iris: 0x6f8cff, bridge: 0xfff0b0 },
    keeper:    { name: 'Keeper',    e: 2.2, sy: 0.96, brow: 0.1,   shell: 0x7fd9a8, trim: 0x143326, ink: 0x12301f, rough: 0.22, metal: 0.0,  iris: 0xd9ffe9, bridge: 0xb8ffd8 },
    courier:   { name: 'Courier',   e: 3.4, sy: 1.0,  brow: 0.0,   shell: 0xff8560, trim: 0x2b1f24, ink: 0x2b1620, rough: 0.24, metal: 0.0,  iris: 0xffd9c4, bridge: 0xffc2a8 },
  };
  const ORDER = Object.keys(FORMS), C = h => new THREE.Color(h);
  const cur = { e: 2.6, sy: 1, brow: 0, shell: C(FORMS.guide.shell), trim: C(FORMS.guide.trim), ink: C(FORMS.guide.ink), rough: 0.22, metal: 0.1, iris: C(FORMS.guide.iris), bridge: C(FORMS.guide.bridge) };

  const bot = new THREE.Group(), body = new THREE.Group(); body.position.y = 0.45; bot.add(body); scene.add(bot);
  const R = 0.95, EX = 1.06;
  const shellMat = new THREE.MeshPhysicalMaterial({ color: cur.shell.clone(), roughness: 0.22, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.08 });
  const lensMat = new THREE.MeshPhysicalMaterial({ color: 0x04050a, roughness: 0.05, clearcoat: 1, clearcoatRoughness: 0.02 });
  const irisMat = new THREE.MeshBasicMaterial({ color: cur.iris.clone(), toneMapped: false });
  const trimMat = new THREE.MeshPhysicalMaterial({ color: cur.trim.clone(), roughness: 0.34, metalness: 0.6, clearcoat: 0.7, clearcoatRoughness: 0.2 });
  const inkMat = new THREE.MeshBasicMaterial({ color: cur.ink.clone(), toneMapped: false });
  const browMat = new THREE.MeshStandardMaterial({ color: cur.trim.clone(), roughness: 0.5 });
  const bridgeMat = new THREE.MeshStandardMaterial({ color: 0x0a0c14, emissive: cur.bridge.clone(), emissiveIntensity: 1.6, roughness: 0.3 });
  // superellipsoid: exponent 2 is a ball, 5 is a soft cube. One mesh, reshaped in place.
  const baseGeo = new THREE.BoxGeometry(1, 1, 1, 18, 18, 18), dirs = [];
  { const p = baseGeo.attributes.position; for (let i = 0; i < p.count; i++) dirs.push(new THREE.Vector3(p.getX(i), p.getY(i), p.getZ(i)).normalize()); }
  const shape = (geo, e) => {
    const p = geo.attributes.position, n = geo.attributes.normal;
    for (let i = 0; i < p.count; i++) {
      const d = dirs[i], ax = Math.abs(d.x), ay = Math.abs(d.y), az = Math.abs(d.z), t = R * Math.pow(ax ** e + ay ** e + az ** e, -1 / e);
      p.setXYZ(i, d.x * t, d.y * t, d.z * t);
      const nx = Math.sign(d.x) * ax ** (e - 1), ny = Math.sign(d.y) * ay ** (e - 1), nz = Math.sign(d.z) * az ** (e - 1), l = Math.hypot(nx, ny, nz) || 1;
      n.setXYZ(i, nx / l, ny / l, nz / l);
    }
    p.needsUpdate = n.needsUpdate = true;
  };
  // ---- the robot ----
  const HX = 1.5, HY = 1.2, HZ = 1.08, A = R * HX, B = R * HY, Cz = R * HZ;    // head proportions over the base radius
  const headGeo = baseGeo.clone(); shape(headGeo, 2);
  const head = new THREE.Mesh(headGeo, shellMat); head.scale.set(HX, HY, HZ); body.add(head);
  // put a part on the head's surface at (x, y), facing outwards; called again whenever the head changes shape
  const Z = new THREE.Vector3(0, 0, 1), nrm = new THREE.Vector3(), stuck = [];
  const stick = (o, x, y, lift) => {
    const e = cur.e, ux = Math.abs(x / A), uy = Math.abs(y / B), w = Math.pow(Math.max(0.02, 1 - ux ** e - uy ** e), 1 / e);
    nrm.set(Math.sign(x) * ux ** (e - 1) / A, Math.sign(y) * uy ** (e - 1) / B, w ** (e - 1) / Cz).normalize();
    o.position.set(x, y, w * Cz).addScaledVector(nrm, lift); o.quaternion.setFromUnitVectors(Z, nrm);
  };
  const on = (o, x, y, lift) => { stuck.push([o, x, y, lift]); body.add(o); return o; };
  const whiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
  const softMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.32, depthWrite: false, toneMapped: false });
  const shadeMat = new THREE.MeshBasicMaterial({ color: 0x05070f, transparent: true, opacity: 0.35, depthWrite: false, toneMapped: false });
  const pupilMat = new THREE.MeshBasicMaterial({ color: 0x05070f, toneMapped: false });
  // the two lenses, kept from the glasses: a rim, dark glass, and behind it a lit iris with a big pupil and two shines
  const eyes = [-1, 1].map(sd => {
    const g = on(new THREE.Group(), sd * 0.66, 0.12, -0.05);
    const rimM = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.6, 0.42, 48), trimMat); rimM.rotation.x = Math.PI / 2; g.add(rimM);
    const lip = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.065, 12, 56), trimMat); lip.position.z = 0.21; g.add(lip);
    const glass = new THREE.Mesh(new THREE.CircleGeometry(0.5, 48), lensMat); glass.position.z = 0.215; g.add(glass);
    const face = new THREE.Group(); face.position.z = 0.23; g.add(face);
    const open = new THREE.Group(); face.add(open);
    const iris = new THREE.Mesh(new THREE.CircleGeometry(0.35, 40), irisMat); open.add(iris);
    const low = new THREE.Mesh(new THREE.RingGeometry(0.215, 0.315, 32, 1, Math.PI * 1.15, Math.PI * 0.7), softMat); low.position.z = 0.006; iris.add(low);
    const edge = new THREE.Mesh(new THREE.RingGeometry(0.325, 0.352, 40), shadeMat); edge.position.z = 0.006; iris.add(edge);
    const glint = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.014, 6, 20, 0.9), softMat); glint.rotation.z = 1.9; glint.position.z = 0.222; g.add(glint);
    const look = new THREE.Group(); look.position.z = 0.012; open.add(look);
    look.add(new THREE.Mesh(new THREE.CircleGeometry(0.2, 32), pupilMat));
    const s1 = new THREE.Mesh(new THREE.CircleGeometry(0.078, 20), whiteMat); s1.position.set(-0.085, 0.1, 0.012); look.add(s1);
    const s2 = new THREE.Mesh(new THREE.CircleGeometry(0.036, 14), whiteMat); s2.position.set(0.09, -0.085, 0.012); look.add(s2);
    const glad = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.058, 8, 28, Math.PI), irisMat); glad.position.y = -0.08; glad.visible = false; face.add(glad);   // the closed, smiling eye
    const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.3, 4, 12), browMat); brow.rotation.z = Math.PI / 2; brow.position.set(-sd * 0.04, 0.8, 0.2); g.add(brow);
    return { g, sd, face, open, iris, look, glad, brow, lid: 1 };
  });
  const nose = on(new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.2, 4, 12), trimMat), 0, 0.14, 0.04); nose.geometry.rotateZ(Math.PI / 2);   // the bridge between the lenses
  on(new THREE.Mesh(new THREE.CapsuleGeometry(0.035, 0.16, 4, 10).rotateZ(Math.PI / 2), bridgeMat), 0, 0.86, 0.005);   // status light on the forehead
  const cheekMat = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, opacity: 0.6, map: (() => {
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 2, 32, 32, 31);
    gr.addColorStop(0, 'rgba(255,120,160,1)'); gr.addColorStop(0.55, 'rgba(255,120,160,.7)'); gr.addColorStop(1, 'rgba(255,120,160,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })() });
  [-1, 1].forEach(sd => { const c = on(new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.34), cheekMat), sd * 1.02, -0.52, 0.012); c.userData.cheek = 1; });
  const mouth = on(new THREE.Group(), 0, -0.68, 0.012);
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.032, 8, 24, Math.PI), inkMat); smile.rotation.z = Math.PI; smile.position.y = 0.07; mouth.add(smile);
  const ooh = new THREE.Mesh(new THREE.CircleGeometry(0.075, 20), inkMat); ooh.position.y = 0.02; ooh.visible = false; mouth.add(ooh);
  const laugh = new THREE.Group(); laugh.visible = false; mouth.add(laugh);
  { laugh.add(new THREE.Mesh(new THREE.CircleGeometry(0.19, 28, Math.PI, Math.PI), inkMat)); laugh.position.y = 0.09;
    const tongue = new THREE.Mesh(new THREE.CircleGeometry(0.085, 18), new THREE.MeshBasicMaterial({ color: 0xff7a9c, toneMapped: false })); tongue.position.set(0, -0.115, 0.006); tongue.scale.y = 0.7; laugh.add(tongue); }
  const antenna = new THREE.Group(); antenna.position.y = B - 0.04; body.add(antenna);
  { const base = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.17, 0.08, 20), trimMat); base.position.y = 0.02; antenna.add(base);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.045, 0.4, 12), trimMat); stem.position.y = 0.22; antenna.add(stem);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 14), bridgeMat); tip.position.y = 0.5; antenna.add(tip); }
  [-1, 1].forEach(sd => {
    const ear = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.2, 32), trimMat); ear.rotation.z = -sd * Math.PI / 2; ear.position.set(sd * (A + 0.02), 0, 0); body.add(ear);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.035, 8, 28), bridgeMat); ring.rotation.y = Math.PI / 2; ring.position.set(sd * (A + 0.13), 0, 0); body.add(ring);
  });
  let hover; const lower = new THREE.Group(); body.add(lower);   // neck and torso: they follow the head only part of the way
  // a small body under the big head: neck, rounded torso, a lit badge on the chest
  { const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.42, 0.3, 28), trimMat); neck.position.y = -B - 0.02; lower.add(neck);
    const torso = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), shellMat); torso.scale.set(0.84, 0.66, 0.7); torso.position.y = -1.66; lower.add(torso);
    const belt = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.03, 8, 28), trimMat); belt.position.set(0, -1.58, 0.69); belt.rotation.x = 0.1; lower.add(belt);
    const seam = new THREE.Mesh(new THREE.TorusGeometry(0.775, 0.016, 6, 56), trimMat); seam.rotation.x = Math.PI / 2; seam.scale.set(1, 0.84, 1); seam.position.y = -1.9; lower.add(seam);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.22, 0.12, 28), trimMat); base.position.y = -2.33; lower.add(base);
    hover = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.028, 8, 40), bridgeMat); hover.rotation.x = Math.PI / 2; hover.position.y = -2.5; lower.add(hover);
    const badge = new THREE.Mesh(new THREE.CircleGeometry(0.18, 24), bridgeMat); badge.position.set(0, -1.58, 0.685); badge.rotation.x = 0.1; lower.add(badge); }
  const hands = [-1, 1].map(sd => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.23, 24, 16), shellMat); m.scale.set(0.95, 1.15, 0.95); m.userData.sd = sd; const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.03, 6, 24), trimMat); cuff.rotation.x = Math.PI / 2; cuff.position.y = 0.11; m.add(cuff); bot.add(m); return m; });

  // ---- what each agent carries: grows out of the body when its form is on ----
  const accMat = new THREE.MeshPhysicalMaterial({ color: 0x8ea2ff, roughness: 0.2, metalness: 0.2, clearcoat: 1, emissive: 0x2340c8, emissiveIntensity: 0.35 });
  const paleMat = new THREE.MeshPhysicalMaterial({ color: 0xf1f2ee, roughness: 0.25, clearcoat: 1 });
  const acc = {};
  { const g = new THREE.Group(); g.position.y = 1.55;   // architect: three stacked discs, the database sign
    for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.17, 40), accMat); m.position.y = i * 0.27; g.add(m); }
    g.userData.parts = [...g.children]; acc.architect = g; }
  { const g = new THREE.Group();                         // writer: a pen, and three lines of text
    const pen = new THREE.Group(); const barrel = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 1.15, 6, 16), accMat); pen.add(barrel);
    const nib = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.3, 16), paleMat); nib.position.y = -0.82; nib.rotation.x = Math.PI; pen.add(nib);
    pen.position.set(2.5, 0.1, 0.3); pen.rotation.z = -0.5; g.add(pen); g.userData.pen = pen;
    g.userData.parts = [1.5, 1.1, 1.3].map((w, i) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, w, 4, 10), accMat); m.rotation.z = Math.PI / 2; m.position.set(-0.75 + w / 2, 1.95 - i * 0.24, 0); g.add(m); return m; });
    acc.writer = g; }
  { const g = new THREE.Group();                         // analyst: an orbit and a small chart
    const ring = new THREE.Group(); ring.rotation.x = 1.15; ring.add(new THREE.Mesh(new THREE.TorusGeometry(2.45, 0.03, 10, 120), accMat));
    const moon = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 12), paleMat); moon.position.x = 2.45; ring.add(moon); g.add(ring); g.userData.ring = ring;
    g.userData.parts = [0.35, 0.62, 0.9].map((h, i) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, h, 4, 12), accMat); m.position.set(-0.32 + i * 0.32, 1.3 + h / 2, 0); g.add(m); return m; });
    acc.analyst = g; }
  { const g = new THREE.Group(); g.position.y = 1.75;   // assistant: a spark, ready for anything
    [[0, 0.1, 0.34], [0.55, 0.42, 0.15], [-0.5, 0.4, 0.12]].forEach(([x, y, r]) => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(r), accMat); m.scale.y = 1.5; m.position.set(x, y, 0); g.add(m); });
    g.userData.turn = [...g.children]; acc.assistant = g; }
  { const g = new THREE.Group(); g.position.set(0, 1.95, 0); g.rotation.z = 0.12;   // apprentice: the skill sheet it is learning
    g.add(new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.05, 0.07), paleMat));
    [0.5, 0.34, 0.5, 0.26].forEach((w, i) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.035, w, 4, 8), accMat); m.rotation.z = Math.PI / 2; m.position.set(-0.28 + w / 2, 0.3 - i * 0.2, 0.05); g.add(m); });
    acc.apprentice = g; }
  { const g = new THREE.Group(); g.position.y = 1.75;   // keeper: a small vault for what you agreed to keep
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.62, 0.62), accMat); box.rotation.set(0.5, 0.78, 0); g.add(box);
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.4, 20, 14), paleMat); dot.scale.setScalar(0.5); g.add(dot); g.userData.turn = [box]; acc.keeper = g; }
  { const g = new THREE.Group(); g.position.y = 1.7;    // courier: two links of a chain, for the systems it will join
    const a = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.075, 10, 32), accMat); a.position.x = -0.22; a.scale.x = 1.25; g.add(a);
    const b = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.075, 10, 32), paleMat); b.position.x = 0.22; b.scale.x = 1.25; b.rotation.x = Math.PI / 2; g.add(b); acc.courier = g; }
  for (const k in acc) { acc[k].scale.setScalar(0.0001); acc[k].userData.s = 0; acc[k].userData.v = 0; body.add(acc[k]); }
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(7.4, 2.6), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, opacity: 0, map: (() => {
    const c = document.createElement('canvas'); c.width = 256; c.height = 96; const x = c.getContext('2d'); x.scale(1, 96 / 256); const gr = x.createRadialGradient(128, 128, 2, 128, 128, 126);
    gr.addColorStop(0, 'rgba(70,100,255,.9)'); gr.addColorStop(1, 'rgba(40,70,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 256, 256); return new THREE.CanvasTexture(c); })() }));
  glow.position.y = -1.95; bot.add(glow);

  // ---- page furniture: the chip that speaks, the button that makes it clickable, the form picker in the hero ----
  root.classList.add('mascot'); document.body.appendChild(canvas);
  const chip = document.createElement('p'); chip.className = 'agent-chip'; chip.setAttribute('aria-hidden', 'true'); document.body.appendChild(chip);
  const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'agent-btn'; document.body.appendChild(btn);
  const say = null, picks = [...document.querySelectorAll('[data-form]')];
  const zones = [...document.querySelectorAll('[data-agent]')];

  let form = 'guide', pinned = false, zone = null;
  const st = { x: 0, y: 0, w: 100, yaw: 0, pitch: 0, spin: 0, spinTo: 0, hop: 0, hopV: 0, squash: 0, squashV: 0, nod: 0, wink: -1, blinkAt: 2, flash: 0, ringBoost: 0, scrib: 0, joy: 0, h: 1,
    wave: 0, cheer: 0, present: 0, build: 0, wide: 0, sleep: 0, near: 0, tilt: 0, tiltTo: 0, tiltUntil: 0, glance: -1, idleAt: 6, autoAt: 0, n: 0, last: performance.now(), tipped: false };
  // any sign of life from the visitor: it wakes up if it had dozed off
  const touch = () => { if (st.sleep > 0.6 && !calm && form !== 'courier') { st.wide = 1; st.hopV += 4; } st.last = performance.now(); };
  const speak = (name, line) => { const html = `<strong>${name}</strong><span>${line}</span>`; chip.innerHTML = asapHTML(html); if (say) say.innerHTML = asapHTML(html); btn.setAttribute('aria-label', `${name}, an illustration of an ASAP agent. Activate to see it move.`); };
  const setForm = (f, line) => {
    if (f !== form) { form = f; st.present = 1; if (!calm) { st.spinTo += Math.PI * 2; st.squashV -= 5; } }
    picks.forEach(p => p.setAttribute('aria-pressed', String(p.dataset.form === form)));
    speak(FORMS[form].name, line || LINES[form]);
  };
  const LINES = { guide: 'I stay with you down the page. Click me.', architect: 'I shape your tables. Every write waits for your approval.', writer: 'I draft pages next to the work they describe.', analyst: 'I read across your tools and show what I found.',
    assistant: 'Ask me anything in the workspace. I can pass you to a specialist.', apprentice: 'Give me a skill file and I learn a new job.', keeper: 'I remember a fact only after you approve it.', courier: 'Planned: acting across systems such as Slack and Teams. Not built yet.' };
  // each agent has a few moves of its own; a click plays the next one
  const MOVES = {
    guide: [
      () => { st.hopV += 9; st.wink = 0; st.wave = 1; },                                  // hop, wink and wave
      () => { st.spinTo += Math.PI * 2; st.cheer = 1; },                                  // a turn with both hands up
      () => { st.glance = 0; st.joy = 0.25; st.hopV += 3; st.present = 1; } ],            // look around, then show the way
    architect: [
      () => { st.build = 1; st.nod = 0.6; st.joy = 0.25; },                               // take the tables apart and stack them again
      () => { st.hopV += 6; st.cheer = 1; for (let i = 1; i <= 3; i++) setTimeout(() => { st.squashV -= 2.5; }, i * 160); },
      () => { for (let i = 0; i < 4; i++) setTimeout(() => { st.spinTo += Math.PI / 2; st.squashV -= 2; }, i * 170); st.joy = 0.25; } ],   // check all four sides
    writer: [
      () => { st.nod = 1; st.scrib = 1; st.build = 1; st.joy = 0.25; },                   // write the three lines again
      () => { st.hopV += 5; st.wave = 1; st.scrib = 1; },
      () => { st.tiltTo = 0.2; st.tiltUntil = performance.now() / 1000 + 1.3; st.wide = 0.9; st.joy = 0.25; st.present = 1; } ],            // an idea
    assistant: [
      () => { st.hopV += 8; st.cheer = 1; },
      () => { st.wave = 1; st.wink = 0; st.present = 1; },
      () => { st.spinTo += Math.PI * 2; st.wave = 1; } ],
    apprentice: [
      () => { st.wide = 1; st.joy = 0.25; st.nod = 1; },                                  // reads, nods: got it
      () => { st.hopV += 8; st.cheer = 1; },
      () => { st.tiltTo = -0.2; st.tiltUntil = performance.now() / 1000 + 1.3; st.joy = 0.25; st.present = 1; } ],
    keeper: [
      () => { st.nod = 0.7; st.joy = 0.25; st.near = 1; },                                // a discreet yes
      () => { st.spinTo += Math.PI * 2; st.joy = 0.25; },
      () => { st.hopV += 4; st.wink = 0; st.joy = 0.25; } ],
    courier: [
      () => { st.joy = 0; st.wide = 0.7; st.hopV += 2; },                                 // stirs in its sleep
      () => { st.joy = 0; st.tiltTo = 0.18; st.tiltUntil = performance.now() / 1000 + 1.5; } ],
    analyst: [
      () => { st.build = 1; st.ringBoost = 1; st.glance = 0; st.joy = 0.25; },            // read left to right, redraw the chart
      () => { st.spinTo += Math.PI * 2; st.ringBoost = 1; st.cheer = 1; },
      () => { st.hopV += 5; st.ringBoost = 0.6; st.present = 1; } ],
  };
  // what each move is, in words, for the caption under the robot on its stage
  const DOING = { guide: ['Waving hello', 'A turn, hands up', 'Showing the way'], architect: ['Restacking the tables', 'Happy with the schema', 'Checking all four sides'], writer: ['Writing the lines again', 'Waving, pen in the air', 'Having an idea'],
    assistant: ['Cheering you on', 'A wink and a wave', 'A turn and a wave'], apprentice: ['Reading the skill, nodding', 'Got it', 'Showing what it learned'], keeper: ['A discreet yes', 'Turning the vault', 'A small wink'],
    courier: ['Stirring in its sleep', 'Still asleep'], analyst: ['Redrawing the chart', 'Spinning the orbit', 'Showing the result'] };
  const move = auto => { if (auto !== true) touch(); st.flash = 1; st.joy = 1; st.autoAt = performance.now() / 1000 + 3.6;
    const m = MOVES[form] || MOVES.guide, i = st.n++ % m.length; if (!calm) m[i](); dispatchEvent(new CustomEvent('asap:move', { detail: { form, label: (DOING[form] || [])[i] || '' } })); };
  btn.addEventListener('click', () => move());
  picks.forEach(p => { p.addEventListener('click', () => { pinned = true; setForm(p.dataset.form); move(); });
    p.addEventListener('pointerenter', () => { if (st.h < 0.5) { pinned = true; setForm(p.dataset.form); } }); p.addEventListener('focus', () => { if (st.h < 0.5) { pinned = true; setForm(p.dataset.form); } }); });
  // small courtesies: a wave on arrival, a word when the command bar opens, a cheer when the early-access form is sent
  if (!calm) setTimeout(() => { st.wave = 1; st.joy = 0.9; }, 1200);
  const pal = document.querySelector('.pal'); if (pal) new MutationObserver(() => { if (!pal.hidden) { touch(); speak(FORMS[form].name, 'Type a place. I will take you there.'); st.present = 1; st.wide = 0.6; } else speak(FORMS[form].name, (zone && zone.dataset.say) || LINES[form]); }).observe(pal, { attributes: true, attributeFilter: ['hidden'] });
  const em = document.getElementById('em'); if (em) { em.addEventListener('focus', () => { touch(); st.wide = 0.8; st.near = 1; }); if (em.form) em.form.addEventListener('submit', () => { st.joy = 1; st.cheer = 1; st.hopV += calm ? 0 : 7; }); }
  ['keydown', 'scroll', 'pointerdown'].forEach(n => addEventListener(n, touch, { passive: true }));
  const board = document.getElementById('board'); if (board) board.addEventListener('asap:shortcut', () => { st.hopV += calm ? 0 : 5; st.flash = 1; st.joy = 1; });

  const ptr = { x: innerWidth / 2, y: innerHeight / 2, on: false };
  addEventListener('pointermove', e => { ptr.x = e.clientX; ptr.y = e.clientY; ptr.on = true; touch(); }, { passive: true });
  let W = 0, H = 0, buf = 0, lastScroll = scrollY, lean = 0;
  const size = () => { W = innerWidth; H = innerHeight; };
  // the drawing surface is a square around the character; it is re-allocated only when the character changes size by a good step
  const fit = side => { if (side > buf * 1.12 || side < buf * 0.72) { buf = Math.ceil(side); renderer.setSize(buf, buf, false); } canvas.style.width = canvas.style.height = side.toFixed(1) + 'px'; };
  addEventListener('resize', size); size();
  setForm('guide');

  const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), ease = t => t * t * (3 - 2 * t);
  const probe = { n: 0, ms: 0 }; let last = performance.now(), dead = false, first = true;
  canvas.addEventListener('webglcontextlost', () => bail());
  const bail = () => { dead = true; canvas.remove(); chip.remove(); btn.remove(); renderer.dispose(); renderer.forceContextLoss(); fail(); };

  const paint = flash => {
    shellMat.color.copy(cur.shell); shellMat.roughness = cur.rough; shellMat.metalness = cur.metal; trimMat.color.copy(cur.trim); browMat.color.copy(cur.trim); inkMat.color.copy(cur.ink);
    irisMat.color.copy(cur.iris).lerp(C(0xffffff), flash * 0.45); bridgeMat.emissive.copy(cur.bridge); bridgeMat.emissiveIntensity = 1.5 + flash * 3;
  };
  const wear = (f, k) => { const F = FORMS[f]; for (const n of ['e', 'sy', 'brow', 'rough', 'metal']) cur[n] = lerp(cur[n], F[n], k); for (const n of ['shell', 'trim', 'ink', 'iris', 'bridge']) cur[n].lerp(C(F[n]), k); };
  const reshape = () => { shape(headGeo, cur.e); for (const [o, x, y, l] of stuck) stick(o, x, y, l); };
  // portraits for the team cards: each agent is drawn once and copied into the card's canvas (no data: image: the site's img-src allows 'self' only), so the page shows the whole team at rest
  const shots = [...document.querySelectorAll('canvas[data-portrait]')];
  if (shots.length) { try {
    renderer.setPixelRatio(1); renderer.setSize(400, 400, false); cam.fov = 17.5; cam.updateProjectionMatrix();
    hands.forEach(m => m.position.set(m.userData.sd * 1.14, -1.2, 0.55)); body.rotation.set(0.05, -0.3, 0); lower.rotation.set(-0.03, 0.18, 0);
    // each portrait shows a temper: [eyes: open | glad | wink | doze, eye size, look x, look y, brow, mouth: smile | laugh | ooh, head roll, hands: rest | wave | cheer | show | fold, cheeks]
    const MOOD = { assistant: ['glad', 1, 0, 0, -0.2, 'laugh', 0.05, 'wave', 0.9], architect: ['open', 0.96, 0.03, -0.03, -0.22, 'smile', 0, 'rest', 0.5], writer: ['open', 1.04, -0.09, 0.1, 0.2, 'smile', 0.13, 'rest', 0.7],
      analyst: ['open', 1.14, 0.11, 0.02, 0.1, 'ooh', -0.09, 'show', 0.5], guide: ['wink', 1.04, 0.04, 0.02, -0.05, 'laugh', -0.06, 'show', 0.8], apprentice: ['open', 1.16, 0, 0.05, 0.22, 'laugh', 0, 'cheer', 0.8],
      keeper: ['open', 0.98, -0.08, -0.09, 0.16, 'smile', 0.08, 'fold', 1], courier: ['doze', 1, 0, -0.1, 0.2, 'smile', 0.1, 'rest', 0.6] };
    const HAND = { rest: sd => [sd * 1.14, -1.2, 0.55], wave: sd => sd > 0 ? [1.8, -0.15, 0.55] : [-1.14, -1.2, 0.55], cheer: sd => [sd * 1.62, 0.35, 0.55], show: sd => sd < 0 ? [-1.9, -0.7, 0.75] : [1.14, -1.2, 0.55], fold: sd => [sd * 0.42, -1.05, 0.95] };
    for (const im of shots) { const f = im.dataset.portrait; if (!FORMS[f]) continue;
      const [look, big, gx, gy, brow, mth, roll, hnd, chk] = MOOD[f] || MOOD.architect;
      wear(f, 1); reshape(); paint(0);
      for (const n in acc) { acc[n].scale.setScalar(n === f ? 1 : 0.0001); acc[n].visible = n === f; }
      antenna.scale.setScalar(f === 'guide' ? 1 : 0.001);
      body.rotation.set(look === 'doze' ? 0.2 : 0.05, -0.3, roll); lower.rotation.set(-0.03, 0.18, -roll * 0.8);
      hands.forEach(m => m.position.set(...HAND[hnd](m.userData.sd)));
      eyes.forEach((ey, i) => { const lid = look === 'doze' ? 0.26 : look === 'wink' && i === 1 ? 0.08 : 1;
        ey.open.visible = look !== 'glad'; ey.glad.visible = look === 'glad'; ey.open.scale.set(big, cur.sy * lid * big, 1);
        ey.iris.position.set(gx * 0.4, gy * 0.4, 0); ey.look.position.set(gx, gy, 0.012); ey.brow.rotation.z = Math.PI / 2 + ey.sd * (cur.brow + brow); ey.brow.position.y = 0.8 + (big - 1) * 0.6; });
      smile.visible = mth === 'smile'; laugh.visible = mth === 'laugh'; ooh.visible = mth === 'ooh'; laugh.scale.setScalar(1); smile.scale.setScalar(1); cheekMat.opacity = chk;
      renderer.render(scene, cam); im.getContext('2d').drawImage(canvas, 0, 0, im.width, im.height); im.hidden = false; }
    document.dispatchEvent(new Event('asap:portraits'));
  } catch (e) {}
    wear('guide', 1); for (const n in acc) { acc[n].scale.setScalar(0.0001); acc[n].visible = false; } antenna.scale.setScalar(1);
    cam.fov = FOV; cam.updateProjectionMatrix(); renderer.setPixelRatio(pr); buf = 0; body.rotation.set(0, 0, 0); lower.rotation.set(0, 0, 0); }

  // RGAA 13.8: in still mode the character only redraws for 2.5 s after the visitor scrolls, points or types,
  // so nothing keeps moving by itself (eyes and lids would otherwise keep easing in the corner).
  let calmWake = performance.now();
  if (calm) ['scroll', 'pointermove', 'pointerdown', 'keydown', 'focusin', 'resize'].forEach(ev => addEventListener(ev, () => { calmWake = performance.now(); }, { passive: true }));
  function frame(now) {
    if (dead) return; requestAnimationFrame(frame);
    if (document.hidden || root.classList.contains('in-journey')) { last = now; return; }   // asleep while the journey fills the screen
    if (calm && now - calmWake > 2500) { last = now; return; }
    const soft = root.classList.contains('soft'); if (soft && now - last < 24) return;   // no graphics card: draw every second frame
    const raw = now - last, dt = Math.min(raw / 1000, 1 / 30), t = now / 1000; last = now;
    // A slow machine keeps the character and gets a softer picture: the drawing resolution steps down until frames are quick.
    // It is only given up when WebGL itself is lost.
    if (raw < 400 && ++probe.n > 6) { probe.ms += raw; if (probe.n === 30) { if (probe.ms / 24 > (soft ? 44 : 30) && pr > 1) { pr = Math.max(1, pr * 0.75); renderer.setPixelRatio(pr); buf = 0; } probe.n = 6; probe.ms = 0; } }

    // where on the page it lives: in the corner, except while the roster's stage is in view; then it flies there and plays the chosen agent
    const sr = stage && !calm ? stage.getBoundingClientRect() : { top: -1e5, left: 0, width: 0, height: 0 }, dockW = W < 700 ? 68 : 98, m = W < 700 ? 14 : 30, sc = sr.top + sr.height / 2;
    const h = sr.width ? ease(clamp(Math.min(sc - 70, H - sc) / (sr.height * 0.42), 0, 1)) : 0; st.h = h;
    const heroW = sr.width * 1.22 / BOX, tx = lerp(W - m - dockW / 2, sr.left + sr.width / 2, h), ty = lerp(H - m - dockW * 0.42, sc, h), tw = lerp(dockW, heroW, h);
    if (rosterEl) { rosterEl.classList.toggle('live', h > 0.6); btn.style.pointerEvents = h > 0.5 ? 'none' : ''; }
    if (h > 0.5 && chosen) { const f = chosen.dataset.form; pinned = true; if (f !== form && FORMS[f]) { setForm(f); st.autoAt = t + 1.3; } }
    if (h > 0.9 && !calm && (st.sleep < 0.3 || form === 'courier') && t > st.autoAt) move(true);
    const k = first || calm ? 1 : Math.min(1, dt * 9); first = false;
    st.x = lerp(st.x, tx, k); st.y = lerp(st.y, ty, k); st.w = lerp(st.w, tw, k);

    // which agent this part of the page belongs to
    const mid = H * 0.5; let z = null;
    for (const el of zones) { const r = el.getBoundingClientRect(); if (r.top <= mid && r.bottom > mid) { z = el; break; } }
    if (z !== zone) { zone = z; if (z && h < 0.5) { pinned = false; setForm(z.dataset.agent, z.dataset.say); } }

    // ease every number of the body towards the current form
    const q = calm ? 1 : Math.min(1, dt * 5), e0 = cur.e; wear(form, q);
    if (Math.abs(cur.e - e0) > 0.0005 || !probe.shaped) { probe.shaped = true; reshape(); }
    paint(st.flash);
    for (const n in acc) { const a = acc[n].userData, target = n === form ? 1 : 0;
      if (calm) a.s = target; else { a.v += (-(a.s - target) * 160 - a.v * 15) * dt; a.s += a.v * dt; }
      acc[n].scale.setScalar(Math.max(0.0001, a.s)); acc[n].visible = a.s > 0.01; }

    // movement: float, look at the pointer, lean with the scroll, and the springs behind hop / squash / spin
    const sv = (scrollY - lastScroll) / Math.max(dt, 0.001); lastScroll = scrollY; lean = lerp(lean, clamp(sv / 2500, -0.5, 0.5), Math.min(1, dt * 6));
    // mood: dozes off when nobody is there, perks up when the pointer comes close, does small things on its own while it waits
    const idle = (now - st.last) / 1000, d = Math.hypot(ptr.x - st.x, ptr.y - st.y);
    st.sleep = lerp(st.sleep, form === 'courier' || (!calm && idle > 40) ? 1 : 0, Math.min(1, dt * 2)); st.near = lerp(st.near, ptr.on && d < st.w * 0.8 ? 1 : 0, Math.min(1, dt * 6));
    if (!st.tipped && idle > 18 && idle < 40 && !document.hidden) { st.tipped = true; speak(FORMS[form].name, 'Looking for something? Press Ctrl K and type it.'); st.present = 1; }
    if (!calm && st.sleep < 0.3 && idle > 3 && t > st.idleAt) { st.idleAt = t + 4 + Math.random() * 5; const r = Math.random();
      if (r < 0.3) st.glance = 0; else if (r < 0.55) { st.tiltTo = (Math.random() < 0.5 ? -1 : 1) * 0.17; st.tiltUntil = t + 1.6; } else if (r < 0.75) st.hopV += 3; else st.blinkAt = t + 0.12; }
    if (st.glance >= 0) { st.glance += dt; if (st.glance > 1.6) st.glance = -1; }
    if (t > st.tiltUntil) st.tiltTo = 0; st.tilt = lerp(st.tilt, st.tiltTo, Math.min(1, dt * 6));
    const px = ptr.on ? clamp((ptr.x - st.x) / (W * 0.5), -1, 1) : 0, py = ptr.on ? clamp((ptr.y - st.y) / (H * 0.5), -1, 1) : 0;
    const lx = st.glance >= 0 ? Math.sin(st.glance / 1.6 * Math.PI * 2) * 0.9 : px * (1 - st.sleep), ly = lerp(st.glance >= 0 ? -0.1 : py, 0.7, st.sleep);
    if (!calm) {
      st.yaw = lerp(st.yaw, lx * 0.55, Math.min(1, dt * 5)); st.pitch = lerp(st.pitch, ly * 0.32 + lean + st.sleep * 0.1, Math.min(1, dt * 5));
      st.spin = lerp(st.spin, st.spinTo, Math.min(1, dt * (form === 'architect' ? 14 : 5)));
      st.hopV += (-st.hop * 190 - st.hopV * 9) * dt; st.hop += st.hopV * dt;
      st.squashV += (-st.squash * 240 - st.squashV * 13) * dt; st.squash += st.squashV * dt;
    }
    st.flash = Math.max(0, st.flash - dt * 2.2); st.joy = Math.max(0, st.joy - dt * 0.75); st.ringBoost = Math.max(0, st.ringBoost - dt * 0.7);
    st.wave = Math.max(0, st.wave - dt * 0.8); st.cheer = Math.max(0, st.cheer - dt * 0.8); st.present = Math.max(0, st.present - dt * 0.45); st.build = Math.max(0, st.build - dt * 0.7); st.wide = Math.max(0, st.wide - dt * 1.1);
    let nod = 0; if (st.nod > 0) { st.nod = Math.max(0, st.nod - dt * 0.9); nod = Math.sin((1 - st.nod) * Math.PI * 4) * 0.35 * st.nod; }
    if (st.scrib > 0) st.scrib = Math.max(0, st.scrib - dt * 0.8);
    const bob = calm ? 0 : Math.sin(t * (1.5 - st.sleep * 0.7)) * 0.09, side = st.w * BOX;
    fit(side); canvas.style.transform = `translate(${(st.x - side / 2).toFixed(1)}px, ${(st.y - side / 2).toFixed(1)}px)`;
    bot.position.y = bob + st.hop * 0.4; bot.scale.setScalar(1 + st.near * 0.05);
    const roll = calm ? 0 : Math.sin(t * 0.9) * 0.03 - lean * 0.2 + st.tilt;
    body.rotation.set(st.pitch + nod, st.yaw + st.spin, roll); lower.rotation.set(-(st.pitch + nod) * 0.7, -st.yaw * 0.55, -roll * 0.8);   // the head leads, the torso stays level
    body.scale.set(1 - st.squash * 0.5, 1 + st.squash, 1 - st.squash * 0.5);
    // eyes: follow the pointer, blink now and then, wink on a hop, open wide when surprised, droop when dozing
    if (t > st.blinkAt) st.blinkAt = t + 2.5 + Math.random() * 3.5;
    const blink = !calm && st.blinkAt - t < 0.13 ? 0.08 : 1; if (st.wink >= 0) { st.wink += dt; if (st.wink > 0.35) st.wink = -1; }
    const glad = st.joy > 0.3, big = 1 + st.wide * 0.13 + st.near * 0.06;
    eyes.forEach((ey, i) => {
      ey.iris.position.set(lx * 0.05, -ly * 0.04, 0); ey.look.position.x = lx * 0.13; ey.look.position.y = -ly * 0.1;
      const want = (st.wink >= 0 && i === 1 ? 0.08 : blink) * (1 - st.sleep * 0.7); ey.lid = lerp(ey.lid, want, Math.min(1, dt * 30)); ey.open.scale.set(big, cur.sy * ey.lid * big, 1);
      ey.open.visible = !glad; ey.glad.visible = glad;
      ey.brow.rotation.z = Math.PI / 2 + ey.sd * (cur.brow - st.joy * 0.22 - st.near * 0.12 + st.sleep * 0.2); ey.brow.position.y = 0.8 + st.joy * 0.09 + st.wide * 0.1 + st.near * 0.04 + (ey.lid < 0.5 ? -0.04 : 0);
    });
    { const busy = Math.max(...Object.values(acc).map(a => a.userData.s));   // the antenna makes room for what an agent carries
      antenna.scale.setScalar(Math.max(0.001, 1 - clamp(busy, 0, 1))); antenna.rotation.z = calm ? 0 : -st.yaw * 0.25 + Math.sin(t * 2.2) * 0.05 - st.hopV * 0.01 + st.sleep * 0.5;
      const oh = st.wide > 0.4 && !glad;
      hover.scale.setScalar(calm ? 1 : 1 + Math.sin(t * 5) * 0.06 - st.hop * 0.15); smile.visible = !glad && !oh; ooh.visible = oh; laugh.visible = glad; laugh.scale.setScalar(0.85 + st.joy * 0.3);
      smile.scale.setScalar(1 + st.near * 0.25 - st.sleep * 0.3); cheekMat.opacity = 0.55 + st.joy * 0.4 + st.near * 0.25;
      // hands: at rest by the body; the right one waves, the left one shows the way, both go up to cheer, both come forward when you come close
      hands.forEach(m => { const sd = m.userData.sd, sway = calm ? 0 : Math.sin(t * 1.7 + sd) * 0.07, e1 = v => ease(clamp(v * 1.6, 0, 1));
        const wv = sd > 0 ? e1(st.wave) : 0, pr2 = sd < 0 ? e1(st.present) : 0, ch = e1(st.cheer), nr = st.near;
        m.position.set(sd * (1.14 + st.squash * 0.3 + wv * 0.62 + pr2 * 0.75 + ch * 0.45 - nr * 0.14) + st.yaw * 0.2 + (wv && !calm ? Math.sin(t * 16) * 0.09 : 0),
          -1.2 + sway + wv * 1.0 + pr2 * 0.5 + ch * 1.55 + nr * 0.2 - st.sleep * 0.1 - st.hop * 0.2 + (ch && !calm ? Math.sin(t * 18 + sd) * 0.05 : 0), 0.55 - Math.abs(st.yaw) * 0.15 + pr2 * 0.2 + nr * 0.2); }); }
    // what the agents carry takes part in their moves: tables come apart and stack again, lines are written again, bars grow again
    { const k = st.build, g = 1 - k, part = i => k > 0 ? clamp(g * 3.6 - i, 0.02, 1) : 1;
      acc.architect.userData.parts.forEach((m, i) => { m.position.y = i * 0.27 + (k > 0 ? Math.sin(g * Math.PI) * i * 0.32 : 0); m.rotation.y = k > 0 ? g * Math.PI * (i - 1) : 0; });
      acc.writer.userData.parts.forEach((m, i) => { m.scale.y = part(i); }); acc.analyst.userData.parts.forEach((m, i) => { m.scale.y = part(i); }); }
    for (const n in acc) if (acc[n].userData.turn) acc[n].userData.turn.forEach((m, i) => { m.rotation.y = t * (1.1 + i * 0.5); });
    acc.architect.rotation.y = t * 0.8; acc.analyst.userData.ring.rotation.z = t * (0.9 + st.ringBoost * 9);
    acc.writer.userData.pen.position.y = 0.1 + Math.sin(t * 30) * 0.12 * st.scrib; acc.writer.userData.pen.position.x = 2.5 + Math.sin(t * 9) * 0.25 * st.scrib;
    glow.material.opacity = 0.5 * h;
    renderer.render(scene, cam);

    // the HTML that travels with it
    const half = st.w / 2; btn.style.transform = `translate(${(st.x - half).toFixed(1)}px, ${(st.y - half * 0.85).toFixed(1)}px)`; btn.style.width = st.w + 'px'; btn.style.height = st.w * 0.9 + 'px';
    chip.classList.toggle('on', h < 0.25);
  }
  requestAnimationFrame(frame);
}
