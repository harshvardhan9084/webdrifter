// Drift scoring engine: angle x speed x duration with combo multiplier,
// banking, spin penalty. Feeds HUD + best score persistence.

export class DriftScoring {
  current = 0;
  total = 0;
  best = 0;
  multiplier = 1;
  active = false;
  private idleTime = 0;
  private endGrace = 0.8;
  onBank: ((amount: number, mult: number) => void) | null = null;
  onDrop: ((amount: number) => void) | null = null;

  constructor() {
    try {
      this.best = Number(localStorage.getItem('webdrifter.best') || 0);
    } catch { this.best = 0; }
  }

  /** called every physics step with car state */
  update(dt: number, drifting: boolean, speed: number, driftAngleDeg: number, offRoad: boolean) {
    const worth = drifting && !offRoad && speed > 7 && driftAngleDeg > 11;
    if (worth) {
      this.active = true;
      this.idleTime = 0;
      const pts = speed * driftAngleDeg * dt * 0.55;
      this.current += pts * this.multiplier;
      this.multiplier = Math.min(6, this.multiplier + dt * 0.22);
    } else if (this.active) {
      // spin-out / off-road cancel
      if (offRoad || driftAngleDeg > 120) {
        if (this.onDrop && this.current > 30) this.onDrop(this.current);
        this.current = 0;
        this.multiplier = 1;
        this.active = false;
        this.idleTime = 0;
        return;
      }
      this.idleTime += dt;
      if (this.idleTime > this.endGrace) {
        const amount = Math.round(this.current);
        if (amount > 25) {
          this.total += amount;
          if (this.total > this.best) {
            this.best = this.total;
            try { localStorage.setItem('webdrifter.best', String(this.best)); } catch { /* ignore */ }
          }
          if (this.onBank) this.onBank(amount, this.multiplier);
        }
        this.current = 0;
        this.multiplier = 1;
        this.active = false;
      }
    }
  }

  reset() {
    this.current = 0;
    this.total = 0;
    this.multiplier = 1;
    this.active = false;
  }
}
