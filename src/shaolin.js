import { areas, near } from './path.js';
import { sides, TAU } from './geometry.js';
import { seedRandom } from './height.js';
import { east } from './architecture.js';

const { sin, cos, PI, min, max, floor, hypot } = Math;

// A deciduous tree has a few heavy, asymmetrical scaffold branches. Split
// these twice and use small, irregular lenticular sprays around the twigs.
export function oldTree(g, m, rng, x, y, z, size = 1, cypress = false) {
  const { at, tube, sheet } = g;
  const twig = seedRandom((x * 28171 + z * 347.7) | 0),
    fine = Math.abs(x + 4190) < 32 || Math.abs(x + 4680) < 58;
  at(
    x,
    y,
    z,
    TAU * rng(),
    () => {
      const lean = 0.32 + rng() * 0.91,
        height = cypress ? 10.6 : 8.1;
      tube(
        m.pine,
        [
          [0, -0.68, 0],
          [0, 0.31, 0],
          [-0.11, 1.92, 0.05],
          [0.13, 3.3, 0.17],
          [0.11 * lean, 4.4, 0.18],
          [0.69 * lean, 6.44, 0],
          [lean, height, 0.32],
        ],
        [0.56, 0.41, 0.329, 0.283, 0.225, 0.17, 0.086],
        9,
        2,
      );
      for (let j = 0; j < 6; j++) {
        const a = (TAU * j) / 6;
        tube(
          m.pine,
          [
            [0.09 * cos(a), 0.93, 0.09 * sin(a)],
            [0.46 * cos(a), 0.047, 0.46 * sin(a)],
            [1.31 * cos(a + 0.23), -0.082, 1.31 * sin(a + 0.23)],
          ],
          [0.19, 0.17, 0.054],
          5,
        );
      }
      function spray(x, y, z, r) {
        const turn = rng() * 0.23;
        const offsets = Array.from({ length: 8 }, () => 0.73 + 0.48 * rng());
        // The woody skeleton reaches each curved leaf spray. Different bearings
        // and elevations preserve volume from inside the canopy and at ground level.
        const count = fine ? 14 : 8;
        for (let j = 0; j < count; j++) {
          const a = j * 2.398 + twig() * 0.241 + turn,
            b = (j % 3) * 0.512 + twig() * 0.84 - 0.611;
          const leng = r * offsets[j % 8] * (0.769 + 0.43 * twig()),
            width = leng * (0.821 + 0.511 * twig());
          const dx = sin(a),
            dz = cos(a);
          const orient = 0.45 + twig() * 0.91;
          const point = (u, v) => {
            const side = (u - 0.5) * width * (0.68 + 0.36 * v);
            return [
              x + dx * leng * cos(b) * v + dz * side * cos(orient),
              y + leng * (v * sin(b) + 0.52 * v * (1 - v)) + side * sin(orient),
              z + dz * leng * cos(b) * v - dx * side * cos(orient),
            ];
          };
          sheet(m.brush, 1, 2, point);
          if (fine && j % 2 === 0)
            tube(
              m.pineLight,
              [[x, y, z], point(0.51, 0.325), point(0.43, 0.697)],
              [0.031, 0.021, 0.008],
              4,
            );
        }
      }
      for (let i = 0; i < 11; i++) {
        const a = i * 2.4 + rng() * 0.72,
          k = i / 11;
        const d = (cypress ? 1.83 : 3.72) * (1 - 0.56 * k) * (0.8 + 0.41 * rng());
        const h = (cypress ? 2.17 : 3.11) + k * (height - 3.13);
        const X = d * cos(a),
          Z = d * sin(a),
          b = height * k * 0.07 * lean;
        tube(
          m.pine,
          [
            [b, h, 0.1],
            [b + 0.26 * X, h + 0.4, 0.26 * Z],
            [b + 0.67 * X, h + 0.73, 0.59 * Z],
            [b + X, h + 1.37, Z],
          ],
          [0.139, 0.133, 0.083, 0.046],
          6,
        );
        for (const s of [-1, 0, 1]) {
          const x1 = b + X + s * 0.28 * Z,
            z1 = Z - s * 0.28 * X,
            y1 = h + 1.59 + rng();
          tube(
            m.sap,
            [
              [b + 0.64 * X, h + 0.73, 0.59 * Z],
              [x1, y1, z1],
            ],
            [0.061, 0.02],
            5,
          );
          spray(x1, y1, z1, (cypress ? 0.93 : 1.24) * (0.94 + 0.46 * rng()));
        }
      }
      spray(lean, height + 1.13, 0.29, cypress ? 1.19 : 1.83);
    },
    size,
  );
}

