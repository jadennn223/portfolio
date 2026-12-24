import * as THREE from "three";
import { STOPS, type Stop } from "../content";
import { SKINS } from "../skins";
import { loadEnvironment, loadSurfaces } from "./assets";
import { buildCity, PAINTS } from "./city";
import { autoDrive, freeDrive, STREET } from "./drive";
import { createKit, V } from "./kit";
import { createSound } from "./sound";
import { bake, createVehicles, mesh } from "./vehicles";

export type WorldOptions = {
  /** element the canvas is put into */
  host: HTMLElement;
  font: string;
  skin: number;
  /** size of the panel that covers part of the screen */
  panel: () => { width: number; height: number };
  onProgress: (percent: number, label: string) => void;
  /** again: ridden past by hand, on a stop that was already delivered */
  onArrive: (id: string, again: boolean) => void;
  /** the visitor grabbed the controls during an automatic ride */
  onTakeOver: () => void;
  signal: AbortSignal;
};

export type World = Awaited<ReturnType<typeof createWorld>>;

export const isPhone = () => window.innerWidth <= 760;

/** Draw each rider once, off screen, to use as its portrait in the picker. */
function portraits(font: string) {
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  r.setSize(220, 220, false);
  r.toneMapping = THREE.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.25;
  const studio = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, 0.1, 20), key = new THREE.DirectionalLight(0xffffff, 2.4);
  key.position.set(-3, 4, -2);
  studio.add(key, new THREE.HemisphereLight(0xffffff, 0x8890a0, 1.8));
  cam.position.set(-4, 2.1, -2.7);
  cam.lookAt(0, 1, 0.08);
  const { makeBike, rider } = createVehicles(createKit(studio), font);
  const faces = SKINS.map((k) => {
    const m = makeBike(k.paint, k.electric);
    rider(m, { shirt: k.color, helmet: k.helmet, box: k.color });
    studio.add(m);
    r.render(studio, cam);
    studio.remove(m);
    return r.domElement.toDataURL();
  });
  r.dispose();
  r.forceContextLoss();
  return faces;
}

function disposeScene(scene: THREE.Scene) {
  scene.traverse((o) => {
    if (!(o instanceof THREE.Mesh || o instanceof THREE.LineSegments || o instanceof THREE.Sprite)) return;
    o.geometry.dispose();
    for (const m of [o.material].flat()) {
      for (const value of Object.values(m)) if (value instanceof THREE.Texture) value.dispose();
      m.dispose();
    }
  });
  scene.environment?.dispose();
}

