// Fully synthesized audio: engine (layered oscillators + filtered noise),
// tire squeal, wind, suspension thump. No audio assets at all.

export class SynthAudio {
  ctx: AudioContext | null = null;
  private master!: GainNode;
  private engineGain!: GainNode;
  private osc1!: OscillatorNode;
  private osc2!: OscillatorNode;
  private osc3!: OscillatorNode;
  private osc4!: OscillatorNode; // 3rd-harmonic layer — the part phone speakers reproduce
  private modOsc!: OscillatorNode;   // exhaust firing pulse (amplitude modulator)
  private modDepth!: GainNode;       // its depth — zeroed when ducked
  private engineNoise!: AudioBufferSourceNode;
  private engineNoiseGain!: GainNode;
  private engineFilter!: BiquadFilterNode;
  private tireGain!: GainNode;
  private tireFilter!: BiquadFilterNode;
  private windGain!: GainNode;
  private windFilter!: BiquadFilterNode;
  private rainGain!: GainNode;        // weather ambience layer (weather.ts drives)
  private turboGain!: GainNode;       // spool whine under load
  private turboFilter!: BiquadFilterNode;
  private started = false;
  private building = false;
  private vol = { master: 0.8, engine: 0.7, tires: 0.8, wind: 0.6 };
  private thumpTimer = 0;
  private stillT = 0;   // seconds parked with zero throttle — drives the fade to silence
  private hornNodes: { o1: OscillatorNode; o2: OscillatorNode; g: GainNode } | null = null;
  private hornOn = false;

  setVolumes(master: number, engine: number, tires: number, wind: number) {
    this.vol = { master, engine, tires, wind };
    if (this.started) {
      this.master.gain.value = master;
    }
  }

  /** resume a suspended context (tab switch, media interruption, iOS quirks).
      ALSO bootstraps a fresh start() when no context exists yet — this runs
      inside gesture handlers (pointerdown/keydown), the only place browsers
      allow audio to begin. Cheap no-op when everything is already running. */
  unlock() {
    if (!this.started) {
      // a previous start() died (autoplay policy, missing gesture, whatever):
      // retry NOW, inside the gesture, where resume is actually allowed
      void this.start();
      return;
    }
    if (this.ctx && this.ctx.state !== 'running') {
      this.ctx.resume().catch(() => { /* denied — next gesture retries */ });
    }
  }

  /** pause menu / photo mode: ramp every continuous source to zero fast so
      the game goes SILENT instead of droning forever with frozen gains */
  duck() {
    if (!this.started || !this.ctx) return;
    const T = this.ctx.currentTime;
    this.engineGain.gain.setTargetAtTime(0, T, 0.07);
    this.engineNoiseGain.gain.setTargetAtTime(0, T, 0.07);
    this.tireGain.gain.setTargetAtTime(0, T, 0.05);
    this.windGain.gain.setTargetAtTime(0, T, 0.09);
    this.rainGain.gain.setTargetAtTime(0, T, 0.3);
    this.turboGain.gain.setTargetAtTime(0, T, 0.08);
    this.modDepth.gain.setTargetAtTime(0, T, 0.07);
  }

  /** hard silence for tab-hide: browsers keep playing suspended-timers tabs
      otherwise, which reads as 'the tab plays sound forever' */
  suspendCtx() {
    if (this.ctx && this.ctx.state === 'running') this.ctx.suspend().catch(() => { /* ignore */ });
  }

  /** 'none' | 'suspended' | 'interrupted' | 'running' | 'closed' — surfaced in
      Settings ▸ AUDIO so silence is diagnosable from a screenshot */
  get state(): string {
    return this.ctx ? this.ctx.state : 'none';
  }

  /** true once the graph built successfully (diagnostics/toasts) */
  get ready(): boolean { return this.started; }

