// Central settings store: schema, device-aware defaults, quality presets,
// localStorage persistence. Renderer/game/UI read from here; UI writes via set().

export type MatTier = 0 | 1 | 2; // 0 unlit-flat, 1 stylized, 2 realistic
export type ShadowLvl = 0 | 1 | 2 | 3; // off / 1024 / 2048 / 4096
export type SkidMode = 0 | 1 | 2; // off / fading / persistent
export type SteerScheme = 'buttons' | 'tilt' | 'slider';
export type AssistLvl = 0 | 1 | 2; // off / countersteer / stability
export type Preset = 'off' | 'low' | 'medium' | 'high' | 'ultra' | 'custom';
export type BindAction =
  | 'throttle' | 'brake' | 'left' | 'right' | 'handbrake' | 'clutch'
  | 'shiftUp' | 'shiftDown' | 'camera' | 'reset' | 'photo' | 'horn';

export const BIND_LABELS: Record<BindAction, string> = {
  throttle: 'THROTTLE', brake: 'BRAKE', left: 'STEER LEFT', right: 'STEER RIGHT',
  handbrake: 'HANDBRAKE', clutch: 'CLUTCH KICK', shiftUp: 'GEAR UP', shiftDown: 'GEAR DOWN',
  camera: 'CAMERA', reset: 'RESET CAR', photo: 'PHOTO MODE', horn: 'HORN',
};

export interface Settings {
  // graphics
  preset: Preset;
  renderScale: number;   // 0.5 .. 2.0
  dynamicRes: boolean;
  materials: MatTier;
  shadows: ShadowLvl;
  fogDistance: number;   // meters, 250 .. 2600
  terrainLod: 0 | 1 | 2; // chunk grid: 24 / 34 / 48
  vegetation: number;    // 0 .. 1
  particles: number;     // 0 .. 1
  skidMarks: SkidMode;
  bloom: boolean;
  vignette: boolean;
  grain: boolean;
  fxaa: boolean;
  dayTime: number;       // 0 .. 24 h
  dayCycle: boolean;
  // camera
  fov: number;           // 55 .. 100
  fovBoost: boolean;
  camShake: boolean;
  // input
  steerScheme: SteerScheme;
  tiltSens: number;      // 0.5 .. 3
  steerSens: number;     // steering responsiveness multiplier (all input schemes)
  assist: AssistLvl;
  invertLookY: boolean;
  // audio
  volMaster: number;
  volEngine: number;
  volTires: number;
  volWind: number;
  // gameplay
  units: 'kmh' | 'mph';
  showFps: boolean;
  showTelemetry: boolean;
  autoGear: boolean;
  // world simulation
  traffic: number;           // 0..1 density — AI cars on the endless road
  weatherMode: 'auto' | 'clear' | 'rain';
  // driver assistance
  autoSteer: boolean;      // AI steers along the road ahead
  autoSpeed: boolean;      // cruise control holds cruiseSpeed
  cruiseSpeed: number;     // km/h target for auto speed
  // car tuning (garage)
  tuneTireGrip: number;    // 0.8 .. 1.3 multiplier
  tuneSpringF: number;     // 0.6 .. 1.8
  tuneSpringR: number;
  tuneARB: number;         // 0.4 .. 1.6
  tuneDiffLock: number;    // 0 .. 1
  tuneBrakeBias: number;   // 0.5 .. 0.8 (front fraction)
  tuneSteerMax: number;    // 20 .. 42 deg
  tuneSteerSpeedSens: number; // 0 .. 1
  tunePower: number;       // 0.7 .. 1.5
  tuneAWD: boolean;
  paint: string;
  // keyboard bindings (e.code)
  binds: Record<BindAction, string>;
}

export const DEFAULTS: Settings = {
  preset: 'medium',
  renderScale: 1,
  dynamicRes: true,
  materials: 1,
  shadows: 1,
  fogDistance: 900,
  terrainLod: 1,
  vegetation: 0.6,
  particles: 0.7,
  skidMarks: 1,
  bloom: true,
  vignette: true,
  grain: false,
  fxaa: true,
  dayTime: 9.5,
  dayCycle: true,
  fov: 72,
  fovBoost: true,
  camShake: true,
  steerScheme: 'buttons',
  tiltSens: 1.4,
  steerSens: 1,
  assist: 1,
  invertLookY: false,
  volMaster: 0.8,
  volEngine: 0.7,
  volTires: 0.8,
  volWind: 0.6,
  units: 'kmh',
  showFps: true,
  showTelemetry: false,
  autoGear: true,
  traffic: 0.55,
  weatherMode: 'auto',
  autoSteer: false,
  autoSpeed: false,
  cruiseSpeed: 80,
  tuneTireGrip: 1,
  tuneSpringF: 1,
  tuneSpringR: 1,
  tuneARB: 1,
  tuneDiffLock: 0.45,
  tuneBrakeBias: 0.65,
  tuneSteerMax: 34,
  tuneSteerSpeedSens: 0.55,
  tunePower: 1,
  tuneAWD: false,
  paint: '#e8542f',
  binds: {
    throttle: 'KeyW', brake: 'KeyS', left: 'KeyA', right: 'KeyD',
    handbrake: 'Space', clutch: 'ShiftLeft', shiftUp: 'KeyE', shiftDown: 'KeyQ',
    camera: 'KeyC', reset: 'KeyR', photo: 'KeyP', horn: 'KeyH',
  },
};

