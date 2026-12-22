// Fixed-timestep game loop with render decoupling and frametime stats.
// Physics always steps at fixed dt (default 120 Hz) regardless of display Hz.

export interface LoopStats {
  fps: number;
  frameMs: number;
  stepMs: number;
  renderMs: number;
  stepsThisFrame: number;
}

export class Loop {
  fixedDt: number;
  maxFrameTime = 0.1;
  private acc = 0;
  private last = 0;
  private raf = 0;
  private running = false;

  onStep: (dt: number) => void = () => {};
  onRender: (dt: number) => void = () => {};

  stats: LoopStats = { fps: 60, frameMs: 0, stepMs: 0, renderMs: 0, stepsThisFrame: 0 };
  private fpsEma = 60;
  private fpsTimer = 0;
  private fpsFrames = 0;

  /** FPS callback every ~1s for the thermal governor. */
  onFps: (avgFps: number) => void = () => {};

  constructor(fixedDt = 1 / 120) {
    this.fixedDt = fixedDt;
    this.tick = this.tick.bind(this);
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.tick);
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  private tick(now: number) {
    if (!this.running) return;
    const t0 = performance.now();
    let frame = (now - this.last) / 1000;
    this.last = now;
    if (frame > this.maxFrameTime) frame = this.maxFrameTime; // tab-switch guard

    // physics (fixed steps)
    const ps0 = performance.now();
    this.acc += frame;
    let steps = 0;
    while (this.acc >= this.fixedDt) {
      this.onStep(this.fixedDt);
      this.acc -= this.fixedDt;
      steps++;
      if (steps > 12) { this.acc = 0; break; } // spiral-of-death guard
    }
    const ps1 = performance.now();

    this.onRender(frame);
    const rs1 = performance.now();

    // stats
    const frameMs = performance.now() - t0;
    this.fpsEma = this.fpsEma * 0.9 + (1 / Math.max(frame, 1e-4)) * 0.1;
    this.fpsFrames++;
    this.fpsTimer += frame;
    if (this.fpsTimer >= 1) {
      this.onFps(this.fpsFrames / this.fpsTimer);
      this.fpsTimer = 0;
      this.fpsFrames = 0;
    }
    this.stats.fps = this.fpsEma;
    this.stats.frameMs = frameMs;
    this.stats.stepMs = this.stats.stepMs * 0.9 + (ps1 - ps0) * 0.1;
    this.stats.renderMs = this.stats.renderMs * 0.9 + (rs1 - ps1) * 0.1;
    this.stats.stepsThisFrame = steps;

    this.raf = requestAnimationFrame(this.tick);
  }
}
