import { useRef } from "react";

/** One-thumb stick: x steers, y is throttle. */
export default function Joystick({ onMove }: { onMove: (x: number, y: number) => void }) {
  const knob = useRef<HTMLElement>(null);

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    let x = (e.clientX - r.x - r.width / 2) / 45, y = (e.clientY - r.y - r.height / 2) / 45;
    const length = Math.hypot(x, y);
    if (length > 1) { x /= length; y /= length; }
    onMove(-x, -y);
    knob.current!.style.transform = `translate(${x * 40}px,${y * 40}px)`;
  };
  const release = () => {
    onMove(0, 0);
    knob.current!.style.transform = "";
  };

  return (
    <div
      id="stick"
      aria-hidden="true"
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); move(e); }}
      onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) move(e); }}
      onPointerUp={release}
      onPointerCancel={release}
    >
      <i ref={knob} />
    </div>
  );
}
