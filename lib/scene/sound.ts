/* Engine hum and horn, synthesised so there is nothing to download. */
export function createSound() {
  let audio: AudioContext | undefined, engine: OscillatorNode | undefined, gain: GainNode | undefined;
  let on = false, electric = false;

  const context = () => {
    audio ||= new AudioContext();
    void audio.resume();
    return audio;
  };

  return {
    setOn(next: boolean) {
      on = next;
      const ctx = context();
      if (!engine) {
        engine = ctx.createOscillator();
        engine.type = electric ? "sine" : "sawtooth";
        const filter = ctx.createBiquadFilter();
        filter.frequency.value = 320;
        gain = ctx.createGain();
        engine.connect(filter).connect(gain).connect(ctx.destination);
        engine.start();
      }
      gain!.gain.value = on ? 0.06 : 0;
    },
    setElectric(next: boolean) {
      electric = next;
      if (engine) engine.type = next ? "sine" : "sawtooth";
    },
    setSpeed(v: number) {
      if (engine && on) engine.frequency.value = 42 + Math.abs(v) * 7;
    },
    horn() {
      const ctx = context();
      for (const f of [520, 660]) {
        const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
        o.type = "square";
        o.frequency.value = f;
        g.gain.setValueAtTime(0.04, t);
        g.gain.setValueAtTime(0.04, t + 0.22);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
        o.connect(g).connect(ctx.destination);
        o.start(t);
        o.stop(t + 0.32);
      }
    },
    dispose() {
      void audio?.close();
    },
  };
}
