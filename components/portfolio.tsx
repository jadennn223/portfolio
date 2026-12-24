"use client";

import { useEffect, useRef, useState } from "react";
import { PROFILE, STOPS } from "@/lib/content";
import { SKINS } from "@/lib/skins";
import { createWorld, isPhone, type World } from "@/lib/scene/world";
import DeliverySheet, { titleOf, type Snap, type View } from "./delivery-sheet";
import Icon from "./icons";
import Joystick from "./joystick";
import Loader, { type Progress } from "./loader";
import SkinPicker from "./skin-picker";

export default function Portfolio() {
  const host = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLElement>(null);
  const world = useRef<World | null>(null);
  const openStop = useRef(-1);

  const [progress, setProgress] = useState<Progress>({ percent: 0, label: "Starting the engine" });
  const [ready, setReady] = useState(false);
  const [flat, setFlat] = useState(false); // no WebGL: show the résumé only
  const [faces, setFaces] = useState<string[]>([]);
  const [view, setView] = useState<View>("welcome");
  const [at, setAt] = useState(-1);
  const [done, setDone] = useState<ReadonlySet<string>>(new Set());
  const [snap, setSnap] = useState<Snap>(1);
  const [skin, setSkin] = useState(0);
  const [wardrobe, setWardrobe] = useState(false);
  const [manual, setManual] = useState(false);
  const [closed, setClosed] = useState(false); // panel dismissed on a desktop
  const [sound, setSound] = useState(false);
  const [hint, setHint] = useState(true);

  useEffect(() => {
    const abort = new AbortController();
    let saved = 0;
    try { saved = Number(localStorage.getItem("skin")) || 0; } catch {}
    if (!SKINS[saved]) saved = 0;
    const slow = setTimeout(() => setProgress((p) => ({ ...p, label: `Slow network. Still loading, or write to ${PROFILE.email}` })), 15000);
    // canvas signs need the real font family name that next/font generated
    const font = getComputedStyle(document.documentElement).getPropertyValue("--font-condensed").trim() || "sans-serif";

    createWorld({
      host: host.current!,
      font,
      skin: saved,
      signal: abort.signal,
      panel: () => ({ width: sheet.current?.offsetWidth ?? 0, height: sheet.current?.offsetHeight ?? 0 }),
      onProgress: (percent, label) => { if (!abort.signal.aborted) setProgress({ percent, label }); },
      onArrive: (id, again) => {
        const i = STOPS.findIndex((s) => s.id === id);
        openStop.current = i;
        setAt(i);
        setView("stop");
        // riding past a stop again only updates the parcel: no popping up in the way
        if (again) return;
        setDone((d) => new Set(d).add(id));
        setClosed(false);
        // on a phone the stick is put away, so the file is there to read at once
        world.current?.setManual(false);
        setManual(false);
        setSnap((s) => (s || 1) as Snap);
      },
      onTakeOver: () => {
        setAt(openStop.current);
        setView(openStop.current < 0 ? "welcome" : "stop");
      },
    }).then(
      (w) => {
        if (abort.signal.aborted) return w.dispose();
        world.current = w;
        setSkin(saved);
        setFaces(w.faces);
        setReady(true);
        // the stick is a phone thing: put it away if the window grows into a desktop
        matchMedia("(max-width: 760px)").addEventListener("change", (e) => {
          if (e.matches) return;
          w.setManual(false);
          setManual(false);
        }, { signal: abort.signal });
      },
      (error) => {
        if (abort.signal.aborted) return;
        console.warn(error); // no WebGL, the résumé takes over
        setFlat(true);
        setView("resume");
        setReady(true);
      },
    ).finally(() => clearTimeout(slow));

    return () => {
      abort.abort();
      clearTimeout(slow);
      world.current?.dispose();
      world.current = null;
    };
  }, []);

  useEffect(() => {
    const k = SKINS[skin];
    document.documentElement.style.setProperty("--signal", k.color);
    document.documentElement.style.setProperty("--on", k.on);
  }, [skin]);

  useEffect(() => {
    if (!wardrobe) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !(e.target as Element).closest("#wardrobe, #skin")) setWardrobe(false);
    };
    addEventListener("pointerdown", close);
    addEventListener("keydown", close);
    return () => {
      removeEventListener("pointerdown", close);
      removeEventListener("keydown", close);
    };
  }, [wardrobe]);

  const ride = (i: number) => {
    if (!STOPS[i] || !world.current) return;
    openStop.current = -1;
    setAt(i);
    setView("riding");
    setSnap(0);
    setHint(false);
    // on a phone the panel gets out of the way for the ride and comes back on arrival
    if (isPhone()) steering(true);
    world.current.ride(STOPS[i].id); // after the state above: with reduced motion it arrives at once
  };

  const main = () => {
    if (view === "resume") { setView(openStop.current < 0 ? "welcome" : "stop"); setSnap(1); }
    else if (view === "riding") world.current?.teleport();
    else ride(at + 1);
  };

  const steering = (next: boolean) => {
    setManual(next);
    world.current?.setManual(next);
    if (next) { setSnap(0); setHint(false); }
  };

  /** bring the panel back, putting the stick away */
  const show = () => {
    if (manual) steering(false);
    setClosed(false);
    setSnap(1);
  };

  const resume = () => {
    show();
    if (view === "riding") world.current?.teleport();
    setView("resume");
    setSnap(2);
  };

  const pick = (i: number) => {
    setSkin(i);
    setWardrobe(false);
    world.current?.dress(i);
    try { localStorage.setItem("skin", String(i)); } catch {}
  };

  return (
    <>
      <div id="stage-3d" ref={host} />
      <Loader {...progress} done={ready} />
      <header id="plate">
        <div>
          <h1>{PROFILE.name}</h1>
          <p>{PROFILE.role}, {PROFILE.city}</p>
        </div>
      </header>
      {!flat && (
        <div id="tools">
          <button type="button" aria-label="Read the résumé" onClick={resume}><Icon name="resume" /></button>
          <button type="button" id="skin" aria-label="Choose your shipper" aria-expanded={wardrobe} onClick={() => setWardrobe((w) => !w)}><Icon name="shirt" /></button>
          <button type="button" id="ride" aria-label="Ride the bike yourself" aria-pressed={manual} onClick={() => (manual ? show() : steering(true))}><Icon name="wheel" /></button>
          <button type="button" aria-label="Horn" onClick={() => world.current?.horn()}><Icon name="horn" /></button>
          <button type="button" aria-label="Engine sound" aria-pressed={sound} onClick={() => { setSound(!sound); world.current?.setSound(!sound); }}><Icon name="sound" /></button>
        </div>
      )}
      {wardrobe && (
        <div id="wardrobe">
          <b>Choose your shipper</b>
          <SkinPicker faces={faces} skin={skin} onPick={pick} />
        </div>
      )}
      <DeliverySheet ref={sheet} view={view} at={at} done={done} snap={snap} faces={faces} skin={skin} flat={flat} away={manual || closed} onClose={() => (isPhone() ? steering(true) : setClosed(true))} onSnap={setSnap} onRide={ride} onMain={main} onPick={pick} />
      {manual && <Joystick onMove={(x, y) => world.current?.steer(x, y)} />}
      {/* the shipper's parcel: inside is the file for this stop */}
      {(manual || closed) && (
        <button type="button" id="parcel" aria-label={`Open ${titleOf(view, at)}`} onClick={show}>
          Info
          {view !== "welcome" && <b>{at + 1}</b>}
        </button>
      )}
      {hint && !flat && <div id="hint">Pick a stop, or ride yourself with WASD. Drag the street to look around.</div>}
    </>
  );
}
