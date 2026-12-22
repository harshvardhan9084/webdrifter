// Input aggregation: keyboard + gamepad + touch/tilt -> single InputState each frame.
// ui/touch.ts writes into `touch` fields; here we merge everything with sensible priority.

import { clamp } from './mathx';
import { Settings } from './settings';

export interface InputState {
  throttle: number;   // 0..1
  brake: number;      // 0..1
  steer: number;      // -1..1 (+1 = turn RIGHT on screen, -1 = left)
  handbrake: boolean;
  clutchKick: boolean;
  shiftUp: boolean;   // edge
  shiftDown: boolean; // edge
  // camera
  lookX: number;      // radians delta this frame (orbit/free)
  lookY: number;
  zoom: number;       // multiplicative delta this frame
  camNext: boolean;   // edge
  // free cam
  flyF: number; flyB: number; flyL: number; flyR: number; flyUp: number; flyDown: number;
  // gameplay edges
  reset: boolean;
  photo: boolean;
  horn: boolean;
}

export class Input {
  state: InputState = blank();
  private keys = new Set<string>();
  private prevShiftUp = false;
  private prevShiftDown = false;
  private prevCam = false;
  private prevReset = false;
  private prevPhoto = false;
  private gamepadIndex = -1;
  private touch = {
    throttle: 0, brake: 0, steer: 0, handbrake: false, horn: false,
    lookX: 0, lookY: 0, zoom: 1, shiftUp: false, shiftDown: false,
    camNext: false, reset: false, photo: false,
  };
  // mouse look deltas (accumulated by game.ts canvas handlers, consumed in poll)
  private mLookX = 0;
  private mLookY = 0;
  private mZoom = 1;
  tiltGamma = 0; // device orientation, set by touch UI when scheme=tilt
  freeCamActive = false;

  private keyThrottle = 0;
  private keyBrake = 0;
  private keySteer = 0;