// Wheel-shaped lattice windows beside the gate, with a double brick reveal,
// concentric timber rings, intersecting spokes and eight small rosettes.
function wheel(g, m, s) {
  const { at, oval, tube, panel } = g;
  at(4.84 * s, 2.59, 3.245, 0, () => {
    oval(m.altar, 0, 0, 0.037, 1.127, 1.127, 0.111, 0, 38, 9);
    const ring = (r, z, t, mat, xx = 0, yy = 0, n = 38) =>
      tube(
        mat,
        Array.from({ length: n + 1 }, (_, i) => [
          xx + r * sin((i * TAU) / n),
          yy + r * cos((i * TAU) / n),
          z,
        ]),
        t,
        7,
      );
    ring(1.118, 0.144, 0.123, m.vermilion);
    ring(1.039, 0.179, 0.057, m.lacquer);
    for (const r of [0.91, 0.64, 0.264]) ring(r, 0.162, 0.031, m.timber);
    for (let i = 0; i < 12; i++) {
      const a = (i * PI) / 6;
      tube(
        m.timber,
        [
          [0.21 * sin(a), 0.21 * cos(a), 0.165],
          [0.971 * sin(a), 0.971 * cos(a), 0.165],
        ],
        0.027,
        6,
      );
      ring(0.132, 0.164, 0.023, m.timber, 0.785 * sin(a + PI / 12), 0.785 * cos(a + PI / 12), 10);
      for (const b of [-1, 1])
        tube(
          m.timber,
          [
            [0.26 * sin(a), 0.26 * cos(a), 0.165],
            [0.49 * sin(a + b * 0.25), 0.49 * cos(a + b * 0.25), 0.169],
            [0.637 * sin(a), 0.637 * cos(a), 0.165],
          ],
          0.023,
          5,
        );
    }
    oval(m.brass, 0, 0, 0.193, 0.109, 0.109, 0.06, 0, 8, 5);
  });
}

