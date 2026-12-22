// Menus: pause, settings (Graphics/Camera/Input/HUD/Audio tabs), garage tuning,
// map + teleport, photo bar. All DOM, mobile-sized.

import type { SettingsStore, Preset, BindAction } from '../core/settings';
import { DEFAULTS, deviceDefaults, BIND_LABELS } from '../core/settings';
import { ZONES } from '../world/zones';
import { fmtTime } from '../core/mathx';

export interface MenuCallbacks {
  onResume(): void;
  onTeleport(zoneIdx: number): void;
  onPhoto(): void;
  onSettingsChanged(key: string): void;
  onRestart(): void;
  tuning(): Record<string, number | boolean>;
  setTuning(key: string, value: number | boolean): void;
  lapInfo(): { last: number; best: number };
  sessionStats(): { distKm: number; score: number; bestDrift: number; bestLap: number; clock: string };
}

// compact inline icons for the pause menu buttons
const MICON = {
  play: '<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>',
  gear: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.6M12 18.6v2.6M2.8 12h2.6M18.6 12h2.6M5.2 5.2l1.9 1.9M16.9 16.9l1.9 1.9M18.8 5.2l-1.9 1.9M7.1 16.9l-1.9 1.9"/></svg>',
  wrench: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4.6 4.6 0 0 0-6.1 5.7L3 17.6V21h3.4l5.6-5.6a4.6 4.6 0 0 0 5.7-6.1l-2.9 2.9-2.5-.6-.6-2.5z"/></svg>',
  map: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4 4 6v14l5-2 6 2 5-2V4l-5 2-6-2z"/><path d="M9 4v14M15 6v14"/></svg>',
  photo: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.4"/><path d="M12 3v5.6M12 15.4V21M3 12h5.6M15.4 12H21"/></svg>',
  rst: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.34-5.66"/><path d="M20 3v4h-4"/></svg>',
};

export class Menus {
  root: HTMLDivElement;
  private panel: HTMLDivElement;      // flex column (head + body), no scroll here
  private panelHead: HTMLDivElement;  // persistent header: BACK + title (never scrolls away)
  private panelTitle: HTMLSpanElement;
  private panelTabs: HTMLDivElement;  // settings tabs row (fixed above the scroll area)
  private panelBody: HTMLDivElement;  // the only scrolling region
  private mapCanvas: HTMLCanvasElement | null = null;
  private segProvider: (() => number[]) | null = null;
  private playerPos: (() => { x: number; z: number; yaw: number }) | null = null;
  open = false;
  private listenBind: BindAction | null = null;
  private bindHandler: ((e: KeyboardEvent) => void) | null = null;
  private settingsTab: 'gfx' | 'cam' | 'input' | 'hud' | 'audio' = 'gfx';

  constructor(private store: SettingsStore, private cb: MenuCallbacks) {
    this.root = document.createElement('div');
    this.root.className = 'wd-menu-root';
    document.getElementById('ui')!.appendChild(this.root);
    const style = document.createElement('style');
    style.textContent = MENU_CSS;
    document.head.appendChild(style);

    this.panel = document.createElement('div');
    this.panel.className = 'wd-panel';
    this.panel.style.display = 'none';

    // header: BACK button + title stay visible no matter how long the body is
    this.panelHead = document.createElement('div');
    this.panelHead.className = 'wd-panelhead';
    const back = el('button', 'wd-backbtn', '&#8592;');
    back.addEventListener('click', () => this.showPause());
    this.panelHead.appendChild(back);
    this.panelTitle = el('span', 'wd-title', '');
    this.panelHead.appendChild(this.panelTitle);
    this.panel.appendChild(this.panelHead);

    this.panelTabs = el('div', 'wd-tabs') as HTMLDivElement;
    this.panel.appendChild(this.panelTabs);

    this.panelBody = document.createElement('div');
    this.panelBody.className = 'wd-panelbody';
    this.panel.appendChild(this.panelBody);

    this.root.appendChild(this.panel);
    this.root.style.display = 'none';
  }

  setProviders(segProvider: () => number[], playerPos: () => { x: number; z: number; yaw: number }) {
    this.segProvider = segProvider;
    this.playerPos = playerPos;
  }

