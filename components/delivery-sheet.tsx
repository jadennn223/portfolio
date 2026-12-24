import { useEffect, useRef, type Ref } from "react";
import { HEADLINE, HEADLINE_NUMBERS, PROFILE, STOPS } from "@/lib/content";
import { isPhone } from "@/lib/scene/world";
import Icon from "./icons";
import SkinPicker from "./skin-picker";
import { Numbers, Resume, StopContent } from "./stop-content";

export type View = "welcome" | "riding" | "stop" | "resume";
/** how far the sheet is pulled up on a phone: peek, half, full */
export type Snap = 0 | 1 | 2;

type Props = {
  ref: Ref<HTMLElement>;
  view: View;
  at: number;
  done: ReadonlySet<string>;
  snap: Snap;
  faces: string[];
  skin: number;
  flat: boolean;
  /** dismissed */
  away: boolean;
  onClose: () => void;
  onSnap: (snap: Snap) => void;
  onRide: (index: number) => void;
  onMain: () => void;
  onPick: (skin: number) => void;
};

/** peek, half, full. Peek is measured, so the main button is never cut off on a short screen. */
function heights(sheet: HTMLElement) {
  const part = (id: string) => sheet.querySelector<HTMLElement>(id)?.offsetHeight ?? 0;
  const peek = part("#grab") + part("#foot") + 36; // 36: the body's own padding cannot shrink
  return [peek, Math.max(peek, innerHeight * 0.52), Math.max(peek, innerHeight - 72)];
}

export const titleOf = (view: View, at: number) => (view === "welcome" ? "Seven deliveries" : view === "resume" ? "Résumé" : STOPS[at].short);

export default function DeliverySheet({ ref, view, at, done, snap, faces, skin, flat, away, onClose, onSnap, onRide, onMain, onPick }: Props) {
  const body = useRef<HTMLDivElement>(null);
  const drag = useRef<{ y: number; h: number; moved: boolean } | null>(null);
  const stop = STOPS[at];
  const next = STOPS[at + 1];

  useEffect(() => { body.current!.scrollTop = 0; }, [view, at]);

  useEffect(() => {
    const sheet = body.current!.parentElement!;
    const fit = () => { sheet.style.height = flat ? "100%" : isPhone() ? `${heights(sheet)[snap]}px` : ""; };
    fit();
    addEventListener("resize", fit);
    return () => removeEventListener("resize", fit);
  }, [snap, flat, away]); // away: a hidden sheet cannot be measured, so measure again when it returns

  const release = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    const sheet = e.currentTarget.parentElement!;
    sheet.classList.remove("drag");
    if (!d.moved) return onSnap(snap === 2 ? 1 : ((snap + 1) as Snap));
    const all = heights(sheet);
    if (sheet.offsetHeight < all[0] - 50) {
      sheet.style.height = `${all[snap]}px`;
      return onClose();
    }
    const h = sheet.offsetHeight + (d.y - e.clientY) * 0.25;
    const to = all.indexOf(all.reduce((a, b) => (Math.abs(b - h) < Math.abs(a - h) ? b : a))) as Snap;
    // the effect only runs when the snap changes, so put the height back here too
    sheet.style.height = `${all[to]}px`;
    onSnap(to);
  };

  const kicker = { welcome: "Today’s route", resume: "Everything on one page", riding: `On the way to stop ${at + 1} of ${STOPS.length}`, stop: `Delivered, stop ${at + 1} of ${STOPS.length}` }[view];
  const title = titleOf(view, at);
  const action = view === "welcome" ? "Start the first delivery" : view === "resume" ? "Back to the street" : view === "riding" ? "Skip the ride" : next ? `Next stop: ${next.short}` : "Email Duy";

  return (
    <section id="sheet" className={flat ? "flat" : away ? "away" : undefined} ref={ref} aria-label="Deliveries">
      <div
        id="grab"
        onPointerDown={(e) => {
          if (!isPhone() || (e.target as Element).closest("#route button, .arrow")) return;
          const sheet = e.currentTarget.parentElement!;
          drag.current = { y: e.clientY, h: sheet.offsetHeight, moved: false };
          e.currentTarget.setPointerCapture(e.pointerId);
          sheet.classList.add("drag");
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          const by = d.y - e.clientY, all = heights(e.currentTarget.parentElement!);
          if (Math.abs(by) > 6) d.moved = true;
          if (d.moved) e.currentTarget.parentElement!.style.height = `${Math.min(all[2], Math.max(90, d.h + by))}px`;
        }}
        onPointerUp={release}
        onPointerCancel={release}
      >
        <button id="handle" type="button" aria-label="Resize panel" onClick={(e) => { if (e.detail === 0) onSnap(((snap + 1) % 3) as Snap); }} />
        <nav id="route" aria-label="Stops">
          {STOPS.map((s, i) => (
            <button key={s.id} type="button" className={done.has(s.id) ? "done" : undefined} aria-label={`Stop ${i + 1}: ${s.short}`} aria-current={i === at && view !== "resume" ? "step" : undefined} onClick={() => onRide(i)}>
              <i>{i + 1}</i>
            </button>
          ))}
        </nav>
        <div id="head">
          <div><div id="kicker">{kicker}</div><div id="title">{title}</div></div>
          <button type="button" className="arrow" aria-label="Previous stop" disabled={at <= 0} onClick={() => onRide(at - 1)}><Icon name="left" /></button>
          <button type="button" className="arrow" aria-label="Next stop" disabled={at >= STOPS.length - 1} onClick={() => onRide(at + 1)}><Icon name="right" /></button>
          <button type="button" className="arrow close" aria-label="Close panel" onClick={onClose}><Icon name="close" /></button>
        </div>
      </div>
      <div id="body" ref={body} aria-live="polite">
        {view === "welcome" ? (
          <>
            <h2>{HEADLINE}</h2>
            <p><b>Choose your shipper</b></p>
            <SkinPicker faces={faces} skin={skin} onPick={onPick} />
            <Numbers items={HEADLINE_NUMBERS} />
            <p>Follow the shipper: each of the seven stops is a job or a project, with the problem, what I did and the result.</p>
          </>
        ) : view === "resume" ? <Resume /> : <StopContent key={stop.id} stop={stop} />}
      </div>
      {!flat && (
        <div id="foot">
          {view === "stop" && !next
            ? <a id="main" href={`mailto:${PROFILE.email}`}>{action}</a>
            : <button id="main" type="button" onClick={onMain}>{action}</button>}
        </div>
      )}
    </section>
  );
}