// Seated stone guardian. Ruffled mane, brows and jaws are separate masses.
function lion(g, m, x, y, z, s) {
  const { at, box, oval, tube, pillar } = g;
  at(x, y, z, -s * 0.07, () => {
    for (const [w, b, h, stone] of [
      [1.37, 0.1, 0.21, m.edge],
      [1.26, 0.27, 0.147, m.stoneRail],
      [1.16, 0.67, 0.739, m.weathered],
      [1.27, 1.08, 0.112, m.stoneRail],
      [1.42, 1.213, 0.168, m.edge],
      [1.295, 1.356, 0.142, m.weathered],
    ])
      box(stone, 0, b, 0, w, h, w * 1.16);
    for (let i = 0; i < 4; i++)
      at(0, 0, 0, east * i, () => {
        box(m.edge, 0, 0.68, 0.698, 0.887, 0.53, 0.039);
        box(m.weathered, 0, 0.68, 0.729, 0.781, 0.414, 0.046);
        for (let j = -3; j <= 3; j++)
          oval(
            m.stoneRail,
            j * 0.117,
            0.67 + 0.082 * sin(j * 1.77),
            0.761,
            0.068,
            0.115,
            0.025,
            j * 0.32,
            7,
            4,
          );
      });
    oval(m.weathered, 0, 1.871, -0.182, 0.466, 0.588, 0.574);
    oval(m.weathered, 0, 2.237, 0.117, 0.425, 0.636, 0.432);
    oval(m.stoneRail, 0, 2.814, 0.219, 0.458, 0.456, 0.417);
    oval(m.edge, 0, 2.662, 0.55, 0.325, 0.164, 0.155);
    oval(m.weathered, 0, 2.568, 0.488, 0.326, 0.106, 0.192);
    for (const k of sides) {
      oval(m.weathered, k * 0.347, 1.723, -0.18, 0.199, 0.313, 0.455, k * 0.25);
      tube(
        m.stoneRail,
        [
          [k * 0.335, 2.35, 0.22],
          [k * 0.274, 1.899, 0.423],
          [k * 0.304, 1.584, 0.458],
        ],
        [0.145, 0.126, 0.121],
        8,
      );
      oval(m.stoneRail, k * 0.303, 1.552, 0.572, 0.166, 0.115, 0.174);
      for (let i = -1; i <= 1; i++)
        oval(m.weathered, k * 0.304 + 0.076 * i, 1.514, 0.703, 0.047, 0.089, 0.088);
      oval(m.weathered, k * 0.16, 2.817, 0.581, 0.193, 0.115, 0.151, k * 0.16);
      oval(m.base, k * 0.204, 2.948, 0.532, 0.084, 0.095, 0.081);
      oval(m.stoneRail, k * 0.213, 3.004, 0.556, 0.174, 0.065, 0.099, k * 0.34);
      oval(m.weathered, k * 0.421, 3.01, 0.222, 0.111, 0.129, 0.079, k * 0.42);
      oval(m.stoneRail, k * 0.089, 2.69, 0.683, 0.058, 0.083, 0.035);
    }
    oval(m.base, 0, 2.846, 0.725, 0.136, 0.086, 0.079);
    for (let i = 0; i < 36; i++) {
      const a = (i % 12) * 0.451 + 0.66,
        b = ((i / 12) | 0) * 0.211,
        r = 0.436 - 0.55 * (b - 0.241) ** 2;
      oval(m.weathered, sin(a) * r, 2.608 + b, 0.198 + r * cos(a), 0.105, 0.126, 0.111, 0, 7, 5);
    }
    for (let i = 0; i < 9; i++)
      oval(m.weathered, (i - 4) * 0.084, 3.166 - 0.024 * (i - 4) ** 2, 0.384, 0.096, 0.112, 0.081);
    oval(m.stoneRail, -s * 0.218, 1.592, 0.683, 0.174, 0.163, 0.16);
  });
}