  showPause() {
    this.open = true;
    this.root.style.display = 'flex';
    this.panel.style.display = 'flex';
    // pause menu is the root screen: no BACK button, just a title
    this.panelHead.classList.add('wd-head-plain');
    this.panelHead.querySelectorAll('.wd-backbtn').forEach((b) => (b as HTMLElement).style.display = 'none');
    this.panelTitle.textContent = 'PAUSED';
    this.panelTabs.style.display = 'none';
    this.panelTabs.innerHTML = '';
    this.panelBody.innerHTML = '';
    const body = this.panelBody;
    const st = this.cb.sessionStats();

    // RESUME — one big confident action
    const resume = el('button', 'wd-btn wd-accent wd-resume',
      `<i>${MICON.play}</i><span>RESUME</span>`);
    resume.addEventListener('click', () => this.cb.onResume());
    body.appendChild(resume);

    // everything else in an even 2-column grid, each with its own icon
    const grid = el('div', 'wd-grid2');
    const gbtn = (icon: string, label: string, fn: () => void, cls = '') => {
      const b = el('button', 'wd-btn wd-gridbtn' + (cls ? ' ' + cls : ''),
        `<i>${icon}</i><span>${label}</span>`);
      b.addEventListener('click', fn);
      grid.appendChild(b);
      return b;
    };
    gbtn(MICON.gear, 'SETTINGS', () => this.showSettings());
    gbtn(MICON.wrench, 'GARAGE', () => this.showGarage());
    gbtn(MICON.map, 'MAP', () => this.showMap());
    gbtn(MICON.photo, 'PHOTO', () => { this.close(); this.cb.onPhoto(); });
    gbtn(MICON.rst, 'RESTART', () => { this.close(); this.cb.onRestart(); }, 'wd-danger');
    body.appendChild(grid);

    // session readout: the trip so far, the money earned, the best moments
    const lapTxt = st.bestLap > 0 ? fmtTime(st.bestLap) : '--';
    body.appendChild(el('div', 'wd-stats',
      `<div><b>${st.distKm.toFixed(1)}</b><span>KM DRIVEN</span></div>` +
      `<div><b>${st.score}</b><span>SCORE</span></div>` +
      `<div><b>${st.bestDrift}</b><span>TOP DRIFT</span></div>` +
      `<div><b>${lapTxt}</b><span>BEST LAP</span></div>` +
      `<div><b>${st.clock}</b><span>IN-GAME</span></div>`));
    body.appendChild(el('div', 'wd-note',
      'W/S or GAS/BRAKE to drive · SPACE handbrake · C camera · R reset · H horn · M map · F fullscreen'));
  }

  close() {
    this.open = false;
    this.root.style.display = 'none';
    this.panel.style.display = 'none';
    this.cancelBind();
  }

  /** capture the next keydown as the new binding for `action` */
  private startBind(action: BindAction) {
    this.cancelBind();
    this.listenBind = action;
    this.showSettings();
    this.bindHandler = (e: KeyboardEvent) => {
      e.preventDefault();
      e.stopPropagation();
      this.cancelBind();
      if (e.code !== 'Escape') {
        this.store.set('binds', { ...this.store.data.binds, [action]: e.code });
      }
      this.showSettings();
    };
    // capture phase: wins over the game's window keydown handlers
    window.addEventListener('keydown', this.bindHandler, true);
  }

  private cancelBind() {
    if (this.bindHandler) {
      window.removeEventListener('keydown', this.bindHandler, true);
      this.bindHandler = null;
    }
    this.listenBind = null;
  }

  /** shared header prep for all sub-screens (settings / garage / map) */
  private showSubScreen(title: string) {
    this.open = true;
    this.root.style.display = 'flex';
    this.panel.style.display = 'flex';
    this.panelHead.classList.remove('wd-head-plain');
    (this.panelHead.querySelector('.wd-backbtn') as HTMLElement).style.display = 'flex';
    this.panelTitle.textContent = title;
    this.panelBody.innerHTML = '';
  }

