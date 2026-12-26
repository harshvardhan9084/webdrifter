// ADVANCED PASS — Ghost replay: records the player's circuit lap at 10 Hz and
// replays the BEST lap as a translucent ghost car to race against. The pose
// stream persists in localStorage (the circuit is deterministic — fixed zone
// seed — so ghosts stay valid across sessions).

export interface GhostPose { x: number; y: number; z: number; yaw: number; }

const SAMPLE_DT = 0.1;
const MAX_SECONDS = 300;             // cap: ~3000 samples ≈ 60 KB serialized
const GHOST_KEY = 'webdrifter.ghost.v1';

/** per-lap recorder — start() at the lap timer reset, add() per physics step */
export class GhostRecorder {
  private data: number[] = [];
  private acc = 0;
  recording = false;

  start() {
    this.data = [];
    this.acc = 0;
    this.recording = true;
  }

  stop() {
    this.recording = false;
  }

  add(dt: number, x: number, y: number, z: number, yaw: number) {
    if (!this.recording) return;
    this.acc += dt;
    if (this.acc < SAMPLE_DT) return;
    this.acc -= SAMPLE_DT;
    if (this.data.length >= MAX_SECONDS / SAMPLE_DT * 4) return;
    this.data.push(x, y, z, yaw);
  }

  /** sampled pose stream, or null if the lap was too short to matter */
  finish(): number[] | null {
    this.recording = false;
    return this.data.length >= 40 ? this.data : null;
  }
}

/** best-lap ghost playback: interpolates the recorded pose stream, hides
    itself when there is nothing to show. Pure math + one tiny mesh owner. */
export class GhostPlayer {
  private data: number[] | null = null;
  duration = 0;
  loaded = false;

  /** persist a finished lap as the new best ghost (rounds to 2 decimals) */
  static save(data: number[]): boolean {
    try {
      const rounded = data.map((v) => Math.round(v * 100) / 100);
      localStorage.setItem(GHOST_KEY, JSON.stringify({ dt: SAMPLE_DT, d: rounded }));
      return true;
    } catch { return false; }
  }

  load(): boolean {
    this.data = null;
    this.loaded = false;
    this.duration = 0;
    try {
      const raw = localStorage.getItem(GHOST_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw) as { dt?: number; d?: number[] };
      const d = parsed.d;
      if (!d || d.length < 40) return false;
      this.data = d;
      this.duration = (d.length / 4) * SAMPLE_DT;
      this.loaded = true;
      return true;
    } catch { return false; }
  }

  hasGhost(): boolean {
    if (this.loaded) return true;
    try { return !!localStorage.getItem(GHOST_KEY); } catch { return false; }
  }

  /** pose at lap-time t (wraps past the end), or null when unloaded */
  sample(t: number): GhostPose | null {
    if (!this.data) return null;
    const n = this.data.length / 4;
    let f = t / SAMPLE_DT;
    if (f >= n - 1) f = n - 1.001;       // clamp — the ghost waits at the line
    const i = Math.floor(f);
    const u = f - i;
    const a = i * 4, b = (i + 1) * 4;
    const d = this.data;
    // yaw interpolation via shortest-arc (poses stay within ±π of each other)
    let dy = d[b + 3] - d[a + 3];
    while (dy > Math.PI) dy -= Math.PI * 2;
    while (dy < -Math.PI) dy += Math.PI * 2;
    return {
      x: d[a] + (d[b] - d[a]) * u,
      y: d[a + 1] + (d[b + 1] - d[a + 1]) * u,
      z: d[a + 2] + (d[b + 2] - d[a + 2]) * u,
      yaw: d[a + 3] + dy * u,
    };
  }
}
