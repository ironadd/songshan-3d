import { near } from './path.js';
import { oldTree } from './shaolin.js';
import { sides, TAU } from './geometry.js';

const { sin, cos, floor, PI, hypot } = Math;

// Each exposed bed has a projecting brick course, a weathered drip edge,
// and an inset neck. Facets get independent UVs and genuinely sharp corners.
function storeys(g, m, rng, sides, levels, size, high, shape, fine) {
  const { box, at, turn, sheet, oval } = g;
  const wall = m.tower[shape],
    toe = m.tower[(shape + 2) % 5];
  function masonry(mat, profile) {
    const n = profile.length - 1,
      phi = PI / sides,
      edge = Math.tan(phi);
    for (let j = 0; j < sides; j++) {
      const c = cos((TAU * j) / sides),
        s = sin((TAU * j) / sides);
      sheet(
        mat,
        1,
        n,
        (u, v, i, j) => {
          const [r, y] = profile[j],
            x = (2 * u - 1) * edge * r;
          return [x * c + r * s, y, r * c - x * s];
        },
        edge * profile[0][0] * 1.4,
        Math.max(0.41, (profile[n][1] - profile[0][1]) * 0.81),
      );
    }
  }
  const base = size * 0.89,
    front = size * 0.775;
  masonry(toe, [
    [1.28 * base, -1.21],
    [1.28 * base, 0.288],
    [1.14 * base, 0.369],
    [1.14 * base, 0.638],
    [1.24 * base, 0.687],
    [1.24 * base, 0.817],
    [1.05 * base, 0.911],
  ]);
  masonry(wall, [
    [1.05 * base, 0.9],
    [1.05 * base, 1.116],
    [front, 1.257],
    [front, high],
  ]);
  const tabletWidth = Math.min(0.82, size * 0.657);
  box(m.shale, 0, (high + 1.27) / 2, front + 0.023, tabletWidth, 1.18, 0.072);
  box(m.base, 0, (high + 1.27) / 2, front + 0.068, tabletWidth - 0.095, 1.081, 0.025);
  box(m.shale, 0, high - 0.254, front + 0.032, tabletWidth + 0.15, 0.207, 0.07);
  if (fine) {
    for (let i = 0; i < 7; i++)
      box(
        m.edge,
        0.067 * (i - 3),
        (high + 1.27) / 2,
        front + 0.085,
        0.019,
        0.679 + 0.211 * rng(),
        0.012,
      );
    for (let i = 0; i < sides; i++)
      at(0, 0, 0, (i * TAU) / sides, () => {
        box(toe, 0, high - 0.212, front + 0.061, 0.92 * front, 0.067, 0.09);
        for (let k of [-1, 1])
          box(
            toe,
            k * front * Math.tan(PI / sides) * 0.874,
            (high + 1.25) * 0.5,
            front + 0.012,
            0.068,
            high - 1.23,
            0.074,
          );
      });
  }
  let y = high;
  if (levels === 0) {
    turn(
      toe,
      [
        [1.34 * base, y],
        [1.32 * base, y + 0.17],
        [base, y + 0.28],
        [0.73 * base, y + 0.5],
        [0.68 * base, y + 0.73],
        [0.89 * base, y + 0.86],
        [base, y + 1.44],
        [0.86 * base, y + 1.87],
        [0.55 * base, y + 2.174],
        [0.34 * base, y + 2.293],
      ],
      12,
    );
    y += 2.293;
  } else
    for (let k = 0; k < levels; k++) {
      const r = front * (1 - (0.49 * k) / levels),
        h = (0.78 + rng() * 0.51) * (0.73 + 0.39 * r);
      const edge = r * (k ? 1.29 : 1.41);
      masonry(k % 3 === 2 ? toe : wall, [
        [r, y - 0.021],
        [r * 1.12, y + 0.083],
        [r * 1.12, y + 0.142],
        [r * 1.19, y + 0.185],
        [r * 1.19, y + 0.25],
        [edge, y + 0.344],
        [edge, y + 0.445],
        [0.97 * edge, y + 0.491],
        [0.911 * r, y + 0.562],
        [0.917 * r, y + h],
      ]);
      if (fine)
        for (let i = 0; i < sides; i++)
          at(0, 0, 0, (TAU * i) / sides, () => {
            if (k % 2 === 1) box(m.shale, 0, y + 0.71, r * 0.915, 0.162, 0.241, 0.028);
            for (let j = -2; j <= 2; j++)
              box(
                toe,
                j * 0.324 * r * Math.tan(PI / sides),
                y + 0.232,
                1.193 * r,
                0.11 * r,
                0.093,
                0.079,
              );
          });
      y += h;
    }
  masonry(toe, [
    [0.683 * front, y - 0.05],
    [0.832 * front, y],
    [0.84 * front, y + 0.109],
    [0.33, y + 0.411],
    [0.012, y + 0.464],
  ]);
  turn(
    m.weathered,
    [
      [0.218, y + 0.37],
      [0.263, y + 0.579],
      [0.159, y + 0.716],
      [0.24, y + 0.86],
      [0.123, y + 1.013],
      [0.033, y + 1.249],
    ],
    8,
  );
  return y + 1.25;
}
export function pagodas(g, m, a, rng) {
  const { box, at, tube, flush } = g;
  const { bounds, sign } = a;
  const occupied = [];
  const free = (x, z, reach) => {
    const p = near(x, z);
    if (p && p.d < p.width + reach) return false;
    return occupied.every(([X, Z, r]) => hypot(x - X, z - Z) > reach + r);
  };
  // The Poisson-disc samples keep all plinths clear of the visitor path.
  for (let i = 0; i < 5300 && occupied.length < 248; i++) {
    const x = -4635 + rng() * 150,
      z = -2176 + rng() * 81;
    const r = 0.86 + rng() ** 1.5 * 0.76;
    if (!free(x, z, r + 1.03)) continue;
    const path = near(x, z);
    const fine = path && path.d < 9.67;
    const a = (rng() - 0.5) * 0.482;
    const sides = rng() < 0.64 ? 6 : rng() < 0.82 ? 4 : 8;
    const levels = [1, 3, 3, 5, 5, 7, 7, 1, 5, 3, 5, 0][floor(rng() * 12)];
    let h;
    at(x, -86, z, a, () => {
      h = storeys(g, m, rng, sides, levels, r, 3.35 + rng() * 1.03, floor(rng() * 5), fine);
      if (fine && rng() < 0.36) {
        for (const k of [-1, 1]) {
          const t = 1.52 * r;
          box(m.shale, t * k, 0.069, 0, 0.228, 1.089, t * 2.16);
          box(m.edge, t * k, 0.64, 0, 0.295, 0.088, t * 2.21);
          box(m.shale, t * k * 0.72, 0.069, t, 0.611 * t, 1.089, 0.214);
        }
      }
    });
    bounds(x, -86, z, 1.45 * r, 1.45 * r, h);
    occupied.push([x, z, r + 0.75]);
    if (occupied.length % 28 === 0) flush('塔林 · 砖塔 ' + occupied.length);
  }
  const count = occupied.length;
  if (count !== 248) throw Error('Insufficient clear sites for pagodas');
  const grove = [];
  for (let j = 0; j < 1170 && grove.length < 34; j++) {
    const x = -4638 + rng() * 154,
      z = -2179 + rng() * 85;
    if (!free(x, z, 1.47) || grove.some(([X, Z]) => hypot(x - X, z - Z) < 8.1)) continue;
    oldTree(g, m, rng, x, -86.42, z, 0.781 + rng() * 0.646, true);
    grove.push([x, z]);
  }
  for (const [x0, x1] of [
    [-4641, -4634],
    [-4626, -4480],
  ]) {
    for (let x = x0; x < x1; x += 3.5) {
      box(m.base, x, -85.91, -2090, 0.217, 1.39, 0.233);
      for (let k = 0; k < 2; k++)
        box(m.iron, x + 1.746, -85.99 + k * 0.41, -2090, 3.61, 0.062, 0.084);
    }
  }
  at(-4622, -86, -2089.52, 0, () => {
    box(m.adobe, 0, 1.102, 0, 4.24, 2.438, 0.422);
    box(m.tile, 0, 2.421, 0, 4.612, 0.247, 0.883);
    sign('塔林', 0, 1.406, 0.284, 1.172);
  });
  bounds(-4622, -86, -2089.52, 2.41, 0.56, 2.77);
  // Grass grows between the masonry plinths.
  for (let j = 0; j < 2000; j++) {
    const x = -4639 + rng() * 159,
      z = -2181 + rng() * 90;
    const foot = near(x, z);
    if (foot && foot.d < foot.width + 0.6) continue;
    const s = 0.679 + rng() * 0.919;
    for (let k = 0; k < 4; k++) {
      const f = rng() * TAU;
      g.sheet(k % 2 ? m.shrub : m.moss, 1, 2, (u, v) => [
        x + s * (sin(f) * v * 0.35 + (u - 0.5) * 0.249 * (1 - v)),
        -86.91 + s * v * (1.371 - v * 0.641),
        z + s * (cos(f) * v * 0.351 + (u - 0.5) * 0.163 * (1 - v)),
      ]);
    }
  }
  flush('塔林 · 古柏');
  return count;
}
