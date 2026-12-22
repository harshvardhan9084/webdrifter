// WEBDRIFTER entry point: boot splash, tap-to-start (fullscreen + orientation
// lock + audio), game construction, benchmark kick-off.

import { Game } from './game/game';
import { SettingsStore, isTouchDevice } from './core/settings';
import { initOrient } from './core/orient';

initOrient();

const boot = document.getElementById('boot')!;
const bar = document.querySelector('#bootbar i') as HTMLElement;
const msg = document.getElementById('bootmsg')!;

function progress(frac: number, text: string) {
  bar.style.width = `${Math.round(frac * 100)}%`;
  if (text) msg.textContent = text;
}

progress(0.02, 'STARTING ENGINE');
const settings = new SettingsStore();
const canvas = document.getElementById('gl') as HTMLCanvasElement;

let game: Game | null = null;
let ready = false;

try {
  game = new Game(canvas, progress, settings);
  ready = true;
  progress(1, 'READY — TAP TO DRIVE');
  const hint = document.getElementById('boot-hint');
  if (hint) hint.textContent = isTouchDevice()
    ? 'TOUCH · TAP TO START'
    : 'KEYBOARD · WASD DRIVE · SPACE DRIFT · ENTER START';
} catch (err) {
  console.error(err);
  progress(1, `ERROR: ${(err as Error).message}`);
  msg.style.color = '#ff5238';
}

let started = false;
function start() {
  if (started || !game || !ready) return;
  started = true;
  // fullscreen + landscape lock (best effort, browser-dependent)
  (async () => {
    try {
      const el = document.documentElement;
      if (!document.fullscreenElement && el.requestFullscreen) await el.requestFullscreen();
      const so = screen.orientation as (ScreenOrientation & { lock?: (o: string) => Promise<void> }) | undefined;
      await so?.lock?.('landscape');
    } catch { /* mobile Safari etc. */ }
  })();
  // audio can init late — never block game start on it
  this_void(game.audio.start().then(() => {
    if (!game!.audio.ready) {
      // some browsers refuse to run a context until a second direct gesture
      setTimeout(() => { try { game!.hud.toast('TAP TO ENABLE SOUND', 3200); } catch { /* early */ } }, 1500);
    }
    game!.audio.setVolumes(
      settings.data.volMaster, settings.data.volEngine, settings.data.volTires, settings.data.volWind,
    );
  }).catch(() => { /* audio unavailable */ }));
  game.applySettings(null);
  game.startBenchmarkIfNeeded();
  game.start();
  boot.style.opacity = '0';
  setTimeout(() => { boot.style.display = 'none'; }, 450);
}
function this_void(_p: Promise<void>) { _p?.catch(() => {}); }

boot.addEventListener('pointerdown', start);
boot.addEventListener('click', start);
window.addEventListener('keydown', (e) => {
  if (!started && (e.code === 'Enter' || e.code === 'Space' || e.code === 'KeyW' || e.code === 'ArrowUp')) start();
});

// debug handle
(window as unknown as { __wd: unknown }).__wd = game;
// PWA offline shell — production builds only (dev has no stable asset hashes)
if (import.meta.env.PROD) {
  navigator.serviceWorker?.register('./sw.js').catch(() => { /* unsupported */ });
}
// NOTE: no visibilitychange auto-stop — browsers throttle rAF when hidden anyway,
// and headless/embedded webviews can report "hidden" permanently.
