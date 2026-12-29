import { areas, near, far, bookFace } from './path.js';
export const extent = 18432;
export const clamp = (x, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));
export function smooth(a, b, x) {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}
export function seedRandom(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
const random = seedRandom(17177),
  table = Float32Array.from({ length: 65536 }, () => random() * 2 - 1);
export function noise(x, z) {
  const i = Math.floor(x),
    j = Math.floor(z),
    i1 = (i + 1) & 255,
    i0 = i & 255,
    j0 = (j & 255) << 8,
    j1 = ((j + 1) & 255) << 8;
  let a = x - i,
    b = z - j;
  a = a * a * (3 - 2 * a);
  b = b * b * (3 - 2 * b);
  return (
    ((1 - a) * table[j0 + i0] + a * table[j0 + i1]) * (1 - b) +
    ((1 - a) * table[j1 + i0] + a * table[j1 + i1]) * b
  );
}
export function createHeight(buffer) {
  const data = new Int16Array(buffer),
    size = 1537;
  if (data.length !== size * size) throw Error('高程文件不完整');
  function raw(x, z) {
    const a = clamp(x / 24 + 768, 0, 1535.99999),
      b = clamp(z / 24 + 768, 0, 1535.99999);
    const i = a | 0,
      j = b | 0,
      p = j * size + i,
      u = a - i,
      v = b - j;
    return (
      0.25 *
      ((data[p] * (1 - u) + data[p + 1] * u) * (1 - v) +
        (data[p + size] * (1 - u) + data[p + size + 1] * u) * v)
    );
  }
  function height(x, z) {
    let h = raw(x, z);

    if (Math.abs(x) > 5980 || Math.abs(z) > 5500) return h;
    const close = Math.abs(x) > 3900 && Math.abs(z) < 3500;
    const micro = close ? noise(x * 0.156, z * 0.165) * 0.89 + noise(x * 0.41, z * 0.42) * 0.29 : 0;
    const detail = noise(x * 0.032, z * 0.034) * 4.4 + noise(x * 0.065, z * 0.069) * 1.75 + micro;
    const outer = 1 - smooth(5620, 5980, Math.abs(x));
    h += detail * outer * (1 - smooth(5100, 5500, Math.abs(z)));
    if (x < -5470 || x > 5760 || (x > -3860 && x < 4860) || z < -3000 || z > 3501) return h;
    const f = far(x, z, true);
    if (f) {
      const slope = f.y - 1.31 - 0.079 * f.d + detail * 0.97;
      h += (slope - h) * (1 - smooth(11, 122, f.d));
    }
    for (const r of areas) {
      const d = Math.max(0, r[0] - x, x - r[2], r[1] - z, z - r[3]);
      if (d < r[5]) h += (r[4] - 0.72 - h) * (1 - smooth(0.6, r[5], d));
    }
    const p = near(x, z);
    if (p) {
      const deck = p.y - 0.86 - Math.min(0.43, p.d * 0.061);
      h += (deck - h) * (1 - smooth(p.width + 2.45, 13.5, p.d));
    }
    for (const r of areas) {
      if (x > r[0] - 2 && x < r[2] + 2 && z > r[1] - 2 && z < r[3] + 2)
        h = Math.min(h, r[4] - 0.641);
    }
    if (x > -4241 && x < -4139 && z >= -2262 && z < -2252) h = Math.min(h, -116.542);
    if (x > -5300 && x < -4420 && z > 714 && z < 1492) {
      const face = bookFace(z),
        dx = x - face.x;
      const blend =
        smooth(714, 856, z) *
        (1 - smooth(1388, 1492, z)) *
        smooth(-291, -118, dx) *
        (1 - smooth(125, 294, dx));
      // White quartzite ribs form the outer skin. Leave the deck cantilevered
      // in the middle; terrain, not a wall mesh, closes the back and foot.
      const cut =
        face.y -
        229 +
        79 * smooth(-143, 9, dx) +
        106 * smooth(6, 31, dx) +
        175 * smooth(18, 59, dx) +
        55 * smooth(54, 154, dx) +
        detail * 1.94;
      h += (cut - h) * blend;
    }
    if (x > -5145 && x < -4655 && z > 1462 && z < 1622) {
      const dx = x + 4900,
        dz = z - 1541;
      const w = (1 - smooth(103, 244, Math.abs(dx))) * (1 - smooth(16, 30, Math.abs(dz)));
      h += (365 + dx * 0.28 + 29 * smooth(0, 36, Math.abs(dz)) + detail * 1.52 - h) * w;
    }
    if (p && p.d < p.width + 3.82) h = Math.min(h, p.y - 0.92);
    return h;
  }
  return { height, raw };
}
