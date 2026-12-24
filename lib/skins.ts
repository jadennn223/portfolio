/* Uniform colours a Saigon street knows well. Deliberately no company names or logos. */
export type Skin = { name: string; color: string; paint: string; helmet: string; on: string; electric?: boolean };

export const SKINS: Skin[] = [
  { name: "Green", color: "#00a651", paint: "#16181b", helmet: "#00a651", on: "#fff" },
  { name: "Orange", color: "#ee4d2d", paint: "#b0191f", helmet: "#ee4d2d", on: "#fff" },
  { name: "Electric", color: "#00a7b5", paint: "#00b4c4", helmet: "#f4fbfc", on: "#fff", electric: true },
  { name: "Yellow", color: "#ffc21a", paint: "#24262b", helmet: "#ffc21a", on: "#12161d" },
];
