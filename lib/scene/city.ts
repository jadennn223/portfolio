import * as THREE from "three";
import { STOPS, type Stop } from "../content";
import type { Surface, Surfaces } from "./assets";
import { STREET } from "./drive";
import { V, type Kit } from "./kit";
import { limb, mesh, type createVehicles } from "./vehicles";

export const PAINTS = ["#b0191f", "#1d3e8a", "#161616", "#e8e4da", "#2f7d5b", "#7a1f45", "#c96a10"];

type Step = (percent: number, label: string) => Promise<void>;

/** The street itself: ground, shophouses, trees, wires, street life and skyline. */
export async function buildCity(kit: Kit, vehicles: ReturnType<typeof createVehicles>, surfaces: Surfaces, font: string, step: Step) {
  const { scene, rnd, pick, tex, speckle, std, M, put, stash, flush, dummy, B, C, metal, chrome, rubber, white } = kit;
  const { makeBike, head } = vehicles;

  await step(18, "Mixing paint for the shophouses");
  const plasterTex = tex(256, 256, (g, w, h) => {
    g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); speckle(g, w, h, 1400, ['#0000000a','#00000012','#ffffff40'], 4);
    for (let i = 0; i < 14; i++) { const x = rnd(0, w), q = g.createLinearGradient(0, 0, 0, rnd(60, 200)); q.addColorStop(0, '#4a321822'); q.addColorStop(1, '#4a321800'); g.fillStyle = q; g.fillRect(x, 0, rnd(2, 9), 200); }
  });
  const PLASTER = ['#f1d9a7','#e8b98f','#a9cdbf','#f2e8d5','#9fc0d8','#e6a9a0','#d8c27a','#c9d6a3','#f0c6a0','#cbb8d9'].map(c => std(c, {map:plasterTex, roughness:1, ...surfaces.plaster}));
  PLASTER.forEach(m => m.userData.tile = 2.6);
  const slats = (color: string) => std(color, {map:tex(64, 128, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 10) { g.fillStyle = '#00000055'; g.fillRect(0, y, w, 3); } }), roughness:.6});
  const SHUTTER = ['#2f6f62','#35618a','#7a4a2c','#4d6b3c'].map(slats);
  const ROLL = ['#c9d0d6','#d98a62','#7fb0cc'].map(c => std(c, {roughness:1, metalness:.35, envMapIntensity:.9, ...surfaces.iron}));
  ROLL.forEach(m => Object.assign(m.userData, {tile:1.6, turn:true}));
  const tin = std('#c4ccd2', {roughness:1, metalness:.4, envMapIntensity:.9, ...surfaces.iron}); tin.userData.tile = 1.6;
  const glass = M('#2a3a48', {roughness:.12, metalness:.6, envMapIntensity:1.2});
  function parked(x: number, z: number, ry: number, color: string) {
    const b = makeBike(color); b.position.set(x, .14, z); b.rotation.set(0, ry, .08); b.updateMatrixWorld(true);
    b.traverse((o) => { if (o instanceof THREE.Mesh) stash(o.geometry, o.material as THREE.Material, o.matrixWorld, z); });
  }

  await step(32, 'Laying the asphalt');
  const { z0: Z0, z1: Z1 } = STREET, LEN = Z0 - Z1, MID = (Z0 + Z1) / 2;
  function ground(w: number, x: number, y: number, map: THREE.Texture, rough = .95) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, LEN + 80), std('#fff', {map, roughness:rough}));
    m.rotation.x = -Math.PI/2; m.position.set(x, y, MID); m.receiveShadow = true; scene.add(m);
  }
  function laid(w: number, x: number, y: number, set: Surface, size: number, color: string) {
    const fit = Object.fromEntries(Object.entries(set).map(([k, t]) => { const c = t.clone(); c.repeat.set(w/size, (LEN + 80)/size); return [k, c]; }));
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, LEN + 80), std(color, {roughness:1, envMapIntensity:.5, ...fit}));
    m.rotation.x = -Math.PI/2; m.position.set(x, y, MID); m.receiveShadow = true; scene.add(m);
  }
  laid(12, 0, 0, surfaces.asphalt, 4, '#b9b4ad');
  for (const s of [-1, 1]) {
    laid(3.2, s*7.6, .14, surfaces.paver, 2, '#ffe2cc');
    put(B(.3, .16, LEN), M('#cdc6b8'), s*5.95, .07, MID);
    put(B(.14, .02, LEN), white, s*5.2, .012, MID);
    ground(70, s*44, -.02, tex(8, 8, g => { g.fillStyle = '#8b7763'; g.fillRect(0, 0, 8, 8); }));
  }
  for (let z = Z0; z > Z1; z -= 5) put(B(.16, .02, 2.6), M('#f2b705'), 0, .012, z);
  for (const s of STOPS) for (let i = -4; i <= 4; i++) put(B(.6, .02, 2.2), white, i*1.15, .014, s.z + 9);

  await step(46, 'Painting Vietnamese shop signs');
  /* signboards */
  function signboard(text: string, sub: string, color: string, w: number, h: number) {
    return new THREE.MeshStandardMaterial({roughness:.5, envMapIntensity:.3, map:tex(1024, Math.round(1024*h/w), (g, W, H) => {
      g.fillStyle = color; g.fillRect(0, 0, W, H); g.strokeStyle = '#fff4d6'; g.lineWidth = 10; g.strokeRect(16, 16, W - 32, H - 32);
      g.fillStyle = '#fff4d6'; g.textAlign = 'center'; g.textBaseline = 'middle';
      const size = H*(sub ? .42 : .55); g.font = `700 ${size}px ${font}`;
      const fit = (W - 80)/g.measureText(text).width; if (fit < 1) g.font = `700 ${size*fit}px ${font}`;
      g.fillText(text, W/2, H*(sub ? .4 : .52));
      if (sub) { g.font = `600 ${H*.2}px ${font}`; g.fillText(sub, W/2, H*.75); }
    })});
  }
  const SHOPS = [['PHỞ BÒ GIA TRUYỀN','#a4161a'],['TẠP HÓA CÔ BA','#1b6b45'],['SỬA XE · VÁ LỐP','#14508c'],['BÁNH MÌ THỊT','#b35c00'],['CƠM TẤM SƯỜN','#7a2e0e'],['PHOTOCOPY · IN ẤN','#2c4a7c'],['NHÀ THUỐC TÂY','#0b7a5b'],['TRÀ SỮA NHÀ LÀM','#8a3b73'],['HỦ TIẾU NAM VANG','#933d12'],['GIẶT ỦI LẤY LIỀN','#1f6f8b']].map(([t, c]) => signboard(t, '', c, 5, 1));
  const leafTex = tex(128, 128, g => {
    for (let i = 0; i < 46; i++) { const x = 64 + rnd(-46, 46), y = 64 + rnd(-46, 46); g.save(); g.translate(x, y); g.rotate(rnd(0, 6.283)); g.fillStyle = pick(['#ffffff','#e4e4e4','#c6c6c6']); g.beginPath(); g.ellipse(0, 0, 15, 7, 0, 0, 7); g.fill(); g.restore(); }
  });
  const leafMat = (c: string) => M(c, {map:leafTex, alphaTest:.5, side:THREE.DoubleSide, roughness:.85});
  const leafMats = ['#5c9a36','#76ab42','#4a8230'].map(leafMat);
  const leafGeo = new THREE.PlaneGeometry(1, 1);
  /* a clump of foliage is a cloud of small leaf cards */
  function clump(x: number, y: number, z: number, r: number, mat: THREE.Material) {
    for (let i = 0, n = r > .5 ? 22 : 7; i < n; i++) {
      const u = rnd(-1, 1), a = rnd(0, 6.283), q = Math.sqrt(1 - u*u)*r*rnd(.5, 1);
      dummy.position.set(x + Math.cos(a)*q, y + u*r*.7, z + Math.sin(a)*q); dummy.rotation.set(rnd(-1.4, 1.4), rnd(0, 6.283), rnd(0, 6.283)); dummy.scale.setScalar(r*(r > .5 ? .95 : 1.5)); dummy.updateMatrix(); stash(leafGeo, mat, dummy.matrix, z);
    }
  }

  /* one tube house. s is the side of the road, z its centre, w its frontage */
  function house(s: number, z: number, w: number, stop?: Stop) {
    const face = 9.2, floors = stop ? 3 : Math.floor(rnd(2, 5.9)), fh = 2.7, H = floors*fh + .5, depth = rnd(6, 9);
    const wall = pick(PLASTER), trim = rnd() > .5 ? white : M('#8a6a4f'), shutter = pick(SHUTTER), x = s*(face + depth/2);
    const out = (d: number) => s*(face - d);      // d units out toward the street
    put(B(depth, H, w - .12), wall, x, H/2, z);
    put(B(depth + .2, .22, w), trim, x, H + .11, z);
    // ground floor: open shop or rolling shutter
    if (stop || rnd() > .45) {
      put(B(.1, 2.3, w - .8), M('#3a2b20'), out(.02), 1.29, z);
      for (let i = 0; i < 3; i++) { put(B(.3, .06, w - 1.2), M('#7a5a3a'), out(.16), .7 + i*.55, z); for (let k = 0; k < w - 1.6; k += .34) put(C(.09, .09, rnd(.22, .4), 8), M(pick(['#d9480f','#2b8a3e','#f2b705','#1c7ed6','#e8e2d0','#c2255c'])), out(.2), .9 + i*.55, z - (w - 1.6)/2 + k); }
    } else put(B(.14, 2.4, w - .8), pick(ROLL), out(.04), 1.34, z);
    for (const e of [-1, 1]) put(B(.3, 2.6, .22), trim, out(.08), 1.45, z + e*(w/2 - .25));
    const sign = stop ? signboard(stop.sign, stop.sub, stop.color, w - .5, 1.15) : pick(SHOPS);
    put(B(.14, stop ? 1.15 : .8, w - .5), M('#2b2118'), out(.14), 3.02, z);
    put(new THREE.PlaneGeometry(w - .5, stop ? 1.15 : .8), sign, out(.22), 3.02, z, 0, -s*Math.PI/2);
    // awning
    const awn = stop ? M(stop.color) : M(pick(['#b02a2a','#1c5d99','#2d7a4b','#d9871b']));
    put(B(1.5, .07, w - .4), awn, out(.75), 2.32 , z, 0, 0, s*.22);
    for (let k = -w/2 + .35; k < w/2 - .2; k += .42) put(B(.04, .2, .28), k*10 % 2 > 1 ? white : awn, out(1.47), 2.04, z + k);
    // upper floors
    for (let f = 1; f < floors; f++) {
      const y = f*fh + .9, balcony = rnd() > .3 && !(stop && f === 1), nw = w > 5 ? 2 : 1;
      for (let i = 0; i < nw; i++) {
        const wz = z + (i - (nw - 1)/2)*(w/2.2), ww = Math.min(1.5, w/nw - 1);
        put(B(.12, 1.7, ww + .2), trim, out(.02), y + .55, wz); put(B(.08, 1.54, ww), glass, out(.08), y + .55, wz);
        put(B(.06, 1.54, .05), trim, out(.13), y + .55, wz);
        for (const e of [-1, 1]) { const open = rnd() > .5; put(B(.06, 1.56, ww/2), shutter, out(open ? .16 : .12), y + .55, wz + e*(open ? ww*.74 : ww*.25), 0, open ? e*s*.25 : 0); }
      }
      if (balcony) {
        put(B(1, .14, w - .3), trim, out(.5), y - .38, z);
        put(B(.06, .06, w - .3), metal, out(.97), y + .5, z);
        for (let k = -w/2 + .2; k <= w/2 - .2; k += .22) put(B(.035, .9, .035), metal, out(.97), y + .05, z + k);
        for (let p = 0; p < 3; p++) if (rnd() > .45) { const pz = z + rnd(-w/2 + .5, w/2 - .5); put(C(.16, .12, .24, 10), M('#a95a35'), out(.72), y - .18, pz); clump(out(.72), y + .14, pz, rnd(.2, .34), pick(leafMats)); if (rnd() > .6) clump(out(.82), y + .2, pz + .15, .12, leafMat('#ff4f8b')); }
      } else put(B(.2, .1, w - 1), trim, out(.08), y - .36, z);
      if (rnd() > .55) { const az = z + (rnd() > .5 ? 1 : -1)*(w/2 - .55); put(B(.34, .5, .8), white, out(.17), y + 1.35, az); put(C(.18, .18, .02, 16), metal, out(.35), y + 1.35, az, 0, 0, Math.PI/2); }
    }
    // roof: water tank or a tin lean-to
    if (rnd() > .5) { put(C(.55, .55, 1.3, 20), chrome, x, H + 1.05, z, Math.PI/2); for (const e of [-.35, .35]) put(B(.9, .5, .08), metal, x, H + .45, z + e); }
    else if (rnd() > .5) put(B(depth*.7, .06, w - .5), tin, x, H + 1.3, z, 0, 0, s*.1);
  }
  await step(58, 'Building the alley houses');
  const built = new Set<string>();
  for (const s of [-1, 1]) {
    let z = Z0;
    while (z > Z1) {
      const stop = STOPS.find(t => t.side === s && z > t.z - 2 && z - 10 < t.z + 2 && !built.has(t.id));
      if (stop && z - stop.z < 7.5) { if (z - stop.z > 4) { const w = z - (stop.z + 3.6); if (w > 1.5) house(s, z - w/2, w); z = stop.z + 3.6; } house(s, z - 3.6, 7.2, stop); built.add(stop.id); z -= 7.2; continue; }
      const w = rnd(3.8, 6); house(s, z - w/2, w); z -= w;
    }
  }

  await step(70, 'Planting trees, tangling the wires');
  /* trees, poles, wires */
  function tree(x: number, z: number, flame: boolean) {
    put(C(.13, .2, 3.4, 10), M('#6b4a30'), x, 1.8, z, 0, 0, rnd(-.05, .05));
    for (let i = 0; i < 3; i++) put(C(.05, .09, 1.5, 6), M('#6b4a30'), x + rnd(-.4, .4), 3.7, z + rnd(-.4, .4), rnd(-.6, .6), 0, rnd(-.6, .6));
    for (let i = 0; i < 9; i++) clump(x + rnd(-1.4, 1.4), rnd(3.9, 5.2), z + rnd(-1.4, 1.4), rnd(.7, 1.15), pick(leafMats));
    if (flame) for (let i = 0; i < 26; i++) clump(x + rnd(-2, 2), rnd(4.4, 5.9), z + rnd(-2, 2), rnd(.12, .26), leafMat('#ff4a1c'));
    put(B(.9, .18, .9), M('#8f8678'), x, .2, z);
  }
  for (let z = 20, i = 0; z > Z1; z -= 17, i++) { const s = i % 2 ? 1 : -1, near = STOPS.some(t => Math.abs(t.z - z) < 8); if (!near) tree(s*6.7, z, i % 3 === 0); }
  const wirePts: number[] = [];
  for (const s of [-1, 1]) {
    const tops: number[] = [];
    for (let spot = 30 + (s > 0 ? 11 : 0); spot > Z1; spot -= 24) {
      // step aside from the delivery stops, so no pole stands between the camera and a shopfront
      const stop = STOPS.find((t) => Math.abs(t.z - spot) < 7);
      const z = stop ? stop.z + (spot > stop.z ? 7 : -7) : spot;
      put(C(.13, .18, 8.4, 10), M('#9b948a'), s*6.25, 4.2, z); put(B(1.3, .12, .12), metal, s*6.25, 7.9, z); put(B(.9, .1, .1), metal, s*6.25, 7.3, z);
      put(B(.3, .55, .35), M('#c9c4b8'), s*6.05, 5.6, z); put(new THREE.TorusGeometry(.35, .03, 6, 24), rubber, s*6.1, 6.4, z, 0, Math.PI/2);
      tops.push(z);
    }
    for (let i = 0; i < tops.length - 1; i++) for (let k = 0; k < 9; k++) {
      const y0 = 7 + rnd(-.9, 1), y1 = 7 + rnd(-.9, 1), x0 = s*(6.25 + rnd(-.5, .5)), x1 = s*(6.25 + rnd(-.5, .5)), sag = rnd(.25, 1.1);
      for (let j = 0; j < 12; j++) for (const t of [j/12, (j + 1)/12]) wirePts.push(x0 + (x1 - x0)*t, y0 + (y1 - y0)*t - Math.sin(t*Math.PI)*sag, tops[i] + (tops[i+1] - tops[i])*t);
    }
  }
  { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(wirePts, 3)); scene.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({color:0x17130f}))); }

  await step(80, 'Opening the cà phê stalls');
  /* street life: parked bikes, stools, carts, people */
  function sitter(x: number, z: number, ry: number, shirt: string, hat?: boolean) {
    const g = new THREE.Group(), sh = M(shirt), pa = M('#3a3f4a');
    mesh(g, C(.2, .25, .08, 4), M('#d6332b'), 0, .42, 0, 0, Math.PI/4); for (const a of [-.14, .14]) for (const b of [-.14, .14]) mesh(g, B(.05, .4, .05), M('#d6332b'), a, .22, b);
    limb(g, V(0, .58, 0), V(0, .98, -.03), .15, sh);
    for (const s of [-1, 1]) { limb(g, V(s*.1, .54, 0), V(s*.16, .58, -.4), .08, pa); limb(g, V(s*.16, .58, -.4), V(s*.16, .08, -.44), .062, pa); limb(g, V(s*.2, .98, -.02), V(s*.26, .74, -.2), .055, sh); limb(g, V(s*.26, .74, -.2), V(s*.12, .76, -.44), .042, M('#d9a37c')); }
    head(g, V(0, 1.27, -.04), {hat});
    g.position.set(x, .14, z); g.rotation.y = ry; g.updateMatrixWorld(true);
    g.traverse((o) => { if (o instanceof THREE.Mesh) stash(o.geometry, o.material as THREE.Material, o.matrixWorld, z); });
  }
  function cafe(x: number, z: number) {
    put(C(.34, .34, .05, 20), M('#c9ced3', {metalness:.7, roughness:.3}), x, .72, z); put(C(.04, .04, .6, 8), metal, x, .42, z);
    for (const d of [-.1, .12]) { put(C(.045, .035, .15, 12), M('#6b3a1f', {roughness:.15}), x + d, .83, z + d*.6); put(C(.05, .05, .02, 12), chrome, x + d, .91, z + d*.6); }
    sitter(x, z + .7, 0, pick(['#e8e4da','#3d6e8c','#a3543f'])); sitter(x, z - .7, Math.PI, pick(['#5a7a4a','#d9871b','#444b57']), rnd() > .5);
  }
  function cart(x: number, z: number, s: number) {
    put(B(.9, .7, 1.7), M('#c92a2a'), x, .8, z); put(B(.86, .5, 1.62), M('#cfe8f0', {transparent:true, opacity:.35, roughness:.05}), x, 1.4, z); put(B(.94, .06, 1.74), chrome, x, 1.68, z);
    for (let i = 0; i < 12; i++) put(new THREE.CapsuleGeometry(.07, .3, 4, 8), M('#d99a45'), x + rnd(-.25, .25), 1.24 + rnd(0, .16), z + rnd(-.6, .6), 0, 0, Math.PI/2);
    for (const e of [-.6, .6]) put(new THREE.TorusGeometry(.28, .05, 8, 20), rubber, x - s*.48, .42, z + e, 0, Math.PI/2);
    put(C(.03, .03, 1.7, 8), metal, x, 2.3, z); put(new THREE.ConeGeometry(1.35, .45, 10, 1, true), M('#2b7a9e', {side:THREE.DoubleSide}), x, 3.2, z);
    put(new THREE.PlaneGeometry(1.6, .34), signboard('BÁNH MÌ', '', '#a4161a', 1.6, .34), x - s*.47, .86, z, 0, -s*Math.PI/2);
    sitter(x + s*.2, z + 1.5, s*Math.PI/2, '#6d597a', true);
  }
  for (const t of STOPS) {
    if (t.id === 'about') { cafe(t.side*7.9, t.z + 2); cafe(t.side*7.9, t.z - 2.2); }
    else { parked(t.side*7.7, t.z + 2.4, t.side*1.25, pick(PAINTS)); sitter(t.side*8.3, t.z - 2.6, t.side*Math.PI/2, pick(['#e8e4da','#2f7d5b','#a3543f'])); }
  }
  for (let z = 8; z > Z1; z -= 11) {
    const s = rnd() > .5 ? 1 : -1; if (STOPS.some(t => Math.abs(t.z - z) < 6)) continue;
    const r = rnd();
    if (r < .5) for (let i = 0; i < 3; i++) parked(s*7.6, z - i*.85, s*1.3 + rnd(-.15, .15), pick(PAINTS));
    else if (r < .75) cafe(s*7.8, z); else cart(s*7.3, z, s);
  }
  /* far skyline at the end of the road */
  const towerMat = new THREE.MeshBasicMaterial({color:0x8f8aa8, fog:false});
  for (let i = 0; i < 46; i++) { const w = rnd(8, 18), h = rnd(14, 52), m = new THREE.Mesh(B(w, h, 4), towerMat); m.position.set(rnd(-220, 220), h/2, Z1 - rnd(90, 150)); scene.add(m); }
  for (let i = 0; i < 7; i++) { const h = 26 + i*9, m = new THREE.Mesh(B(15 - i*1.7, h, 4), towerMat); m.position.set(16 + (i % 2 ? 1.4 : -1.4)*(7 - i)*.6, h/2, Z1 - 80 - i); scene.add(m); }
  flush();

}