  constructor(private settings: Settings) {
    const prevent = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space']);
    window.addEventListener('keydown', (e) => {
      if (e.repeat) return;
      this.keys.add(e.code);
      this.syncKeyAxes();
      // live lookup: rebinds take effect immediately
      if (prevent.has(e.code) || Object.values(this.settings.binds).includes(e.code)) e.preventDefault();
    });
    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
      this.syncKeyAxes();
    });
    window.addEventListener('blur', () => { this.keys.clear(); this.syncKeyAxes(); });
    window.addEventListener('gamepadconnected', (e) => {
      this.gamepadIndex = (e as GamepadEvent).gamepad.index;
    });
    window.addEventListener('gamepaddisconnected', () => { this.gamepadIndex = -1; });
  }

  private syncKeyAxes() {
    const k = this.keys;
    const B = this.settings.binds;
    const up = k.has(B.throttle) || k.has('ArrowUp');
    const dn = k.has(B.brake) || k.has('ArrowDown');
    const lf = k.has(B.left) || k.has('ArrowLeft');
    const rt = k.has(B.right) || k.has('ArrowRight');
    this.keyThrottle = up ? 1 : 0;
    this.keyBrake = dn ? 1 : 0;
    // physics: steer > 0 rotates wheels toward screen-right. A/Left => -1.
    this.keySteer = (lf ? -1 : 0) + (rt ? 1 : 0);
  }

  /** Touch UI calls these */
  touchState() { return this.touch; }

  /** desktop mouse look (call from canvas pointer handlers) */
  mouseLook(dx: number, dy: number) { this.mLookX += dx; this.mLookY += dy; }

  /** desktop wheel zoom (multiplicative, >1 = zoom out) */
  wheelZoom(f: number) { this.mZoom *= f; }

  poll(dt: number, freeCam: boolean): InputState {
    const s = this.state;

    // --- keyboard ---
    const B = this.settings.binds;
    let thr = this.keyThrottle;
    let brk = this.keyBrake;
    let steer = this.keySteer;
    const hand = this.keys.has(B.handbrake);
    freeCam = freeCam || this.freeCamActive;
    const flyF = freeCam && (this.keys.has(B.throttle) || this.keys.has('ArrowUp'));
    const flyB = freeCam && (this.keys.has(B.brake) || this.keys.has('ArrowDown'));
    const flyL = freeCam && this.keys.has(B.left);
    const flyR = freeCam && this.keys.has(B.right);
    const flyUp = freeCam && (this.keys.has(B.shiftUp) || this.keys.has('ShiftLeft'));
    const flyDn = freeCam && (this.keys.has(B.shiftDown) || this.keys.has('ControlLeft'));

    // --- gamepad (standard mapping) ---
    let gShiftUp = false, gShiftDn = false, gCam = false, gReset = false, gPhoto = false, gHand = false, gHorn = false;
    const gp = this.gamepadIndex >= 0 ? navigator.getGamepads()[this.gamepadIndex] : null;
    if (gp) {
      const ax = gp.axes;
      const dz = (v: number) => (Math.abs(v) < 0.12 ? 0 : v);
      const gSteer = dz(ax[0] ?? 0);
      if (Math.abs(gSteer) > 0.01) steer = expoCurve(gSteer); // stick right => steer right
      const rt = gp.buttons[7]?.value ?? 0;
      const lt = gp.buttons[6]?.value ?? 0;
      if (rt > 0.02) thr = Math.max(thr, rt);
      if (lt > 0.02) brk = Math.max(brk, lt);
      gHand = !!gp.buttons[1]?.pressed;            // B
      gShiftUp = !!gp.buttons[5]?.pressed;         // RB
      gShiftDn = !!gp.buttons[4]?.pressed;         // LB
      gCam = !!gp.buttons[3]?.pressed;             // Y
      gReset = !!gp.buttons[2]?.pressed;           // X
      gPhoto = !!gp.buttons[8]?.pressed;           // Back
      gHorn = !!gp.buttons[0]?.pressed;            // A
      // right stick look
      const lx = dz(ax[2] ?? 0), ly = dz(ax[3] ?? 0);
      if (Math.abs(lx) > 0.05) s.lookX += lx * 2.6 * dt;
      if (Math.abs(ly) > 0.05) s.lookY += ly * 2.0 * dt * (this.settings.invertLookY ? -1 : 1);
    }

    // --- touch ---
    const t = this.touch;
    if (t.throttle > 0) thr = Math.max(thr, t.throttle);
    if (t.brake > 0) brk = Math.max(brk, t.brake);
    if (Math.abs(t.steer) > 0.001) steer = t.steer;

    // --- tilt steering ---
    if (this.settings.steerScheme === 'tilt' && this.tiltGamma !== 0) {
      const g = clamp(this.tiltGamma / (28 / this.settings.tiltSens), -1, 1);
      if (Math.abs(g) > 0.02) steer = expoCurve(g);
    }

    // handbrake / edges
    const shiftUp = this.keys.has(B.shiftUp) || t.shiftUp || gShiftUp;
    const shiftDn = this.keys.has(B.shiftDown) || t.shiftDown || gShiftDn;
    const cam = this.keys.has(B.camera) || t.camNext || gCam;
    const reset = this.keys.has(B.reset) || t.reset || gReset;
    const photo = this.keys.has(B.photo) || t.photo || gPhoto;

    s.throttle = thr;
    s.brake = brk;
    s.steer = steer;
    s.handbrake = hand || t.handbrake || gHand;
    s.clutchKick = this.keys.has(B.clutch) && thr > 0.5;
    s.shiftUp = shiftUp && !this.prevShiftUp;
    s.shiftDown = shiftDn && !this.prevShiftDown;
    s.camNext = cam && !this.prevCam;
    s.reset = reset && !this.prevReset;
    s.photo = photo && !this.prevPhoto;
    s.horn = this.keys.has(B.horn) || gHorn || t.horn;
    s.lookX += this.mLookX + t.lookX;
    s.lookY += (this.mLookY + t.lookY) * (this.settings.invertLookY ? -1 : 1);
    s.zoom = t.zoom * this.mZoom;
    s.flyF = flyF ? 1 : 0; s.flyB = flyB ? 1 : 0;
    s.flyL = flyL ? 1 : 0; s.flyR = flyR ? 1 : 0;
    s.flyUp = flyUp ? 1 : 0; s.flyDown = flyDn ? 1 : 0;

    this.prevShiftUp = shiftUp; this.prevShiftDown = shiftDn;
    this.prevCam = cam; this.prevReset = reset; this.prevPhoto = photo;
    return s;
  }

  /** consume look deltas after camera used them */
  endFrame() {
    const s = this.state;
    s.lookX = 0; s.lookY = 0; s.zoom = 1;
    this.mLookX = 0; this.mLookY = 0; this.mZoom = 1;
    // touch accumulators are per-frame deltas too — without clearing, the last
    // drag delta was re-applied every frame (camera spun forever after one drag)
    this.touch.lookX = 0; this.touch.lookY = 0; this.touch.zoom = 1;
  }
}

function expoCurve(v: number): number {
  const a = 0.42; // expo strength
  return Math.sign(v) * (Math.exp(a * Math.abs(v)) - 1) / (Math.exp(a) - 1);
}

function blank(): InputState {
  return {
    throttle: 0, brake: 0, steer: 0, handbrake: false, clutchKick: false,
    shiftUp: false, shiftDown: false, lookX: 0, lookY: 0, zoom: 1, camNext: false,
    flyF: 0, flyB: 0, flyL: 0, flyR: 0, flyUp: 0, flyDown: 0,
    reset: false, photo: false, horn: false,
  };
}
