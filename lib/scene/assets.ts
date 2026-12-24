import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RGBELoader } from "three/addons/loaders/RGBELoader.js";

/* Photographed surfaces and street light from Poly Haven (CC0). A file that fails to load is simply left out. */
export type Surface = Partial<Record<"map" | "normalMap" | "roughnessMap", THREE.Texture>>;
export type Surfaces = Record<"asphalt" | "paver" | "plaster" | "iron", Surface>;

const SETS = { asphalt: "asphalt_02", paver: "concrete_pavers", plaster: "painted_plaster_wall", iron: "corrugated_iron" } as const;

export async function loadSurfaces(onOne: (loaded: number) => void) {
  const loader = new THREE.TextureLoader();
  const out = { asphalt: {}, paver: {}, plaster: {}, iron: {} } as Surfaces;
  let loaded = 0;
  await Promise.all(
    (Object.keys(SETS) as (keyof Surfaces)[]).map(async (key) => {
      const maps = [["map", "diff"], ["normalMap", "nor_gl"], ["roughnessMap", "rough"]] as const;
      await Promise.all(
        maps.map(async ([slot, file]) => {
          try {
            const t = await loader.loadAsync(`/textures/${SETS[key]}_${file}_1k.jpg`);
            t.wrapS = t.wrapT = THREE.RepeatWrapping;
            t.anisotropy = 8;
            if (slot === "map") t.colorSpace = THREE.SRGBColorSpace;
            out[key][slot] = t;
          } catch {}
        }),
      );
      onOne(++loaded);
    }),
  );
  return out;
}

export async function loadEnvironment(renderer: THREE.WebGLRenderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  try {
    const hdr = await new RGBELoader().loadAsync("/textures/urban_street_01_1k.hdr");
    hdr.mapping = THREE.EquirectangularReflectionMapping;
    const env = pmrem.fromEquirectangular(hdr).texture;
    hdr.dispose();
    return env;
  } catch {
    return pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  } finally {
    pmrem.dispose();
  }
}
