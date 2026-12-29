import { seedRandom } from './height.js';
import { areas, main, offset, near, marks } from './path.js';
import { sides, TAU } from './geometry.js';
import { oldTree } from './shaolin.js';
import { crag } from './stoneWay.js';
import { east } from './architecture.js';

const { sin, cos, PI, floor, abs } = Math;
function hermitage(g, m, a, rng, trees) {
  const { at, box, tube, pillar, turn, sheet, flush, oval, panel } = g;
  const { roof, hall, rail, bounds } = a;
  // Visitors pass along the outer precinct. The old monastery itself remains
  // above the walk, behind two bell towers and a pair of round windows.
  const x = -4655,
    y = 444.8,
    z = 2165;
  box(m.tower[2], x + 1, 442.567, z, 46.91, 4.426, 74.56);
  for (let k = 0; k < 19; k++)
    box(m.weathered, x - 22.426 - k * 0.39, 444.695 - k * 0.2, z, 0.472, 0.213, 5.98);
  for (const s of sides) {
    const Z = z + s * 24;
    const X = x - 12;
    at(X, y, Z, 0, () => {
      for (let j = 0; j < 3; j++) {
        const w = 4.2 - 0.345 * j,
          h = j * 5.31;
        box(m.tower[j % 2 === 0 ? 0 : 3], 0, h + 2.6, 0, w * 2, 5.211, w * 2);
        for (let k = 0; k < 4; k++)
          at(0, 0, 0, k * east, () => {
            for (const sign of sides) {
              for (let i = 0; i < 12; i++)
                box(
                  i % 2 ? m.stoneRail : m.weathered,
                  (w - 0.314) * sign,
                  h + 0.16 + i * 0.417,
                  w,
                  0.84,
                  0.362,
                  0.176,
                );
            }
            box(m.altar, 0, h + 1.941, w + 0.035, 2, 2.727, 0.111);
            oval(m.altar, 0, h + 3.3, w + 0.043, 1, 1, 0.074, 0, 22, 7);
            const arc = Array.from({ length: 20 }, (_, i) => [
              1.138 * cos((PI * i) / 19),
              h + 3.24 + 1.138 * sin((PI * i) / 19),
              w + 0.158,
            ]);
            tube(
              m.stoneRail,
              [[1.138, h + 0.47, w + 0.158], ...arc, [-1.138, h + 0.47, w + 0.158]],
              0.167,
              7,
            );
            for (let b = -3; b <= 3; b++)
              box(m.timber, b * 0.26, h + 2.31, w + 0.111, 0.082, 3.076, 0.076);
            box(m.stoneRail, 0, h + 0.5, w + 0.169, 2.623, 0.209, 0.481);
          });
        for (let k = 0; k < 3; k++)
          box(
            k === 0 ? m.frame : m.cap,
            0,
            h + 4.986 + 0.132 * k,
            0,
            w * 2 + (0.53 + k * 0.45),
            0.173,
            w * 2 + (0.53 + k * 0.45),
          );
      }
      roof(4.58, 4.58, 15.95, 2.41, { quality: 1, lift: 0.37, hip: 1.31, trim: m.weathered });
      turn(
        m.weathered,
        [
          [0.49, 18.32],
          [0.23, 18.78],
          [0.347, 18.866],
          [0.219, 19.09],
          [0.07, 19.543],
        ],
        12,
      );
    });
    bounds(X, y, Z, 5.216, 5.216, 20.15);
    oldTree(g, m, rng, x - 12.31, y, Z - s * 11.199, 1.33);
    hall({ x: x + 11, y, z: Z, w: 8.54, d: 5.6, a: -east, bays: 5, plaster: true, quality: 0 });
  }
  at(x - 17.21, y, z, -east, () => {
    for (const s of sides) {
      box(m.tower[3], s * 5.33, 2.617, 0, 7.114, 5.369, 5.916);
      oval(m.frame, s * 5.346, 2.547, 2.95, 1.38, 1.38, 0.114, 0, 22, 7);
      for (let i = -4; i <= 4; i++)
        box(m.cap, s * 5.346 + i * 0.261, 2.55, 3.089, 0.094, 2.711 - 0.086 * i * i, 0.067);
      pillar(m.weathered, s * 1.839, 2.471, 3.009, 0.287, 0.258, 4.941, 9);
    }
    box(m.tower[2], 0, 4.611, 0, 3.617, 1.533, 5.901);
    for (let i = -6; i <= 6; i++) box(m.timber, i * 0.261, 1.843, 2.74, 0.258, 3.678, 0.181);
    roof(10.217, 4.208, 5.314, 1.87, { quality: 2, lift: 0.59 });
    a.sign('嵩山禪院', 0, 4.524, 3.139, 0.988);
  });
  bounds(x - 17.21, y, z, 10.217, 4.288, 8.48, -east);
  hall({
    x: x + 7.6,
    y,
    z,
    w: 12.122,
    d: 7.111,
    h: 5.701,
    a: -east,
    upper: true,
    plaster: true,
    name: '三皇殿',
  });
  for (const s of sides) {
    rail([x - 22.66, y, z + s * 3.42], [x - 22.66, y, z + s * 36.78]);
    rail([x - 30.412, 441, z + s * 3.42], [x - 22.66, y, z + s * 3.42]);
  }
  // A distant square, stepped pagoda rides the outside spur.
  at(-4725, 441, 2194, 0, () => {
    for (let j = 0; j < 7; j++) {
      const w = 7.6 - j * 0.471,
        h = j * 1.968;
      box(m.tower[3], 0, h + 0.95, 0, w, 1.94, w);
      for (let k = 0; k < 4; k++)
        at(0, 0, 0, east * k, () => {
          for (let i = -1; i <= 1; i++)
            box(m.frame, i * 0.72, h + 1.23, 0.503 * w, 0.361, 0.428, 0.085);
        });
      box(m.base, 0, h + 1.564, 0, w + 0.713, 0.169, w + 0.713);
      box(m.weathered, 0, h + 1.717, 0, w + 1.132, 0.276, w + 1.132);
    }
    turn(m.base, [
      [1.01, 13.59],
      [0.318, 14.36],
      [0.314, 14.84],
      [0.501, 15.094],
      [0.271, 15.512],
      [0.395, 15.91],
      [0.041, 16.68],
    ]);
  });
  bounds(-4725, 441, 2194, 4.6, 4.6, 17.61);
  at(-4696, 441, 2191, east, () => {
    box(m.quartz[3], 0, 1.474, 0, 10.346, 3.318, 2.054);
    panel(m.lettering('院禪寨皇三', 'rock'), 0, 1.69, 1.038, 8.702, 1.701);
  });
  bounds(-4696, 441, 2191, 5.21, 1.114, 3.34, east);
  for (let j = 0; j < 41; j++) {
    const x = -4599 + rng() * 106,
      z = 2060 + rng() * 189;
    crag(
      g,
      m,
      rng,
      x,
      427,
      z,
      12 + rng() * 21,
      44 + rng() * 79,
      17 + rng() * 13,
      m.quartz[j % 6],
      9,
      10,
      -17,
    );
  }
  const gardens = seedRandom(3293);
  for (const s of sides) {
    for (const [u, q] of [
      [-4716, 12],
      [-4703, 16],
      [-4677, 32],
      [-4702, 31],
      [-4685, 29],
    ]) {
      const Z = z + s * q;
      const X = u;
      oldTree(g, m, gardens, X, 441, Z, 0.781 + gardens() * 0.29, q === 29);
      for (const k of [-1, 1]) {
        box(m.weathered, X + k * 1.997, 441.171, Z, 0.219, 0.421, 4.21);
        box(m.weathered, X, 441.171, Z + k * 1.997, 3.94, 0.421, 0.219);
      }
      box(m.leaves[3], X, 441.129, Z, 3.918, 0.224, 3.918);
    }
    for (let j = 0; j < 5; j++) {
      const z1 = z + s * (9.1 + j * 5.14);
      box(m.weathered, -4694.39, 441.23, z1, 0.676, 0.498, 0.676);
      pillar(m.edge, -4694.39, 442, z1, 0.147, 0.156, 1.41, 8);
      box(m.weathered, -4694.39, 442.748, z1, 0.826, 0.138, 0.826);
      box(m.frame, -4694.39, 443.045, z1, 0.456, 0.524, 0.456);
      box(m.banner, -4694.39, 443.043, z1, 0.462, 0.342, 0.393);
      box(m.cap, -4694.39, 443.351, z1, 0.889, 0.151, 0.889);
      pillar(m.edge, -4694.39, 443.497, z1, 0.468, 0.074, 0.283, 4);
    }
  }
  flush('三皇寨 · 双阁与石院');
}