/** Builds the street and runs it. Throws if the browser has no WebGL. Rejects with AbortError if aborted while building. */
export async function createWorld(o: WorldOptions) {
  const { host, font, signal } = o;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lite = matchMedia("(pointer: coarse)").matches;

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  const scene = new THREE.Scene();
  const sound = createSound();
  const listeners = new AbortController();
  const dispose = () => {
    listeners.abort();
    renderer.setAnimationLoop(null);
    disposeScene(scene);
    renderer.dispose();
    renderer.domElement.remove();
    sound.dispose();
  };

  const step = async (percent: number, label: string) => {
    o.onProgress(percent, label);
    await new Promise((r) => setTimeout(r, 60));
    if (signal.aborted) {
      dispose();
      throw new DOMException("aborted", "AbortError");
    }
  };

  await step(8, "Starting the engine");
  renderer.setPixelRatio(Math.min(devicePixelRatio, lite ? 1.6 : 1.75));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  host.prepend(renderer.domElement);

  await step(10, "Downloading street photos");
  const surfaces = await loadSurfaces((n) => o.onProgress(10 + n * 2, "Downloading street photos"));
  scene.environment = await loadEnvironment(renderer);
  await Promise.all([600, 700].map((w) => document.fonts.load(`${w} 40px ${font}`, "PHỞ Đặng"))).catch(() => {});

  /* ---------- light and sky ---------- */
  scene.fog = new THREE.Fog(0xeef3f8, 65, 230);
  const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 900);
  const sun = new THREE.DirectionalLight(0xfff0da, 2.5);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(lite ? 1024 : 2048);
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -28, right: 28, top: 28, bottom: -28, near: 1, far: 120 });
  const fill = new THREE.DirectionalLight(0xeef4ff, 0.9);
  fill.position.set(30, 14, 10);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xb9a794, 0.95), sun, sun.target, fill);
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(600, 32, 16),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, fog: false, depthWrite: false,
      vertexShader: "varying vec3 p; void main(){p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: "varying vec3 p; void main(){float h=clamp(normalize(p).y,0.,1.); vec3 c=mix(vec3(.95,.96,.97),vec3(.88,.93,.98),smoothstep(0.,.12,h)); c=mix(c,vec3(.50,.71,.93),smoothstep(.1,.6,h)); float s=pow(max(dot(normalize(p),normalize(vec3(-.35,.14,-1.))),0.),220.); gl_FragColor=vec4(c+vec3(1.,.8,.45)*s,1.);}",
    }),
  );
  scene.add(sky);

  /* ---------- street ---------- */
  const kit = createKit(scene);
  const vehicles = createVehicles(kit, font);
  const { rnd, pick, tex } = kit;
  const { makeBike, rider } = vehicles;
  await buildCity(kit, vehicles, surfaces, font, step);

  /* ---------- delivery markers ---------- */
  const beacons = STOPS.map((s, i) => {
    const g = new THREE.Group();
    g.position.set(s.side * 5.2, 0, s.z);
    scene.add(g);
    const ring = mesh(g, new THREE.TorusGeometry(1.35, 0.07, 10, 48), new THREE.MeshBasicMaterial({ color: s.color }), 0, 0.08, 0, Math.PI / 2);
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(1.3, 1.3, 3.2, 32, 1, true),
      new THREE.MeshBasicMaterial({ color: s.color, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }),
    );
    beam.position.y = 1.6;
    const pin = new THREE.Sprite(new THREE.SpriteMaterial({
      fog: false,
      map: tex(512, 160, (c) => {
        c.fillStyle = s.color;
        c.beginPath(); c.roundRect(4, 4, 504, 116, 58); c.fill();
        c.beginPath(); c.moveTo(226, 118); c.lineTo(256, 156); c.lineTo(286, 118); c.fill();
        c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `700 50px ${font}`;
        c.fillText(`${i + 1}. ${s.short}`, 256, 64, 470);
      }),
    }));
    pin.scale.set(3.4, 1.06, 1);
    pin.position.y = 4.3;
    g.add(beam, pin);
    return { g, ring, beam, pin };
  });

  await step(90, "Strapping the box on the bike");
  /* ---------- our shipper and the traffic ---------- */
  const player = new THREE.Group(), lean = new THREE.Group();
  scene.add(player);
  player.add(lean);
  let bike: THREE.Group | undefined;
  function dress(i: number) {
    const k = SKINS[i];
    if (bike) {
      lean.remove(bike);
      bike.traverse((m) => { if (m instanceof THREE.Mesh) m.geometry.dispose(); });
    }
    bike = makeBike(k.paint, k.electric);
    rider(bike, { shirt: k.color, helmet: k.helmet, box: k.color });
    lean.add(bake(bike));
    sound.setElectric(!!k.electric);
  }
  dress(o.skin);

  const traffic = Array.from({ length: lite ? 5 : 9 }, (_, i) => {
    const t = makeBike(pick(PAINTS));
    rider(t, { shirt: pick(["#3d6e8c", "#e8e4da", "#7a4b8c", "#44535f", "#a3543f", "#2f7d5b"]), pants: "#2b2b30", helmet: pick(["#1d3e8a", "#c92a2a", "#222", "#e0b000", "#d5d8dc"]) });
    bake(t);
    const dir = i % 2 ? 1 : -1;
    t.position.set(-dir * rnd(1.4, 3.4), 0, -i * (lite ? 62 : 36) - 20);
    t.rotation.y = dir > 0 ? Math.PI : 0;
    scene.add(t);
    return { t, dir, speed: rnd(4, 7.5) };
  });

  /* ---------- driving ---------- */
  const p = { x: 2.6, z: 6, yaw: 0, v: 0 };
  const keys = new Set<string>(), joy = { x: 0, y: 0 };
  let goal: Stop | null = null, openId: string | null = null, seen: string | null = null;
  let manual = false, orbit = 0, snap = false, drag: [number, number] | null = null;

  const delivered = new Set<string>();
  function arrive(s: Stop, again = false) {
    goal = null;
    seen = openId = s.id;
    if (!again) p.v = 0;
    delivered.add(s.id);
    o.onArrive(s.id, again);
  }
  function teleport() {
    if (!goal) return;
    p.x = goal.side * 4.2;
    p.z = goal.z;
    p.yaw = 0;
    snap = true;
    arrive(goal);
  }
  function ride(id: string) {
    goal = STOPS.find((s) => s.id === id) ?? null;
    openId = seen = null;
    orbit = 0;
    if (calm) teleport();
  }
  function takeOver() {
    if (!goal) return;
    goal = null;
    o.onTakeOver();
  }

  const on = { signal: listeners.signal };
  const KEY: Record<string, string> = { arrowup: "w", arrowdown: "s", arrowleft: "a", arrowright: "d", w: "w", a: "a", s: "s", d: "d" };
  addEventListener("keydown", (e) => {
    // leave the keyboard to the panel while someone is reading or tabbing through it
    if (e.ctrlKey || e.metaKey || e.altKey || (e.target instanceof Element && e.target.closest("#sheet, #wardrobe"))) return;
    const k = e.key.toLowerCase();
    if (k === "h") return sound.horn();
    if (!KEY[k]) return;
    e.preventDefault();
    keys.add(KEY[k]);
    takeOver();
  }, on);
  addEventListener("keyup", (e) => keys.delete(KEY[e.key.toLowerCase()]), on);
  addEventListener("blur", () => keys.clear(), on);
  const canvas = renderer.domElement;
  canvas.addEventListener("pointerdown", (e) => { drag = [e.clientX, orbit]; canvas.setPointerCapture(e.pointerId); }, on);
  canvas.addEventListener("pointermove", (e) => { if (drag) orbit = drag[1] - (e.clientX - drag[0]) / 180; }, on);
  canvas.addEventListener("pointerup", () => (drag = null), on);
  canvas.addEventListener("pointercancel", () => (drag = null), on);

  function drive(dt: number) {
    const { clamp } = THREE.MathUtils;
    let tilt: number;
    if (goal) {
      const r = autoDrive(p, goal, dt);
      tilt = r.lean;
      if (r.arrived) arrive(goal);
    } else {
      const gas = clamp(Number(keys.has("w")) - Number(keys.has("s")) + joy.y, -1, 1);
      const steer = clamp(Number(keys.has("a")) - Number(keys.has("d")) + joy.x, -1, 1);
      tilt = freeDrive(p, gas, steer, dt).lean;
      // riding up to a marker opens its file
      const near = STOPS.find((s) => Math.hypot(p.x - s.side * 5.2, p.z - s.z) < 2.6);
      if (near && near.id !== seen) arrive(near, delivered.has(near.id));
      if (!near) seen = null;
    }
    player.position.set(p.x, Math.abs(p.x) > 6 ? 0.14 : 0, p.z);
    player.rotation.y = p.yaw;
    lean.rotation.z += (tilt * Math.min(1, Math.abs(p.v) / 9) * 0.32 - lean.rotation.z) * Math.min(1, dt * 6);
    for (const w of bike!.userData.wheels as THREE.Object3D[]) w.rotation.x -= (p.v * dt) / 0.34;
  }

  /* ---------- camera and loop ---------- */
  const camPos = V(), camLook = V(), look = V(0, 1, 0);
  const resize = () => {
    renderer.setSize(innerWidth, innerHeight);
    camera.aspect = innerWidth / innerHeight;
    // an upright screen sees very little sideways, so open the lens to keep shopfronts whole
    camera.fov = camera.aspect < 1 ? 68 : 52;
    camera.updateProjectionMatrix();
  };
  addEventListener("resize", resize, on);
  resize();
  const clock = new THREE.Clock();
  let first = true, shift = 0, lift = 0, started = false, intro = calm ? 1 : 0;

  function frame() {
    const dt = Math.min(clock.getDelta(), 1 / 20), t = clock.elapsedTime;
    drive(dt);
    for (const car of traffic) {
      const ahead = (p.z - car.t.position.z) * car.dir, blocked = ahead > 0 && ahead < 10 && Math.abs(p.x - car.t.position.x) < 1.4;
      if (!blocked) car.t.position.z += car.dir * car.speed * dt;
      if (car.t.position.z > STREET.z0) car.t.position.z = STREET.z1 + 10;
      if (car.t.position.z < STREET.z1 + 8) car.t.position.z = STREET.z0 - 2;
      car.t.visible = camera.position.distanceTo(car.t.position) > 4.5;
      for (const w of car.t.userData.wheels as THREE.Object3D[]) w.rotation.x -= ((blocked ? 0 : car.speed) * dt) / 0.34;
    }
    beacons.forEach((b, i) => {
      b.pin.visible = b.beam.visible = openId !== STOPS[i].id;
      const near = THREE.MathUtils.clamp(camera.position.distanceTo(b.g.position) / 20, 0.38, 1);
      b.pin.scale.set(3.4 * near, 1.06 * near, 1);
      b.pin.position.y = 4.3 + (calm ? 0 : Math.sin(t * 2 + i) * 0.18);
      b.ring.scale.setScalar(1 + (calm ? 0 : Math.sin(t * 3) * 0.06));
    });

    const small = isPhone(), open = !goal && !manual ? STOPS.find((s) => s.id === openId) : undefined;
    if (open) {
      // step round to the side so the shipper and the shopfront are both in view
      const a = orbit * 0.5;
      camPos.set(p.x - open.side * (small ? 13 : 9.5) * Math.cos(a), small ? 4.6 : 3.6, p.z + (small ? 2.5 : 6.5) + Math.sin(a) * 8);
      camLook.set(p.x + open.side * 2.2, 1.9, p.z - (small ? 0 : open.side * 0.5));
    } else {
      const yaw = p.yaw + orbit, d = small ? 5.8 : 6.2;
      camPos.set(p.x + Math.sin(yaw) * d, small ? 3.4 : 3.6, p.z + Math.cos(yaw) * d);
      camLook.set(p.x - Math.sin(p.yaw) * 4, small ? 1.2 : 1.5, p.z - Math.cos(p.yaw) * 4);
      if (!drag && Math.abs(p.v) > 1) orbit *= Math.exp(-dt * 1.5);
    }
    // keep the subject in the part of the screen the panel does not cover
    const panel = o.panel();
    const wantX = small || !panel.width ? 0 : panel.width / 2 + 7;
    const wantY = small ? Math.max(0, Math.min(panel.height, innerHeight * 0.58) + (open ? -16 : 80)) / 2 : 0;
    const ease = first ? 1 : 1 - Math.exp(-dt * 4);
    shift += (wantX - shift) * ease;
    lift += (wantY - lift) * ease;
    camera.setViewOffset(innerWidth, innerHeight, shift, lift, innerWidth, innerHeight);
    camPos.x = THREE.MathUtils.clamp(camPos.x, -8.6, 8.6);
    // opening shot: come down from above the rooftops
    if (started && intro < 1) intro = Math.min(1, intro + dt / 2.6);
    const e = 1 - (1 - intro) ** 3;
    camPos.y += (1 - e) * 24;
    camPos.z += (1 - e) * 26;
    camPos.x *= e;
    const k = first || snap || intro < 1 ? 1 : 1 - Math.exp(-dt * (goal ? 6 : 4));
    snap = false;
    camera.position.lerp(camPos, k);
    look.lerp(camLook, k);
    camera.lookAt(look);
    sun.position.set(p.x - 26, 30, p.z + 12);
    sun.target.position.set(p.x, 0, p.z - 8);
    sky.position.copy(camera.position);
    sound.setSpeed(p.v);
    renderer.render(scene, camera);
    first = false;
  }

  await step(96, "Warming up the street");
  await renderer.compileAsync(scene, camera);
  if (signal.aborted) {
    dispose();
    throw new DOMException("aborted", "AbortError");
  }
  const faces = portraits(font);
  frame();
  o.onProgress(100, "Ready");
  started = true;
  renderer.setAnimationLoop(frame);

  return {
    faces,
    ride,
    teleport,
    dress,
    horn: sound.horn,
    setSound: sound.setOn,
    setManual(next: boolean) {
      manual = next;
      joy.x = joy.y = 0;
      if (next) orbit = 0;
    },
    /** one-thumb stick: x steers, y is throttle, both -1 to 1 */
    steer(x: number, y: number) {
      if (x || y) takeOver();
      joy.x = x;
      joy.y = y;
    },
    dispose,
  };
}