function gate(g, m, a, rng) {
  const { at, box, pillar, tube, oval, flush } = g;
  const { bounds, sign, roof, lintel } = a;
  const y = -114.32,
    z = -2266,
    x = -4190;
  at(x, y, z, 0, () => {
    for (const s of sides) {
      const w = 5.93,
        X = 4.975 * s;
      box(m.shale, X, -0.68, 0, w, 3.01, 6.51);
      box(m.adobe, X, 2.94, 0, w, 4.271, 6.48);
      for (let j = 0; j < 10; j++) {
        const zz = j < 5 ? 3.265 : -3.265;
        box(m.edge, X, 0.816 - 0.271 * (j % 5), zz, w, 0.018, 0.019);
      }
      box(m.lacquer, s * 1.976, 1.89, 3.11, 0.206, 3.818, 0.399);
      box(m.frame, s * 1.992, 1.94, -2.88, 0.251, 3.84, 0.294);
      // Interior faces of the recessed leaves, studs and bronze ring fittings.
      for (let k = 0; k < 2; k++) {
        const dz = k === 0 ? 1.85 : -1.87;
        box(m.lacquer, s * 1.889, 1.86, dz, 0.179, 3.71, 2.117);
        for (let j = 0; j < 7; j++)
          for (let b = 0; b < 5; b++)
            oval(
              m.brass,
              s * 1.786,
              0.241 + j * 0.516,
              dz + (b - 2) * 0.425,
              0.045,
              0.056,
              0.056,
              0,
              6,
              4,
            );
      }
      wheel(g, m, s);
      const ox = s * 2.836;
      box(m.edge, ox, -1.729, 8.512, 0.523, 2.36, 5.51);
      // A sloped parapet hugs the steps. Its stone courses stay level.
      for (let j = 0; j < 22; j++)
        box(m.weathered, ox, -1.08 - j * 0.038, 6.04 + j * 0.224, 0.58, 2.1 - j * 0.076, 0.235);
      tube(
        m.stoneRail,
        [
          [ox, 0.06, 5.98],
          [ox, -1.61, 11.04],
        ],
        0.171,
        8,
      );
      pillar(m.weathered, ox, 0.185, 6.02, 0.171, 0.161, 0.456, 8);
      box(m.adobe, s * 11.12, -0.114, -0.58, 6.38, 4.392, 1.48);
      at(s * 11.12, 0, -0.58, 0, () =>
        roof(3.29, 1.32, 2.104, 0.51, { quality: 1, lift: 0.16, hip: 0.37 }),
      );
    }
    box(m.adobe, 0, 4.328, 0, 4.179, 1.466, 6.47);
    box(m.timber, 0, 3.683, 3.184, 4.218, 0.203, 0.391);
    box(m.timber, 0, 3.683, -3.109, 4.218, 0.213, 0.391);
    for (const s of sides)
      at(0, 0, 0, s === 1 ? 0 : PI, () => {
        box(m.timber, 0, 4.942, 3.308, 16.201, 0.221, 0.38);
        box(m.brass, 0, 4.79, 3.279, 15.937, 0.073, 0.26);
        for (let j = 0; j <= 12; j++) {
          const xx = (j - 6) * 1.251;
          lintel(xx, 5.001, 3.236, 0.821);
          if (j < 12) box(m.plaster, xx + 0.627, 5.456, 3.235, 1.239, 0.724, 0.117);
        }
        for (let j = -35; j <= 35; j++)
          box(m.lacquer, j * 0.225, 5.684, 3.998, 0.121, 0.168, 1.404);
        box(m.frame, 0, 5.841, 4.718, 16.8, 0.139, 0.088);
      });
    box(m.frame, 0, 5.597, 0, 15.994, 0.626, 6.487);
    roof(9.336, 4.877, 5.936, 2.54, {
      quality: 2,
      trim: m.cap,
      bead: m.edge,
      lift: 0.76,
      hip: 0.84,
    });
    // Historic plaques read right to left.
    box(m.frame, 0, 4.899, 3.909, 4.84, 1.95, 0.216);
    sign('寺林少', 0, 4.911, 4.081, 1.553);
    box(m.vermilion, 0, 5.483, 4.168, 0.151, 0.151, 0.02);
  });
  bounds(x, y, z, 9.4, 4.94, 9.45, 0, true);
  for (const s of sides) {
    bounds(x + s * 4.933, y, z, 3.196, 3.49, 5.8);
    lion(g, m, x + s * 4.613, -116, -2252.9, s);
    bounds(x + s * 4.613, -116, -2252.9, 0.76, 0.83, 3.32);
    // Lower side doors and a stepped brick wall flank the raised central gate.
    const X = x + s * 16.09;
    at(X, -116, z - 0.39, 0, () => {
      for (const k of sides) {
        box(m.adobe, k * 2.12, 2.2, 0, 1.884, 4.4, 3.742);
        box(m.shale, k * 2.12, 0.37, 0.01, 1.899, 0.754, 3.784);
        box(m.lacquer, k * 1.198, 1.49, 1.773, 0.153, 3, 0.245);
      }
      box(m.adobe, 0, 3.646, 0, 2.477, 1.571, 3.754);
      box(m.timber, 0, 2.95, 1.865, 2.568, 0.171, 0.205);
      roof(4.096, 2.763, 4.411, 1.38, { quality: 1, lift: 0.419, hip: 0.63 });
      sign(s === 1 ? '東掖門' : '西掖門', 0, 3.65, 1.997, 0.651);
      for (let j = -3; j <= 3; j++) lintel(j * 0.93, 4, 1.879, 0.436);
    });
    bounds(X, -116, z, 4.21, 2.817, 6.32);
    oldTree(g, m, rng, x + s * 10.56, -116, -2249.84, 1.397);
    oldTree(g, m, rng, x + s * 22.7, -116, -2240.3, 1.741, true);
  }
  flush('常住院 · 山门与石狮');
}

