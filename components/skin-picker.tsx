import { SKINS } from "@/lib/skins";

type Props = { faces: string[]; skin: number; onPick: (i: number) => void };

export default function SkinPicker({ faces, skin, onPick }: Props) {
  return (
    <div className="skins">
      {SKINS.map((k, i) => (
        <button key={k.name} type="button" aria-pressed={i === skin} style={{ "--c": k.color, "--on": k.on } as React.CSSProperties} onClick={() => onPick(i)}>
          {/* eslint-disable-next-line @next/next/no-img-element -- a data: URL drawn in the browser */}
          {faces[i] && <img src={faces[i]} alt="" />}
          {k.name}
        </button>
      ))}
    </div>
  );
}
