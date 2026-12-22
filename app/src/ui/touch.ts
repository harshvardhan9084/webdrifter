// Touch controls: mobile-first, always-landscape (portrait devices get the
// whole game rotated — see core/orient.ts). Three steering schemes, pedals
// (BRAKE left, GAS right, DRIFT above), compact action column, drag-anywhere
// camera look, photo-mode exit. iOS tilt support.

import type { Input } from '../core/input';
import type { Settings } from '../core/settings';
import { orient, toLocal, localRect } from '../core/orient';

export class TouchUI {
  visible = false;
  private root: HTMLDivElement;
  private steerL: HTMLDivElement | null = null;
  private steerR: HTMLDivElement | null = null;
  private slider: HTMLDivElement | null = null;
  private sliderKnob: HTMLDivElement | null = null;
  private tiltHint: HTMLDivElement | null = null;
  private steerZone: HTMLDivElement | null = null;
  private pedalZone: HTMLDivElement | null = null;
  private shiftCol: HTMLDivElement | null = null;
  private topZone: HTMLDivElement | null = null;
  private photoExit: HTMLDivElement | null = null;
  private sliderPointer = -1;
  private tiltRaw = 0;
  private lookPointer = -1;
  private lookLastX = 0;
  private lookLastY = 0;
  private lastPinchDist = 0;

  constructor(private input: Input, private settings: Settings) {
    this.root = document.createElement('div');
    this.root.className = 'wd-touch';
    document.getElementById('ui')!.appendChild(this.root);
    const style = document.createElement('style');
    style.textContent = TOUCH_CSS;
    document.head.appendChild(style);
    this.build();
    window.addEventListener('deviceorientation', (e) => {
      let raw: number;
      if (orient.rotated) {
        // OS stays portrait but the user physically holds the phone landscape
        // (slowroads-style rotated game). In that hold gravity runs along the
        // device X axis, so steering tilt lives in BETA (gamma saturates at ±90).
        // Sign: tipping the left hand down (natural wheel motion) = beta < 0 = steer left.
        raw = e.beta ?? 0;
      } else {
        const angle = (screen.orientation as ScreenOrientation | undefined)?.angle ?? 0;
        if (angle === 90) raw = e.beta ?? 0;
        else if (angle === 270) raw = -(e.beta ?? 0);
        else raw = e.gamma ?? 0;
      }
      this.tiltRaw = raw;
    });
  }

  /** iOS 13+ requires an explicit permission request from a user gesture */
  async requestTilt(): Promise<boolean> {
    type TiltCtor = { requestPermission?: () => Promise<'granted' | 'denied'> };
    const DOE = (window as unknown as { DeviceOrientationEvent?: TiltCtor }).DeviceOrientationEvent;
    if (DOE && typeof DOE.requestPermission === 'function') {
      try {
        const res = await DOE.requestPermission();
        return res === 'granted';
      } catch { return false; }
    }
    return true;
  }

  private btn(cls: string, label: string, parent: HTMLElement): HTMLDivElement {
    const b = document.createElement('div');
    b.className = cls;
    b.textContent = label;
    parent.appendChild(b);
    return b;
  }

  private static buzz(ms = 8) {
    try { navigator.vibrate?.(ms); } catch { /* unsupported */ }
  }

