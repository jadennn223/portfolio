import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { V, type Kit } from "./kit";

const UP = V(0, 1, 0);
export function mesh(parent: THREE.Object3D, geo: THREE.BufferGeometry, mat: THREE.Material, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.castShadow = o.receiveShadow = true; parent.add(o); return o;
}
/* a rounded limb between two joints */
export function limb(parent: THREE.Object3D, a: THREE.Vector3, b: THREE.Vector3, r: number, mat: THREE.Material) {
  const d = b.clone().sub(a), o = mesh(parent, new THREE.CapsuleGeometry(r, d.length(), 6, 12), mat);
  o.position.copy(a).addScaledVector(d, .5); o.quaternion.setFromUnitVectors(UP, d.normalize()); return o;
}
/* side profile, extruded across the bike with soft edges. points are [forward, height] */
function shell(parent: THREE.Object3D, pts: [number, number][], width: number, mat: THREE.Material) {
  const s = new THREE.Shape(); s.moveTo(...pts[0]); s.splineThru(pts.slice(1).map(p => new THREE.Vector2(...p))); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, {depth:width, bevelEnabled:true, bevelSize:.035, bevelThickness:.05, bevelSegments:3, curveSegments:8});
  geo.translate(0, 0, -width/2); geo.rotateY(Math.PI/2); return mesh(parent, geo, mat);
}
/* merge a model's fixed parts so each vehicle costs only a few draw calls */
export function bake(model: THREE.Group) {
  const spins: THREE.Object3D[] = model.userData.wheels || []; model.updateMatrixWorld(true);
  const by = new Map<THREE.Material, THREE.BufferGeometry[]>(), gone: THREE.Mesh[] = [];
  model.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return;
    for (let p = o.parent; p && p !== model; p = p.parent) if (spins.includes(p)) return;
    const g = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(o.matrixWorld);
    if (!by.has(o.material)) by.set(o.material, []);
    by.get(o.material)!.push(g); gone.push(o);
  });
  gone.forEach(o => o.removeFromParent());
  by.forEach((list, mat) => mesh(model, mergeGeometries(list), mat));
  return model;
}