  // ---------- settings ----------
  private showSettings() {
    this.showSubScreen('SETTINGS');
    const s = this.store.data;
    const tabs = this.panelTabs;
    tabs.style.display = 'flex';
    tabs.innerHTML = '';
    const body = this.panelBody;

    let tab = this.settingsTab;
    const renderTab = () => {
      body.innerHTML = '';
      if (tab === 'gfx') {
        const presets: Preset[] = ['off', 'low', 'medium', 'high', 'ultra'];
        const pr = el('div', 'wd-row');
        pr.appendChild(el('span', 'wd-label', 'QUALITY PRESET'));
        const seg = el('div', 'wd-seg');
        for (const p of presets) {
          const b = el('button', 'wd-segbtn' + (s.preset === p ? ' wd-on' : ''), p.toUpperCase());
          b.addEventListener('click', () => {
            this.store.applyPreset(p as Exclude<Preset, 'custom'>);
            this.cb.onSettingsChanged('preset');
            renderTab();
          });
          seg.appendChild(b);
        }
        pr.appendChild(seg);
        body.appendChild(pr);
        body.appendChild(range('RENDER SCALE', 0.5, 2, 0.05, () => s.renderScale, (v) => this.store.set('renderScale', v)));
        body.appendChild(selectRow('MATERIALS', ['FLAT', 'STYLIZED', 'REALISTIC'], () => s.materials, (v) => this.store.set('materials', v as 0 | 1 | 2)));
        body.appendChild(selectRow('SHADOWS', ['OFF', '1K', '2K', '4K'], () => s.shadows, (v) => this.store.set('shadows', v as 0 | 1 | 2 | 3)));
        body.appendChild(range('DRAW DISTANCE', 350, 2400, 50, () => s.fogDistance, (v) => this.store.set('fogDistance', v)));
        body.appendChild(selectRow('TERRAIN MESH', ['LO', 'MED', 'HI'], () => s.terrainLod, (v) => this.store.set('terrainLod', v as 0 | 1 | 2)));
        body.appendChild(range('VEGETATION', 0, 1, 0.05, () => s.vegetation, (v) => this.store.set('vegetation', v)));
        body.appendChild(range('PARTICLES', 0, 1, 0.05, () => s.particles, (v) => this.store.set('particles', v)));
        body.appendChild(selectRow('SKID MARKS', ['OFF', 'FADING', 'PERSIST'], () => s.skidMarks, (v) => this.store.set('skidMarks', v as 0 | 1 | 2)));
        body.appendChild(toggleRow('BLOOM', () => s.bloom, (v) => this.store.set('bloom', v), s.materials === 0 ? 'NEEDS MATERIALS > FLAT' : undefined));
        body.appendChild(toggleRow('VIGNETTE', () => s.vignette, (v) => this.store.set('vignette', v)));
        body.appendChild(toggleRow('FILM GRAIN', () => s.grain, (v) => this.store.set('grain', v)));
        body.appendChild(toggleRow('FXAA', () => s.fxaa, (v) => this.store.set('fxaa', v)));
        body.appendChild(toggleRow('DYN. RESOLUTION', () => s.dynamicRes, (v) => this.store.set('dynamicRes', v)));
        // while DAY CYCLE animates, the slider's stored value goes stale — show it as AUTO
        body.appendChild(toggleRow('DAY CYCLE', () => s.dayCycle, (v) => { this.store.set('dayCycle', v); this.showSettings(); }));
        body.appendChild(range('TIME OF DAY', 0, 24, 0.25, () => s.dayTime, (v) => this.store.set('dayTime', v), undefined, s.dayCycle ? 'AUTO — DAY CYCLE ON' : undefined));
      }
      if (tab === 'cam') {
        body.appendChild(range('FIELD OF VIEW', 55, 100, 1, () => s.fov, (v) => this.store.set('fov', v)));
        body.appendChild(toggleRow('SPEED FOV BOOST', () => s.fovBoost, (v) => this.store.set('fovBoost', v)));
        body.appendChild(toggleRow('CAMERA SHAKE', () => s.camShake, (v) => this.store.set('camShake', v)));
        body.appendChild(toggleRow('INVERT LOOK Y', () => s.invertLookY, (v) => this.store.set('invertLookY', v)));
      }
      if (tab === 'input') {
        body.appendChild(selectRow('TOUCH STEERING', ['BUTTONS', 'TILT', 'SLIDER'], () => ['buttons', 'tilt', 'slider'].indexOf(s.steerScheme), (v) => {
          this.store.set('steerScheme', (['buttons', 'tilt', 'slider'] as const)[v]);
          this.cb.onSettingsChanged('steerScheme');
        }));
        body.appendChild(range('TILT SENSITIVITY', 0.5, 3, 0.1, () => s.tiltSens, (v) => this.store.set('tiltSens', v)));
        body.appendChild(range('STEER SENSITIVITY', 0.5, 2, 0.05, () => s.steerSens, (v) => this.store.set('steerSens', v)));
        body.appendChild(selectRow('DRIFT ASSISTS', ['OFF', 'COUNTERSTEER', 'STABILITY'], () => s.assist, (v) => this.store.set('assist', v as 0 | 1 | 2)));
        body.appendChild(toggleRow('AUTO GEARBOX', () => s.autoGear, (v) => this.store.set('autoGear', v)));
        body.appendChild(toggleRow('AUTO STEER (AI)', () => s.autoSteer, (v) => this.store.set('autoSteer', v)));
        body.appendChild(toggleRow('AUTO SPEED (CRUISE)', () => s.autoSpeed, (v) => this.store.set('autoSpeed', v)));
        body.appendChild(range('CRUISE TARGET', 40, 200, 5, () => s.cruiseSpeed, (v) => this.store.set('cruiseSpeed', v), (v) => `${Math.round(v)} KM/H`));
        // key bindings: tap a row, press a key (ESC cancels)
        const note = el('div', 'wd-note', this.listenBind
          ? 'PRESS A KEY NOW · ESC CANCELS'
          : 'TAP AN ACTION TO REBIND ITS KEY');
        body.appendChild(note);
        for (const action of Object.keys(BIND_LABELS) as BindAction[]) {
          const row = el('button', 'wd-btn wd-bindrow' + (this.listenBind === action ? ' wd-accent' : ''));
          row.innerHTML = `<span>${BIND_LABELS[action]}</span><b>${this.listenBind === action ? 'PRESS KEY…' : keyLabel(s.binds[action])}</b>`;
          if (this.listenBind === action) row.classList.add('wd-listening');
          row.addEventListener('click', (ev) => {
            ev.stopPropagation();
            if (this.listenBind === action) { this.listenBind = null; this.showSettings(); return; }
            this.startBind(action);
          });
          body.appendChild(row);
        }
      }
      if (tab === 'hud') {
        body.appendChild(selectRow('SPEED UNITS', ['KMH', 'MPH'], () => s.units === 'kmh' ? 0 : 1, (v) => this.store.set('units', v === 0 ? 'kmh' : 'mph')));
        body.appendChild(toggleRow('FPS / TIMINGS', () => s.showFps, (v) => this.store.set('showFps', v)));
        body.appendChild(toggleRow('TIRE TELEMETRY', () => s.showTelemetry, (v) => this.store.set('showTelemetry', v)));
      }
      if (tab === 'audio') {
        body.appendChild(range('MASTER', 0, 1, 0.05, () => s.volMaster, (v) => this.store.set('volMaster', v)));
        body.appendChild(range('ENGINE', 0, 1, 0.05, () => s.volEngine, (v) => this.store.set('volEngine', v)));
        body.appendChild(range('TIRES', 0, 1, 0.05, () => s.volTires, (v) => this.store.set('volTires', v)));
        body.appendChild(range('WIND', 0, 1, 0.05, () => s.volWind, (v) => this.store.set('volWind', v)));
      }
      // factory reset (two-tap confirm) — lives at the end of EVERY tab render
      body.appendChild(reset);
    };
    const mkTab = (label: string, key: typeof tab) => {
      const b = el('button', 'wd-tabbtn' + (tab === key ? ' wd-on' : ''), label);
      b.addEventListener('click', () => {
        this.settingsTab = key; tab = key;
        // keep the highlight in sync (buttons are built once per panel render)
        tabs.querySelectorAll('.wd-tabbtn').forEach((x) => x.classList.remove('wd-on'));
        b.classList.add('wd-on');
        renderTab();
      });
      tabs.appendChild(b);
    };
    // factory reset button (element reused across tab re-renders)
    const reset = el('button', 'wd-btn wd-danger', 'RESET ALL DEFAULTS');
    let armed = false;
    reset.addEventListener('click', () => {
      if (!armed) {
        armed = true;
        reset.textContent = 'TAP AGAIN TO CONFIRM RESET';
        setTimeout(() => { armed = false; reset.textContent = 'RESET ALL DEFAULTS'; }, 2500);
        return;
      }
      this.store.replace(deviceDefaults());
      this.showSettings();
    });
    mkTab('GRAPHICS', 'gfx'); mkTab('CAMERA', 'cam'); mkTab('INPUT', 'input'); mkTab('HUD', 'hud'); mkTab('AUDIO', 'audio');
    renderTab();
  }

