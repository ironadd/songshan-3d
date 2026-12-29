import { bookFace, main, offset } from './path.js';
import { noise, smooth, seedRandom } from './height.js';
import { sides, TAU } from './geometry.js';
import { crag } from './stoneWay.js';
const { floor, min, max, PI, sin, cos, abs } = Math;

// One tilted bed is split along old joints into mineral-stained blocks.
// Their outer edges fit the path contour; the deep ends overlap the DEM.
function stratigraphy(g, m, a, rng, trees) {
  const { sheet, flush, tube, oval, at, panel } = g;
  const shoots = seedRandom(785);
  function thicket(X, Y, Z, r) {
    for (let i = 0; i < 19; i++) {
      const a = TAU * shoots(),
        b = shoots() * 1.886 - 0.291;
      const len = r * (0.59 + 0.612 * shoots());
      const dx = -cos(a),
        dz = sin(a);
      sheet(m.brush, 1, 2, (u, v) => {
        const side = (u - 0.5) * len;
        return [
          X + dx * len * cos(b) * v + dz * side,
          Y + len * (v * sin(b) + 0.62 * v * (1 - v)) + 0.49 * side,
          Z + dz * len * cos(b) * v - dx * side,
        ];
      });
    }
  }
  const quartz = () => m.quartz[floor(m.quartz.length * rng())];
  const profile = [
    [0, -0.69],
    [0.033, -0.957],
    [0.409, -1.018],
    [0.93, -0.923],
    [1, 0.11],
    [0.84, 0.941],
    [0.283, 1.067],
    [0.037, 0.888],
    [0, 0.451],
    [0, -0.69],
  ];
  const taper = [0.176, 0.05, 0, 0.025, 0.218];
  function block(zMiddle, r, base, cap, shift, depth, back, lean, weathering) {
    const teeth = profile.map(() => rng() * 0.267);
    const leanU = rng() * 0.82 - 0.41;
    const colour = rng() > 0.097 ? quartz() : m.rock;
    function vertex(i, v, j) {
      const dy = base + (cap - base) * v;
      const [u, h] = profile[i],
        q = i % (profile.length - 1);
      const seam = taper[j],
        angle = dy < 0 ? 0.85 : 1;
      const z = zMiddle + h * r * (1 - seam * 0.41) + lean * dy * angle + teeth[q] + leanU * v;
      const course = bookFace(z);
      const projection =
        shift + 0.186 * sin(z * 0.6) + min(0, dy + 7) * 0.145 + max(0, dy - 11) * 0.122;
      const x =
        course.x +
        projection +
        depth * u +
        teeth[q] +
        seam * r * 0.51 +
        noise(0.07 * z, dy * 0.11) * 0.277;
      const y = course.y + dy + h * r * 0.27 + weathering * teeth[q] + 0.331 * u;
      return [x, y, z];
    }
    const n = profile.length - 1;
    sheet(
      colour,
      n,
      4,
      (u, v, i, j) => vertex(i, v, j),
      2.06 + r * 0.247,
      max(1, (cap - base) * 0.121),
    );
    for (const end of [0, 1]) {
      const center = vertex(4, end, end * 4);
      center[0] -= depth * 0.412;
      sheet(end ? m.weathered : m.rock, n, 1, (u, v, i) => (v ? center : vertex(i, end, end * 4)));
    }
    if (back) return;
    // A few minerals follow the joints; iron staining is independent of moss.
    if (rng() < 0.64) {
      const path = [];
      for (let j = 0; j <= 4; j++) {
        const p = vertex(8, j * 0.25, j);
        path.push([p[0] - 0.033, p[1], p[2]]);
      }
      tube(rng() > 0.37 ? m.rust : m.edge, path, [0.019, 0.048, 0.081, 0.058, 0.017], 5);
    }
    if (rng() > 0.57 && (cap < -7 || cap > 7)) {
      const p = vertex(8, 1, 4),
        k = 0.669 + rng() ** 2 * 2.52;
      for (let j = 0; j < 6; j++) {
        const b = j * 2.42;
        oval(
          m.leaves[(rng() * 5) | 0],
          p[0] + 0.19 * cos(b) * k,
          p[1] + (0.22 + 0.36 * sin(2 * b)) * k,
          p[2] + 0.49 * sin(b) * k,
          k * 0.636,
          k * 0.407,
          k * 0.58,
          b,
          7,
          5,
        );
      }
      if (k > 1.308) thicket(p[0] + 0.146, p[1], p[2], k * 1.75);
      if (rng() > 0.879) trees.push([p[0] + 1.3, p[1] - 0.69, p[2], 0.83 + rng() * 0.58, -PI / 2]);
    }
  }
  let i = 0;
  for (let z = 803; z < 1416;) {
    const group = 12 + 18 * rng(),
      n = 3 + floor(rng() * 6);
    const tilt = -0.168 - 0.195 * rng(),
      shift = 2.11 + 1.17 * rng();
    const ridge = smooth(803, 916, z) * (1 - smooth(1300, 1425, z));
    const height = (49 + 85 * ridge) * (1 + 0.23 * noise(0.021 * z, 6.31));
    for (let part = 0; part < n; part++) {
      const width = group / n,
        zz = z + (part + 0.5) * width;
      const top = height * (0.71 + 0.55 * rng());
      const front = shift + rng() * 0.96;
      let bottom = -151 - 43 * rng();
      while (bottom < top - 0.035) {
        const h =
          bottom < -36 ? 15 + rng() * 33 : bottom < 35 ? 3.583 + rng() * 18 : 10 + rng() * 24;
        const end = min(bottom + h, top);
        block(
          zz,
          width * (0.529 + rng() * 0.162),
          bottom,
          end,
          front + 1.264 * rng() - 0.32,
          10 + rng() * 15,
          false,
          tilt,
          0.81,
        );
        bottom = end + 0.034;
      }
      i++;
    }
    const p = bookFace(z);
    // Collision boxes cover all towers along a single cluster, leaving the
    // walkable strip outside. Lower support walls are below the deck.
    a.bounds(p.x + 21, p.y, z, 14, group * 0.52, height * 1.24, 0, true);
    block(z, group * 0.869, -113, height * 1.161, 9.63, 53, true, tilt, 3);
    if (i % 4 === 0) flush('书册崖 · 石英岩层 ' + i);
    z += group;
  }
  // Continue the exposed spurs up the hillside and into the two valleys.
  for (let j = 0; j < 119; j++) {
    const z = 789 + rng() * 635,
      p = bookFace(z);
    const q = sin(0.023 * z),
      r = 9 + rng() * 17;
    const x = p.x + 26 + rng() * 64;
    crag(g, m, rng, x, p.y + 39, z, r * 0.943, 110 + 45 * rng() + q * 28, r, quartz(), 10, 12, -22);
  }
  // Secondary buttresses break up the cliff foot and the walls of the gorge.
  for (let i = 0; i < 123; i++) {
    const z = 762 + rng() * 697,
      p = bookFace(z);
    const x = p.x - 13 - rng() * 16,
      h = 52 + rng() * 59;
    crag(
      g,
      m,
      rng,
      x,
      p.y - 159,
      z,
      9 + rng() * 11.2,
      h,
      6.537 + rng() * 16,
      m.quartz[i % 6],
      9,
      7,
      -13,
    );
    const q = 1.118 + rng() * 1.34;
    for (let j = 0; j < 9; j++)
      oval(
        m.leaves[(i + j) % 6],
        x + cos(j * 2.48) * q * 2,
        p.y - 161 + 0.582 * h + sin(j * 2.372) * q,
        z - 12 + sin(j * 2.48) * q * 1.896,
        q * 1.83,
        q * 0.94,
        q * 1.69,
        0,
        8,
        5,
      );
  }
  for (let j = 0; j < 66; j++) {
    const x = -4892 + 136 * rng(),
      y = 371 + 0.317 * (x + 4900),
      z = (j % 2 ? 1488 : 1596) + 12 * rng() - 6;
    crag(
      g,
      m,
      rng,
      x,
      y,
      z,
      8.91 + 15 * rng(),
      153 + 62 * rng(),
      6.436 + 13 * rng(),
      m.quartz[j % 6],
      8,
      10,
      j % 2 ? -8 : 8,
    );
  }
  for (let j = 0; j < 143; j++) {
    const X = -4891 + 173 * shoots(),
      Y = 368 + 0.297 * (X + 4900),
      Z = (j % 2 ? 1485 : 1601) + 12 * shoots() - 6;
    crag(
      g,
      m,
      shoots,
      X,
      Y + 30,
      Z,
      7.171 + shoots() * 19,
      101 + 24 * shoots(),
      13 + shoots() * 11,
      j % 3 ? m.rock : m.weathered,
      7,
      6,
      j % 2 ? 4 : -4,
    );
    thicket(X - 3, Y + 95, Z, 4.72 + shoots() * 6.809);
  }
  // Join each return to a widening stone spur. Its toe is embedded in
  // the valley floor and its upper lip follows the undersides of the slabs.
  for (const [nearEnd, farEnd] of [
    [1364, 1481],
    [851, 723],
  ]) {
    const rim = (u, v) => {
      const z = nearEnd + u * (farEnd - nearEnd),
        c = bookFace(z);
      return [
        c.x - 2.47 - v * (28 + 13 * noise(z * 0.064, 3)) + 1.21 * noise(z * 0.102, v * 3),
        c.y - 1.37 - v * 185,
        z,
      ];
    };
    for (let i = 0; i < 31; i++) {
      const segment = (u, v) => rim((i + u) / 31, v);
      const colour = i % 3 ? m.quartz[i % 6] : m.weathered;
      sheet(colour, 2, 9, segment, 1.091, 19);
      sheet(
        m.rock,
        2,
        1,
        (u, v) => {
          const p = segment(u, 0);
          p[0] += v * 14.464;
          return p;
        },
        0.5,
        1.33,
      );
      const q = segment(0.5, 0);
      crag(g, m, shoots, q[0] + 2.18, q[1] - 35, q[2], 3.519, 42.11, 3.178, colour, 7, 7, -1.12);
      if (i % 2 === 1) thicket(q[0] - 0.45, q[1] - 1.266, q[2], 1.207);
    }
  }
  const p = bookFace(1358);
  at(p.x + 4.043, p.y + 2.475, 1358, -PI / 2, () => {
    g.box(m.weathered, 0, 0, 0, 5.398, 2.738, 3.971);
    panel(m.lettering('徹通', 'rock'), -0.179, 0, 1.996, 3.374, 1.426);
  });
  flush('书册崖 · 题刻与石峰');
}