  private build() {
    const t = this.input.touchState();
    // ---- steering zone (bottom-left) ----
    const steerZone = document.createElement('div');
    steerZone.className = 'wd-steerzone';
    this.root.appendChild(steerZone);
    this.steerZone = steerZone;

    this.steerL = this.btn('wd-steerbtn', '◂', steerZone);
    this.steerR = this.btn('wd-steerbtn', '▸', steerZone);
    // physics: steer < 0 turns LEFT on screen
    this.bindHold(this.steerL, () => { t.steer = -1; TouchUI.buzz(6); }, () => { t.steer = 0; });
    this.bindHold(this.steerR, () => { t.steer = 1; TouchUI.buzz(6); }, () => { t.steer = 0; });

    this.slider = document.createElement('div');
    this.slider.className = 'wd-slider';
    this.sliderKnob = document.createElement('div');
    this.sliderKnob.className = 'wd-sliderknob';
    this.slider.appendChild(this.sliderKnob);
    steerZone.appendChild(this.slider);
    this.slider.addEventListener('pointerdown', (e) => {
      this.sliderPointer = e.pointerId;
      const sl = this.slider;
      if (sl) sl.setPointerCapture(e.pointerId);
      this.sliderMove(e);
    });
    this.slider.addEventListener('pointermove', (e) => {
      if (e.pointerId === this.sliderPointer) this.sliderMove(e);
    });
    const sliderEnd = (e: PointerEvent) => {
      if (e.pointerId === this.sliderPointer) {
        this.sliderPointer = -1;
        t.steer = 0;
        this.setKnob(0);
      }
    };
    this.slider.addEventListener('pointerup', sliderEnd);
    this.slider.addEventListener('pointercancel', sliderEnd);

    this.tiltHint = this.btn('wd-tilthint', 'TILT TO STEER', steerZone);

    // ---- pedals (bottom-right): HORN over BRAKE, DRIFT stacked above GAS ----
    const pedalZone = document.createElement('div');
    pedalZone.className = 'wd-pedalzone';
    this.root.appendChild(pedalZone);
    this.pedalZone = pedalZone;

    const gasCol = document.createElement('div');
    gasCol.className = 'wd-gascol';

    // ---- manual gearbox paddles (left of brake; hidden while autoGear on) ----
    const shiftCol = document.createElement('div');
    shiftCol.className = 'wd-shiftcol';
    const shUp = this.btn('wd-shiftpaddle', '\u25b2', shiftCol);
    const shDn = this.btn('wd-shiftpaddle', '\u25bc', shiftCol);
    this.bindHold(shUp, () => { t.shiftUp = true; TouchUI.buzz(8); }, () => { t.shiftUp = false; });
    this.bindHold(shDn, () => { t.shiftDown = true; TouchUI.buzz(8); }, () => { t.shiftDown = false; });
    pedalZone.appendChild(shiftCol);
    this.shiftCol = shiftCol;
    shiftCol.style.display = 'none';

    // HORN sits above BRAKE in its own column (fits inside the gas column's
    // height envelope: 44+96+10 < 60+96+10 — no layout shift, no new overlaps)
    const brakeCol = document.createElement('div');
    brakeCol.className = 'wd-gascol';
    const horn = this.btn('wd-horn', 'HORN', brakeCol);
    const brk = this.btn('wd-pedal wd-brake', 'BRAKE', brakeCol);
    pedalZone.appendChild(brakeCol);
    pedalZone.appendChild(gasCol);
    const hand = this.btn('wd-handbrake', 'DRIFT', gasCol);
    const gas = this.btn('wd-pedal wd-gas', 'GAS', gasCol);        // rightmost = throttle, like a real car
    this.bindHold(brk, () => { t.brake = 1; }, () => { t.brake = 0; });
    this.bindHold(gas, () => { t.throttle = 1; }, () => { t.throttle = 0; });
    this.bindHold(hand, () => { t.handbrake = true; TouchUI.buzz(14); }, () => { t.handbrake = false; });
    this.bindHold(horn, () => { t.horn = true; TouchUI.buzz(10); }, () => { t.horn = false; });

    // ---- action column (right edge) ----
    const top = document.createElement('div');
    top.className = 'wd-topbtns';
    this.root.appendChild(top);
    this.topZone = top;
    const mk = (label: string, onDown: () => void) => {
      const b = this.btn('wd-topbtn', label, top);
      b.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        TouchUI.buzz(5);
        onDown();
      });
      return b;
    };
    mk('CAM', () => { t.camNext = true; setTimeout(() => { t.camNext = false; }, 120); });
    mk('MAP', () => { this.onMap?.(); });
    mk('RST', () => { t.reset = true; setTimeout(() => { t.reset = false; }, 120); });
    mk('PHOTO', () => { t.photo = true; setTimeout(() => { t.photo = false; }, 120); });
    mk('❙❙', () => { this.onPause?.(); });

    // ---- camera look: drag on empty screen ----
    const look = document.createElement('div');
    look.className = 'wd-lookzone';
    this.root.appendChild(look);
    look.addEventListener('pointerdown', (e) => {
      this.lookPointer = e.pointerId;
      const p = toLocal(e.clientX, e.clientY);
      this.lookLastX = p.x; this.lookLastY = p.y;
      look.setPointerCapture(e.pointerId);
    });
    look.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.lookPointer) return;
      if (active.size >= 2) return; // two fingers = pinch zoom, not look
      const p = toLocal(e.clientX, e.clientY);
      t.lookX += (p.x - this.lookLastX) * 0.0042;
      t.lookY += (p.y - this.lookLastY) * 0.0038;
      t.zoom = 1;
      this.lookLastX = p.x; this.lookLastY = p.y;
    });
    const lookEnd = (e: PointerEvent) => {
      if (e.pointerId === this.lookPointer) this.lookPointer = -1;
    };
    look.addEventListener('pointerup', lookEnd);
    look.addEventListener('pointercancel', lookEnd);

    // pinch zoom via two pointers on look zone (distances are rotation-safe)
    const active = new Map<number, { x: number; y: number }>();
    look.addEventListener('pointerdown', (e) => { active.set(e.pointerId, { x: e.clientX, y: e.clientY }); });
    look.addEventListener('pointermove', (e) => {
      if (!active.has(e.pointerId)) return;
      active.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (active.size === 2) {
        const pts = [...active.values()];
        const d0 = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        if (this.lastPinchDist > 0) {
          t.zoom = clampNum(this.lastPinchDist / d0, 0.85, 1.18);
        }
        this.lastPinchDist = d0;
      }
    });
    const pinchEnd = (e: PointerEvent) => {
      active.delete(e.pointerId);
      if (active.size < 2) this.lastPinchDist = 0;
      if (active.size < 2) t.zoom = 1;
    };
    look.addEventListener('pointerup', pinchEnd);
    look.addEventListener('pointercancel', pinchEnd);

    // ---- photo mode exit ----
    const px = document.createElement('div');
    px.className = 'wd-photoexit';
    px.textContent = '✕ EXIT';
    px.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      this.onPhotoExit?.();
    });
    this.root.appendChild(px);
    this.photoExit = px;

    this.applyScheme();
  }

  private setKnob(centered: number) {
    // centered: -1 (full left) .. +1 (full right); knob slides around center
    const k = this.sliderKnob;
    if (!k) return;
    const half = 50 * Math.abs(centered);
    k.style.width = `${half}%`;
    if (centered >= 0) {
      k.style.left = '50%';
      k.style.right = 'auto';
    } else {
      k.style.left = 'auto';
      k.style.right = '50%';
    }
  }

  onMap: (() => void) | null = null;
  onPause: (() => void) | null = null;
  onPhotoExit: (() => void) | null = null;

  private sliderMove(e: PointerEvent) {
    const sl = this.slider;
    if (!sl) return;
    const rect = localRect(sl);
    const p = toLocal(e.clientX, e.clientY);
    const frac = clampNum((p.x - rect.x) / rect.w, 0, 1);
    // center = neutral; left half = steer left (negative), right half = steer right
    const centered = (frac - 0.5) * 2;
    const s = clampNum(centered * 1.6, -1, 1);
    this.input.touchState().steer = s;
    this.setKnob(clampNum(centered, -1, 1));
  }

  private bindHold(el: HTMLElement, down: () => void, up: () => void) {
    el.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      el.setPointerCapture(e.pointerId);
      el.classList.add('wd-active');
      down();
    });
    const end = () => {
      el.classList.remove('wd-active');
      up();
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    el.addEventListener('lostpointercapture', end);
  }

  applyScheme() {
    const s = this.settings.steerScheme;
    // leaving a scheme must release whatever it was holding
    this.input.touchState().steer = 0;
    this.setKnob(0);
    this.steerL!.style.display = s === 'buttons' ? 'flex' : 'none';
    this.steerR!.style.display = s === 'buttons' ? 'flex' : 'none';
    this.slider!.style.display = s === 'slider' ? 'block' : 'none';
    this.tiltHint!.style.display = s === 'tilt' ? 'block' : 'none';
  }

  /** manual gearbox paddles (called from applySettings when autoGear changes) */
  setManualMode(on: boolean) {
    if (this.shiftCol) this.shiftCol.style.display = on ? 'flex' : 'none';
  }

  setVisible(v: boolean) {
    this.visible = v;
    this.root.style.display = v ? 'block' : 'none';
    document.body.classList.toggle('wd-touch-mode', v);
  }

  /** photo mode: hide driving controls, show only exit + look drag */
  setPhotoMode(on: boolean) {
    if (!this.visible) return;
    if (this.steerZone) this.steerZone.style.display = on ? 'none' : '';
    if (this.pedalZone) this.pedalZone.style.display = on ? 'none' : '';
    if (this.topZone) this.topZone.style.display = on ? 'none' : '';
    if (this.photoExit) this.photoExit.style.display = on ? 'flex' : 'none';
  }

  update() {
    // feed tilt each frame
    if (this.settings.steerScheme === 'tilt') {
      this.input.tiltGamma = this.tiltRaw;
    } else {
      this.input.tiltGamma = 0;
    }
  }
}