function gates(g, m, a, rng) {
  const { at, box, pillar, tube, flush, oval, panel } = g;
  const { bounds, roof, hall, rail } = a;
  const [x, y, z] = marks.pass;
  at(x, y, z, 0, () => {
    for (const s of sides) {
      for (const k of sides) {
        box(m.weathered, s * 2.383, 2.991, k * 1.008, 0.547, 6.061, 0.521);
        box(m.edge, s * 2.383, 0.432, k * 1.008, 0.792, 0.889, 0.791);
        box(m.weathered, s * 2.383, 5.521, k * 1.008, 0.831, 0.287, 0.782);
      }
      box(m.weathered, 0, 3.584, s * 1.027, 6.01, 0.377, 0.481);
      box(m.weathered, 0, 4.984, s * 1.027, 6.29, 0.572, 0.504);
      box(m.base, 0, 4.19, s * 1.073, 4.262, 0.957, 0.41);
    }
    panel(m.lettering('南天门', 'rock'), 0, 4.19, 1.293, 2.272, 0.797);
    roof(3.894, 2.243, 5.274, 0.672, {
      quality: 1,
      lift: 0.044,
      hip: 0.401,
      tile: m.tower[4],
      trim: m.tower[4],
    });
  });
  bounds(x, y, z, 3.91, 2.723, 6.67, 0, true);
  for (const s of sides) {
    bounds(x + s * 2.383, y, z, 0.41, 1.433, 6.1);
    oldTree(g, m, rng, x + 9.56 * s, y, z - 6.514, 1.26);
  }
  for (let i = 0; i < 19; i++) {
    const X = x + 10.71 + i * 0.614,
      Z = z + 8 + i * 1.737;
    crag(
      g,
      m,
      rng,
      X,
      y - 8,
      Z,
      6 + rng() * 3.7,
      18 + rng() * 14,
      6.235,
      m.quartz[i % 6],
      8,
      7,
      -3,
    );
  }
  // Narrow, split rock gate before the bridge.
  const p = main[3].data.at(-127);
  for (const s of sides) {
    const [X, Y, Z] = offset(p, s * 8.41);
    at(X, Y, Z, Math.atan2(p.nx, p.nz), () => {
      const shape = [
        [0, -1],
        [-0.95, -0.896],
        [-1, 0.29],
        [-0.89, 1],
        [0.741, 0.961],
        [1, 0.46],
        [0.88, -0.793],
        [0, -1],
      ];
      g.sheet(
        m.quartz[s > 0 ? 3 : 4],
        7,
        14,
        (u, v, i, j) => {
          const [a, b] = shape[i];
          return [
            6.041 * a * (0.854 + sin(v * PI) * 0.115) + sin(7 * v) * 0.409,
            -11 + v * 29 + 0.71 * b,
            b * 7.9 + v * 2.19,
          ];
        },
        5,
        4,
      );
    });
    bounds(X, Y, Z, 5.56, 7.98, 18.62, 0, true);
  }
  const [X, Y, Z] = offset(p, -4.465);
  at(X, Y, Z, Math.atan2(p.nx, p.nz) + PI, () => {
    box(m.rust, 0, 1.563, 1.36, 2.821, 3.739, 1.351);
    panel(m.lettering('石门', 'rock', true), 0, 1.879, 2.045, 0.884, 2.113);
  });
  flush('山门 · 南天门和石门');
}

