// Metres in the local tangent plane, x east, z south and y above 700 m.
// The two mountain groups are separate. Intermediate polylines follow the
// published order of sights and are adjusted to the DEM, not GPS traces.
const { hypot, min, max, ceil, floor, abs } = Math;
export const marks = {
  south: [-4880, -14, 3210],
  slope: [-4880, 65, 3000],
  pass: [-4720, 267, 2580],
  cloister: [-4690, 441, 2165],
  gorge: [-4900, 513, 1571],
  bridge: [-4900, 513, 1511],
  book: [-4872, 537, 1370],
  ledge: [-4838, 510, 1070],
  turn: [-4881, 482, 845],
  lift: [-4660, 462, 480],
  stream: [-5140, 67, -527],
  station: [-4670, -76, -1880],
  forest: [-4630, -86, -2080],
  approach: [-4455, -98, -2175],
  square: [-4190, -116, -2230],
  gate: [-4190, -114.32, -2266],
  kings: [-4190, -111.97, -2330],
  incense: [-4190, -109.62, -2374],
  shan: [5395, 383, -1771],
  ridge: [5320, 621, -2232],
  peak: [5480, 791.7, -2680],
};
const lanes = [];
export const main = [],
  branch = [],
  palace = [],
  climb = [];
const dot = (a, b, t) => a + (b - a) * t;
const blend = (a, b, t) => [dot(a[0], b[0], t), dot(a[1], b[1], t)];
const len = (a, b) => hypot(a[0] - b[0], a[1] - b[1]);
const xz = ([x, y, z]) => [x, z];
function curve(nodes) {
  const path = [nodes[0]];
  for (let i = 1; i < nodes.length - 1; i++) {
    const a = nodes[i - 1],
      b = nodes[i],
      c = nodes[i + 1];
    const r = min(45, len(a, b) * 0.36, len(b, c) * 0.36);
    const p = blend(b, a, r / len(b, a)),
      q = blend(b, c, r / len(b, c));
    for (let j = 0, n = ceil(1.6 * r); j <= n; j++) {
      const t = j / n;
      path.push(blend(blend(p, b, t), blend(b, q, t), t));
    }
  }
  path.push(nodes.at(-1));
  const distances = [0];
  for (let i = 1; i < path.length; i++)
    distances.push(distances[i - 1] + len(path[i - 1], path[i]));
  return {
    length: distances.at(-1),
    at(d) {
      let lo = 0,
        hi = path.length - 1;
      while (hi - lo > 1) {
        const i = (lo + hi) >> 1;
        if (distances[i] < d) lo = i;
        else hi = i;
      }
      return blend(path[lo], path[hi], (d - distances[lo]) / (distances[hi] - distances[lo]));
    },
  };
}
export function offset(p, d = 0, h = 0) {
  return [p.x + p.nz * d, p.y + h, p.z - p.nx * d];
}
function stage(
  route,
  name,
  a,
  b,
  nodes,
  steps = 0,
  width = 2.21,
  flatIn = 0,
  flatOut = 0,
  railing = true,
) {
  const start = typeof a === 'string' ? marks[a] : a,
    end = typeof b === 'string' ? marks[b] : b;
  const { length, at } = curve([xz(start), ...nodes, xz(end)]);
  const count = steps || ceil(length / 1.93);
  const climb = length - flatIn - flatOut;
  const data = [];
  function sample(d, y) {
    const [x, z] = at(d),
      [ax, az] = at(max(0, d - 0.31)),
      [bx, bz] = at(min(length, d + 0.31));
    const dl = hypot(bx - ax, bz - az);
    data.push({ x, y, z, nx: (bx - ax) / dl, nz: (bz - az) / dl, d });
  }
  for (let i = 0, n = ceil(flatIn / 2); i < n; i++) sample((i * flatIn) / n, start[1]);
  for (let i = 0; i <= count; i++)
    sample(flatIn + (climb * i) / count, dot(start[1], end[1], i / count));
  for (let i = 1, n = ceil(flatOut / 2); i <= n; i++)
    sample(length - flatOut + (i * flatOut) / n, end[1]);
  const lane = { name, data, width, steps, length, railing };
  lanes.push(lane);
  route.push(lane);
  return lane;
}