function clampNum(v: number, lo: number, hi: number) {
  return v < lo ? lo : v > hi ? hi : v;
}

const TOUCH_CSS = `
.wd-touch { position: absolute; inset: 0; pointer-events: none; z-index: 5; }
.wd-touch > div { pointer-events: auto; }
.wd-lookzone { position: absolute; inset: 0; touch-action: none; z-index: 0; }

.wd-steerzone {
  position: absolute; left: calc(12px + var(--safe-l)); bottom: calc(12px + var(--safe-b));
  display: flex; gap: 12px; align-items: flex-end; z-index: 2;
}
.wd-steerbtn {
  width: 84px; height: 84px; border-radius: 22px;
  background: rgba(16,22,34,0.42); border: 1.5px solid rgba(255,255,255,0.22);
  backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
  color: #fff; font-size: 34px; display: flex; align-items: center; justify-content: center;
  touch-action: none; user-select: none;
  box-shadow: 0 4px 16px rgba(0,0,0,0.25);
  transition: transform 60ms, background 80ms, border-color 80ms;
}
.wd-steerbtn.wd-active {
  background: rgba(77,210,255,0.30); border-color: rgba(77,210,255,0.85);
  transform: scale(0.94);
  box-shadow: 0 0 22px rgba(77,210,255,0.35);
}
.wd-slider {
  width: min(40cqw, 300px); height: 62px; border-radius: 18px;
  background: rgba(16,22,34,0.42); border: 1.5px solid rgba(255,255,255,0.22);
  backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
  position: relative; touch-action: none;
}
.wd-slider::before {
  content: ''; position: absolute; left: 50%; top: 12px; bottom: 12px; width: 2px;
  background: rgba(255,255,255,0.35); transform: translateX(-1px); border-radius: 2px;
}
.wd-sliderknob {
  position: absolute; top: 8px; bottom: 8px; left: 50%; width: 0;
  background: rgba(255,179,64,0.42); border-radius: 12px;
  border-right: 2.5px solid rgba(255,179,64,0.9);
}
.wd-tilthint {
  font-size: 11px; color: rgba(255,255,255,0.55); letter-spacing: .2em;
  background: none; border: none; padding-bottom: 20px;
  text-shadow: 0 1px 6px rgba(0,0,0,.8);
}

.wd-pedalzone {
  position: absolute; right: calc(12px + var(--safe-r)); bottom: calc(12px + var(--safe-b));
  display: flex; gap: 12px; align-items: flex-end; z-index: 2;
}
.wd-gascol { display: flex; flex-direction: column; gap: 10px; align-items: stretch; }
.wd-shiftcol { display: flex; flex-direction: column; gap: 10px; align-items: stretch; }
.wd-shiftpaddle {
  width: 62px; height: 44px; border-radius: 14px;
  background: rgba(16,22,34,0.42); border: 1.5px solid rgba(255,255,255,0.22);
  backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
  color: rgba(255,255,255,0.85); font-size: 16px; font-weight: 800;
  display: flex; align-items: center; justify-content: center;
  touch-action: none; user-select: none;
  transition: transform 60ms, background 80ms;
}
.wd-shiftpaddle.wd-active { background: rgba(255,179,64,0.4); transform: scale(0.94); }
.wd-pedal {
  width: 96px; height: 96px; border-radius: 24px;
  background: rgba(16,22,34,0.42); border: 1.5px solid rgba(255,255,255,0.22);
  backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
  color: #fff; font-size: 15px; font-weight: 800; letter-spacing: .1em;
  display: flex; align-items: center; justify-content: center; touch-action: none;
  user-select: none; box-shadow: 0 4px 16px rgba(0,0,0,0.25);
  transition: transform 60ms, background 80ms, border-color 80ms;
}
.wd-gas { background: rgba(38,120,74,0.34); border-color: rgba(77,210,127,0.55); }
.wd-brake { background: rgba(128,40,28,0.34); border-color: rgba(255,82,56,0.55); }
.wd-pedal.wd-active { transform: scale(0.94); }
.wd-gas.wd-active {
  background: rgba(77,210,127,0.45); border-color: rgba(77,210,127,0.95);
  box-shadow: 0 0 24px rgba(77,210,127,0.4);
}
.wd-brake.wd-active {
  background: rgba(255,82,56,0.45); border-color: rgba(255,82,56,0.95);
  box-shadow: 0 0 24px rgba(255,82,56,0.4);
}
.wd-handbrake {
  width: 96px; height: 60px; border-radius: 18px;
  background: rgba(120,80,18,0.38); border: 1.5px solid rgba(255,179,64,0.7);
  backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
  color: #ffcf8a; font-size: 15px; font-weight: 800; letter-spacing: .14em;
  display: flex; align-items: center; justify-content: center;
  touch-action: none; user-select: none;
  transition: transform 60ms, background 80ms;
}
.wd-handbrake.wd-active {
  background: rgba(255,179,64,0.5); color: #fff;
  transform: scale(0.94);
  box-shadow: 0 0 26px rgba(255,179,64,0.45);
}

.wd-horn {
  height: 44px; border-radius: 14px;
  background: rgba(16,22,34,0.42); border: 1.5px solid rgba(255,255,255,0.22);
  backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
  color: rgba(255,255,255,0.8); font-size: 11.5px; font-weight: 800; letter-spacing: .14em;
  display: flex; align-items: center; justify-content: center;
  touch-action: none; user-select: none;
  transition: transform 60ms, background 80ms;
}
.wd-horn.wd-active {
  background: rgba(255,210,120,0.5); color: #fff;
  transform: scale(0.94);
  box-shadow: 0 0 20px rgba(255,179,64,0.4);
}

.wd-topbtns {
  position: absolute; right: calc(10px + var(--safe-r)); top: calc(10px + var(--safe-t));
  display: flex; flex-direction: column; gap: 8px; z-index: 2;
}
.wd-topbtn {
  min-width: 52px; height: 42px; padding: 0 10px; border-radius: 13px;
  background: rgba(16,22,34,0.5); border: 1px solid rgba(255,255,255,0.18);
  backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
  color: rgba(255,255,255,0.88); font-size: 11.5px; font-weight: 700; letter-spacing: .06em;
  display: flex; align-items: center; justify-content: center; touch-action: none;
  user-select: none; transition: background 80ms, transform 60ms;
}
.wd-topbtn:active { background: rgba(255,255,255,0.22); transform: scale(0.95); }

.wd-photoexit {
  position: absolute; right: calc(12px + var(--safe-r)); top: calc(12px + var(--safe-t));
  min-width: 88px; height: 44px; padding: 0 14px; border-radius: 13px;
  background: rgba(16,22,34,0.55); border: 1px solid rgba(255,255,255,0.25);
  backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
  color: #fff; font-size: 13px; font-weight: 700; letter-spacing: .08em;
  display: none; align-items: center; justify-content: center; touch-action: none;
  z-index: 2;
}
.wd-active { background: rgba(255,255,255,0.30) !important; }

/* smaller phones (or rotated portrait): shrink controls a bit */
body.wd-small .wd-steerbtn { width: 72px; height: 72px; font-size: 28px; }
body.wd-small .wd-pedal { width: 84px; height: 84px; }
body.wd-small .wd-handbrake { width: 84px; height: 52px; }
body.wd-small .wd-shiftpaddle { width: 54px; height: 38px; font-size: 14px; }
body.wd-small .wd-horn { height: 38px; font-size: 10.5px; }
body.wd-small .wd-slider { height: 54px; }
body.wd-small .wd-topbtn { height: 38px; min-width: 46px; font-size: 10.5px; }
`;
