// HUD: speedo gauge, gear, G-meter, drift score, lap timer, fps, minimap, toasts.

import { clamp, fmtTime, TAU } from '../core/mathx';
import type { CarState } from '../vehicle/carphys';
import type { LoopStats } from '../core/loop';
import type { DriftScoring } from '../game/scoring';
import { ZONES } from '../world/zones';

export class Hud {
  root: HTMLDivElement;
  private speedo: HTMLCanvasElement;
  private gmeter: HTMLCanvasElement;
  private scoreEl: HTMLDivElement;
  private scoreTotal: HTMLDivElement;
  private multEl: HTMLDivElement;
  private lapEl: HTMLDivElement;
  private fpsEl: HTMLDivElement;
  private toastEl: HTMLDivElement;
  private gearEl: HTMLDivElement;
  private camEl: HTMLDivElement;
  private autoEl: HTMLDivElement;
  private autoTxt = '';
  private minimap: HTMLCanvasElement;
  private toastTimer = 0;
  private segData: number[] = [];

  constructor(private units: 'kmh' | 'mph') {
    this.root = document.getElementById('ui') as HTMLDivElement;

    const wrap = (cls: string, html: string) => {
      const d = document.createElement('div');
      d.className = cls;
      d.innerHTML = html;
      this.root.appendChild(d);
      return d;
    };

    // speedo bottom-left (desktop) — bottom-left is steering on touch, HUD adapts via CSS
    this.speedo = document.createElement('canvas');
    this.speedo.width = 240; this.speedo.height = 150;
    this.speedo.className = 'hud-speedo';
    this.root.appendChild(this.speedo);
    this.gearEl = wrap('hud-gear', 'D');

    this.gmeter = document.createElement('canvas');
    this.gmeter.width = 110; this.gmeter.height = 110;
    this.gmeter.className = 'hud-gmeter';
    this.root.appendChild(this.gmeter);

    this.scoreEl = wrap('hud-score', '');
    this.scoreTotal = wrap('hud-total', 'SCORE 0');
    this.multEl = wrap('hud-mult', '');
    this.lapEl = wrap('hud-lap', '');
    this.fpsEl = wrap('hud-fps', '');
    this.camEl = wrap('hud-cam', '');
    this.autoEl = wrap('hud-auto', '');
    this.toastEl = wrap('hud-toast', '');

    this.minimap = document.createElement('canvas');
    this.minimap.width = 180; this.minimap.height = 180;
    this.minimap.className = 'hud-minimap';
    this.root.appendChild(this.minimap);

    const style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);
  }

  toast(msg: string, ms = 2200) {
    this.toastEl.textContent = msg;
    this.toastEl.style.opacity = '1';
    this.toastTimer = ms / 1000;
  }

  setCamLabel(s: string) {
    this.camEl.textContent = s;
    this.camEl.style.opacity = '1';
    setTimeout(() => { this.camEl.style.opacity = '0.55'; }, 1400);
  }

  /** driver-assistance pill: '' hides */
  setAuto(label: string) {
    if (label === this.autoTxt) return;
    this.autoTxt = label;
    this.autoEl.textContent = label;
    this.autoEl.style.opacity = label ? '1' : '0';
  }

  setMinimapSegs(data: number[]) { this.segData = data; }

  setUnits(u: 'kmh' | 'mph') { this.units = u; }

  update(dt: number, car: CarState, stats: LoopStats, scoring: DriftScoring, lap: { active: boolean; current: number; last: number; best: number }, showFps: boolean) {
    // speedo
    const g = this.speedo.getContext('2d')!;
    const W = 240, H = 150;
    g.clearRect(0, 0, W, H);
    const cx = W / 2, cy = H * 0.92, R = 100;
    const speedVal = this.units === 'kmh' ? car.speed * 3.6 : car.speed * 2.237;
    const maxV = this.units === 'kmh' ? 300 : 190;
    const a0 = Math.PI * 1.05, a1 = Math.PI * 1.95;
    // backdrop half-disc (readability over bright road/sky)
    g.fillStyle = 'rgba(10,14,22,0.42)';
    g.beginPath();
    g.arc(cx, cy, R + 12, Math.PI, Math.PI * 2);
    g.closePath();
    g.fill();
    g.lineCap = 'round';
    // arc
    g.lineWidth = 9;
    g.strokeStyle = 'rgba(255,255,255,0.14)';
    g.beginPath(); g.arc(cx, cy, R, a0, a1); g.stroke();
    const frac = clamp(speedVal / maxV, 0, 1);
    const grad = g.createLinearGradient(0, 0, W, 0);
    grad.addColorStop(0, '#4dd2ff'); grad.addColorStop(1, '#ffb340');
    g.strokeStyle = frac > 0.82 ? '#ff5238' : grad;
    g.beginPath(); g.arc(cx, cy, R, a0, a0 + (a1 - a0) * frac); g.stroke();
    // ticks
    g.lineWidth = 2;
    g.strokeStyle = 'rgba(255,255,255,0.3)';
    for (let i = 0; i <= 10; i++) {
      const a = a0 + (a1 - a0) * (i / 10);
      g.beginPath();
      g.moveTo(cx + Math.cos(a) * (R - 14), cy + Math.sin(a) * (R - 14));
      g.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
      g.stroke();
    }
    // needle
    const na = a0 + (a1 - a0) * frac;
    g.strokeStyle = '#fff';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(cx, cy);
    g.lineTo(cx + Math.cos(na) * (R - 22), cy + Math.sin(na) * (R - 22));
    g.stroke();
    // pivot dot
    g.fillStyle = '#ffb340';
    g.beginPath(); g.arc(cx, cy, 4.5, 0, Math.PI * 2); g.fill();
    // digital
    g.textAlign = 'center';
    g.fillStyle = '#fff';
    g.font = 'bold 32px ui-monospace, monospace';
    g.fillText(String(Math.round(speedVal)), cx, cy - 18);
    g.font = '10px ui-monospace, monospace';
    g.fillStyle = 'rgba(255,255,255,0.55)';
    g.fillText(this.units.toUpperCase(), cx, cy + 14);

    // gear pill
    this.gearEl.textContent = car.gear === -1 ? 'R' : car.gear === 0 ? 'N' : String(car.gear);

    // G meter
    const gg = this.gmeter.getContext('2d')!;
    gg.clearRect(0, 0, 110, 110);
    gg.strokeStyle = 'rgba(255,255,255,0.16)';
    gg.lineWidth = 1;
    for (const r of [22, 44]) { gg.beginPath(); gg.arc(55, 55, r, 0, TAU); gg.stroke(); }
    gg.beginPath(); gg.moveTo(55, 8); gg.lineTo(55, 102); gg.moveTo(8, 55); gg.lineTo(102, 55); gg.stroke();
    const gx = 55 + clamp(car.ayB / 22, -1, 1) * 44;  // lateral: accel toward screen-right pushes dot right
    const gy2 = 55 - clamp(car.axB / 22, -1, 1) * 44;  // forward accel up
    gg.fillStyle = '#ffb340';
    gg.beginPath(); gg.arc(gx, gy2, 5, 0, TAU); gg.fill();
    gg.strokeStyle = 'rgba(255,179,64,0.4)';
    gg.beginPath(); gg.arc(gx, gy2, 12, 0, TAU); gg.stroke();

    // score
    if (scoring.active) {
      this.scoreEl.textContent = `+${Math.round(scoring.current)}`;
      this.multEl.textContent = `x${scoring.multiplier.toFixed(1)}`;
      this.scoreEl.style.opacity = '1';
      this.multEl.style.opacity = '1';
    } else {
      this.scoreEl.style.opacity = '0';
      this.multEl.style.opacity = '0';
    }
    this.scoreTotal.textContent = `SCORE ${Math.round(scoring.total)}  BEST ${Math.round(scoring.best)}`;

    // lap
    if (lap.active) {
      this.lapEl.innerHTML = `TIME ${fmtTime(lap.current)}<br>LAST ${fmtTime(lap.last)} · BEST ${fmtTime(lap.best)}`;
      this.lapEl.style.opacity = '1';
    } else this.lapEl.style.opacity = '0';

    // fps
    this.fpsEl.textContent = showFps
      ? `${stats.fps.toFixed(0)} FPS · phys ${stats.stepMs.toFixed(1)}ms · ren ${stats.renderMs.toFixed(1)}ms`
      : '';

    // toast fade
    if (this.toastTimer > 0) {
      this.toastTimer -= dt;
      if (this.toastTimer <= 0.4) this.toastEl.style.opacity = String(Math.max(0, this.toastTimer / 0.4));
    }

    // minimap (every other frame is fine)
    this.drawMinimap(car);
  }

  private drawMinimap(car: CarState) {
    const g = this.minimap.getContext('2d')!;
    const W = 180;
    g.clearRect(0, 0, W, W);
    g.fillStyle = 'rgba(10,14,22,0.55)';
    g.beginPath(); g.arc(W / 2, W / 2, W / 2 - 2, 0, TAU); g.fill();
    g.save();
    g.beginPath(); g.arc(W / 2, W / 2, W / 2 - 3, 0, TAU); g.clip();
    const scale = W / 900; // 450m radius view
    const tx = (x: number) => W / 2 + (x - car.x) * scale;
    const tz = (z: number) => W / 2 + (z - car.z) * scale;
    // roads
    g.strokeStyle = 'rgba(180,190,205,0.7)';
    g.lineWidth = 2;
    const d = this.segData;
    g.beginPath();
    for (let i = 0; i < d.length; i += 8) {
      g.moveTo(tx(d[i]), tz(d[i + 2]));
      g.lineTo(tx(d[i + 3]), tz(d[i + 5]));
    }
    g.stroke();
    // zones
    g.fillStyle = '#ffb340';
    for (const z of ZONES) {
      g.beginPath(); g.arc(tx(z.x), tz(z.z), 4, 0, TAU); g.fill();
    }
    // player arrow (canvas +y is world +Z: north-up map, arrow follows yaw)
    g.save();
    g.translate(W / 2, W / 2);
    g.rotate(car.yaw);
    g.fillStyle = '#4dd2ff';
    g.beginPath();
    g.moveTo(7, 0); g.lineTo(-5, 4.5); g.lineTo(-5, -4.5); g.closePath();
    g.fill();
    g.restore();
    g.restore();
  }
}