  async start() {
    if (this.started || this.building) return;
    this.building = true;
    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return; // no WebAudio at all — stay silent, stay alive
      // reuse a context from a failed earlier attempt — re-creating one on
      // every retry leaks AudioContexts on some browsers
      if (!this.ctx) this.ctx = new Ctx();
      const ctx = this.ctx;
      // resume is a REQUEST, not a gate: the old code `await ctx.resume()`
      // here aborted the WHOLE build when autoplay policy denied it — one
      // rejection meant permanent silence with no retry path. Now the graph
      // builds regardless; unlock() resumes it the next time a gesture lands.
      if (ctx.state === 'suspended' || ctx.state === 'interrupted') {
        ctx.resume().catch(() => { /* needs a direct gesture — unlock() handles it */ });
      }
      this.master = ctx.createGain();
      this.master.gain.value = this.vol.master;
      // gentle limiter
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.ratio.value = 6;
      this.master.connect(comp);
      comp.connect(ctx.destination);

      // ---- engine: 3 oscillators + load noise through a lowpass ----
      this.engineGain = ctx.createGain();
      this.engineGain.gain.value = 0;
      this.engineFilter = ctx.createBiquadFilter();
      this.engineFilter.type = 'lowpass';
      this.engineFilter.frequency.value = 900;
      this.engineFilter.Q.value = 0.7;   // was 1.2 — a resonant filter edge is
                                         // exactly the 'clinch your ear' whine
      this.engineGain.connect(this.engineFilter);
      this.engineFilter.connect(this.master);

      this.osc1 = ctx.createOscillator(); // fundamental (saw)
      this.osc1.type = 'sawtooth';
      this.osc2 = ctx.createOscillator(); // half order (square)
      this.osc2.type = 'square';
      this.osc3 = ctx.createOscillator(); // octave layer (was 1.507x detune —
      this.osc3.type = 'sawtooth';        // dissonant beating = horror drone)
      this.osc4 = ctx.createOscillator(); // 3rd harmonic (square) — 55Hz fundamentals
      this.osc4.type = 'square';          // are inaudible on phone speakers
      const g2 = ctx.createGain(); g2.gain.value = 0.45;
      const g3 = ctx.createGain(); g3.gain.value = 0.10;  // was 0.16 — the octave
                                                          // saw layer is the rasp under load
      const g4 = ctx.createGain(); g4.gain.value = 0.18;  // was 0.35 — the 3rd
      // harmonic square is the piercing top edge; halving it keeps the tone
      // present on small speakers without the needle
      this.osc1.connect(this.engineGain);
      this.osc2.connect(g2); g2.connect(this.engineGain);
      this.osc3.connect(g3); g3.connect(this.engineGain);
      this.osc4.connect(g4); g4.connect(this.engineGain);
      this.osc1.start(); this.osc2.start(); this.osc3.start(); this.osc4.start();

      // exhaust firing pulse: a sine at half the crank frequency amplitude-
      // modulates the engine bus — turns the static drone into a mechanical
      // pulse you can almost count cylinders on. Zeroed when ducked.
      this.modOsc = ctx.createOscillator();
      this.modOsc.type = 'sine';
      this.modOsc.frequency.value = 30;
      this.modDepth = ctx.createGain();
      this.modDepth.gain.value = 0;
      this.modOsc.connect(this.modDepth);
      this.modDepth.connect(this.engineGain.gain);
      this.modOsc.start();

      // engine texture noise
      const nbuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const d = nbuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      this.noiseBuf = nbuf;
      this.engineNoise = ctx.createBufferSource();
      this.engineNoise.buffer = nbuf;
      this.engineNoise.loop = true;
      this.engineNoiseGain = ctx.createGain();
      this.engineNoiseGain.gain.value = 0;
      this.engineNoise.connect(this.engineNoiseGain);
      this.engineNoiseGain.connect(this.engineFilter);
      this.engineNoise.start();

      // ---- tires: bandpassed noise, gain + freq track slip ----
      this.tireGain = ctx.createGain();
      this.tireGain.gain.value = 0;
      this.tireFilter = ctx.createBiquadFilter();
      this.tireFilter.type = 'bandpass';
      this.tireFilter.frequency.value = 1100;
      this.tireFilter.Q.value = 2.8;
      const tireSrc = ctx.createBufferSource();
      tireSrc.buffer = nbuf; tireSrc.loop = true;
      tireSrc.connect(this.tireFilter);
      this.tireFilter.connect(this.tireGain);
      this.tireGain.connect(this.master);
      tireSrc.start();

      // ---- wind ----
      this.windGain = ctx.createGain();
      this.windGain.gain.value = 0;
      this.windFilter = ctx.createBiquadFilter();
      this.windFilter.type = 'lowpass';
      this.windFilter.frequency.value = 500;
      const windSrc = ctx.createBufferSource();
      windSrc.buffer = nbuf; windSrc.loop = true;
      windSrc.connect(this.windFilter);
      this.windFilter.connect(this.windGain);
      this.windGain.connect(this.master);
      windSrc.start();

      // ---- rain ambience (setRain level from the weather system) ----
      // white noise through a soft lowpass + a highpass to remove the boom —
      // reads as rainfall on the roof, not as static hiss
      this.rainGain = ctx.createGain();
      this.rainGain.gain.value = 0;
      const rainLp = ctx.createBiquadFilter();
      rainLp.type = 'lowpass';
      rainLp.frequency.value = 2600;
      const rainHp = ctx.createBiquadFilter();
      rainHp.type = 'highpass';
      rainHp.frequency.value = 380;
      const rainSrc = ctx.createBufferSource();
      rainSrc.buffer = nbuf; rainSrc.loop = true;
      rainSrc.connect(rainHp);
      rainHp.connect(rainLp);
      rainLp.connect(this.rainGain);
      this.rainGain.connect(this.master);
      rainSrc.start();

      // ---- turbo whine: bandpassed noise, rises with load² × rpm² ----
      this.turboGain = ctx.createGain();
      this.turboGain.gain.value = 0;
      this.turboFilter = ctx.createBiquadFilter();
      this.turboFilter.type = 'bandpass';
      this.turboFilter.frequency.value = 1800;
      this.turboFilter.Q.value = 3.5;
      const turboSrc = ctx.createBufferSource();
      turboSrc.buffer = nbuf; turboSrc.loop = true;
      turboSrc.connect(this.turboFilter);
      this.turboFilter.connect(this.turboGain);
      this.turboGain.connect(this.master);
      turboSrc.start();

      this.started = true;
    } catch {
      this.started = false;
      // keep this.ctx — the next gesture retries through unlock() → start()
    } finally {
      this.building = false;
    }
  }

  private noiseBuf: AudioBuffer | null = null;

  /** per-frame parameter update */
  update(dt: number, rpmNorm: number, load: number, tireSlip: number, speed: number, offRoad: boolean, grounded: boolean, suspImpact: number) {
    if (!this.started || !this.ctx) return;
    const T = this.ctx.currentTime;
    const ramp = (p: AudioParam, v: number, tc = 0.045) => p.setTargetAtTime(v, T, tc);

    // engine: base freq tracks rpm; osc2 = 0.5x, osc3 = octave (consonant),
    // osc4 rides the 3rd harmonic so the tone survives tiny speakers
    const f = 55 + rpmNorm * 235;
    ramp(this.osc1.frequency, f, 0.03);
    ramp(this.osc2.frequency, f * 0.502, 0.03);
    ramp(this.osc3.frequency, f * 2.0, 0.03);
    ramp(this.osc4.frequency, f * 3.02, 0.03);
    // parked + no throttle = the engine fades out entirely ~2 s after you
    // stop. A real idle murmur forever is exactly the 'audio plays forever'
    // complaint; silence when still, instant return on throttle.
    const still = speed < 0.6 && load < 0.04;
    this.stillT = still ? this.stillT + dt : 0;
    const p = Math.min(1, Math.max(0, (this.stillT - 1.2) / 1.2));
    const parkFade = 1 - p * p * (3 - 2 * p);
    // firing pulse at half crank freq; deeper with load — mechanical, not creepy
    ramp(this.modOsc.frequency, Math.max(8, f * 0.5), 0.03);
    ramp(this.modDepth.gain, (0.04 + load * 0.08) * parkFade, 0.05);
    // idle was a 0.15 drone forever — a real idle is a murmur; overall level
    // down ~25%: the saw stack pushed into a bright filter read as a buzzsaw
    const eVol = (0.09 + 0.42 * load * rpmNorm * 1.25) * this.vol.engine * parkFade;
    ramp(this.engineGain.gain, Math.min(0.42, eVol));
    // filter ceiling down: 700+2600*rpm opened to ~4.3 kHz at redline — all
    // the harsh harmonics at once. 620+1500*rpm keeps the tone, drops the needle.
    ramp(this.engineFilter.frequency, 620 + rpmNorm * 1500 + load * 700);
    ramp(this.engineNoiseGain.gain, (0.006 + load * 0.016) * parkFade);

    // tires: squeal only on real slip (small flex is silent), warmer band.
    // Q down 2.8→1.7 and a lower band center: a high-Q 1.5 kHz whistle is a
    // dental drill, not a tire
    const squeal = Math.max(0, tireSlip - 0.09) * (offRoad ? 0.22 : 1);
    ramp(this.tireGain.gain, Math.min(0.4, squeal * 0.26) * this.vol.tires, 0.06);
    ramp(this.tireFilter.frequency, offRoad ? 420 : 780 + squeal * 500 + speed * 2, 0.08);

    // wind: air rush, not a haunted flute
    const w = Math.min(1, (speed / 55) ** 2);
    ramp(this.windGain.gain, w * 0.24 * this.vol.wind, 0.12);
    ramp(this.windFilter.frequency, 240 + speed * 13, 0.12);

    // turbo: only spools under real load at real rpm — a rising shimmer that
    // answers the throttle, never a constant whistle
    const spool = load * load * rpmNorm * rpmNorm;
    ramp(this.turboGain.gain, Math.min(0.05, spool * 0.05) * this.vol.engine, 0.09);
    ramp(this.turboFilter.frequency, 1300 + rpmNorm * 2700, 0.09);

    // suspension thump on hard landings
    this.thumpTimer -= dt;
    if (suspImpact > 0.55 && grounded && this.thumpTimer <= 0 && this.noiseBuf !== null) {
      this.thumpTimer = 0.25;
      this.thump(Math.min(1, suspImpact));
    }
  }

  /** rain ambience level 0..1 (weather system drives it) */
  setRain(level: number) {
    if (!this.started || !this.ctx) return;
    this.rainGain.gain.setTargetAtTime(level * 0.16 * this.vol.wind, this.ctx.currentTime, 0.5);
  }

  /** exhaust backfire pop: filtered noise crack + a low body pulse. Plays on
      throttle lift at high rpm — drift-culture flavor, never machine-gun. */
  pop() {
    if (!this.started || !this.ctx || this.noiseBuf === null) return;
    const ctx = this.ctx;
    const T = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 320;
    f.Q.value = 1.1;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.34, T);
    g.gain.exponentialRampToValueAtTime(0.001, T + 0.09);
    src.connect(f); f.connect(g); g.connect(this.master);
    src.start(T, Math.random() * 0.8, 0.1);
    const o = ctx.createOscillator();
    const og = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(88, T);
    o.frequency.exponentialRampToValueAtTime(42, T + 0.08);
    og.gain.setValueAtTime(0.18, T);
    og.gain.exponentialRampToValueAtTime(0.001, T + 0.1);
    o.connect(og); og.connect(this.master);
    o.start(T); o.stop(T + 0.11);
  }

  /** distant thunder roll: layered low sines + rumbling noise, 1.4 s swell */
  thunder() {
    if (!this.started || !this.ctx || this.noiseBuf === null) return;
    const ctx = this.ctx;
    const T = ctx.currentTime;
    const o1 = ctx.createOscillator();
    const o2 = ctx.createOscillator();
    const g = ctx.createGain();
    o1.type = 'sine'; o2.type = 'sine';
    o1.frequency.setValueAtTime(58, T);
    o1.frequency.exponentialRampToValueAtTime(30, T + 1.3);
    o2.frequency.setValueAtTime(43, T);
    o2.frequency.exponentialRampToValueAtTime(24, T + 1.3);
    g.gain.setValueAtTime(0.0001, T);
    g.gain.exponentialRampToValueAtTime(0.16, T + 0.28);
    g.gain.exponentialRampToValueAtTime(0.001, T + 1.45);
    o1.connect(g); o2.connect(g);
    const n = ctx.createBufferSource();
    n.buffer = this.noiseBuf;
    const nf = ctx.createBiquadFilter();
    nf.type = 'lowpass'; nf.frequency.value = 160;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.0001, T);
    ng.gain.exponentialRampToValueAtTime(0.12, T + 0.35);
    ng.gain.exponentialRampToValueAtTime(0.001, T + 1.5);
    n.connect(nf); nf.connect(ng); ng.connect(this.master);
    o1.connect(g); o2.connect(g); g.connect(this.master);
    o1.start(T); o2.start(T); n.start(T);
    o1.stop(T + 1.5); o2.stop(T + 1.5); n.stop(T + 1.6);
  }

  thump(strength: number) {
    if (!this.started || !this.ctx) return;
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.value = 95 + strength * 55;   // thud, not 34Hz horror rumble
    o.frequency.exponentialRampToValueAtTime(48, ctx.currentTime + 0.11);
    g.gain.value = 0.3 * strength;
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
    o.connect(g); g.connect(this.master);
    o.start(); o.stop(ctx.currentTime + 0.14);
  }

  /** sustained two-tone horn (H key / gamepad A); on=false releases */
  setHorn(on: boolean) {
    if (!this.started || !this.ctx) return;
    if (on === this.hornOn) return;
    this.hornOn = on;
    const ctx = this.ctx;
    if (on) {
      const g = ctx.createGain();
      g.gain.value = 0;
      const o1 = ctx.createOscillator();
      const o2 = ctx.createOscillator();
      o1.type = 'sawtooth'; o2.type = 'sawtooth';
      o1.frequency.value = 423; o2.frequency.value = 318; // dual car-horn interval
      o1.connect(g); o2.connect(g);
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass'; f.frequency.value = 1700;
      g.connect(f); f.connect(this.master);
      o1.start(); o2.start();
      g.gain.setTargetAtTime(0.11, ctx.currentTime, 0.02); // bus gain already scales by master
      this.hornNodes = { o1, o2, g };
    } else if (this.hornNodes) {
      const { o1, o2, g } = this.hornNodes;
      this.hornNodes = null;
      g.gain.setTargetAtTime(0, ctx.currentTime, 0.03);
      setTimeout(() => { try { o1.stop(); o2.stop(); } catch { /* already stopped */ } }, 200);
    }
  }

  shiftBlip() {
    if (!this.started || !this.ctx) return;
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'triangle';
    o.frequency.value = 980;
    g.gain.value = 0.07;
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.07);
    o.connect(g); g.connect(this.master);
    o.start(); o.stop(ctx.currentTime + 0.08);
  }

  bankJingle() {
    if (!this.started || !this.ctx) return;
    const ctx = this.ctx;
    const notes = [660, 880, 1320];
    notes.forEach((freq, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.value = freq;
      const t0 = ctx.currentTime + i * 0.09;
      g.gain.setValueAtTime(0, t0);
      g.gain.linearRampToValueAtTime(0.1, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.22);
      o.connect(g); g.connect(this.master);
      o.start(t0); o.stop(t0 + 0.24);
    });
  }
}
