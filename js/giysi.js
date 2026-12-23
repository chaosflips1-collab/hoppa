/* Dolaptaki kıyafetler: şapka, gözlük, boyun ve sırt parçaları. Hepsi karakterin gövdesine takılır, onunla birlikte sallanır. */
import { T } from "./motor.js";
import { M, R, ag, kutu, kure, silindir, kapsul, grup, tekle, yildizGeo, kalpGeo, giyim } from "./kit.js";

const ALT = 0xffc928, SIY = 0x2a2433, yarim = (r) => new T.SphereGeometry(r, 28, 14, 0, 6.2832, 0, 1.5708), koni = (r, h, n = 24) => new T.ConeGeometry(r, h, n), halka = (r, k, n = 36) => new T.TorusGeometry(r, k, 12, n);
const yat = (m) => { m.rotation.x = Math.PI / 2; return m; }, olc = (m, x, y, z) => { m.scale.set(x, y, z); return m; }, don = (m, x = 0, y = 0, z = 0) => { m.rotation.set(x, y, z); return m; };
const parlak = (r) => M(r, { roughness: 0.22, metalness: 0.35 });
/* Kendiliğinden kıpırdayan parça: oyunun saatine ve zarına dokunmaz */
const kipir = (m, f) => { m.onBeforeRender = () => f(performance.now() / 1000); return m; };
const cam = (r, o) => M(r, { roughness: 0.1, transparent: o < 1, opacity: o });

