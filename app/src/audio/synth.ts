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
  private engineNoise!: AudioBufferSourceNode;
  private engineNoiseGain!: GainNode;
  private engineFilter!: BiquadFilterNode;
  private tireGain!: GainNode;
  private tireFilter!: BiquadFilterNode;
  private windGain!: GainNode;
  private windFilter!: BiquadFilterNode;
  private started = false;
  private vol = { master: 0.8, engine: 0.7, tires: 0.8, wind: 0.6 };
  private thumpTimer = 0;
  private hornNodes: { o1: OscillatorNode; o2: OscillatorNode; g: GainNode } | null = null;
  private hornOn = false;

  setVolumes(master: number, engine: number, tires: number, wind: number) {
    this.vol = { master, engine, tires, wind };
    if (this.started) {
      this.master.gain.value = master;
    }
  }

  /** resume a suspended context (tab switch, media interruption, iOS quirks).
      Cheap to call from any gesture — no-ops when running or not started. */
  unlock() {
    if (!this.started || !this.ctx) return;
    if (this.ctx.state !== 'running') this.ctx.resume().catch(() => { /* denied */ });
  }

  /** true once the graph built successfully (diagnostics/toasts) */
  get ready(): boolean { return this.started; }

  async start() {
    if (this.started) return;
    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new Ctx();
      const ctx = this.ctx;
      await ctx.resume();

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
      this.engineFilter.Q.value = 1.2;
      this.engineGain.connect(this.engineFilter);
      this.engineFilter.connect(this.master);

      this.osc1 = ctx.createOscillator(); // fundamental (saw)
      this.osc1.type = 'sawtooth';
      this.osc2 = ctx.createOscillator(); // half order (square)
      this.osc2.type = 'square';
      this.osc3 = ctx.createOscillator(); // detuned growl
      this.osc3.type = 'sawtooth';
      this.osc4 = ctx.createOscillator(); // 3rd harmonic (square) — 55Hz fundamentals
      this.osc4.type = 'square';          // are inaudible on phone speakers
      const g2 = ctx.createGain(); g2.gain.value = 0.45;
      const g3 = ctx.createGain(); g3.gain.value = 0.3;
      const g4 = ctx.createGain(); g4.gain.value = 0.5;
      this.osc1.connect(this.engineGain);
      this.osc2.connect(g2); g2.connect(this.engineGain);
      this.osc3.connect(g3); g3.connect(this.engineGain);
      this.osc4.connect(g4); g4.connect(this.engineGain);
      this.osc1.start(); this.osc2.start(); this.osc3.start(); this.osc4.start();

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

      this.started = true;
    } catch {
      this.started = false;
    }
  }

  private noiseBuf: AudioBuffer | null = null;

  /** per-frame parameter update */
  update(dt: number, rpmNorm: number, load: number, tireSlip: number, speed: number, offRoad: boolean, grounded: boolean, suspImpact: number) {
    if (!this.started || !this.ctx) return;
    const T = this.ctx.currentTime;
    const ramp = (p: AudioParam, v: number, tc = 0.045) => p.setTargetAtTime(v, T, tc);

    // engine: base freq tracks rpm; pitch of osc2 = 0.5x, osc3 slightly detuned,
    // osc4 rides the 3rd harmonic so the tone survives tiny speakers
    const f = 55 + rpmNorm * 235;
    ramp(this.osc1.frequency, f, 0.03);
    ramp(this.osc2.frequency, f * 0.502, 0.03);
    ramp(this.osc3.frequency, f * 1.507, 0.03);
    ramp(this.osc4.frequency, f * 3.02, 0.03);
    const eVol = (0.22 + 0.5 * load * rpmNorm * 1.25) * this.vol.engine;
    ramp(this.engineGain.gain, Math.min(0.62, eVol));
    ramp(this.engineFilter.frequency, 700 + rpmNorm * 2600 + load * 1000);
    ramp(this.engineNoiseGain.gain, 0.02 + load * 0.05);

    // tires
    const squeal = Math.max(0, tireSlip) * (offRoad ? 0.25 : 1);
    ramp(this.tireGain.gain, Math.min(0.55, squeal * 0.48) * this.vol.tires, 0.06);
    ramp(this.tireFilter.frequency, offRoad ? 420 : 1150 + squeal * 850 + speed * 4, 0.08);

    // wind
    const w = Math.min(1, (speed / 55) ** 2);
    ramp(this.windGain.gain, w * 0.55 * this.vol.wind, 0.12);
    ramp(this.windFilter.frequency, 350 + speed * 26, 0.12);

    // suspension thump on hard landings
    this.thumpTimer -= dt;
    if (suspImpact > 0.55 && grounded && this.thumpTimer <= 0 && this.noiseBuf !== null) {
      this.thumpTimer = 0.25;
      this.thump(Math.min(1, suspImpact));
    }
  }

  thump(strength: number) {
    if (!this.started || !this.ctx) return;
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.value = 62 + strength * 30;
    o.frequency.exponentialRampToValueAtTime(34, ctx.currentTime + 0.14);
    g.gain.value = 0.5 * strength;
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);
    o.connect(g); g.connect(this.master);
    o.start(); o.stop(ctx.currentTime + 0.18);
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
      f.type = 'lowpass'; f.frequency.value = 2400;
      g.connect(f); f.connect(this.master);
      o1.start(); o2.start();
      g.gain.setTargetAtTime(0.16, ctx.currentTime, 0.02); // bus gain already scales by master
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
    o.frequency.value = 1400;
    g.gain.value = 0.12;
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
      g.gain.linearRampToValueAtTime(0.14, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.22);
      o.connect(g); g.connect(this.master);
      o.start(t0); o.stop(t0 + 0.24);
    });
  }
}
