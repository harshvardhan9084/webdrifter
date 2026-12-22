// Telemetry overlay: friction circle trace + per-wheel slip/load bars.

import type { CarState } from '../vehicle/carphys';

export class Telemetry {
  canvas: HTMLCanvasElement;
  private trace: [number, number][] = [];
  visible = false;

  constructor() {
    this.canvas = document.createElement('canvas');
    this.canvas.width = 300;
    this.canvas.height = 168;
    this.canvas.className = 'hud-telemetry';
    this.canvas.style.cssText = `
      position: absolute; pointer-events: none;
      left: calc(12px + var(--safe-l)); top: calc(26px + var(--safe-t));
      background: rgba(8,12,20,0.62); border-radius: 10px; display: none;
      border: 1px solid rgba(255,255,255,0.12);
    `;
    document.getElementById('ui')!.appendChild(this.canvas);
  }

  setVisible(v: boolean) {
    this.visible = v;
    this.canvas.style.display = v ? 'block' : 'none';
  }

  update(car: CarState) {
    if (!this.visible) return;
    const g = this.canvas.getContext('2d')!;
    g.clearRect(0, 0, 300, 168);
    // friction circle (left)
    const cx = 84, cy = 84, R = 62;
    g.strokeStyle = 'rgba(255,255,255,0.15)';
    g.lineWidth = 1;
    g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.arc(cx, cy, R / 2, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.moveTo(cx - R, cy); g.lineTo(cx + R, cy); g.moveTo(cx, cy - R); g.lineTo(cx, cy + R); g.stroke();
    // trace
    this.trace.push([car.ayB, car.axB]);
    if (this.trace.length > 130) this.trace.shift();
    g.strokeStyle = 'rgba(255,179,64,0.55)';
    g.lineWidth = 1.5;
    g.beginPath();
    this.trace.forEach(([ay, ax], i) => {
      const px = cx + (ay / 20) * R;   // lateral accel to the right plots right (matches HUD G-meter)
      const py = cy - (ax / 20) * R;   // forward accel up, braking down
      if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
    });
    g.stroke();
    g.fillStyle = '#4dd2ff';
    g.beginPath();
    g.arc(cx + (car.ayB / 20) * R, cy - (car.axB / 20) * R, 4, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(255,255,255,0.6)';
    g.font = '9px monospace';
    g.textAlign = 'center';
    g.fillText('G-G CIRCLE', cx, 160);

    // wheel bars (right): slip angle (orange) + load (cyan) per wheel
    const labels = ['FL', 'FR', 'RL', 'RR'];
    const bx = 180;
    for (let i = 0; i < 4; i++) {
      const w = car.wheels[i];
      const y = 18 + i * 36;
      g.fillStyle = 'rgba(255,255,255,0.6)';
      g.font = '10px monospace';
      g.textAlign = 'left';
      g.fillText(labels[i], bx, y - 4);
      // slip angle bar
      const slipFrac = Math.min(1, Math.abs(w.slipAngle) / 0.9);
      g.fillStyle = 'rgba(255,255,255,0.12)';
      g.fillRect(bx + 26, y - 12, 100, 8);
      g.fillStyle = slipFrac > 0.55 ? '#ff5238' : '#ffb340';
      g.fillRect(bx + 26, y - 12, slipFrac * 100, 8);
      // load bar
      const loadFrac = Math.min(1, w.Fz / 6200);
      g.fillStyle = 'rgba(255,255,255,0.12)';
      g.fillRect(bx + 26, y + 0, 100, 5);
      g.fillStyle = '#4dd2ff';
      g.fillRect(bx + 26, y + 0, loadFrac * 100, 5);
    }
  }
}