/** Scooters, riders and heads, built from primitives with one scene's materials. */
export function createVehicles(kit: Kit, font: string) {
  const { M, std, tex, B, C, metal, chrome, rubber, white } = kit;

  const tireGeo = new THREE.TorusGeometry(.27, .075, 14, 32), rimGeo = new THREE.TorusGeometry(.2, .022, 8, 32);
  function wheel() {
    const g = new THREE.Group(), spin = new THREE.Group(); g.add(spin); spin.rotation.order = 'XYZ';
    mesh(spin, tireGeo, rubber, 0, 0, 0, 0, Math.PI/2); mesh(spin, rimGeo, chrome, 0, 0, 0, 0, Math.PI/2);
    for (let i = 0; i < 6; i++) mesh(spin, B(.02, .4, .025), chrome, 0, 0, 0, i*Math.PI/6);
    mesh(spin, C(.065, .065, .14), metal, 0, 0, 0, 0, 0, Math.PI/2);
    g.userData.spin = spin; return g;
  }
  function makeBike(paint: string, electric?: boolean) {
    const g = new THREE.Group(), body = std(paint, {roughness:.25, metalness:.35, envMapIntensity:1});
    const front = wheel(), back = wheel(); front.position.set(0, .34, -.74); back.position.set(0, .34, .66); g.add(front, back);
    shell(g, [[-.98,.5],[-.6,.42],[-.2,.46],[-.12,.66],[-.5,.78],[-.95,.86],[-1.05,.66]], .3, body);          // rear body
    shell(g, [[.34,.34],[.5,.5],[.66,.98],[.56,1.04],[.42,.76],[.24,.46]], .34, body);                        // leg shield
    shell(g, [[-.2,.3],[.36,.3],[.36,.42],[-.2,.44]], .28, metal);                                           // floor and engine
    mesh(g, new RoundedBoxGeometry(.26, .24, .34, 3, .07), metal, 0, .3, .05);
    mesh(g, new RoundedBoxGeometry(.28, .13, .78, 4, .06), rubber, 0, .87, .36, .03);                       // seat
    mesh(g, new RoundedBoxGeometry(.2, .12, .34, 3, .05), body, 0, .74, -.74, .12);                        // front mudguard
    for (const s of [-.1, .1]) limb(g, V(s, .34, -.74), V(s*.8, 1.02, -.54), .028, chrome);
    mesh(g, new RoundedBoxGeometry(.3, .2, .26, 4, .09), body, 0, 1.08, -.53);                             // headset
    mesh(g, new THREE.CircleGeometry(.075, 20), M('#fff3c4', {emissive:'#ffdf8a', emissiveIntensity:.9}), 0, 1.08, -.664, 0, Math.PI);
    limb(g, V(-.34, 1.14, -.48), V(.34, 1.14, -.48), .022, metal);
    for (const s of [-1, 1]) { limb(g, V(s*.27, 1.14, -.48), V(s*.36, 1.14, -.46), .033, rubber); limb(g, V(s*.2, 1.15, -.5), V(s*.34, 1.36, -.52), .009, chrome); mesh(g, new THREE.SphereGeometry(.055, 12, 8), metal, s*.34, 1.38, -.52).scale.set(1.3, .8, .4); }
    if (!electric) limb(g, V(.17, .34, .2), V(.19, .4, .9), .055, chrome);                                                 // exhaust
    mesh(g, B(.2, .07, .05), M('#c92a2a', {emissive:'#c92a2a', emissiveIntensity:.5}), 0, .76, 1.08);
    mesh(g, B(.2, .1, .02), white, 0, .62, 1.07);
    g.userData.wheels = [front.userData.spin, back.userData.spin];
    return g;
  }
  function head(parent: THREE.Object3D, at: THREE.Vector3, { helmet, skin = M('#d9a37c'), mask, hat, hair = M('#1b120d') }: { helmet?: THREE.Material; skin?: THREE.Material; mask?: THREE.Material; hat?: boolean; hair?: THREE.Material }) {
    mesh(parent, new THREE.SphereGeometry(.135, 24, 18), skin, at.x, at.y, at.z).scale.set(.95, 1.08, 1);
    for (const s of [-.048, .048]) mesh(parent, new THREE.SphereGeometry(.014, 8, 8), rubber, at.x + s, at.y + .02, at.z - .128);
    limb(parent, V(at.x - .045, at.y + .06, at.z - .126), V(at.x - .012, at.y + .065, at.z - .134), .006, hair);
    limb(parent, V(at.x + .012, at.y + .065, at.z - .134), V(at.x + .045, at.y + .06, at.z - .126), .006, hair);
    if (mask) mesh(parent, new THREE.SphereGeometry(.14, 20, 12, Math.PI*1.2, Math.PI*.6, Math.PI*.55, Math.PI*.27), mask, at.x, at.y, at.z);
    if (helmet) {
      mesh(parent, new THREE.SphereGeometry(.17, 28, 16, 0, Math.PI*2, 0, Math.PI*.55), helmet, at.x, at.y + .035, at.z + .012);
      mesh(parent, new THREE.TorusGeometry(.163, .016, 8, 32), rubber, at.x, at.y + .012, at.z + .012, Math.PI/2);
      mesh(parent, B(.16, .014, .07), rubber, at.x, at.y + .075, at.z - .17, .25);
      for (const s of [-1, 1]) limb(parent, V(at.x + s*.14, at.y + .01, at.z), V(at.x, at.y - .14, at.z - .05), .008, rubber);
    } else {
      mesh(parent, new THREE.SphereGeometry(.145, 24, 14, 0, Math.PI*2, 0, Math.PI*.5), hair, at.x, at.y + .02, at.z + .015);
      if (hat) mesh(parent, new THREE.ConeGeometry(.3, .17, 32), M('#e8d3a0'), at.x, at.y + .18, at.z);
    }
  }
  function rider(parent: THREE.Object3D, { shirt, pants = '#2c3f5c', helmet, box }: { shirt: string; pants?: string; helmet: string; box?: string }) {
    const sh = M(shirt, {roughness:.85}), pa = M(pants, {roughness:.9}), skin = M('#d9a37c'), shoe = M('#3a2b22');
    const hip = V(0, 1.02, .28), neck = V(0, 1.55, .08);
    limb(parent, hip, V(0, 1.4, .14), .155, sh); limb(parent, V(-.11, 1.45, .11), V(.11, 1.45, .11), .12, sh);
    limb(parent, V(-.1, 1, .28), V(.1, 1, .28), .12, pa);
    for (const s of [-1, 1]) {
      const knee = V(s*.17, .92, -.14), foot = V(s*.14, .46, -.24);
      limb(parent, V(s*.1, 1, .26), knee, .085, pa); limb(parent, knee, foot, .065, pa); limb(parent, V(s*.14, .43, -.2), V(s*.14, .42, -.36), .052, shoe);
      const shoulder = V(s*.21, 1.46, .1), elbow = V(s*.31, 1.22, -.1), hand = V(s*.29, 1.15, -.46);
      limb(parent, shoulder, elbow, .065, sh); limb(parent, elbow, hand, .048, sh); mesh(parent, new THREE.SphereGeometry(.052, 12, 10), skin, hand.x, hand.y, hand.z);
    }
    limb(parent, neck, V(0, 1.62, .05), .05, skin);
    head(parent, V(0, 1.74, .03), {helmet:M(helmet, {roughness:.2, metalness:.2, envMapIntensity:1}), mask:M('#38506b')});
    if (box) {
      const label = std('#fff', {map:tex(256, 256, g => { g.fillStyle = box; g.fillRect(0, 0, 256, 256); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = `700 68px ${font}`; g.fillText('DUY', 128, 112); g.font = `700 36px ${font}`; g.fillText('EXPRESS', 128, 160); g.fillRect(40, 182, 176, 8); }), roughness:.7});
      mesh(parent, B(.5, .42, .44), label, 0, 1.16, .93);
      mesh(parent, B(.52, .05, .46), rubber, 0, 1.39, .93); mesh(parent, B(.4, .04, .42), metal, 0, .93, .92);
    }
  }

  return { makeBike, rider, head };
}
