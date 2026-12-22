// Persistent top-right action bar (touch AND desktop): uniform icon buttons,
// PAUSE pinned at the far right corner. Replaces the old vertical text column.
// Icons are inline SVG so they render identically everywhere.

export interface TopBarCallbacks {
  onCam(): void;
  onMap(): void;
  onReset(): void;
  onPhoto(): void;
  onAuto(): void;      // cycles auto steer / auto speed / full pilot / off
  onFullscreen(): void;
  onPause(): void;
}

const I = {
  cam: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-2.5h6L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.2" r="3.4"/></svg>',
  map: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4 4 6v14l5-2 6 2 5-2V4l-5 2-6-2z"/><path d="M9 4v14M15 6v14"/></svg>',
  rst: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.34-5.66"/><path d="M20 3v4h-4"/></svg>',
  photo: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.4"/><path d="M12 3v5.6M12 15.4V21M3 12h5.6M15.4 12H21"/></svg>',
  auto: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.6"/><circle cx="12" cy="12" r="2.1"/><path d="M3.5 12h6.4M14.1 12h6.4M12 14.1V20.5M6 6.4l4 3.7M18 6.4l-4 3.7M6 17.6l4-3.7M18 17.6l-4-3.7"/></svg>',
  fs: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
  fsExit: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>',
  pause: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" stroke="none"><rect x="7" y="5" width="3.4" height="14" rx="1.2"/><rect x="13.6" y="5" width="3.4" height="14" rx="1.2"/></svg>',
};

export class TopBar {
  root: HTMLDivElement;
  visible = true;
  private autoBtn: HTMLDivElement;
  private fsBtn: HTMLDivElement;
  private onFsChange = () => {
    const active = !!(document.fullscreenElement || (document as unknown as { webkitFullscreenElement?: Element }).webkitFullscreenElement);
    this.fsBtn.innerHTML = active ? I.fsExit : I.fs;
    this.fsBtn.classList.toggle('wd-on', active);
  };

  constructor(cb: TopBarCallbacks) {
    this.root = document.createElement('div');
    this.root.className = 'wd-topbar';

    const mk = (icon: string, title: string, fn: () => void): HTMLDivElement => {
      const b = document.createElement('div');
      b.className = 'wd-topico';
      b.innerHTML = icon;
      b.title = title;
      b.addEventListener('pointerdown', (e) => e.stopPropagation());
      b.addEventListener('click', (e) => { e.stopPropagation(); fn(); });
      this.root.appendChild(b);
      return b;
    };

    mk(I.cam, 'Camera (C)', cb.onCam);
    mk(I.map, 'Map (M)', cb.onMap);
    mk(I.rst, 'Reset to road (R)', cb.onReset);
    mk(I.photo, 'Photo mode (P)', cb.onPhoto);
    this.autoBtn = mk(I.auto, 'Autopilot modes', cb.onAuto);
    this.autoBtn.classList.add('wd-autoico');

    // fullscreen only when the platform supports it (iPhone Safari does not)
    const de = document.documentElement as HTMLElement & { webkitRequestFullscreen?: () => Promise<void> };
    const fsSupported = typeof de.requestFullscreen === 'function' || typeof de.webkitRequestFullscreen === 'function';
    if (fsSupported) {
      this.fsBtn = mk(I.fs, 'Fullscreen', cb.onFullscreen);
      document.addEventListener('fullscreenchange', this.onFsChange);
      document.addEventListener('webkitfullscreenchange', this.onFsChange);
    } else {
      this.fsBtn = document.createElement('div');
    }

    const pause = mk(I.pause, 'Pause (ESC)', cb.onPause);
    pause.classList.add('wd-pauseico');

    const style = document.createElement('style');
    style.textContent = TOPBAR_CSS;
    document.head.appendChild(style);
    document.getElementById('ui')!.appendChild(this.root);
  }

  /** auto-mode pill state: '' off, 'STEER', 'SPEED', 'PILOT' */
  setAutoMode(mode: string) {
    this.autoBtn.classList.toggle('wd-on', mode !== '');
    this.autoBtn.dataset.mode = mode;
  }

  setVisible(v: boolean) {
    this.visible = v;
    this.root.style.display = v ? 'flex' : 'none';
  }

  /** photo mode: hide the bar — the dedicated EXIT button owns the corner */
  setPhotoMode(on: boolean) {
    if (on) this.root.style.display = 'none';
    else if (this.visible) this.root.style.display = 'flex';
  }

  dispose() {
    document.removeEventListener('fullscreenchange', this.onFsChange);
    document.removeEventListener('webkitfullscreenchange', this.onFsChange);
  }
}

const TOPBAR_CSS = `
/* #ui strips pointer input from ALL direct children via an ID rule
   (#ui > div:not(.wd-menu-root)) — this selector matches that specificity so
   the bar wins and its buttons stay clickable. */
#ui > div.wd-topbar {
  position: absolute;
  top: calc(10px + var(--safe-t));
  right: calc(10px + var(--safe-r));
  display: flex; gap: 8px; align-items: center;
  z-index: 6; pointer-events: auto;
}
.wd-topico {
  pointer-events: auto;
  width: 44px; height: 44px; border-radius: 13px;
  background: rgba(14,20,31,0.55);
  border: 1.5px solid rgba(255,255,255,0.18);
  backdrop-filter: blur(7px); -webkit-backdrop-filter: blur(7px);
  color: rgba(255,255,255,0.9);
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; touch-action: manipulation; user-select: none;
  box-shadow: 0 3px 14px rgba(0,0,0,0.3);
  transition: background 90ms, transform 70ms, border-color 90ms, color 90ms;
}
.wd-topico:hover { background: rgba(255,255,255,0.14); color: #fff; }
.wd-topico:active { transform: scale(0.92); background: rgba(77,210,255,0.28); }
.wd-topico.wd-on {
  background: rgba(255,179,64,0.26); border-color: rgba(255,179,64,0.75); color: #ffcf8a;
}
.wd-autoico[data-mode]:not([data-mode=""])::after {
  content: attr(data-mode);
  position: absolute; top: -7px; right: -6px;
  font-size: 8px; font-weight: 800; letter-spacing: .04em;
  background: #ffb340; color: #14161c;
  border-radius: 6px; padding: 1px 4px;
}
.wd-autoico { position: relative; }
.wd-pauseico {
  background: rgba(255,179,64,0.2);
  border-color: rgba(255,179,64,0.6);
  color: #ffcf8a;
}
.wd-pauseico:hover { background: rgba(255,179,64,0.34); color: #fff; }

/* HUD readouts slide under the bar so nothing overlaps */
.wd-topbar ~ .wd-topbar { display: none; }

body.wd-small .wd-topico { width: 40px; height: 40px; border-radius: 11px; }
body.wd-small .wd-topico svg { width: 17px; height: 17px; }
`;
