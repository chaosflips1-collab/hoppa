/* Meyve kadrosu: Meyve Havuzu, Meyve Dilimi ve Eş Bul bunu paylaşır. Hepsi yarıçapı 1 olan kürelerdir. */
import { T } from "./motor.js";
import { R, ag, kure, silindir, grup, tekle } from "./kit.js";

const dalga = (x, z, n) => Math.sin(Math.atan2(z, x) * n);
export const MEYVE = [
  { ad: "Kiraz", renk: 0xd1213b, ic: 0xff7384 }, { ad: "Çilek", renk: 0xff4f68, ic: 0xffc4c9 }, { ad: "Üzüm", renk: 0x8b4fc9, ic: 0xe6d2ff },
  { ad: "Mandalina", renk: 0xff9a1f, ic: 0xffc061 }, { ad: "Limon", renk: 0xffdf3d, ic: 0xfff4a8 }, { ad: "Elma", renk: 0xe5352f, ic: 0xfff4d6, boya: (x, y) => y > 0.72 ? 0xf2a03a : 0xe5352f },
  { ad: "Armut", renk: 0xbfd63f, ic: 0xfbf8dc }, { ad: "Şeftali", renk: 0xffab91, ic: 0xffcf8a, boya: (x, y) => x + y > 0.5 ? 0xff7f7a : 0xffb79a },
  { ad: "Ananas", renk: 0xffbe2e, ic: 0xffe680, boya: (x, y, z) => { const a = Math.atan2(z, x) * 4, b = y * 7; return Math.sin(a + b) * Math.sin(a - b) > 0.72 || Math.sin(a + b) * Math.sin(a - b) < -0.72 ? 0xd98a1a : 0xffbe2e; } },
  { ad: "Kavun", renk: 0xd6e39a, ic: 0xffb066, boya: (x, y, z) => dalga(x, z, 10) > 0.8 ? 0x9dbb6a : 0xd6e39a },
  { ad: "Karpuz", renk: 0x3fa34d, ic: 0xff4a5c, boya: (x, y, z) => dalga(x, z, 8) + Math.sin(y * 13) * 0.35 > 0.25 ? 0x1f7a3a : 0x6cc75a }
];
const tam = new Map(), yar = new Map();
const yaprak = (x, y, z, d, r = 0x4aa844) => { const m = ag(kure(0.22, 10), r, x, y, z); m.scale.set(1.5, 0.3, 0.7); m.rotation.set(0, d, 0.35, "YXZ"); return m; };

