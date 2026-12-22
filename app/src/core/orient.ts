// Orientation manager — the slowroads trick: on portrait devices the whole game
// (#app) is CSS-rotated 90deg so the experience is ALWAYS landscape, even when
// the OS stays portrait (iOS Safari can't lock orientation).
//
// Everything inside #app (canvas + UI) renders in "game space" (vw x vh).
// Pointer events arrive in SCREEN space, so any handler that needs coordinates
// must convert them through toLocal().

type Ori = { vw: number; vh: number; rotated: boolean };

export const orient: Ori = { vw: 1, vh: 1, rotated: false };

let app: HTMLElement | null = null;
let rafPending = false;

export function initOrient(): void {
  app = document.getElementById('app');
  apply();
  const queue = () => {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(() => { rafPending = false; apply(); });
  };
  window.addEventListener('resize', queue);
  window.addEventListener('orientationchange', queue);
  window.visualViewport?.addEventListener('resize', queue);
}

function apply() {
  const W = window.innerWidth;
  const H = window.innerHeight;
  const portrait = H > W;
  const was = orient.rotated;
  orient.rotated = portrait;
  orient.vw = portrait ? H : W;
  orient.vh = portrait ? W : H;

  if (app) {
    if (portrait) {
      // game space = H x W, rotated 90deg clockwise inside the portrait screen.
      // Game-up points at the screen's right edge -> user turns phone CCW to
      // read it, which puts the notch on the game's LEFT (steering side) and
      // the home bar on the game's RIGHT (pedal side).
      app.style.width = `${H}px`;
      app.style.height = `${W}px`;
      app.style.transform = 'translate(-50%,-50%) rotate(90deg)';
    } else {
      app.style.width = `${W}px`;
      app.style.height = `${H}px`;
      app.style.transform = 'translate(-50%,-50%) rotate(0deg)';
    }
  }

  // safe-area remap into rotated game space (media queries can't see the
  // rotation, so we also drive the compact layout from JS)
  const rs = document.documentElement.style;
  if (portrait) {
    // game-left  = screen top (notch)       -> safe-area-inset-top
    // game-right = screen bottom (home bar) -> safe-area-inset-bottom
    // game-top   = screen right             -> safe-area-inset-right
    // game-bottom= screen left              -> safe-area-inset-left
    rs.setProperty('--safe-l', 'env(safe-area-inset-top, 0px)');
    rs.setProperty('--safe-r', 'env(safe-area-inset-bottom, 0px)');
    rs.setProperty('--safe-t', 'env(safe-area-inset-right, 0px)');
    rs.setProperty('--safe-b', 'env(safe-area-inset-left, 0px)');
  } else {
    rs.removeProperty('--safe-l');
    rs.removeProperty('--safe-r');
    rs.removeProperty('--safe-t');
    rs.removeProperty('--safe-b');
  }
  document.body.classList.toggle('wd-small', orient.vh <= 400);

  if (was !== orient.rotated) {
    window.dispatchEvent(new CustomEvent('wd-orient', { detail: { ...orient } }));
  }
}

/** screen (clientX/clientY) -> game-local point */
export function toLocal(clientX: number, clientY: number): { x: number; y: number } {
  const W = window.innerWidth;
  const H = window.innerHeight;
  if (!orient.rotated) return { x: clientX, y: clientY };
  // screen = center + R90 * (local - centerLocal), R90(x,y)=(-y,x)
  // => local = centerLocal + R(-90) * (screen - center)
  const dx = clientX - W / 2;
  const dy = clientY - H / 2;
  return { x: orient.vw / 2 + dy, y: orient.vh / 2 - dx };
}

/** element rect expressed in game-local coords (handles rotation) */
export function localRect(el: HTMLElement): { x: number; y: number; w: number; h: number } {
  const r = el.getBoundingClientRect();
  if (!orient.rotated) return { x: r.left, y: r.top, w: r.width, h: r.height };
  return { x: r.top, y: window.innerWidth - r.right, w: r.height, h: r.width };
}