stage(main, '好汉坡', 'south', 'slope', [], 486, 2.96, 20, 12);
stage(
  main,
  '南天门',
  'slope',
  'pass',
  [
    [-4880, 2965],
    [-4974, 2877],
    [-4897, 2824],
    [-4913, 2759],
    [-4770, 2724],
    [-4720, 2670],
  ],
  1188,
  2.23,
  12,
  23,
);
stage(
  main,
  '三皇古刹',
  'pass',
  'cloister',
  [
    [-4720, 2526],
    [-4630, 2432],
    [-4732, 2381],
    [-4690, 2290],
  ],
  1025,
  2.14,
  18,
  46,
);
stage(
  main,
  '连天峡谷',
  'cloister',
  'gorge',
  [
    [-4690, 2093],
    [-4768, 2042],
    [-4752, 1915],
    [-4853, 1890],
    [-4911, 1776],
    [-4890, 1683],
    [-4900, 1618],
  ],
  436,
  1.84,
  42,
  14,
);
const suspension = stage(main, '连天吊桥', 'gorge', 'bridge', [], 0, 1.36, 0, 0, false);
for (const p of suspension.data) {
  const t = p.d / suspension.length;
  p.y -= 4 * 1.52 * t * (1 - t);
}
stage(
  main,
  '石门',
  'bridge',
  'book',
  [
    [-4900, 1484],
    [-4887, 1455],
    [-4872, 1416],
  ],
  145,
  1.89,
  12,
  8,
);
stage(
  main,
  '书册崖',
  'book',
  'ledge',
  [
    [-4872, 1343],
    [-4886, 1308],
    [-4881, 1285],
    [-4864, 1241],
    [-4854, 1189],
    [-4862, 1163],
    [-4842, 1110],
    [-4838, 1098],
  ],
  161,
  1.88,
  81,
  68,
);
stage(
  main,
  '绝壁栈道',
  'ledge',
  'turn',
  [
    [-4838, 1041],
    [-4860, 990],
    [-4856, 935],
    [-4881, 875],
  ],
  168,
  1.89,
  12,
  26,
);
stage(
  main,
  '观景台',
  'turn',
  'lift',
  [
    [-4881, 801],
    [-4825, 712],
    [-4771, 667],
    [-4720, 562],
    [-4660, 541],
  ],
  118,
  2.12,
  9,
  38,
);
stage(
  main,
  '梯子沟',
  'lift',
  'stream',
  [
    [-4660, 403],
    [-4751, 328],
    [-4702, 286],
    [-4808, 223],
    [-4781, 140],
    [-4939, 114],
    [-4876, 48],
    [-5000, -45],
    [-4931, -140],
    [-5086, -214],
    [-5032, -289],
    [-5140, -407],
  ],
  2330,
  1.93,
  38,
  23,
);
stage(
  main,
  '溪谷石径',
  'stream',
  'station',
  [
    [-5140, -601],
    [-5080, -772],
    [-5159, -875],
    [-5040, -1103],
    [-4904, -1229],
    [-4848, -1470],
    [-4731, -1681],
    [-4670, -1792],
  ],
  848,
  2.29,
  25,
  43,
);
stage(
  main,
  '塔林西口',
  'station',
  'forest',
  [
    [-4670, -1930],
    [-4630, -2018],
  ],
  0,
  2.72,
  29,
  6,
  false,
);
stage(
  main,
  '古柏道',
  'forest',
  'approach',
  [
    [-4598, -2080],
    [-4477, -2080],
    [-4455, -2114],
  ],
  0,
  3.2,
  18,
  6,
  false,
);
stage(
  main,
  '常住院前',
  'approach',
  'square',
  [
    [-4455, -2205],
    [-4401, -2230],
    [-4294, -2230],
  ],
  0,
  3.53,
  5,
  49,
  false,
);
stage(branch, '塔林外缘', 'forest', [-4630, -86, -2110], [], 0, 2.04, 0, 0, false);
stage(
  branch,
  '砖塔与古柏',
  [-4630, -86, -2110],
  [-4498, -86, -2154],
  [
    [-4595, -2110],
    [-4560, -2134],
    [-4528, -2134],
    [-4514, -2154],
  ],
  0,
  1.91,
  0,
  0,
  false,
);
const line = (z, y) => [-4190, y, z];
const axis = [
  ['山门广场', -2255, -116, 0, 3.08],
  ['石狮御阶', -2260, -114.32, 10, 2.55],
  ['少林寺', 'gate', -114.32, 0, 2.06],
  ['碑廊', -2301, -114.32, 0, 2.06],
  ['天王殿前', -2308, -111.97, 14, 3.1],
  ['天王殿', 'kings', -111.97, 0, 2.06],
  ['钟鼓楼', -2353, -111.97, 0, 2.06],
  ['大雄宝殿丹陛', -2360, -109.62, 14, 3.7],
  ['大雄宝殿', 'incense', -109.62, 0, 2.34],
];
let begin = 'square';
for (const [name, z, y, steps, w] of axis) {
  const end = typeof z === 'string' ? z : line(z, y);
  stage(palace, name, begin, end, [], steps, w, 0, 0, false);
  begin = end;
}
stage(
  climb,
  '太室山岭',
  'shan',
  'ridge',
  [
    [5395, -1829],
    [5269, -1898],
    [5324, -1938],
    [5200, -1984],
    [5303, -2054],
    [5204, -2156],
    [5320, -2192],
  ],
  1410,
  1.99,
  18,
  16,
);
stage(
  climb,
  '峻极峰',
  'ridge',
  'peak',
  [
    [5320, -2277],
    [5411, -2372],
    [5321, -2477],
    [5450, -2509],
    [5480, -2578],
  ],
  1012,
  2.01,
  13,
  22,
);

