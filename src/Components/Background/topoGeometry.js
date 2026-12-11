// Same contour field the boot loader draws (src/index.html), shared so the
// page background can pick up exactly where the loader leaves off.

export const VIEW_W = 1100;
export const VIEW_H = 900;
export const CX = 550;
export const CY = 450;
export const RINGS = 22;
export const WATER_RING = 14;
export const INDEX_EVERY = 5;
export const TAU = Math.PI * 2;

const ORBIT_RADIUS = 30;
const ORBIT_SPEED = 0.12;
const ORBIT_LAG = 0.12;
const PHASE_LAG = 0.06;

const HARMONICS = [
  [2, 0.085, 0.7, 0.05],
  [3, 0.055, 2.1, -0.035],
  [5, 0.03, 4.0, 0.06],
  [7, 0.014, 1.3, -0.045],
];

// [ring, angular speed, phase, radius]
export const ORBITERS = [
  [4, 0.19, 1.2, 2.8],
  [7, -0.14, 3.6, 3.2],
  [10, 0.09, 5.1, 3],
  [12, -0.07, 0.4, 2.6],
  [17, 0.06, 2.4, 3.4],
  [19, -0.05, 4.4, 2.8],
  [21, 0.04, 0.9, 3.2],
];

export const ringOffset = (k, t) => {
  const depth = 1 - (k / RINGS) * 0.7;
  const phase = ORBIT_SPEED * t - ORBIT_LAG * k;
  return [
    Math.cos(phase) * ORBIT_RADIUS * depth,
    Math.sin(phase) * ORBIT_RADIUS * depth,
  ];
};

export const ringPoint = (k, theta, t) => {
  const base = 30 + k * 17.5;
  const reach = 0.3 + 0.7 * Math.min(1, k / 10);
  let w = 1;
  for (const [f, a, p, v] of HARMONICS) {
    w += a * reach * Math.sin(f * theta + p + v * t - PHASE_LAG * k);
  }
  const r = base * w;
  const [ox, oy] = ringOffset(k, t);
  return [
    CX + r * Math.cos(theta) * 1.1 + ox,
    CY + r * Math.sin(theta) * 0.9 + oy,
  ];
};

export const ringPath = (k, t, points) => {
  let d = "";
  for (let i = 0; i < points; i += 1) {
    const [x, y] = ringPoint(k, (i / points) * TAU, t);
    d += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return `${d}Z`;
};
