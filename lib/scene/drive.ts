/* How the bike moves. No three.js here, so it can be tested on its own. */
export const STREET = { z0: 34, z1: -310 };

export type Body = { x: number; z: number; yaw: number; v: number };
export type Target = { side: number; z: number };

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

function roll(p: Body, dt: number) {
  p.x -= Math.sin(p.yaw) * p.v * dt;
  p.z -= Math.cos(p.yaw) * p.v * dt;
  if (Math.abs(p.x) > 7) { p.x = Math.sign(p.x) * 7; p.v *= 0.9; }
  p.z = clamp(p.z, STREET.z1 + 16, STREET.z0 - 8);
}

/** Steer toward a delivery: keep to a lane while far, pull up to the kerb when close. */
export function autoDrive(p: Body, goal: Target, dt: number) {
  const dz = goal.z - p.z, far = Math.abs(dz), side = goal.side * 4.2;
  const tx = far > 14 ? (dz < 0 ? 2.4 : -2.4) : side;
  const tz = far > 9 ? p.z + Math.sign(dz) * 9 : goal.z + Math.sign(dz) * 0.01;
  let want = Math.atan2(-(tx - p.x), -(tz - p.z));
  if (far < 2.5) want = Math.cos(p.yaw) > 0 ? 0 : Math.PI;
  const diff = Math.atan2(Math.sin(want - p.yaw), Math.cos(want - p.yaw));
  p.yaw += clamp(diff, -2.6 * dt, 2.6 * dt);
  const speed = Math.abs(diff) > 1.2 ? 4 : Math.min(30, 1.5 + far * 1.15);
  p.v += (speed - p.v) * Math.min(1, dt * 3);
  const arrived = far < 1.1;
  if (arrived) p.x += (side - p.x) * 0.5;
  roll(p, dt);
  return { lean: clamp(diff * 2, -1, 1), arrived };
}

export function freeDrive(p: Body, gas: number, steer: number, dt: number) {
  p.v += gas * (gas < 0 && p.v > 0 ? 18 : 8) * dt;
  p.v = clamp(p.v * Math.exp(-dt * (gas ? 0.15 : 1.4)), -3, 14);
  p.yaw += steer * dt * 2 * clamp(p.v / 4, -1, 1);
  roll(p, dt);
  return { lean: steer };
}