/** Quality presets. "off" = potato/integrated/phone. "ultra" = realistic showcase. */
export const PRESETS: Record<Exclude<Preset, 'custom'>, Partial<Settings>> = {
  off: {
    renderScale: 0.65, materials: 0, shadows: 0, fogDistance: 420, terrainLod: 0,
    vegetation: 0, particles: 0.25, skidMarks: 1, bloom: false, vignette: false,
    grain: false, fxaa: false, dynamicRes: true,
  },
  low: {
    renderScale: 0.75, materials: 0, shadows: 1, fogDistance: 600, terrainLod: 0,
    vegetation: 0.3, particles: 0.5, skidMarks: 1, bloom: false, vignette: true,
    grain: false, fxaa: true, dynamicRes: true,
  },
  medium: {
    renderScale: 1, materials: 1, shadows: 1, fogDistance: 900, terrainLod: 1,
    vegetation: 0.6, particles: 0.7, skidMarks: 1, bloom: true, vignette: true,
    grain: false, fxaa: true, dynamicRes: true,
  },
  high: {
    renderScale: 1, materials: 2, shadows: 2, fogDistance: 1400, terrainLod: 1,
    vegetation: 0.85, particles: 0.9, skidMarks: 2, bloom: true, vignette: true,
    grain: true, fxaa: true, dynamicRes: false,
  },
  ultra: {
    renderScale: 1.5, materials: 2, shadows: 3, fogDistance: 2200, terrainLod: 2,
    vegetation: 1, particles: 1, skidMarks: 2, bloom: true, vignette: true,
    grain: true, fxaa: true, dynamicRes: false,
  },
};

export const TERRAIN_SEG = [24, 34, 48]; // per terrainLod

/** keys a quality preset owns — only these flag the preset as 'custom' when changed */
const PRESET_KEYS: (keyof Settings)[] = [
  'renderScale', 'materials', 'shadows', 'fogDistance', 'terrainLod', 'vegetation',
  'particles', 'skidMarks', 'bloom', 'vignette', 'grain', 'fxaa', 'dynamicRes',
];

export function isTouchDevice(): boolean {
  if (typeof window === 'undefined') return false;
  return ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
}

export function deviceDefaults(): Settings {
  const s = { ...DEFAULTS };
  const mem = (navigator as unknown as { deviceMemory?: number }).deviceMemory ?? 8;
  const cores = navigator.hardwareConcurrency ?? 8;
  if (isTouchDevice() || cores <= 4 || mem <= 4) {
    // phone / weak device: start conservative, benchmark+governor refine
    Object.assign(s, PRESETS.off, { preset: 'off' as Preset, steerScheme: 'buttons' as SteerScheme });
    s.fov = 78;
    s.traffic = 0.3;     // weaker devices still get a living road, just sparser
  }
  return s;
}

const KEY = 'webdrifter.settings.v1';

export class SettingsStore {
  data: Settings;
  onChange: ((s: Settings, key: keyof Settings | null) => void)[] = [];

  constructor() {
    this.data = loadSettings();
  }

  set<K extends keyof Settings>(key: K, value: Settings[K]) {
    if (this.data[key] === value) return;
    this.data[key] = value;
    // tuning/paint/audio changes must not silently clear the graphics preset label
    if (PRESET_KEYS.includes(key)) this.data.preset = 'custom';
    this.persist();
    this.onChange.forEach((f) => f(this.data, key));
  }

  applyPreset(p: Exclude<Preset, 'custom'>) {
    Object.assign(this.data, PRESETS[p], { preset: p });
    this.persist();
    this.onChange.forEach((f) => f(this.data, 'preset'));
  }

  replace(s: Settings) {
    Object.assign(this.data, s);
    this.persist();
    this.onChange.forEach((f) => f(this.data, null));
  }

  persist() {
    try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch { /* private mode */ }
  }
}

export function loadSettings(): Settings {
  const base = deviceDefaults();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return base;
    const saved = JSON.parse(raw) as Partial<Settings>;
    const merged = { ...base };
    for (const k of Object.keys(base) as (keyof Settings)[]) {
      if (saved[k] !== undefined) (merged as Record<string, unknown>)[k] = saved[k];
    }
    // deep-merge binds so older saves missing newer actions keep defaults
    merged.binds = { ...DEFAULTS.binds, ...(saved.binds ?? {}) };
    return merged;
  } catch {
    return base;
  }
}