/* Şapkalar: taban y=0, başın çevresi yaklaşık 0.42 */
const SAPKA = {
  kasket: () => tekle(grup(olc(ag(yarim(0.46), 0xe63950), 1, 0.86, 1), don(olc(ag(silindir(0.38, 0.38, 0.055), 0xb8243a, 0, 0.01, 0.46), 1, 1, 1.1), 0.3), ag(kure(0.05, 10), 0xffffff, 0, 0.4, 0), ag(silindir(0.462, 0.462, 0.06), 0xffffff, 0, 0.03, 0)), 0.55),
  noel: () => { const g = grup(ag(yat(ag(halka(0.4, 0.105), 0xffffff)).geometry, 0xffffff)); g.children[0].rotation.x = Math.PI / 2; g.children[0].position.y = 0.05; [[0, 0.24, 0, 0.36, 0], [0.09, 0.44, 0, 0.28, -0.35], [0.25, 0.58, 0, 0.2, -0.9], [0.4, 0.58, 0, 0.13, -1.5]].forEach(([x, y, z, r, a]) => g.add(don(olc(ag(kure(r, 18), 0xe02c40, x, y, z), 1, 1.1, 1), 0, 0, a))); g.add(ag(kure(0.12, 14), 0xffffff, 0.52, 0.5, 0)); return tekle(g, 0.8); },
  parti: () => { const g = grup(ag(koni(0.31, 0.7), 0x3a86ff, 0, 0.35)); [[0.08, 0.27], [0.27, 0.19], [0.46, 0.105]].forEach(([y, r]) => g.add(yat(ag(halka(r, 0.026, 28), 0xffc928, 0, y, 0)))); for (let i = 0; i < 7; i++) g.add(ag(kure(0.095, 10), [0xff4d6d, 0xffc928, 0xffffff][i % 3], Math.cos(i * 0.9) * 0.07, 0.72 + (i % 2) * 0.06, Math.sin(i * 0.9) * 0.07)); return tekle(g); },
  fiyonk: () => { const g = grup(ag(kure(0.1, 14), 0xe83e77, 0, 0.14, 0.12)); for (const s of [-1, 1]) g.add(don(olc(ag(kure(0.2, 18), 0xff6fa0, s * 0.24, 0.17, 0.1), 1.15, 0.85, 0.5), 0, 0, s * 0.4)); return tekle(g, 0.5); },
  cicek: () => { const g = grup(yat(ag(halka(0.41, 0.04), 0x4aa844, 0, 0.06, 0))); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283, x = Math.cos(a) * 0.43, z = Math.sin(a) * 0.43, r = [0xff6b8b, 0xffffff, 0xffc928, 0xb98cff][i % 4]; for (let j = 0; j < 5; j++) { const b = j / 5 * 6.283; g.add(ag(kure(0.055, 8), r, x + Math.cos(b) * 0.062, 0.11 + Math.sin(b) * 0.062, z)); } g.add(ag(kure(0.05, 8), i % 4 === 2 ? 0xff8a3d : 0xffd23f, x * 1.05, 0.12, z * 1.05)); } return tekle(g); },
  hasir: () => tekle(grup(ag(silindir(0.84, 0.8, 0.05, 44), 0xf2cf7e, 0, 0.03), olc(ag(yarim(0.46), 0xf7dc95, 0, 0.04), 1, 0.92, 1), ag(silindir(0.468, 0.475, 0.12), 0xe8552d, 0, 0.12)), 0.85),
  ahci: () => { const g = grup(ag(silindir(0.42, 0.4, 0.3), 0xffffff, 0, 0.14)); for (let i = 0; i < 6; i++) g.add(ag(kure(0.23, 16), 0xffffff, Math.cos(i * 1.047) * 0.26, 0.42, Math.sin(i * 1.047) * 0.26)); g.add(ag(kure(0.32, 18), 0xffffff, 0, 0.5, 0)); return tekle(g, 0.8); },
  baret: () => tekle(grup(olc(ag(yarim(0.48), 0xffb81f), 1, 0.85, 1.05), olc(ag(silindir(0.56, 0.56, 0.05, 36), 0xffb81f, 0, 0.02, 0.06), 1, 1, 1.12), olc(ag(yarim(0.44), 0xffd25a, 0, 0.03, 0), 0.24, 0.97, 1.12), ag(kutu(0.2, 0.17, 0.12, 0.05), 0x4a4458, 0, 0.17, 0.47), yat(ag(silindir(0.075, 0.075, 0.05), 0xfff6c8, 0, 0.17, 0.54))), 0.35),
  pervane: () => { const g = grup(); for (let i = 0; i < 6; i++) g.add(olc(ag(new T.SphereGeometry(0.46, 8, 12, i * 1.0472, 1.0472, 0, 1.5708), [0xff4d6d, 0xffc928, 0x3a86ff][i % 3]), 1, 0.84, 1)); g.add(olc(ag(silindir(0.3, 0.3, 0.05), 0x2ec4b6, 0, 0.02, 0.42), 1, 1, 0.9), ag(silindir(0.025, 0.025, 0.16), SIY, 0, 0.45)); const p = tekle(grup(olc(ag(kure(0.2, 14), 0xff4d6d, 0.2, 0, 0), 1, 0.12, 0.34), olc(ag(kure(0.2, 14), 0x3a86ff, -0.2, 0, 0), 1, 0.12, 0.34), ag(kure(0.05, 10), 0xffffff))); p.position.y = 0.54; kipir(p, (t) => { p.rotation.y = t * 9; }); return grup(tekle(g), p); },
  kovboy: () => { const g = grup(olc(ag(silindir(0.74, 0.7, 0.055, 44), 0xa5673b, 0, 0.03), 1.02, 1, 0.9), olc(ag(kure(0.42, 24), 0xb5764a, 0, 0.18, 0), 0.98, 0.94, 1.02), olc(ag(kure(0.17, 14), 0x8f5730, 0, 0.55, 0.03), 0.55, 0.32, 1.7), ag(silindir(0.425, 0.435, 0.09), 0x5b3318, 0, 0.12), ag(yildizGeo(0.075, 0.5, 0.03), ALT, 0, 0.14, 0.45)); for (const s of [-1, 1]) g.add(don(olc(ag(kure(0.34, 18), 0xa5673b, s * 0.68, 0.12, 0), 0.26, 0.42, 1.35), 0, 0, -s * 0.35)); return tekle(g, 0.75); },
  silindir: () => tekle(grup(ag(silindir(0.66, 0.64, 0.05, 44), SIY, 0, 0.03), ag(silindir(0.44, 0.4, 0.66, 36), SIY, 0, 0.36), ag(silindir(0.412, 0.408, 0.14, 36), 0xd12f55, 0, 0.13)), 0.35),
  korsan: () => { const g = grup(olc(ag(yarim(0.44), SIY), 1, 0.85, 1)); const b = olc(ag(kure(0.62, 28), SIY, 0, 0.2, 0.24), 1.12, 0.6, 0.2), a = olc(ag(kure(0.62, 28), SIY, 0, 0.18, -0.24), 1.1, 0.55, 0.2), c = olc(ag(kure(0.635, 28), ALT, 0, 0.215, 0.225), 1.13, 0.62, 0.19); g.add(b, a, c, ag(kure(0.11, 14), 0xffffff, 0, 0.27, 0.36), ag(kutu(0.12, 0.08, 0.08, 0.03), 0xffffff, 0, 0.17, 0.37)); for (const s of [-1, 1]) g.add(ag(kure(0.028, 8), SIY, s * 0.04, 0.28, 0.463), don(ag(kapsul(0.02, 0.3), 0xffffff, 0, 0.13, 0.355), 0, 0, s * 1.15)); return tekle(g, 0.6); },
  sihir: () => { const g = grup(ag(silindir(0.76, 0.72, 0.05, 44), 0x5b36c9, 0, 0.03), ag(silindir(0.29, 0.43, 0.42), 0x6b43e0, 0, 0.24), don(ag(silindir(0.16, 0.29, 0.36), 0x6b43e0, -0.04, 0.6, 0), 0, 0, 0.2), don(ag(koni(0.16, 0.36), 0x6b43e0, -0.17, 0.9, 0), 0, 0, 0.5), ag(silindir(0.435, 0.44, 0.1), ALT, 0, 0.09)); for (const [a, y, r] of [[0.2, 0.36, 0.09], [1.3, 0.3, 0.065], [-0.7, 0.3, 0.07], [-0.1, 0.66, 0.06], [2.6, 0.36, 0.08], [3.9, 0.3, 0.07]]) { const q = y > 0.5 ? 0.25 : 0.385; g.add(don(ag(yildizGeo(r, 0.5, 0.03), 0xffe07a, Math.sin(a) * q, y, Math.cos(a) * q), 0, a, 0)); } return tekle(g, 0.6); },
  kulaklik: () => { const g = grup(ag(new T.TorusGeometry(0.58, 0.05, 12, 30, Math.PI), 0x2ec4b6, 0, -0.32, 0)); for (const s of [-1, 1]) g.add(don(ag(silindir(0.19, 0.19, 0.14), 0xffffff, s * 0.62, -0.34, 0), 0, 0, 1.5708), don(ag(silindir(0.12, 0.12, 0.17), 0xff4d6d, s * 0.64, -0.34, 0), 0, 0, 1.5708)); return tekle(g, 0.35); },
  viking: () => { const g = grup(olc(ag(yarim(0.47), 0x9aa7b8), 1, 0.92, 1), ag(silindir(0.485, 0.485, 0.1), 0xc98f3a, 0, 0.04), don(ag(new T.TorusGeometry(0.45, 0.04, 12, 24, Math.PI), 0xc98f3a, 0, 0, 0), 0, 1.5708, 0)); for (const s of [-1, 1]) [[0.5, 0.2, 0.125, -1.2], [0.63, 0.3, 0.1, -0.75], [0.69, 0.44, 0.075, -0.2], [0.68, 0.58, 0.045, 0.15]].forEach(([x, y, r, a]) => g.add(don(olc(ag(kure(r, 14), 0xfff4dc, s * x, y, 0), 1, 1.35, 1), 0, 0, s * a))); return tekle(g, 0.35); },
  hale: () => { const m = yat(ag(halka(0.34, 0.05), M(0xffe27a, { emissive: 0xffc928, emissiveIntensity: 0.75, roughness: 0.3 }), 0, 0.52, 0, false)); return grup(kipir(m, (t) => { m.position.y = 0.52 + Math.sin(t * 2.4) * 0.04; })); },
  tac: () => { const g = grup(ag(silindir(0.42, 0.4, 0.2, 32), parlak(ALT), 0, 0.1)); for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283 + 1.5708, x = Math.cos(a) * 0.385, z = Math.sin(a) * 0.385; g.add(ag(koni(0.105, 0.3, 12), parlak(ALT), x, 0.33, z), ag(kure(0.05, 10), parlak(0xffe48a), x, 0.49, z), ag(kure(0.05, 10), parlak([0xff3d5e, 0x3a86ff, 0x2fae5a][i % 3]), x * 1.09, 0.11, z * 1.09)); } return tekle(g, 0.22); }
};
/* Gözlükler: iki cam, sap ve köprü */
const cift = (f, ara) => { const g = grup(); for (const s of [-1, 1]) { const q = f(s); q.position.set(s * ara.x, ara.y, ara.z); q.rotation.set(ara.ax, s * ara.ay, 0, "YXZ"); g.add(q); } return g; };
const GOZLUK = {
  yuvarlak: (a) => grup(cift(() => grup(ag(halka(0.19, 0.022, 30), parlak(ALT)), yat(ag(silindir(0.185, 0.185, 0.012), cam(0xdff3ff, 0.22), 0, 0, 0, false))), a), kopru(a, parlak(ALT))),
  gunes: (a) => grup(cift(() => grup(olc(yat(ag(silindir(0.205, 0.17, 0.045), cam(0x1c1826, 1))), 1.08, 1, 0.95), olc(ag(kure(0.05, 10), cam(0xffffff, 0.75), -0.07, 0.07, 0.022, false), 1.2, 0.5, 0.1)), a), kopru(a, R(0x1c1826, 0.2), 0.045)),
  ucb: (a) => grup(cift((s) => grup(ag(kutu(0.42, 0.3, 0.05, 0.05), 0xffffff), ag(kutu(0.33, 0.2, 0.06, 0.03), cam(s < 0 ? 0xff4358 : 0x2f8df0, 0.86), 0, 0, 0.004)), a), kopru(a, R(0xffffff), 0.045)),
  kalp: (a) => grup(cift(() => grup(ag(kalpGeo(0.175, 0.04), 0xff3d6e), olc(ag(kalpGeo(0.125, 0.05), cam(0x8c1238, 1)), 1, 1, 1.15)), a), kopru(a, R(0xff3d6e), 0.03)),
  yildiz: (a) => grup(cift(() => grup(ag(yildizGeo(0.215, 0.58, 0.04), parlak(ALT)), olc(ag(yildizGeo(0.145, 0.58, 0.05), cam(0x7a3f00, 1)), 1, 1, 1.15)), a), kopru(a, parlak(ALT), 0.03))
};
const kopru = (a, m, k = 0.022) => { const b = ag(kapsul(k, Math.max(0.02, a.x * 2 - 0.36), 8), m, 0, a.y + 0.04, a.z + a.kz); b.rotation.z = Math.PI / 2; return b; };
/* Boyun: gövde çevresi y=0.7 dolayında 0.65 */
const boyunHalka = (y, r, k, renk, eg = 0.1) => { const m = ag(halka(r, k, 44), renk, 0, y, 0.01); m.rotation.x = Math.PI / 2 + eg; return m; };
const BOYUN = {
  papyon: () => { const g = grup(ag(kure(0.065, 12), 0xb81e3d, 0, 0.68, 0.7)); for (const s of [-1, 1]) g.add(don(olc(ag(koni(0.13, 0.22, 18), 0xff3d5e, s * 0.13, 0.68, 0.69), 1, 1, 0.55), 0, 0, s * 1.5708)); return tekle(g, 0.5); },
  atki: () => { const g = grup(boyunHalka(0.71, 0.61, 0.1, 0xe63950, 0.06), don(ag(kutu(0.2, 0.42, 0.08, 0.04), 0xe63950, 0.27, 0.47, 0.65), -0.06, 0.38, 0.06)); for (let i = 0; i < 3; i++) g.add(don(ag(kutu(0.21, 0.055, 0.09, 0.02), 0xfff4e0, 0.265, 0.33 + i * 0.12, 0.652), -0.06, 0.38, 0.06)); return tekle(g, 0.9); },
  madalya: () => { const g = grup(); for (const s of [-1, 1]) g.add(don(ag(kutu(0.09, 0.34, 0.03, 0.01), s < 0 ? 0x2f7de0 : 0xe63950, s * 0.085, 0.67, 0.665), -0.12, 0, s * -0.42)); g.add(yat(ag(silindir(0.16, 0.16, 0.05, 30), parlak(ALT), 0, 0.46, 0.7)), ag(yildizGeo(0.085, 0.5, 0.02), 0xfff3b8, 0, 0.46, 0.735)); return tekle(g, 0.3); },
  kolye: () => { const g = grup(); for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283, z = Math.cos(a); g.add(ag(kure(0.043, 8), parlak(ALT), Math.sin(a) * 0.66, 0.73 - (z + 1) * 0.08, z * 0.665)); } g.add(ag(yildizGeo(0.15, 0.55, 0.05), parlak(ALT), 0, 0.44, 0.69)); return tekle(g, 0.22); },
  pelerin: () => { const b = new T.CylinderGeometry(0.62, 0.98, 0.86, 26, 6, true, Math.PI - 1.15, 2.3), q = b.attributes.position; for (let i = 0; i < q.count; i++) { const y = 0.43 - q.getY(i), a = Math.atan2(q.getX(i), q.getZ(i)); q.setX(i, q.getX(i) * (1 + Math.sin(a * 9) * 0.045 * y * 2)); q.setZ(i, q.getZ(i) * (1 + Math.sin(a * 9) * 0.045 * y * 2)); } b.computeVertexNormals(); const m = ag(b, M(0xd8203f, { side: T.DoubleSide, roughness: 0.7 }), 0, 0.47, -0.02), g = grup(m, tekle(grup(boyunHalka(0.86, 0.6, 0.055, 0xb3142f, 0.05), ag(kure(0.075, 12), ALT, 0, 0.83, 0.62)), 0.4)); return g; }
};
const SIRT = {
  canta: () => tekle(grup(ag(kutu(0.72, 0.72, 0.36, 0.14), 0x3a86ff, 0, 0.66, -0.72), ag(kutu(0.5, 0.34, 0.14, 0.06), 0x2563c9, 0, 0.52, -0.93), ag(kutu(0.12, 0.06, 0.06, 0.02), ALT, 0, 0.66, -1.0), ag(halka(0.1, 0.03, 18), 0x2563c9, 0, 1.04, -0.7), ...[-1, 1].map((s) => don(ag(new T.TorusGeometry(0.34, 0.045, 8, 20, 3.4), 0x2563c9, s * 0.36, 0.76, -0.3), 0, 1.5708, 0))), 0.7),
  balon: () => { const y = grup(ag(kure(0.34, 24), M(0xff4d6d, { roughness: 0.18 }), 0, 1.05, 0), ag(koni(0.07, 0.09, 12), 0xd12f4f, 0, 0.68, 0), ag(silindir(0.009, 0.009, 0.66, 5), 0xffffff, 0, 0.32, 0)), g = grup(y); y.children[0].scale.y = 1.15; y.position.set(-0.62, 0.86, -0.12); kipir(y.children[0], (t) => { y.rotation.z = 0.14 + Math.sin(t * 1.7) * 0.1; y.rotation.x = Math.sin(t * 1.3) * 0.08; }); return g; },
  kanat: () => { const g = grup(); for (const s of [-1, 1]) { const k = grup(); for (let i = 0; i < 5; i++) k.add(don(olc(ag(kure(0.2, 14), 0xffffff, s * (0.3 + i * 0.13), 0.22 - i * i * 0.028 + i * 0.05, -0.02 * i), 0.62, 1.75 - i * 0.2, 0.3), 0, 0, -s * (0.35 + i * 0.27))); const w = tekle(k, 0.85); w.position.set(s * 0.12, 0.74, -0.66); kipir(w, (t) => { w.rotation.y = s * (0.35 + Math.sin(t * 3.4) * 0.28); }); g.add(w); } return g; },
  roket: () => { const g = grup(); for (const s of [-1, 1]) g.add(ag(silindir(0.19, 0.19, 0.6), 0xdfe6ee, s * 0.22, 0.72, -0.8), ag(koni(0.19, 0.26), 0xff3d5e, s * 0.22, 1.15, -0.8), ag(silindir(0.11, 0.17, 0.12), 0x4a4458, s * 0.22, 0.38, -0.8), ag(silindir(0.196, 0.196, 0.08), ALT, s * 0.22, 0.86, -0.8)); g.add(ag(kutu(0.3, 0.34, 0.2, 0.05), 0x4a4458, 0, 0.74, -0.72)); const a = grup(tekle(g, 0.3)); for (const s of [-1, 1]) { const f = ag(koni(0.11, 0.42, 14), M(0xffa51f, { emissive: 0xff6a00, emissiveIntensity: 0.9 }), s * 0.22, 0.12, -0.8, false); f.rotation.x = Math.PI; kipir(f, (t) => { const k = 0.75 + Math.sin(t * 31 + s) * 0.25; f.scale.set(1, k, 1); f.position.y = 0.32 - 0.21 * k; }); a.add(f); } return a; }
};
export const YER = { sapka: SAPKA, gozluk: GOZLUK, boyun: BOYUN, sirt: SIRT }, yeri = (id) => Object.keys(YER).find((y) => YER[y][id]);
/* Başın biçimine göre şapkanın yeri: [y, z, ölçek, geri eğim] */
const BAS = { kurbaga: [1.6, -0.1, 0.98, -0.12], tavsan: [1.33, 0.01, 1, -0.1], ayi: [1.35, 0, 0.97, -0.1], tavuk: [1.33, -0.01, 1, -0.1], penguen: [1.33, -0.01, 1, -0.1] };
export function giydir(h, l) {
  const tur = h.kalip, kur = tur === "kurbaga", ara = kur ? { x: 0.3, y: 1.47, z: 0.53, ax: 0, ay: 0.22, kz: 0.05 } : { x: 0.205, y: 1.12, z: 0.68, ax: -0.2, ay: 0.24, kz: 0.045 }, P = [];
  for (const id of l) {
    const y = yeri(id); if (!y) continue; const g = y === "gozluk" ? GOZLUK[id](ara) : YER[y][id]();
    if (y === "sapka") {
      const [by, bz, b, e] = BAS[tur] || [1.34, 0, 1, -0.1]; g.position.set(0, by, bz); g.scale.setScalar(b); g.rotation.x = e; if (id === "kulaklik" && kur) g.position.y = 1.4;
      if (h.ibik && !["hale", "kulaklik", "cicek"].includes(id)) h.ibik.visible = false;
      if (h.kulak.length && !["hale", "kulaklik", "fiyonk"].includes(id)) h.kulak.forEach((k) => { const s = Math.sign(k.position.x) || 1; if (tur === "tavsan") { k.position.set(s * 0.4, 1.24, -0.02); k.rotation.z = -s * 0.95; } else if (tur === "ayi") k.position.set(s * 0.52, 1.2, 0); else if (tur !== "kostebek") { k.position.set(s * 0.49, 1.28, 0); k.rotation.z = -s * 0.85; k.scale.setScalar(0.92); } });
    }
    if (y === "sirt" && id !== "balon" && h.kuyruk && tur !== "ayi" && tur !== "tavsan") h.kuyruk.visible = false; if (id === "pelerin" && h.kuyruk) h.kuyruk.visible = false;
    h.gv.add(g); P.push(g);
  }
  return P;
}
giyim.yap = giydir;