  // ---------- garage ----------
  private showGarage() {
    this.showSubScreen('GARAGE / TUNING');
    this.panelTabs.style.display = 'none';
    this.panelTabs.innerHTML = '';
    const s = this.store.data;
    const body = this.panelBody;
    const tune = () => this.cb.tuning();
    body.appendChild(range('TIRE GRIP', 0.8, 1.3, 0.01, () => tune().tireGrip as number, (v) => this.cb.setTuning('tireGrip', v)));
    body.appendChild(range('SPRINGS FRONT', 0.6, 1.8, 0.05, () => tune().springF as number, (v) => this.cb.setTuning('springF', v)));
    body.appendChild(range('SPRINGS REAR', 0.6, 1.8, 0.05, () => tune().springR as number, (v) => this.cb.setTuning('springR', v)));
    body.appendChild(range('ANTI-ROLL BAR', 0.4, 1.6, 0.05, () => tune().arb as number, (v) => this.cb.setTuning('arb', v)));
    body.appendChild(range('DIFF LOCK', 0, 1, 0.05, () => tune().diffLock as number, (v) => this.cb.setTuning('diffLock', v)));
    body.appendChild(range('BRAKE BIAS F', 0.5, 0.8, 0.01, () => tune().brakeBias as number, (v) => this.cb.setTuning('brakeBias', v)));
    body.appendChild(range('STEER ANGLE', 20, 42, 1, () => tune().steerMaxDeg as number, (v) => this.cb.setTuning('steerMaxDeg', v)));
    body.appendChild(range('STEER SPD-SENS', 0, 1, 0.05, () => tune().steerSpeedSens as number, (v) => this.cb.setTuning('steerSpeedSens', v)));
    body.appendChild(range('ENGINE POWER', 0.7, 1.5, 0.05, () => tune().power as number, (v) => this.cb.setTuning('power', v)));
    body.appendChild(toggleRow('AWD', () => !!tune().awd, (v) => this.cb.setTuning('awd', v)));

    const pr = el('div', 'wd-row');
    pr.appendChild(el('span', 'wd-label', 'SETUPS'));
    const seg = el('div', 'wd-seg');
    // every setup sets ALL tune keys so nothing stale survives a switch
    const stock = {
      tireGrip: DEFAULTS.tuneTireGrip, springF: DEFAULTS.tuneSpringF, springR: DEFAULTS.tuneSpringR,
      arb: DEFAULTS.tuneARB, diffLock: DEFAULTS.tuneDiffLock, brakeBias: DEFAULTS.tuneBrakeBias,
      steerMaxDeg: DEFAULTS.tuneSteerMax, steerSpeedSens: DEFAULTS.tuneSteerSpeedSens,
      power: DEFAULTS.tunePower, awd: DEFAULTS.tuneAWD,
    };
    const setup = (label: string, vals: Record<string, number | boolean>) => {
      const b = el('button', 'wd-segbtn', label);
      b.addEventListener('click', () => {
        for (const [k, v] of Object.entries(vals)) this.cb.setTuning(k, v);
        this.showGarage();
      });
      seg.appendChild(b);
    };
    setup('STOCK', { ...stock });
    setup('GRIP', { ...stock, tireGrip: 1.2, springF: 1.2, springR: 1.15, arb: 0.8, diffLock: 0.3, steerMaxDeg: 32 });
    setup('DRIFT', { ...stock, tireGrip: 0.94, springF: 0.9, springR: 0.75, arb: 1.35, diffLock: 0.75, steerMaxDeg: 42, steerSpeedSens: 0.3, power: 1.15 });
    setup('RALLY', { ...stock, tireGrip: 1.05, springF: 0.8, springR: 0.9, arb: 1.1, diffLock: 0.6, steerMaxDeg: 40, steerSpeedSens: 0.4, brakeBias: 0.6, power: 1.05, awd: true });
    pr.appendChild(seg);
    body.appendChild(pr);

    // paint
    const paintRow = el('div', 'wd-row');
    paintRow.appendChild(el('span', 'wd-label', 'PAINT'));
    const colors = ['#e8542f', '#4dd2ff', '#7ce07c', '#ffd23e', '#d94fd4', '#e8e8ea', '#2a2d35', '#ff3b6b'];
    const sw = el('div', 'wd-swatches');
    for (const c of colors) {
      const d = el('button', 'wd-swatch');
      d.style.background = c;
      if (s.paint.toLowerCase() === c.toLowerCase()) d.classList.add('wd-on');
      d.addEventListener('click', () => {
        this.store.set('paint', c);
        this.cb.onSettingsChanged('paint');
        this.showGarage();
      });
      sw.appendChild(d);
    }
    paintRow.appendChild(sw);
    body.appendChild(paintRow);
  }