function balcony(g, m) {
  const { box, tube, pillar, flush } = g;
  for (const lane of [main[6], main[7]]) {
    const { data, width } = lane;
    const steps = Math.ceil(lane.length / 2.448);
    for (let j = 0; j <= steps; j++) {
      const p = data[Math.round((j * (data.length - 1)) / steps)];
      const point = (d, h) => offset(p, d, h);
      const w = width - 0.16;
      // Looking towards the north, positive offset points west.
      const [x, y, z] = point(w, 0.468);
      pillar(m.rail, x, y, z, 0.092, 0.078, 1.344, 7);
      pillar(m.base, x, y - 0.481, z, 0.129, 0.121, 0.211, 7);
      pillar(m.rail, x, y + 0.722, z, 0.091, 0.067, 0.136, 8);
      tube(m.edge, [point(w + 0.13, -0.418), point(-12.2, -0.418)], 0.217, 6);
      tube(m.base, [point(w - 0.153, -0.43), point(-7.4, -6.45)], 0.176, 6);
      if (j === 0) continue;
      const a = data[Math.round(((j - 1) * (data.length - 1)) / steps)];
      for (const v of [1.106, 0.662, 0.22]) {
        tube(m.rail, [offset(a, w, v), point(w, v)], v === 1.106 ? 0.071 : 0.043, 6);
      }
      for (let k = 1; k < 4; k++) {
        const b = data[Math.round(((j - 1 + k * 0.25) * (data.length - 1)) / steps)];
        tube(m.rail, [offset(b, w, 0.19), offset(b, w, 1.082)], 0.024, 5);
      }
      tube(m.iron, [offset(a, -w, 0.825), point(-w, 0.825)], 0.042, 6);
      tube(m.iron, [point(-w, 0.825), point(-10, 0.834)], 0.038, 6);
    }
    flush(lane.name + ' · 木纹围栏与斜撑');
  }
}

