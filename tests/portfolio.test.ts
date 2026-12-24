import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { PROFILE, STOPS } from "../lib/content.ts";
import { autoDrive, STREET, type Body } from "../lib/scene/drive.ts";

test("stops are unique, inside the street and in riding order", () => {
  assert.equal(new Set(STOPS.map((s) => s.id)).size, STOPS.length);
  STOPS.forEach((s, i) => {
    assert.ok(s.z > STREET.z1 + 16 && s.z < STREET.z0 - 8, s.id);
    if (i) assert.ok(s.z < STOPS[i - 1].z, s.id);
  });
});

test("the bike reaches every stop, from the start and from any other stop", () => {
  const starts: Body[] = [{ x: 2.6, z: 6, yaw: 0, v: 0 }, ...STOPS.map((s) => ({ x: s.side * 4.2, z: s.z, yaw: 0, v: 0 }))];
  for (const start of starts) {
    for (const goal of STOPS) {
      const p = { ...start };
      let t = 0;
      while (!autoDrive(p, goal, 1 / 30).arrived) assert.ok((t += 1 / 30) < 45, `stuck on the way to ${goal.id} from z=${start.z}`);
      assert.ok(Math.abs(p.x) <= 7);
    }
  }
});

test("the résumé file and the street photos ship with the site", () => {
  const pub = new URL("../public", import.meta.url).pathname;
  assert.ok(existsSync(pub + PROFILE.cv));
  for (const set of ["asphalt_02", "concrete_pavers", "painted_plaster_wall", "corrugated_iron"])
    for (const map of ["diff", "nor_gl", "rough"]) assert.ok(existsSync(`${pub}/textures/${set}_${map}_1k.jpg`), set + map);
  assert.ok(existsSync(pub + "/textures/urban_street_01_1k.hdr"));
});