  // ---------- map ----------
  // NOTE: sets open/root/panel like every other screen — the old version only
  // rebuilt panel content, so opening it from the top-bar MAP button paused the
  // game, hid the controls and showed NOTHING (a hard dead-end).
  showMap() {
    this.showSubScreen('MAP & TELEPORT');
    this.panelTabs.style.display = 'none';
    this.panelTabs.innerHTML = '';
    const body = this.panelBody;
    const wrap = el('div', 'wd-mapwrap');
    const canvas = document.createElement('canvas');
    canvas.width = 640; canvas.height = 400;
    canvas.className = 'wd-map';
    wrap.appendChild(canvas);
    body.appendChild(wrap);
    this.mapCanvas = canvas;

    const zoneRow = el('div', 'wd-row wd-zones');
    ZONES.forEach((z, i) => {
      const b = el('button', 'wd-btn wd-zonebtn', z.label);
      b.addEventListener('click', () => {
        this.close();
        this.cb.onTeleport(i);
      });
      zoneRow.appendChild(b);
    });
    body.appendChild(zoneRow);
    const note = el('div', 'wd-note', 'One endless procedural road — it keeps generating ahead of you forever. Zone buttons teleport instantly.');
    body.appendChild(note);
    this.drawMap();
  }

  private drawMap() {
    if (!this.mapCanvas || !this.segProvider || !this.playerPos) return;
    const g = this.mapCanvas.getContext('2d')!;
    const W = 640, H = 400;
    g.fillStyle = '#0a0e16';
    g.fillRect(0, 0, W, H);
    // ENDLESS world: car-centered window, ±2.6 km — the road simply runs off
    // the edges wherever it wants; there is no border to draw anymore
    const p0 = this.playerPos();
    const span = 5200; // meters across the canvas
    const sx = (x: number) => (x - p0.x) / span * W + W / 2;
    const sz = (z: number) => (z - p0.z) / span * H + H / 2;
    // faint distance rings (1km apart)
    g.strokeStyle = 'rgba(255,255,255,0.06)';
    for (const r of [1000, 2000]) {
      g.beginPath();
      g.arc(W / 2, H / 2, r / span * W, 0, Math.PI * 2);
      g.stroke();
    }
    const segs = this.segProvider();
    g.strokeStyle = 'rgba(170,182,200,0.65)';
    g.lineWidth = 2;
    g.beginPath();
    for (let i = 0; i < segs.length; i += 8) {
      g.moveTo(sx(segs[i]), sz(segs[i + 2]));
      g.lineTo(sx(segs[i + 3]), sz(segs[i + 5]));
    }
    g.stroke();
    // zones (only those inside the window are meaningful — draw all, canvas clips)
    for (const z of ZONES) {
      g.fillStyle = '#ffb340';
      g.beginPath(); g.arc(sx(z.x), sz(z.z), 6, 0, Math.PI * 2); g.fill();
      g.fillStyle = 'rgba(255,255,255,0.75)';
      g.font = '10px monospace';
      g.textAlign = 'center';
      g.fillText(z.label, sx(z.x), sz(z.z) - 10);
    }
    // player arrow pinned at center (canvas +y = world +Z, arrow follows yaw)
    g.fillStyle = '#4dd2ff';
    g.save();
    g.translate(W / 2, H / 2);
    g.rotate(p0.yaw);
    g.beginPath();
    g.moveTo(9, 0); g.lineTo(-6, 5.5); g.lineTo(-6, -5.5); g.closePath();
    g.fill();
    g.restore();
  }