function cables(g, m, a) {
  const { box, pillar, tube, flush } = g;
  const pts = main[4].data,
    x = -4900;
  const deck = (t) => 513 - 6.08 * t * (1 - t);
  const cable = (t) => 521.44 - 33.2 * t * (1 - t);
  for (let i = 0; i <= 260; i++) {
    const t = i / 260;
    box(i % 6 ? m.timber : m.frame, x, deck(t) + 0.013, 1571 - 60 * t, 2.728, 0.039, 0.215);
  }
  for (const s of sides) {
    const X = x + s * 1.35;
    tube(
      m.steel,
      pts.map((p) => [X, cable(p.d / 60), p.z]),
      0.087,
      8,
    );
    for (const h of [0.314, 0.612, 0.921, 1.276]) {
      tube(
        h > 1 ? m.steel : m.iron,
        pts.map((p) => [X, p.y + h, p.z]),
        h > 1 ? 0.071 : 0.021,
        5,
      );
    }
    tube(
      m.iron,
      pts.map((p) => [X, p.y - 0.134, p.z]),
      0.119,
      6,
    );
    for (let i = 0; i <= 30; i++) {
      const t = i / 30,
        z = 1571 - i * 2,
        y = deck(t);
      pillar(m.steel, X, y + 0.552, z, 0.073, 0.069, 1.493, 7);
      box(m.iron, x, y - 0.253, z, 2.91, 0.133, 0.121);
      tube(
        m.steel,
        [
          [X, y - 0.193, z],
          [X, cable(t), z],
        ],
        0.032,
        6,
      );
      if (i < 30)
        for (let j = 0; j < 6; j++) {
          const z1 = z - j / 3;
          tube(
            m.iron,
            [
              [X, y + 0.211, z1],
              [X, y + 1.241, z1 - 0.326],
            ],
            0.012,
            4,
          );
        }
    }
    for (const k of sides) {
      const z = 1541 + 30 * k;
      box(m.shale, X + s * 0.442, 511.93, z, 1.013, 4.673, 1.573);
      box(m.weathered, X + s * 0.19, 517.75, z, 0.426, 8.007, 0.63);
      for (let i = 0; i < 11; i++)
        box(m.base, X + s * 0.19, 514.21 + i * 0.69, z, 0.541, 0.11, 0.718);
      pillar(m.weathered, X, 521.836, z, 0.427, 0.367, 0.38);
      tube(
        m.iron,
        [
          [X, 521.62, z],
          [X + 2 * s, 513, z + 11 * k],
        ],
        0.076,
        7,
      );
      a.bounds(X + s * 0.31, 513, z, 0.43, 0.871, 9.2);
    }
  }
  for (const k of sides) {
    box(m.weathered, x, 520.811, 1541 + 30 * k, 3.41, 0.517, 0.581);
    a.bounds(x, 513, 1541 + 30 * k, 2.332, 0.891, 9.93, 0, true);
  }
  flush('连天吊桥 · 主索与吊杆');
}

export function bookCliff(g, m, a, rng, trees) {
  stratigraphy(g, m, a, rng, trees);
  balcony(g, m);
  cables(g, m, a);
}
