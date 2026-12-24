import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

export type Std = THREE.MeshStandardMaterialParameters;

/** Everything shared while building one scene: seeded randomness, materials, and static geometry merged per material. */
export function createKit(scene: THREE.Scene) {
  let seed = 7;
  const rnd = (a = 0, b = 1) => { seed = (seed * 16807) % 2147483647; return a + (seed / 2147483647) * (b - a); };
  const pick = <T>(a: T[]): T => a[Math.floor(rnd() * a.length)];

  function tex(w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, repeat?: [number, number]) {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")!, w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); }
    return t;
  }
  const speckle = (g: CanvasRenderingContext2D, w: number, h: number, n: number, colors: string[], size: number) => {
    for (let i = 0; i < n; i++) { g.fillStyle = pick(colors); g.fillRect(rnd(0, w), rnd(0, h), rnd(1, size), rnd(1, size)); }
  };
  const std = (color: THREE.ColorRepresentation, o: Std = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.75, envMapIntensity: 0.55, ...o });
  const cache: Record<string, THREE.MeshStandardMaterial> = {};
  const M = (color: string, o?: Std) => (cache[color + JSON.stringify(o ?? "")] ||= std(color, o));

  const bins = new Map<string, { mat: THREE.Material; list: THREE.BufferGeometry[] }>(), dummy = new THREE.Object3D();
  function stash(geo: THREE.BufferGeometry, mat: THREE.Material, matrix: THREE.Matrix4, z: number) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone(); g.applyMatrix4(matrix);
    const { tile, turn } = mat.userData;
    if (tile) {
      // map photographs by world size, so bricks and ridges keep their scale on any wall
      const P = g.attributes.position, N = g.attributes.normal, uv = g.attributes.uv;
      for (let i = 0; i < P.count; i++) {
        const ax = Math.abs(N.getX(i)), ay = Math.abs(N.getY(i));
        const u = (ax > 0.7 ? P.getZ(i) : P.getX(i)) / tile, v = (ay > 0.7 ? P.getZ(i) : P.getY(i)) / tile;
        uv.setXY(i, turn ? v : u, turn ? u : v);
      }
    }
    const key = mat.uuid + ":" + Math.floor(z / 90);
    if (!bins.has(key)) bins.set(key, { mat, list: [] });
    bins.get(key)!.list.push(g);
  }
  function put(geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0) {
    dummy.position.set(x, y, z); dummy.rotation.set(rx, ry, rz); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
    stash(geo, mat, dummy.matrix, z);
  }
  /** Turn everything stashed so far into a few large meshes. */
  function flush() {
    for (const { mat, list } of bins.values()) {
      const m = new THREE.Mesh(mergeGeometries(list), mat); m.castShadow = m.receiveShadow = true; scene.add(m);
      list.forEach((g) => g.dispose());
    }
    bins.clear();
  }
  const boxes: Record<string, THREE.BufferGeometry> = {};
  const B = (w: number, h: number, d: number) => (boxes[`${w},${h},${d}`] ||= new THREE.BoxGeometry(w, h, d));
  const C = (a: number, b: number, h: number, s = 12) => (boxes[`c${a},${b},${h},${s}`] ||= new THREE.CylinderGeometry(a, b, h, s));

  const metal = M("#43474d", { roughness: 0.35, metalness: 0.8, envMapIntensity: 1 });
  const chrome = M("#d5d8dc", { roughness: 0.18, metalness: 1, envMapIntensity: 1.3 });
  const rubber = M("#151515", { roughness: 0.95 });
  const white = M("#f4efe6");

  return { scene, rnd, pick, tex, speckle, std, M, put, stash, flush, dummy, B, C, metal, chrome, rubber, white };
}

export type Kit = ReturnType<typeof createKit>;