export function meyve(k) {
  if (!tam.has(k)) {
    const q = MEYVE[k], g = grup(), b = ag(kure(1, k > 7 ? 44 : 28), q.renk); b.userData.boya = q.boya; g.add(b);
    if (k === 0) { const d = ag(silindir(0.05, 0.06, 0.8, 6), 0x6b8f3a, 0.12, 1.25); d.rotation.z = -0.3; g.add(d, yaprak(0.5, 1.5, 0, 0)); }
    if (k === 1) { for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; g.add(yaprak(Math.cos(a) * 0.3, 0.96, Math.sin(a) * 0.3, -a)); } for (let i = 0; i < 34; i++) { const y = 0.62 - i / 34 * 1.45, a = i * 2.4, r = Math.sqrt(1 - y * y); if (Math.sin(a) * r > 0.55 && Math.abs(Math.cos(a) * r) < 0.62 && y > -0.45 && y < 0.4) continue; g.add(ag(kure(0.05, 5), 0xffe08a, Math.cos(a) * r, y, Math.sin(a) * r)); } }
    if (k === 2) g.add(ag(silindir(0.08, 0.1, 0.35, 6), 0x7a5a34, 0, 1.08), yaprak(0.3, 1.1, 0, 0.3));
    if (k === 3 || k === 5 || k === 6 || k === 7) g.add(ag(silindir(0.05, 0.07, 0.34, 6), 0x7a5a34, 0, 1.08), yaprak(0.32, 1.12, 0, 0.2));
    if (k === 4) { const u = ag(kure(0.2, 12), q.renk, 0, 1); u.scale.set(1, 0.9, 1); g.add(u, yaprak(0.26, 1.14, 0, 0.2)); }
    if (k === 8) for (let i = 0; i < 11; i++) { const a = i * 2.4, o = i < 6 ? 0.42 : 0.18, y = ag(new T.ConeGeometry(0.12, 0.6, 6), i % 2 ? 0x3f9a4a : 0x5fbf4a, Math.cos(a) * o, 1.12 + (i < 6 ? 0 : 0.18), Math.sin(a) * o); y.rotation.set(Math.sin(a) * o * 1.6, 0, -Math.cos(a) * o * 1.6); g.add(y); }
    if (k > 8) g.add(ag(silindir(0.05, 0.08, 0.22, 7), 0x7f9a44, 0, 1.05));
    // Yüz
    for (const s of [-1, 1]) { const e = ag(kure(0.105, 12), 0x2b1420, s * 0.31, 0.06, 0.93); e.scale.set(1, 1.25, 0.55); g.add(e, ag(kure(0.036, 6), 0xffffff, s * 0.31 + 0.035, 0.11, 0.99)); const y = ag(kure(0.1, 10), 0xff7f92, s * 0.52, -0.13, 0.83); y.scale.set(1.2, 0.75, 0.35); g.add(y); }
    const n = []; for (let i = 0; i <= 8; i++) { const a = (i / 8 - 0.5) * 2; n.push(new T.Vector3(a * 0.13, -0.1 - 0.09 * (1 - a * a), 0.995)); } g.add(ag(new T.TubeGeometry(new T.CatmullRomCurve3(n), 10, 0.028, 6), 0x2b1420));
    tam.set(k, tekle(g, 0.32));
  }
  const o = tam.get(k), m = new T.Mesh(o.geometry, o.material); m.castShadow = m.receiveShadow = true; return m;
}
/* Yarım meyve: kabuk +y'de, kesik yüz -y'ye bakar */
export function yarim(k) {
  if (!yar.has(k)) {
    const q = MEYVE[k], g = grup(), b = ag(new T.SphereGeometry(1, k > 7 ? 44 : 28, 12, 0, 6.2832, 0, Math.PI / 2), q.renk); b.userData.boya = q.boya; g.add(b);
    const d = (r, c, y) => { const m = ag(new T.CircleGeometry(r, 36), c, 0, y, 0); m.rotation.x = Math.PI / 2; g.add(m); };
    d(1, k > 8 ? 0xeaf5c8 : q.renk, 0); d(0.9, k === 3 || k === 4 ? 0xfffbe8 : q.ic, -0.012);
    if (k === 3 || k === 4) for (let i = 0; i < 8; i++) { const m = ag(new T.CircleGeometry(0.8, 8, i * 0.785 + 0.06, 0.66), q.ic, 0, -0.024, 0); m.rotation.x = Math.PI / 2; g.add(m); }
    else { const say = k === 10 ? 12 : k === 9 ? 0 : k === 7 ? 0 : k === 8 ? 0 : 5; for (let i = 0; i < say; i++) { const a = i / say * 6.283, r = k === 10 ? (i % 2 ? 0.62 : 0.4) : 0.26, m = ag(kure(0.055, 7), 0x33202a, Math.cos(a) * r, -0.02, Math.sin(a) * r); m.scale.set(1, 0.5, 1.4); m.rotation.y = -a + 1.57; g.add(m); } if (k === 7) g.add(ag(kure(0.3, 12), 0x9a5a34, 0, 0, 0)); if (k === 9) d(0.34, 0xffd9a0, -0.024); if (k === 8) d(0.24, 0xf2c53a, -0.024); }
    yar.set(k, tekle(g, 0.35));
  }
  const o = yar.get(k), m = new T.Mesh(o.geometry, o.material); m.castShadow = true; return m;
}