export function shaolin(g, m, a, rng) {
  const { at, box, pillar, tube, flush, oval } = g;
  const { pavement, hall, rail, censer, sign, bounds } = a;
  const X = -4190;
  for (const i of [6, 7, 8, 9, 10, 11]) pavement(areas[i], 4.75);
  for (const s of sides) {
    for (const [z, w, y, h] of [
      [-2304.5, 3.16, -111.97, 2.35],
      [-2356.5, 3.75, -109.62, 2.35],
      [-2421, 3.44, -106, 3.62],
      [-2485, 3.44, -102.4, 3.6],
    ]) {
      box(m.shale, X + s * (24.49 + w * 0.5), y - h * 0.5 - 0.058, z, 49 - w, h, 7.059);
      box(m.paving[2], X + s * (24.49 + w * 0.5), y - 0.087, z, 49 - w, 0.129, 7.09);
      rail([X + s * (w + 0.38), y, z + 3.011], [X + s * 46, y, z + 3.011]);
      if (z < -2410)
        for (let j = 0; j < 18; j++)
          box(
            m.weathered,
            X + s * 1.71,
            y - 0.134 - j * 0.2,
            z - 2.811 + j * 0.333,
            3.46,
            0.21,
            0.359,
          );
    }
    for (const i of [7, 8, 9, 10, 11]) {
      const [, z0, , z1, y] = areas[i],
        z = 0.5 * (z0 + z1),
        h = z1 - z0 + 7;
      box(m.adobe, X + s * 48.93, y + 0.973, z, 1.157, 6.411, h);
      box(m.shale, X + s * 48.93, y + 0.298, z, 1.197, 0.626, h);
      box(m.tile, X + s * 48.93, y + 4.272, z, 1.687, 0.245, h);
    }
  }
  gate(g, m, a, rng);
  // Lower forecourt meets the plinth along its full width. Narrow joints
  // break up the buff paving without a second, coplanar floor.
  box(m.shale, X, -116.782, -2257.6, 98.38, 1.38, 5.712);
  box(m.base, X, -116.123, -2257.6, 98.27, 0.169, 5.684);
  for (const s of sides) {
    for (let j = 0; j < 17; j++)
      box(m.edge, X + s * 25.621, -116.03, -2259.693 + j * 1.538, 45.778, 0.019, 0.023);
    for (let j = 0; j < 23; j++)
      box(m.edge, X + s * (3.673 + j * 1.953), -116.03, -2247.11, 0.021, 0.018, 24.252);
  }
  for (const s of sides) {
    const xx = X + s * 34.22;
    box(m.adobe, xx, -114.42, -2265.81, 30.43, 7.48, 1.446);
    box(m.shale, xx, -115.561, -2265.81, 30.46, 1.124, 1.537);
    box(m.tile, xx, -110.611, -2265.81, 30.76, 0.278, 1.991);
    for (let j = -45; j <= 45; j++)
      box(m.cap, xx + j * 0.336, -110.414, -2265.81, 0.181, 0.166, 2.067);
    // Tang and later commemorative tablets beside the first court.
    for (let j = 0; j < 7; j++) {
      const x = X + s * (7.374 + rng() * 0.43),
        z = -2273 - j * 3.892;
      at(x, -114.32, z, -s * east, () => {
        const h = 2.126 + rng() * 1.174;
        box(m.weathered, 0, 0.213, 0, 1.751, 0.449, 0.938);
        box(m.base, 0, 0.54, 0, 1.363, 0.221, 0.748);
        box(m.edge, 0, 0.617 + h * 0.5, 0, 1.247, h, 0.4);
        box(m.stoneRail, 0, h + 0.691, 0, 1.417, 0.172, 0.522);
        oval(m.edge, 0, h + 0.832, 0, 0.624, 0.229, 0.231);
        for (let k = 0; k < 12; k++)
          box(m.base, (k - 5.5) * 0.072, 1.535, 0.21, 0.024, 1.142 + rng() * 0.581, 0.017);
        if (j === 0 || j === 4) sign(j === 0 ? '少林寺碑' : '御碑', 0, h + 0.099, 0.268, 0.236);
      });
      bounds(x, -114.32, z, 0.63, 0.97, 4);
    }
    oldTree(g, m, rng, X + s * 13.21, -114.32, -2280.63, 1.38, true);
    oldTree(g, m, rng, X + s * 13.71, -114.32, -2297.18, 1.52);
    hall({
      x: X + s * 22.931,
      y: -111.97,
      z: -2342,
      w: 5.42,
      d: 5.19,
      h: 5.23,
      bays: 3,
      a: -s * east,
      upper: true,
      name: s > 0 ? '鐘樓' : '鼓樓',
      bright: true,
    });
    for (const [z, y, w] of [
      [-2282, -114.32, 13],
      [-2330, -111.97, 16],
      [-2390, -109.62, 19.3],
      [-2450, -106, 18],
      [-2527, -102.4, 28.9],
    ]) {
      hall({ x: X + s * 41.7, z, y, w, d: 4.29, h: 4, bays: 7, a: -s * east, quality: 0 });
      oldTree(g, m, rng, X + s * 29, y, z + 4, 1.52);
      oldTree(g, m, rng, X + s * 32, y, z - 11, 1.18, true);
    }
    for (const z of [-2313, -2321, -2350]) {
      const xx = X + s * (z === -2350 ? 9.05 : 14.51);
      oldTree(g, m, rng, xx, -111.97, z, 1.35, z === -2321);
    }
    censer(X + s * 5.77, -109.62, -2368.2, 1.21);
    bounds(X + s * 5.77, -109.62, -2368.2, 1.25, 1.25, 3.673);
  }
  hall({
    x: X,
    y: -111.97,
    z: -2330,
    w: 11.88,
    d: 6.19,
    h: 5.433,
    pass: true,
    name: '天王殿',
    bright: true,
    upper: true,
  });
  at(X, -111.97, -2330, 0, () => {
    sign('庭祖一第下天', 0, 3.97, 1.13, 0.655);
    for (const s of sides) {
      box(m.vermilion, s * 11.877, 2.544, 0, 0.317, 4.935, 12.183);
      box(m.blue, s * 6.631, 4.344, 5.701, 8.317, 0.502, 0.603);
      for (let j = 0; j < 27; j++)
        box(m.brass, s * (2.816 + j * 0.304), 4.359, 6.018, 0.165, 0.165, 0.056, PI / 4);
    }
  });
  hall({
    x: X,
    z: -2388,
    y: -109.62,
    w: 15.83,
    d: 8.32,
    h: 6.127,
    quality: 2,
    bays: 7,
    upper: true,
    bright: true,
    name: '大雄寶殿',
  });
  hall({ x: X, z: -2436, y: -106, w: 13.25, d: 6.11, h: 5.583, upper: true, name: '藏經閣' });
  hall({ x: X, z: -2471, y: -106, w: 11.27, d: 5.31, h: 4.671, name: '方丈院' });
  hall({ x: X, z: -2504, y: -102.4, w: 6.393, d: 4.327, h: 4.166, name: '立雪亭', bays: 3 });
  hall({ x: X, z: -2543, y: -102.4, w: 17.49, d: 8.477, h: 6.782, name: '千佛殿', bays: 7 });
  box(m.adobe, X, -101.61, -2560.88, 98.16, 5.91, 0.92);
  box(m.tile, X, -98.52, -2560.88, 98.37, 0.25, 1.371);
  flush('常住院 · 七进院落');
}