// Interpolate the exact walkway centre at a fracture's longitudinal position.
// Adjacent slabs share this contour even where the stair rounds a spur.
const course = main
  .slice(5, 9)
  .flatMap((l, i) => l.data.slice(i ? 1 : 0))
  .reverse();
export function bookFace(z) {
  let i = 0,
    j = course.length - 1;
  while (j > i + 1) {
    const k = (i + j) >> 1;
    if (z < course[k].z) j = k;
    else i = k;
  }
  const a = course[i],
    b = course[j],
    t = max(0, min(1, (z - a.z) / (b.z - a.z)));
  return { x: dot(a.x, b.x, t), y: dot(a.y, b.y, t) };
}
export const areas = [
  [-4917, 3174, -4843, 3242, -14, 27],
  [-4737, 2566, -4703, 2595, 267, 15],
  [-4742, 2125, -4626, 2205, 441, 91],
  [-4696, 448, -4622, 511, 462, 29],
  [-5160, -548, -5120, -504, 67, 17],
  [-4714, -1917, -4628, -1843, -76, 31],
  [-4239, -2255, -4141, -2188, -116, 22],
  [-4239, -2301, -4141, -2260, -114.32, 17],
  [-4239, -2353, -4141, -2308, -111.97, 18],
  [-4239, -2418, -4141, -2360, -109.62, 19],
  [-4239, -2482, -4141, -2424, -106, 18],
  [-4239, -2564, -4141, -2488, -102.4, 22],
  [-4640, -2181, -4480, -2090, -86, 25],
  [5376, -1784, 5416, -1755, 383, 17],
  [5303, -2247, 5334, -2218, 621, 17],
  [5458, -2704, 5503, -2659, 791.7, 22],
];
const range = (x, z, r) => max(0, r[0] - x, x - r[2], r[1] - z, z - r[3]);
export function areaAt(x, z, extra = 0) {
  for (const r of areas) if (range(x, z, r) <= extra) return r;
  return null;
}
// Build two local spatial indexes. Ground vertices outside the path region
// need no expensive closest-point search. The detailed index uses a maximum
// chord length of two metres and includes both end points at every junction.
function index(span, reach, targetLength) {
  const cells = new Map(),
    id = (x, z) => x + 4096 * z;
  for (const lane of lanes) {
    const l = lane.data;
    for (let i = 0, j; i < l.length - 1; i = j) {
      j = i + 1;
      while (j < l.length - 1 && l[j + 1].d - l[i].d < targetLength) j++;
      const a = l[i],
        b = l[j],
        n = ceil((b.d - a.d) / targetLength);
      for (let k = 0; k < n; k++) {
        const x = dot(a.x, b.x, k / n),
          y = dot(a.y, b.y, k / n),
          z = dot(a.z, b.z, k / n);
        const dx = (b.x - a.x) / n,
          dz = (b.z - a.z) / n,
          dy = (b.y - a.y) / n,
          inv = 1 / (dx * dx + dz * dz);
        const link = { x, y, z, dx, dy, dz, inv, width: lane.width };
        for (
          let v = floor((min(z, z + dz) - reach) / span);
          v <= floor((max(z, z + dz) + reach) / span);
          v++
        )
          for (
            let u = floor((min(x, x + dx) - reach) / span);
            u <= floor((max(x, x + dx) + reach) / span);
            u++
          ) {
            const key = id(u, v);
            if (!cells.has(key)) cells.set(key, []);
            cells.get(key).push(link);
          }
      }
    }
  }
  return function find(x, z, average = false) {
    const list = cells.get(id(floor(x / span), floor(z / span)));
    if (!list) return null;
    let best = reach * reach,
      h,
      w,
      sum = 0,
      weights = 0;
    for (let i = 0; i < list.length; i++) {
      const a = list[i],
        rx = x - a.x,
        rz = z - a.z,
        t = min(1, max(0, (rx * a.dx + rz * a.dz) * a.inv));
      const d = (rx - t * a.dx) ** 2 + (rz - t * a.dz) ** 2;
      if (average && d < reach * reach) {
        const k = (1 - d / (reach * reach)) / (d + 320);
        const share = k * k;
        sum += (a.y + a.dy * t) * share;
        weights += share;
      }
      if (d < best) {
        best = d;
        h = a.y + a.dy * t;
        w = a.width;
      }
    }
    return h === undefined
      ? null
      : { y: average ? sum / weights : h, width: w, d: Math.sqrt(best) };
  };
}
export const near = index(12, 14, 1.91);
export const far = index(60, 162, 16);
export function detailed(x, z, r) {
  if (
    x < -r - 5200 ||
    x > 5520 + r ||
    z > r + 3250 ||
    z < -2720 - r ||
    (x > -4100 + r && x < 5170 - r)
  )
    return false;
  if (areaAt(x, z, r + 9)) return true;
  const p = far(x, z);
  return !!p && p.d < r + 14;
}
export function walkwayHeight(x, z) {
  const p = near(x, z);
  if (p && p.d < p.width + 0.15) return p.y;
  const c = areaAt(x, z);
  return c ? c[4] : null;
}
export function trace(path) {
  const result = [];
  for (const lane of path) {
    for (let i = result.length ? 1 : 0; i < lane.data.length; i++) {
      const p = lane.data[i];
      if (lane.steps && i % 2 && i > 1 && i < lane.data.length - 2) continue;
      result.push(offset(p));
    }
  }
  return result;
}
