// Pacejka "Magic Formula" tire model + friction ellipse. Pure TS.
//
// Sign conventions (documented, used consistently by carphys.ts):
// - Wheel frame: forward wf, left wl.
// - alpha (slip angle): atan2(vLat_alongLeft, |vLong|). Moving-leftward = positive.
// - Returned fy acts along the wheel LEFT axis and OPPOSES lateral slip:
//     fy = -MF(alpha) * grip  (alpha>0 -> force toward right, i.e. negative-left).
// - kappa (slip ratio): (omega*R - vLong) / ref. Spinning-up = positive.
//     Returned fx acts along wheel FORWARD: fx = MF(kappa) * grip.

export interface TireParams {
  Bl: number; Cl: number; El: number;   // lateral MF coefficients
  Bs: number; Cs: number; Es: number;   // longitudinal MF coefficients
  mu0: number;                          // reference grip on asphalt
}

export const SPORT_TIRE: TireParams = {
  Bl: 7.6, Cl: 1.5, El: 0.92,
  Bs: 10.5, Cs: 1.65, Es: 0.9,
  mu0: 1.18,
};

function mf(x: number, B: number, C: number, E: number): number {
  const Bx = B * x;
  return Math.sin(C * Math.atan(Bx - E * (Bx - Math.atan(Bx))));
}

export function mfLat(alpha: number, p: TireParams): number {
  return mf(alpha, p.Bl, p.Cl, p.El);
}

export function mfLong(kappa: number, p: TireParams): number {
  return mf(kappa, p.Bs, p.Cs, p.Es);
}

/**
 * Combined-slip tire forces with friction ellipse.
 * alpha: slip angle (rad), kappa: slip ratio, Fz: load (N), mu: surface*compound grip.
 * out.fx: force along wheel FORWARD (N). out.fy: force along wheel LEFT (N).
 */
export function tireForces(
  alpha: number, kappa: number, Fz: number, mu: number, p: TireParams,
  out: { fx: number; fy: number },
): void {
  if (Fz <= 1) { out.fx = 0; out.fy = 0; return; }
  // load sensitivity: grip coefficient drops slightly as load rises
  const loadSens = Math.max(0.8, 1 - 5.5e-5 * Math.max(0, Fz - 3200));
  const cap = mu * Fz * loadSens;
  let fx0 = mfLong(kappa, p) * cap;
  let fy0 = -mfLat(alpha, p) * cap;
  // friction ellipse
  const total = Math.hypot(fx0, fy0);
  if (total > cap) {
    const scale = cap / total;
    fx0 *= scale;
    fy0 *= scale;
  }
  out.fx = fx0;
  out.fy = fy0;
}

/** μ multiplier per surface: asphalt road, asphalt lot, dirt, grass. */
export const SURF_MU = [1.0, 1.0, 0.66, 0.5];