const CSS = `
/* every direct #ui child is a passive overlay — EXCEPT the menu root, which
   must take pointer input (pause/settings/garage/map). The old blanket rule
   out-specifies .wd-menu-root's pointer-events:auto and made every menu
   button unclickable. */
#ui > div:not(.wd-menu-root) { position: absolute; pointer-events: none; }
.hud-speedo { position: absolute; left: calc(14px + var(--safe-l)); bottom: calc(8px + var(--safe-b)); }
.hud-gear {
  position: absolute;
  left: calc(150px + var(--safe-l)); bottom: calc(88px + var(--safe-b));
  font-size: 26px; font-weight: 800; color: #ffb340;
  background: rgba(10,14,22,0.5); border: 1px solid rgba(255,179,64,0.35);
  border-radius: 10px; padding: 2px 12px; min-width: 44px; text-align: center;
}
.hud-gmeter { position: absolute; left: calc(200px + var(--safe-l)); bottom: calc(10px + var(--safe-b)); opacity: .85; }
.hud-score {
  right: calc(50% + 60px); top: 34%; transform: translateX(50%);
  font-size: 42px; font-weight: 900; color: #ffb340; text-shadow: 0 2px 18px rgba(0,0,0,.7);
  opacity: 0; transition: opacity .25s;
}
.hud-mult {
  right: 50%; top: calc(34% + 52px); transform: translateX(50%);
  font-size: 20px; font-weight: 700; color: #4dd2ff; opacity: 0; transition: opacity .25s;
}
.hud-total {
  right: calc(16px + var(--safe-r)); top: calc(62px + var(--safe-t));
  font-size: 14px; color: rgba(255,255,255,.85); text-shadow: 0 1px 8px rgba(0,0,0,.8);
  text-align: right;
}
.hud-lap {
  right: calc(16px + var(--safe-r)); top: calc(106px + var(--safe-t));
  font-size: 13px; color: #dfe6f0; text-align: right; opacity: 0; transition: opacity .3s;
  line-height: 1.5;
}
.hud-fps {
  left: calc(12px + var(--safe-l)); top: calc(8px + var(--safe-t));
  font-size: 10px; color: rgba(255,255,255,.5); letter-spacing: .05em;
}
.hud-cam {
  left: 50%; top: calc(10px + var(--safe-t)); transform: translateX(-50%);
  font-size: 12px; letter-spacing: .3em; color: rgba(255,255,255,.8); transition: opacity .5s;
}
.hud-auto {
  left: 50%; top: calc(32px + var(--safe-t)); transform: translateX(-50%);
  font-size: 11px; font-weight: 800; letter-spacing: .22em; color: #0f131a;
  background: rgba(77,210,255,0.85); border-radius: 999px; padding: 3px 12px;
  opacity: 0; transition: opacity .3s;
}
.hud-toast {
  left: 50%; bottom: 26%; transform: translateX(-50%);
  font-size: 16px; font-weight: 700; color: #fff;
  background: rgba(14,20,30,0.62); border: 1px solid rgba(255,255,255,0.16);
  border-radius: 999px; padding: 9px 20px;
  backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
  text-shadow: none; white-space: nowrap;
  opacity: 0; transition: opacity .3s; letter-spacing: .08em;
}
.hud-minimap { position: absolute; right: calc(16px + var(--safe-r)); bottom: calc(16px + var(--safe-b)); width: 150px; height: 150px; }

/* ---- touch mode: controls own the corners, HUD moves to free space ---- */
body.wd-touch-mode .hud-speedo {
  left: 50%; transform: translateX(-50%);
  bottom: calc(10px + var(--safe-b)); width: 200px; height: 125px;
}
body.wd-touch-mode .hud-gear {
  left: calc(50% + 46px); bottom: calc(64px + var(--safe-b)); font-size: 22px;
  padding: 1px 10px; min-width: 38px;
}
body.wd-touch-mode .hud-gmeter { display: none; }
body.wd-touch-mode .hud-minimap {
  left: calc(12px + var(--safe-l)); right: auto; bottom: auto;
  top: calc(28px + var(--safe-t)); width: 112px; height: 112px;
}
body.wd-touch-mode .hud-score { font-size: 34px; }
body.wd-touch-mode.wd-small .hud-speedo { width: 170px; height: 106px; }
body.wd-touch-mode.wd-small .hud-gear { left: calc(50% + 40px); bottom: calc(56px + var(--safe-b)); font-size: 19px; }
body.wd-touch-mode.wd-small .hud-minimap { width: 96px; height: 96px; top: calc(24px + var(--safe-t)); }
`;