  updateMapLive() {
    if (this.open && this.mapCanvas) this.drawMap();
  }
}

function el(tag: string, cls: string, html?: string): HTMLElement {
  const d = document.createElement(tag);
  d.className = cls;
  if (html !== undefined) d.innerHTML = html;
  return d;
}

/** 'KeyW' -> 'W', 'ShiftLeft' -> 'L-SHIFT', 'ArrowUp' -> 'UP' */
function keyLabel(code: string): string {
  if (code.startsWith('Key')) return code.slice(3);
  if (code.startsWith('Digit')) return code.slice(5);
  if (code.startsWith('Arrow')) return code.slice(5);
  if (code.startsWith('Numpad')) return 'NUM ' + code.slice(6);
  const map: Record<string, string> = {
    Space: 'SPACE', ShiftLeft: 'L-SHIFT', ShiftRight: 'R-SHIFT', ControlLeft: 'L-CTRL',
    ControlRight: 'R-CTRL', AltLeft: 'L-ALT', AltRight: 'R-ALT', Enter: 'ENTER',
    Escape: 'ESC', Tab: 'TAB', Backquote: '`', Minus: '-', Equal: '=',
    BracketLeft: '[', BracketRight: ']', Semicolon: ';', Quote: "'", Comma: ',', Period: '.', Slash: '/',
    Backslash: '\\', CapsLock: 'CAPS',
  };
  return map[code] ?? code.toUpperCase();
}

function range(label: string, min: number, max: number, step: number, get: () => number, set: (v: number) => void, fmt?: (v: number) => string, disabledNote?: string): HTMLElement {
  const row = el('div', 'wd-row wd-sliderow');
  row.appendChild(el('span', 'wd-label', label));
  const input = document.createElement('input');
  input.type = 'range';
  input.min = String(min); input.max = String(max); input.step = String(step);
  input.value = String(get());
  const val = el('span', 'wd-val', disabledNote ?? (fmt ? fmt(get()) : String(get())));
  if (disabledNote) {
    input.disabled = true;
    row.classList.add('wd-disabled');
  }
  let debounce = 0;
  input.addEventListener('input', () => {
    const v = Number(input.value);
    val.textContent = fmt ? fmt(v) : String(v);
    clearTimeout(debounce);
    debounce = window.setTimeout(() => set(v), 60);
  });
  row.appendChild(input);
  row.appendChild(val);
  return row;
}