function taishi(g, m, a, rng, trees, height) {
  const { at, box, panel, turn, tube, flush } = g;
  const { bounds, roof } = a;
  const [x, y, z] = marks.peak;
  // A small truncated, dark stele, tucked among the honey-coloured outcrops.
  at(x, y, z - 4.58, 0, () => {
    const base = [
      [-1, 0.43],
      [1, 0.43],
      [1, -0.43],
      [-1, -0.43],
      [-1, 0.43],
    ];
    g.sheet(m.shale, 4, 1, (u, v, i) => [
      base[i][0] * (1 - 0.268 * v),
      -0.17 + 2.319 * v,
      base[i][1],
    ]);
    box(m.base, 0, 2.161, 0, 1.476, 0.066, 0.869);
    const inscriptions = [
      ['中岳嵩山', 1.858, 0.913, 0.166],
      ['峻极峰', 1.239, 1.351, 0.423],
      ['1491.73米', 0.751, 1.358, 0.248],
      ['太室山', 0.342, 0.91, 0.193],
    ];
    for (const [t, b, w, h] of inscriptions) panel(m.lettering(t, 'rock'), 0, b, 0.445, w, h);
  });
  bounds(x, y, z - 4.58, 1.13, 0.549, 2.34);
  for (let j = 0; j < 96; j++) {
    const X = x + (rng() - 0.5) * 26,
      Z = z - 3.615 - rng() * 8.6;
    if (abs(X - x) < 3.1 && Z > z - 6.87) continue;
    crag(
      g,
      m,
      rng,
      X,
      y - 0.84,
      Z,
      1.14 + rng() * 1.66,
      1.51 + rng() * 1.753,
      1.024 + rng() * 0.86,
      j % 2 ? m.rust : m.rock,
      7,
      4,
    );
  }
  g.box(m.rock, x, y + 0.027, z - 4.65, 3.641, 0.163, 1.612);
  const bed = seedRandom(221);
  for (let j = 0; j < 122; j++) {
    const X = x + (bed() - 0.5) * 19,
      Z = z - 1.682 - bed() * 5.53;
    if (abs(X - x) < 1.14 && Z > z - 5.626) continue;
    crag(
      g,
      m,
      bed,
      X,
      y - 0.211,
      Z,
      0.309 + bed() * 0.89,
      0.33 + bed() * 0.77,
      0.482 + bed() * 0.54,
      j % 3 ? m.rock : m.rust,
      7,
      3,
    );
  }
  for (let j = 0; j < 4; j++)
    oldTree(g, m, bed, x + 7.91 + j * 2.492, y, z - 14.31 + j * 3.113, 0.529 + bed() * 0.21, true);
  for (let i = -9; i < 10; i++) {
    const xx = x + i * 1.97;
    tube(
      m.iron,
      [
        [xx, y, z - 9.441],
        [xx, y + 1.814, z - 9.441],
      ],
      0.072,
      6,
    );
    for (const h of [0.836, 1.753])
      tube(
        m.iron,
        [
          [xx, y + h, z - 9.441],
          [xx + 1.97, y + h, z - 9.441],
        ],
        0.057,
        6,
      );
    if (i % 4 === 0)
      tube(
        m.lacquer,
        [
          [xx, y + 1.819, z - 9.441],
          [xx + 0.2, y + 1.521, z - 9.394],
          [xx + 0.09, y + 1.143, z - 9.17],
        ],
        [0.084, 0.052, 0.034],
        5,
      );
  }
  // Fluted spires at the last saddle of the eastern massif.
  for (let i = 0; i < 130; i++) {
    const X = 5497 + 132 * rng(),
      Z = -2492 + rng() * 387;
    if (near(X, Z)) continue;
    const q = height(X, Z);
    crag(
      g,
      m,
      rng,
      X,
      q - 4,
      Z,
      6.4 + rng() * 19,
      41 + 58 * rng(),
      8 + rng() * 11,
      m.quartz[i % 6],
      9,
      9,
      -8,
    );
  }
  for (const [u, v] of [
    [-16, 6],
    [14, 5],
    [18, -19],
    [-16, -16],
  ])
    trees.push([x + u, y, z + v, 1.071, rng() * TAU]);
  at(5312, 621, -2231, 0, () => {
    box(m.weathered, 0, 0.157, 0, 6.47, 0.322, 6.47);
    for (const i of sides) for (const j of sides) pillarLocal(i, j);
    function pillarLocal(i, j) {
      g.pillar(m.lacquer, i * 2.418, 2.069, j * 2.418, 0.148, 0.145, 3.504);
    }
    roof(3.7, 3.7, 3.81, 1.82, { quality: 1, lift: 0.56, hip: 1.38 });
  });
  bounds(5312, 621, -2231, 3.91, 3.91, 6.17);
  flush('太室山 · 断崖与峰顶碑');
}
export function ridge(g, m, a, rng, trees, height) {
  for (const i of [0, 1, 2, 3, 4, 5, 13, 14, 15]) a.pavement(areas[i], i === 2 ? 7 : 3.593);
  hermitage(g, m, a, rng, trees);
  gates(g, m, a, rng);
  taishi(g, m, a, rng, trees, height);
  a.arch(-4880, -14, 3201, 0, '三皇寨', 5.81, 2.42, m.tower[2]);
  a.hall({ x: -4901, z: 3194, y: -14, w: 9.793, d: 4.252, h: 3.97, plaster: true, name: '三皇寨' });
  a.hall({
    x: -4640,
    z: 479,
    y: 462,
    w: 15.189,
    d: 6.116,
    a: -east,
    h: 5.31,
    plaster: true,
    name: '少林索道',
  });
  a.hall({
    x: -4695,
    z: -1882,
    y: -76,
    w: 14.191,
    d: 6.37,
    a: east,
    h: 5.144,
    plaster: true,
    name: '少林索道',
  });
  for (let i = 0; i < 3; i++) {
    const x = -4683 + i * 5.724;
    oldTree(g, m, rng, x, -76, -1860, 1.19);
  }
  // Roadside inscription at the base of the 486 risers.
  g.at(-4873.24, -14, 3186, -east, () => {
    g.box(m.quartz[4], 0, 1.466, 0, 4.771, 3.22, 1.461);
    g.panel(m.lettering('好汉坡', 'rock'), 0, 1.817, 0.741, 3.79, 1.37);
  });
  a.bounds(-4873.24, -14, 3186, 0.97, 2.51, 3.42);
  g.flush('山麓 · 起点与索道站');
}