function selectRow(label: string, options: string[], get: () => number, set: (v: number) => void): HTMLElement {
  const row = el('div', 'wd-row');
  row.appendChild(el('span', 'wd-label', label));
  const seg = el('div', 'wd-seg');
  options.forEach((o, i) => {
    const b = el('button', 'wd-segbtn' + (get() === i ? ' wd-on' : ''), o);
    b.addEventListener('click', () => { set(i); row.querySelectorAll('.wd-segbtn').forEach((x) => x.classList.remove('wd-on')); b.classList.add('wd-on'); });
    seg.appendChild(b);
  });
  row.appendChild(seg);
  return row;
}

function toggleRow(label: string, get: () => boolean, set: (v: boolean) => void, disabledNote?: string): HTMLElement {
  const row = el('div', 'wd-row');
  row.appendChild(el('span', 'wd-label', disabledNote ? `${label} ·` : label));
  const seg = el('div', 'wd-seg');
  const off = el('button', 'wd-segbtn' + (disabledNote || !get() ? ' wd-on' : ''), disabledNote ?? 'OFF');
  const on = el('button', 'wd-segbtn' + (!disabledNote && get() ? ' wd-on' : ''), 'ON');
  if (disabledNote) {
    off.classList.add('wd-disabled');
    on.classList.add('wd-disabled');
  } else {
    off.addEventListener('click', () => { set(false); off.classList.add('wd-on'); on.classList.remove('wd-on'); });
    on.addEventListener('click', () => { set(true); on.classList.add('wd-on'); off.classList.remove('wd-on'); });
  }
  seg.appendChild(off); seg.appendChild(on);
  row.appendChild(seg);
  return row;
}

const MENU_CSS = `
.wd-menu-root {
  position: absolute; inset: 0; display: none; align-items: center; justify-content: center;
  background: rgba(5,8,14,0.72); pointer-events: auto; z-index: 50;
}
.wd-panel {
  width: min(560px, 94%); max-height: 90%;
  display: flex; flex-direction: column; overflow: hidden;
  background: rgba(12,17,27,0.96); border: 1px solid rgba(255,255,255,0.14);
  border-radius: 16px; padding: 14px 16px 16px;
}
/* persistent header — BACK + title never scroll away */
.wd-panelhead {
  display: flex; align-items: center; gap: 12px;
  padding-bottom: 10px; margin-bottom: 10px;
  border-bottom: 1px solid rgba(255,255,255,0.12);
  flex: 0 0 auto;
}
.wd-backbtn {
  width: 42px; height: 38px; flex: 0 0 auto;
  display: flex; align-items: center; justify-content: center;
  background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.2);
  border-radius: 11px; color: #dfe6f0; font-size: 19px; font-weight: 700;
  cursor: pointer;
}
.wd-backbtn:active { background: rgba(255,179,64,0.3); color: #fff; }
.wd-head-plain { border-bottom-color: transparent; }
.wd-panelhead.wd-head-plain { justify-content: center; }
.wd-panelbody {
  overflow-y: auto; flex: 1 1 auto; min-height: 0;
  -webkit-overflow-scrolling: touch;
  padding-right: 4px;
}
.wd-title {
  font-size: 19px; font-weight: 800; letter-spacing: .2em; color: #fff;
  flex: 1; text-align: left;
}
.wd-head-plain .wd-title { text-align: center; }
.wd-btn {
  display: block; width: 100%; margin: 8px 0; padding: 12px 16px;
  background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.16);
  color: #dfe6f0; font-size: 14px; font-weight: 700; letter-spacing: .12em;
  border-radius: 12px; cursor: pointer; text-align: left;
}
/* pause menu: icon + label rows */
.wd-resume {
  display: flex; align-items: center; justify-content: center; gap: 10px;
  font-size: 16px; letter-spacing: .22em; padding: 14px 16px;
}
.wd-grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin: 8px 0 2px; }
.wd-gridbtn {
  display: flex; align-items: center; gap: 9px;
  margin: 0; padding: 11px 13px; font-size: 12.5px; letter-spacing: .1em;
}
.wd-gridbtn i, .wd-resume i { display: flex; flex: 0 0 auto; }
.wd-gridbtn.wd-danger { justify-content: center; }
.wd-stats {
  display: flex; gap: 6px; margin-top: 12px; flex-wrap: wrap;
}
.wd-stats > div {
  flex: 1; min-width: 74px; text-align: center;
  background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);
  border-radius: 10px; padding: 8px 4px 6px;
}
.wd-stats b { display: block; font-size: 15px; color: #ffb340; letter-spacing: .04em; }
.wd-stats span { display: block; font-size: 8.5px; color: rgba(255,255,255,0.55); letter-spacing: .14em; margin-top: 3px; }
.wd-accent { background: rgba(255,179,64,0.18); border-color: rgba(255,179,64,0.5); color: #ffb340; }
.wd-danger { background: rgba(255,59,60,0.14); border-color: rgba(255,59,60,0.45); color: #ff6b6b; text-align: center; }
.wd-note { font-size: 11px; color: rgba(255,255,255,0.5); margin-top: 12px; line-height: 1.6; }
.wd-tabs { display: flex; gap: 6px; margin-bottom: 12px; flex-wrap: wrap; flex: 0 0 auto; }
.wd-tabbtn {
  flex: 1; padding: 9px 6px; font-size: 11px; letter-spacing: .1em; font-weight: 700;
  background: rgba(255,255,255,0.06); color: rgba(255,255,255,0.65);
  border: 1px solid rgba(255,255,255,0.12); border-radius: 10px; cursor: pointer;
}
.wd-tabbtn.wd-on { background: rgba(255,179,64,0.18); color: #ffb340; border-color: rgba(255,179,64,0.5); }
.wd-body { display: flex; flex-direction: column; gap: 6px; }
.wd-row { display: flex; align-items: center; gap: 10px; margin: 4px 0; flex-wrap: wrap; }
.wd-label { font-size: 11px; color: rgba(255,255,255,0.6); min-width: 120px; letter-spacing: .08em; }
.wd-val { font-size: 11px; color: #ffb340; min-width: 42px; text-align: right; }
.wd-sliderow input[type=range] { flex: 1; accent-color: #ffb340; min-width: 120px; }
.wd-seg { display: flex; gap: 4px; flex: 1; flex-wrap: wrap; }
.wd-segbtn {
  flex: 1; padding: 8px 8px; font-size: 10px; font-weight: 700; letter-spacing: .06em;
  background: rgba(255,255,255,0.06); color: rgba(255,255,255,0.6);
  border: 1px solid rgba(255,255,255,0.12); border-radius: 9px; cursor: pointer; min-width: 48px;
}
.wd-segbtn.wd-on { background: rgba(77,210,255,0.15); color: #4dd2ff; border-color: rgba(77,210,255,0.45); }
.wd-disabled { opacity: 0.45; }
.wd-disabled input[type=range] { pointer-events: none; }
.wd-segbtn.wd-disabled { cursor: default; }
.wd-swatches { display: flex; gap: 8px; flex-wrap: wrap; }
.wd-swatch {
  width: 30px; height: 30px; border-radius: 8px; cursor: pointer;
  border: 2px solid rgba(255,255,255,0.25);
}
.wd-swatch.wd-on { border-color: #fff; }
.wd-mapwrap { border-radius: 12px; overflow: hidden; border: 1px solid rgba(255,255,255,0.14); }
.wd-map { width: 100%; height: auto; display: block; }
.wd-zones { margin-top: 10px; }
.wd-zonebtn { text-align: center; width: auto; flex: 1; min-width: 100px; font-size: 11px; }
.wd-bindrow { display: flex; justify-content: space-between; align-items: center; padding: 9px 14px; margin: 4px 0; }
.wd-bindrow span { font-size: 11px; letter-spacing: .1em; color: rgba(255,255,255,0.75); }
.wd-bindrow b { font-size: 12px; color: #ffb340; letter-spacing: .08em; }
.wd-bindrow.wd-listening { border-color: rgba(255,179,64,0.6); }

/* compact rotated/landscape phones: denser menus */
body.wd-small .wd-panel { padding: 12px; border-radius: 13px; }
body.wd-small .wd-title { font-size: 16px; margin-bottom: 8px; }
body.wd-small .wd-btn { padding: 10px 13px; margin: 6px 0; font-size: 12.5px; }
body.wd-small .wd-resume { font-size: 14px; padding: 12px 13px; }
body.wd-small .wd-gridbtn { padding: 9px 10px; font-size: 11px; gap: 7px; }
body.wd-small .wd-stats b { font-size: 13px; }
body.wd-small .wd-stats > div { min-width: 62px; padding: 6px 3px 5px; }
body.wd-small .wd-label { min-width: 86px; font-size: 10px; }
body.wd-small .wd-note { font-size: 10px; }
body.wd-small .wd-tabbtn { padding: 7px 4px; font-size: 10px; }
`;
