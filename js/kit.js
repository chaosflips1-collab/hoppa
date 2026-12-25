/* Kit: malzemeler, hazır parçalar ve hayvan kadrosu. Bütün oyunların görünüşü buradan gelir. */
import { T, bukum, rast } from "./motor.js";
import { RoundedBoxGeometry } from "../vendor/RoundedBoxGeometry.js";
import { mergeGeometries } from "../vendor/BufferGeometryUtils.js";

function buk(sh) {
  sh.uniforms.uEgim = bukum.egim; sh.uniforms.uUzak = bukum.uzak;
  sh.vertexShader = "uniform vec2 uEgim; uniform float uUzak;\n" + sh.vertexShader.replace("#include <project_vertex>",
    "#include <project_vertex>\n float bd = max(0.0, -mvPosition.z - uUzak); mvPosition.x += bd * bd * uEgim.x; mvPosition.y -= bd * bd * uEgim.y; gl_Position = projectionMatrix * mvPosition;");
}
/* Kenar ışığı: yuvarlak şeylerin çevresi hafif parlar, zeminden ayrılır */
function isik(sh) {
  buk(sh); sh.fragmentShader = sh.fragmentShader.replace("#include <opaque_fragment>",
    "float kn = 1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0); outgoingLight += (diffuseColor.rgb * 0.55 + 0.05) * kn * kn * kn * (0.45 + 0.55 * normalize(normal).y);\n#include <opaque_fragment>");
}
export function M(renk, ek) { const m = new T.MeshStandardMaterial({ color: renk, roughness: 0.45, ...ek }); m.onBeforeCompile = isik; return m; }
export function MB(ek) { const m = new T.MeshBasicMaterial(ek); m.onBeforeCompile = buk; return m; }
/* Aynı renk tekrar tekrar isteniyorsa tek malzeme kullan */
let onbellek = new Map();
export function R(renk, pur = 0.45) { const k = renk + "|" + pur; let m = onbellek.get(k); if (!m) { m = M(renk, { roughness: pur }); onbellek.set(k, m); } return m; }

export function ag(geo, mat, x = 0, y = 0, z = 0, golge = true) { const m = new T.Mesh(geo, typeof mat === "number" ? R(mat) : mat); m.position.set(x, y, z); m.castShadow = golge; m.receiveShadow = golge; return m; }
export const kutu = (w, h, d, r = 0.12, n = 3) => new RoundedBoxGeometry(w, h, d, n, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001));
export const kure = (r, n = 24) => new T.SphereGeometry(r, n, Math.round(n * 0.7));
export const silindir = (a, b, h, n = 28) => new T.CylinderGeometry(a, b, h, n);
export const kapsul = (r, h, n = 14) => new T.CapsuleGeometry(r, h, 6, n);
export const torna = (p, n = 32) => new T.LatheGeometry(p.map((q) => new T.Vector2(q[0], q[1])), n);
export function grup(...l) { const g = new T.Group(); if (l.length) g.add(...l); return g; }
export function golgeli(g, al = true) { g.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = al; } }); return g; }

/* Bir grubun bütün parçalarını köşe rengiyle tek ağa indirir: süsler tek çizim çağrısı olur */
const ortak = new Map();
export function tekle(g, pur = 0.6) {
  g.updateMatrixWorld(true); const ters = g.matrixWorld.clone().invert(), l = [];
  g.traverse((m) => {
    if (!m.isMesh) return; let q = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
    for (const a of Object.keys(q.attributes)) if (a !== "position" && a !== "normal") q.deleteAttribute(a);
    q.applyMatrix4(m.matrixWorld.clone().premultiply(ters)); const n = q.attributes.position.count, c = new Float32Array(n * 3), k = (Array.isArray(m.material) ? m.material[0] : m.material).color;
    const f = m.userData.boya; if (f) { const z = m.geometry.index ? m.geometry.toNonIndexed().attributes.position : m.geometry.attributes.position, r = new T.Color(); for (let i = 0; i < n; i++) { r.set(f(z.getX(i), z.getY(i), z.getZ(i))); c[i * 3] = r.r; c[i * 3 + 1] = r.g; c[i * 3 + 2] = r.b; } }
    else if (m.material.vertexColors && m.geometry.attributes.color) { const z = (m.geometry.index ? m.geometry.toNonIndexed() : m.geometry).attributes.color; for (let i = 0; i < n; i++) { c[i * 3] = z.getX(i) * k.r; c[i * 3 + 1] = z.getY(i) * k.g; c[i * 3 + 2] = z.getZ(i) * k.b; } }
    else for (let i = 0; i < n; i++) { c[i * 3] = k.r; c[i * 3 + 1] = k.g; c[i * 3 + 2] = k.b; }
    q.setAttribute("color", new T.BufferAttribute(c, 3)); l.push(q);
  });
  let mat = ortak.get(pur); if (!mat) { mat = M(0xffffff, { vertexColors: true, roughness: pur }); ortak.set(pur, mat); }
  const m = new T.Mesh(mergeGeometries(l), mat); m.castShadow = m.receiveShadow = true; return m;
}
export function dokuYap(w, h, ciz, tx = 0, ty = 0) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; ciz(c.getContext("2d"), w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; if (tx) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(tx, ty); } return t;
}
export const YAZI = (px, k = 800) => `${k} ${px}px "Baloo 2 Variable", "Trebuchet MS", sans-serif`;
export function yaziLevha(metin, w, h, zemin, renk, px = 90) {
  const m = ag(new T.PlaneGeometry(w, h), M(0xffffff, { map: dokuYap(512, Math.round(512 * h / w), (x, a, b) => { x.fillStyle = zemin; x.fillRect(0, 0, a, b); x.fillStyle = renk; x.font = YAZI(px); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(metin, a / 2, b / 2 + px * 0.08); }) })); m.castShadow = false; return m;
}
export function yildizGeo(r = 0.5, ic = 0.55, d = 0.2) {
  const s = new T.Shape(); for (let i = 0; i < 10; i++) { const q = i % 2 ? r * ic : r, a = i / 10 * Math.PI * 2 + Math.PI / 2; s[i ? "lineTo" : "moveTo"](Math.cos(a) * q, Math.sin(a) * q); }
  const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: r * 0.16, bevelThickness: d * 0.45, bevelSegments: 4 }); g.translate(0, 0, -d / 2); return g;
}
export function kalpGeo(r = 0.5, d = 0.2) {
  const s = new T.Shape(); s.moveTo(0, -r); s.bezierCurveTo(-r * 1.5, -r * 0.05, -r * 1.05, r * 1.05, 0, r * 0.45); s.bezierCurveTo(r * 1.05, r * 1.05, r * 1.5, -r * 0.05, 0, -r);
  const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: r * 0.18, bevelThickness: d * 0.5, bevelSegments: 5, curveSegments: 14 }); g.translate(0, 0, -d / 2); return g;
}

/* ---- doğa ---- */
const YES = [0x5fbf4a, 0x4aa844, 0x7ccb4e];
export function agac(tip = 0, b = 1) {
  const g = grup(ag(silindir(0.13, 0.2, 1, 8), 0x8a5a34, 0, 0.5));
  if (tip === 0) g.add(ag(kure(0.75, 14), YES[0], 0, 1.65), ag(kure(0.5, 12), YES[2], 0.42, 1.95, 0.25), ag(kure(0.48, 12), YES[1], -0.45, 1.45, 0.2));
  else if (tip === 1) for (let i = 0; i < 3; i++) g.add(ag(new T.ConeGeometry(0.85 - i * 0.2, 0.95, 12), YES[i % 2], 0, 1.15 + i * 0.52));
  else { g.children[0].scale.set(0.8, 2.6, 0.8); g.children[0].position.y = 1.3; for (let i = 0; i < 7; i++) { const y = ag(kure(0.5, 10), i % 2 ? 0x3fa34d : 0x57b94f, 0, 0, 0), a = i / 7 * 6.283; y.scale.set(1.7, 0.16, 0.42); y.position.set(Math.cos(a) * 0.72, 2.6, Math.sin(a) * 0.72); y.rotation.set(0, -a, -0.38, "YXZ"); g.add(y); } g.add(ag(kure(0.13, 8), 0x7a4a24, 0.14, 2.45, 0.12), ag(kure(0.13, 8), 0x7a4a24, -0.13, 2.43, 0.1)); }
  g.scale.setScalar(b); return tekle(grup(g), 0.75);
}
export function cicek(renk = 0xff6b8b) {
  const g = grup(ag(silindir(0.03, 0.04, 0.5, 5), 0x4aa844, 0, 0.25), ag(kure(0.1, 8), 0xffc928, 0, 0.52, 0.02));
  for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283, p = ag(kure(0.1, 7), renk, Math.cos(a) * 0.15, 0.52 + Math.sin(a) * 0.15, 0); p.scale.z = 0.4; g.add(p); } return tekle(g);
}
export function cali(r = 0x57b94f) { return tekle(grup(ag(kure(0.45, 10), r, 0, 0.25), ag(kure(0.34, 10), 0x7ccb4e, 0.4, 0.18, 0.1), ag(kure(0.3, 10), 0x4aa844, -0.4, 0.15, 0.08)), 0.8); }
export function bulut(b = 1) { const m = tekle(grup(ag(kure(0.9, 14), 0xffffff), ag(kure(0.65, 12), 0xffffff, 0.95, -0.15), ag(kure(0.6, 12), 0xffffff, -0.95, -0.2), ag(kure(0.5, 12), 0xffffff, 0.3, 0.45)), 1); m.castShadow = m.receiveShadow = false; m.scale.set(b, b * 0.62, b * 0.7); return m; }
export function ev(duvar = 0xfff4e0, cati = 0xe4572e, kat = 1) {
  const h = 1.7 * kat + 0.4, g = grup(ag(kutu(2.6, h, 2.4, 0.08), duvar, 0, h / 2));
  const c = ag(new T.CylinderGeometry(0.02, 2.05, 1.2, 4), cati, 0, h + 0.6); c.rotation.y = Math.PI / 4; g.add(c);
  for (let k = 0; k < kat; k++) for (const x of [-0.65, 0.65]) for (const z of [1.21, -1.21]) g.add(ag(kutu(0.62, 0.72, 0.08, 0.05), 0x3f8fc4, x, 1.1 + k * 1.7, z), ag(kutu(0.8, 0.1, 0.16, 0.03), 0xffffff, x, 0.7 + k * 1.7, z));
  g.add(ag(kutu(0.5, 1, 0.1, 0.05), 0x2f6f8f, 0, 0.5, 1.21)); return tekle(g, 0.7);
}

/* ---- karakterler ----
   Yüzü +z'ye bakar, ayakları y=0'da, boyu yaklaşık 1.7. */
export const HAYVAN = {
  tavuk: { ad: "Gıdık", renk: 0xffffff, karin: 0xffeec4, ayak: 0xff9f1c, yildiz: 0 },
  kedi: { ad: "Tarçın", renk: 0xf79a3e, karin: 0xfff0d8, ayak: 0xfff0d8, yildiz: 0 },
  kurbaga: { ad: "Vırak", renk: 0x5cc24a, karin: 0xe3f6b4, ayak: 0x3e9e3c, yildiz: 5 },
  penguen: { ad: "Paytak", renk: 0x33466e, karin: 0xffffff, ayak: 0xff9f1c, yildiz: 10 },
  tavsan: { ad: "Pamuk", renk: 0xffb3c7, karin: 0xffffff, ayak: 0xffffff, yildiz: 16 },
  ayi: { ad: "Bal", renk: 0xa5673b, karin: 0xe9c08f, ayak: 0x7d4a27, yildiz: 23 },
  tilki: { ad: "Kızıl", renk: 0xe8552d, karin: 0xfff3e2, ayak: 0x4a2a20, yildiz: 30 },
  kostebek: { ad: "Kazma", renk: 0x7a5a50, karin: 0xc9a797, ayak: 0xffa9a0, yildiz: 99 },
  /* Dolaptan altınla alınanlar: gövdesi kalip'tan, rengi kendinden */
  civciv: { ad: "Civciv", kalip: "tavuk", renk: 0xffd93b, karin: 0xfff2b0, ayak: 0xff8a1c },
  zifir: { ad: "Zifir", kalip: "kedi", renk: 0x3a3448, karin: 0x8d84a3, ayak: 0xf4efff, goz: 0xffe27a, cizgi: "#262032" },
  kutup: { ad: "Buz", kalip: "tilki", renk: 0xe6f2fb, karin: 0xffffff, ayak: 0x7fa6c4 },
  panda: { ad: "Ponpon", kalip: "ayi", renk: 0xffffff, karin: 0xf1f1f4, ayak: 0x2e2a36, koyu: 0x2e2a36 }
};
/* Oyuncunun karakterine dolaptaki kıyafet giydirilir: o karakterden sahneye ilk çıkana, yalnız bir kez */
export const giyim = { tur: "", l: [], var: false, yap: null };
/* Post dokusu: karın, yanak ve yüz maskesi boyanır. u=0.5 yüzün ortası, v=yükseklik/1.5 */
const deriler = new Map();
function deri(tur, t) {
  const k = tur + t.ad + t.renk + t.karin; if (deriler.has(k)) return deriler.get(k); const h = (c) => "#" + c.toString(16).padStart(6, "0");
  const d = dokuYap(1024, 512, (x) => {
    const el = (u, y, a, b, c, r = 0) => { x.fillStyle = c; x.beginPath(); x.ellipse(512 + u, 512 - y / 1.5 * 512, a, b, r, 0, 7); x.fill(); }; x.fillStyle = h(t.renk); x.fillRect(0, 0, 1024, 512);
    el(0, 0.46, 118, 122, h(t.karin));
    if (tur === "penguen") { el(-52, 1.08, 74, 78, "#fff"); el(52, 1.08, 74, 78, "#fff"); el(0, 0.92, 100, 62, "#fff"); }
    if (tur === "tilki") { el(-104, 0.86, 74, 58, h(t.karin), -0.35); el(104, 0.86, 74, 58, h(t.karin), 0.35); }
    if (tur === "kedi") { x.fillStyle = t.cizgi || "#d9762a"; for (const [u, w, b] of [[0, 13, 62], [-44, 11, 44], [44, 11, 44]]) { x.beginPath(); x.roundRect(512 + u * 1.3 - w, 22, w * 2, b, w); x.fill(); } for (const s of [-1, 1]) for (const y of [0.55, 0.72]) { x.beginPath(); x.roundRect(512 + s * 250 - 56, 512 - y / 1.5 * 512 - 11, 112, 22, 11); x.fill(); } }
    if (t.koyu) for (const s of [-1, 1]) el(s * 122, 1.07, 84, 92, h(t.koyu), s * 0.45);
    const ku = tur === "kurbaga"; for (const s of [-1, 1]) el(s * 112, ku ? 1.0 : 0.88, 25, 19, "#ff8f9c");
  });
  deriler.set(k, d); return d;
}
export function hayvan(tur, ek = {}) {
  const ad = tur, t = { ...HAYVAN[tur], ...ek }; if (t.kalip) tur = t.kalip; const kok = new T.Group(), gv = new T.Group(); kok.add(gv);
  const post = R(t.renk, 0.55), kar = R(t.karin, 0.6), siyah = R(0x1c1420, 0.15), ayakM = R(t.ayak, 0.5), beyaz = R(t.goz || 0xffffff, 0.2), uc = t.koyu ? R(t.koyu, 0.55) : post;
  // Gövde: tek parça yumurta
  const P = [[0, 0], [0.34, 0.02], [0.54, 0.14], [0.645, 0.4], [0.655, 0.66], [0.6, 0.98], [0.5, 1.22], [0.34, 1.4], [0.16, 1.48], [0, 1.5]];
  const egri = new T.SplineCurve(P.map((p) => new T.Vector2(p[0], p[1]))).getPoints(30); egri[0].x = egri[30].x = 0.0001;
  { const g = new T.LatheGeometry(egri, 40, Math.PI), u = g.attributes.uv, q = g.attributes.position; for (let i = 0; i < u.count; i++) u.setY(i, q.getY(i) / 1.5); gv.add(ag(g, M(0xffffff, { map: deri(tur, t), roughness: 0.55 }))); }
  // Yüzeydeki yarıçap: ağız ve burun gövdeye gömülmesin
  const yr = (y) => { let k = 1; while (k < 30 && egri[k].y < y) k++; const a = egri[k - 1], b = egri[k], f = (y - a.y) / (b.y - a.y || 1); return a.x + (b.x - a.x) * f; };
  const agiz = (y, en, der, z = 0) => { const n = []; for (let i = 0; i <= 12; i++) { const a = (i / 12 - 0.5) * 2, h = y - der * (1 - a * a), r = z || yr(h) + 0.012, f = a * en / (z ? 1 : r); n.push(z ? new T.Vector3(f, h, z - a * a * 0.02) : new T.Vector3(Math.sin(f) * r, h, Math.cos(f) * r)); } const m = ag(new T.TubeGeometry(new T.CatmullRomCurve3(n), 24, 0.02, 8), siyah, 0, 0, 0, false); gv.add(m); for (const q of [n[0], n[12]]) gv.add(ag(kure(0.02, 8), siyah, q.x, q.y, q.z, false)); };
  // Gözler
  const ust = tur === "kurbaga", gx = ust ? 0.3 : 0.2, gy = ust ? 1.47 : 1.1, gz = ust ? 0.2 : 0.49;
  const goz = [-1, 1].map((s) => {
    const e = grup(); if (ust) { e.add(ag(kure(0.25, 24), post, 0, -0.03, -0.06)); }
    const a = ag(kure(0.17, 28), beyaz, 0, 0, ust ? 0.16 : 0); a.scale.set(1, 1.15, 0.62); a.castShadow = false;
    const b = ag(kure(0.105, 22), siyah, 0, 0, ust ? 0.235 : 0.075); b.scale.set(1, 1.12, 0.5); b.castShadow = false;
    const p = ag(kure(0.034, 8), R(0xffffff, 0.1), 0.035, 0.05, ust ? 0.29 : 0.13, false); e.add(a, b, p);
    e.position.set(s * gx, gy, gz); e.rotation.set(ust ? 0 : -0.3, s * 0.3, 0, "YXZ"); gv.add(e); return { e, b, p, z: b.position.z, pz: p.position.z };
  });
  // Yüz
  let ibik = null;
  if (tur === "tavuk" || tur === "penguen") {
    const g = ag(new T.ConeGeometry(0.13, 0.3, 18), R(0xff9f1c, 0.35), 0, 0.93, 0.69); g.rotation.x = Math.PI / 2; g.scale.set(1.2, 1, 0.75); gv.add(g);
    if (tur === "tavuk") { gv.add(ibik = grup(...[[0, 1.55, 0.12, 0.13], [0, 1.6, -0.06, 0.15], [0, 1.5, -0.22, 0.12]].map((q) => ag(kure(q[3], 16), R(0xe63946, 0.4), q[0], q[1], q[2])))); const s = ag(kure(0.09, 12), R(0xe63946, 0.4), 0, 0.77, 0.66); s.scale.set(0.8, 1.2, 0.7); gv.add(s); }
  } else if (ust) agiz(1.08, 0.3, 0.1);
  else {
    const mz = ag(kure(0.2, 22), kar, 0, 0.93, 0.55); mz.scale.set(1.2, 0.8, 0.75); gv.add(mz); const pem = tur !== "ayi" && tur !== "tilki", b = tur === "kostebek" ? 0.12 : 0.07;
    const br = ag(kure(b, 16), R(pem ? 0xff7a8a : 0x1c1420, 0.25), 0, 1.0, 0.69); br.scale.set(1.25, 0.9, 0.8); gv.add(br); agiz(0.9, 0.075, 0.035, 0.71);
  }
  // Kulaklar
  const kulak = [];
  const kul = (s, m) => { m.position.x *= s; gv.add(m); kulak.push(m); return m; };
  if (tur === "kedi" || tur === "tilki") for (const s of [-1, 1]) { const k = grup(ag(new T.ConeGeometry(0.2, 0.42, 18), post), ag(new T.ConeGeometry(0.12, 0.28, 14), R(tur === "tilki" ? 0x4a2a20 : 0xffa7b0, 0.6), 0, -0.02, 0.09)); k.position.set(0.33, 1.44, 0); k.rotation.z = -s * 0.34; kul(s, k); }
  if (tur === "tavsan") for (const s of [-1, 1]) { const k = grup(ag(kapsul(0.12, 0.55), post, 0, 0.36), ag(kapsul(0.065, 0.44), R(0xff7f9f, 0.6), 0, 0.36, 0.075)); k.position.set(0.19, 1.36, 0); k.rotation.z = -s * 0.16; kul(s, k); }
  if (tur === "ayi") for (const s of [-1, 1]) { const k = grup(ag(kure(0.19, 16), uc), ag(kure(0.11, 12), t.koyu ? uc : kar, 0, 0, 0.11)); k.position.set(0.4, 1.36, 0); kul(s, k); }
  if (tur === "kostebek") for (const s of [-1, 1]) { const k = ag(kure(0.1, 12), post, 0.43, 1.26, 0); kul(s, k); }
  // Kuyruk
  let kuyruk = null;
  if (tur === "kedi") { kuyruk = ag(new T.TubeGeometry(new T.CatmullRomCurve3([[0, 0, 0], [0, 0.05, -0.35], [0, 0.4, -0.55], [0, 0.75, -0.45]].map((q) => new T.Vector3(...q))), 20, 0.09, 10), post, 0, 0.3, -0.52); }
  if (tur === "tilki") { kuyruk = grup(); const a = ag(kure(0.26, 16), post, 0, 0.18, -0.38); a.scale.set(0.9, 0.9, 1.7); a.rotation.x = 0.5; const b = ag(kure(0.17, 14), kar, 0, 0.4, -0.74); b.scale.set(1, 1, 1.4); b.rotation.x = 0.5; kuyruk.add(a, b); kuyruk.position.set(0, 0.25, -0.45); }
  if (tur === "tavsan" || tur === "ayi") kuyruk = ag(kure(0.15, 12), tur === "tavsan" ? R(0xffffff, 0.8) : post, 0, 0.32, -0.62);
  if (tur === "tavuk") { kuyruk = grup(); for (const s of [-1, 0, 1]) { const k = ag(kure(0.17, 12), post, s * 0.12, 0.16, -0.12); k.scale.set(0.5, 1.5, 0.8); k.rotation.set(-0.6, 0, -s * 0.4); kuyruk.add(k); } kuyruk.position.set(0, 0.62, -0.55); }
  if (kuyruk) gv.add(kuyruk);
  // Kollar, bacaklar
  const kanat = tur === "tavuk" || tur === "penguen";
  const kol = [-1, 1].map((s) => { const k = grup(), m = kanat ? ag(kure(0.3, 16), post, 0, -0.2, 0) : ag(kapsul(0.1, 0.24), uc, 0, -0.17, 0); if (kanat) m.scale.set(0.34, 1, 0.68); k.add(m); if (!kanat) k.add(ag(kure(0.115, 12), ayakM, 0, -0.34, 0)); k.position.set(s * 0.6, 0.82, 0.02); k.rotation.z = s * 0.35; gv.add(k); return { k, s }; });
  const bacak = [-1, 1].map((s) => { const k = grup(), a = ag(kure(0.18, 16), ayakM, 0, 0.09, 0.08); a.scale.set(0.9, 0.55, 1.35); k.add(a); k.position.set(s * 0.26, 0, 0); kok.add(k); return { k, s }; });
  gv.position.y = 0.12;
  let kirpT = rast(1, 4), kirpik = 1;
  const h = {
    g: kok, gv, kol, bacak, goz, kulak, kuyruk, ibik, tur: ad, kalip: tur, renk: t.renk,
    /* faz: adım, h: koşu şiddeti 0–1 */
    yuru(faz, s = 1) {
      gv.position.y = 0.16 + Math.abs(Math.sin(faz)) * 0.2 * s; gv.rotation.x = 0.16 * s; gv.rotation.z = Math.sin(faz) * 0.09 * s;
      const e = 1 - 0.06 * s * Math.cos(faz * 2); gv.scale.set(1 / Math.sqrt(e), e, 1 / Math.sqrt(e));
      bacak.forEach((b, i) => { const f = faz + (i ? Math.PI : 0); b.k.position.y = Math.max(0, Math.sin(f)) * 0.38 * s; b.k.position.z = -Math.cos(f) * -0.45 * s; b.k.rotation.x = Math.max(0, Math.sin(f)) * 0.7 * s; });
      kol.forEach((k, i) => { k.k.rotation.x = Math.sin(faz + (i ? 0 : Math.PI)) * 0.9 * s; k.k.rotation.z = k.s * (0.35 + 0.15 * s); });
      kulak.forEach((k, i) => { k.rotation.x = -0.25 * s + Math.sin(faz * 2 + i) * 0.1 * s; });
      if (kuyruk) kuyruk.rotation.y = Math.sin(faz) * 0.35 * s;
    },
    bekle(z) { h.yuru(0, 0); const n = Math.sin(z * 3.2); gv.scale.set(1 - n * 0.012, 1 + n * 0.022, 1 - n * 0.012); kol.forEach((k) => { k.k.rotation.z = k.s * (0.35 + n * 0.05); }); if (kuyruk) kuyruk.rotation.y = Math.sin(z * 2.1) * 0.3; },
    ez(k) { gv.scale.set(1 + k * 0.45, 1 - k, 1 + k * 0.45); },
    kanatlan(z, s = 1) { kol.forEach((k) => { k.k.rotation.z = k.s * (1.5 + Math.sin(z * 34) * 0.75 * s); k.k.rotation.x = 0; }); },
    sevin(z) { gv.position.y = 0.14 + Math.abs(Math.sin(z * 9)) * 0.4; kol.forEach((k) => { k.k.rotation.z = k.s * (2.5 + Math.sin(z * 18) * 0.3); }); gv.rotation.z = Math.sin(z * 9) * 0.1; bacak.forEach((b) => { b.k.position.y = Math.abs(Math.sin(z * 9)) * 0.28; }); },
    bak(x, y) { for (const g of goz) { g.b.position.x = x * 0.055; g.b.position.y = y * 0.06; g.p.position.x = x * 0.055 + 0.035; g.p.position.y = y * 0.06 + 0.05; } },
    kirp(dt) { kirpT -= dt; if (kirpT < 0) kirpT = rast(1.6, 4.5); kirpik = kirpT < 0.12 ? 0.12 : 1; for (const g of goz) g.e.scale.y = kirpik; }
  };
  if (giyim.yap && giyim.tur === ad && !giyim.var) { giyim.var = true; giyim.yap(h, giyim.l); }
  h.bekle(0); return h;
}
/* Etiket gibi yüzen altın */
export function altinGeo() { const g = silindir(0.34, 0.34, 0.1, 24); g.rotateX(Math.PI / 2); return g; }

/* ---- arabalar ---- önü -z'ye bakar */
export function araba(tip, renk) {
  const g = grup(), cam = 0x26384f, k = R(renk, 0.25);
  const teker = (z, x = 0.86, r = 0.36) => { for (const s of [-1, 1]) { const t = ag(silindir(r, r, 0.28, 18), 0x22222a, s * x, r, z); t.rotation.z = Math.PI / 2; const j = ag(silindir(r * 0.55, r * 0.55, 0.3, 12), 0xd9dee6, s * x, r, z); j.rotation.z = Math.PI / 2; g.add(t, j); } };
  const far = (z1, z2, y, x) => { for (const s of [-1, 1]) g.add(ag(kutu(0.36, 0.18, 0.1, 0.05), 0xfff6cf, s * x, y, z1), ag(kutu(0.36, 0.18, 0.1, 0.05), 0xff3344, s * x, y, z2)); };
  if (tip === "otobus" || tip === "dolmus") {
    const L = tip === "otobus" ? 6 : 4.4, H = tip === "otobus" ? 2.5 : 1.95;
    g.add(ag(kutu(2, H, L, 0.26), k, 0, H / 2 + 0.36), ag(kutu(2.04, H * 0.32, L * 0.86, 0.1), cam, 0, H * 0.72 + 0.36, 0.05), ag(kutu(1.7, H * 0.36, 0.1, 0.06), cam, 0, H * 0.7 + 0.36, -L / 2), ag(kutu(1.6, H * 0.3, 0.1, 0.06), cam, 0, H * 0.72 + 0.36, L / 2), ag(kutu(2.03, 0.14, L * 0.98, 0.05), 0xffffff, 0, 0.95));
    teker(-L * 0.32, 0.9, 0.42); teker(L * 0.3, 0.9, 0.42); far(-L / 2, L / 2, 0.75, 0.68); g.userData = { w: 1.05, l: L / 2 };
  } else if (tip === "kamyon") {
    g.add(ag(kutu(1.95, 1.75, 1.5, 0.25), k, 0, 1.3, -1.9), ag(kutu(1.65, 0.65, 0.1, 0.06), cam, 0, 1.65, -2.64), ag(kutu(1.98, 0.5, 0.8, 0.08), cam, 0, 1.7, -2), ag(kutu(2.1, 0.22, 5, 0.08), 0x3a3f4a, 0, 0.6, 0.1), ag(kutu(2.1, 0.75, 3.6, 0.08), 0xb9824c, 0, 1.05, 0.85));
    for (let i = 0; i < 9; i++) { const q = ag(kure(0.42, 14), i % 2 ? 0x3f9a4a : 0x55b558, -0.6 + (i % 3) * 0.6, 1.62, -0.35 + Math.floor(i / 3) * 1.1); q.scale.set(1, 0.85, 1.25); g.add(q); }
    teker(-1.8, 0.88, 0.42); teker(1.6, 0.88, 0.42); far(-2.66, 2.62, 0.8, 0.68); g.userData = { w: 1.05, l: 2.7 };
  } else {
    g.add(ag(kutu(1.8, 0.62, 3.7, 0.26), k, 0, 0.66), ag(kutu(1.5, 0.62, 1.95, 0.26), tip === "yaris" ? R(0x26384f, 0.15) : k, 0, 1.2, 0.25), ag(kutu(1.32, 0.42, 0.1, 0.06), cam, 0, 1.2, -0.75), ag(kutu(1.3, 0.4, 0.1, 0.06), cam, 0, 1.22, 1.22), ag(kutu(1.54, 0.38, 1.5, 0.1), cam, 0, 1.22, 0.25), ag(kutu(1.82, 0.12, 3.4, 0.05), 0x2b2b33, 0, 0.42));
    teker(-1.15); teker(1.15); far(-1.84, 1.84, 0.74, 0.58);
    if (tip === "taksi") { g.add(ag(kutu(0.7, 0.26, 0.3, 0.06), 0xfff6cf, 0, 1.62, 0.2)); for (let i = 0; i < 10; i++) for (const s of [-1, 1]) g.add(ag(new T.BoxGeometry(0.03, 0.12, 0.16), i % 2 ? 0x1c1c22 : 0xffffff, s * 0.905, 0.78, -1.4 + i * 0.31)); }
    if (tip === "yaris") { g.add(ag(kutu(1.7, 0.09, 0.4, 0.04), k, 0, 1.3, 1.75), ag(kutu(0.1, 0.42, 0.2, 0.03), 0x2b2b33, 0.6, 1.08, 1.72), ag(kutu(0.1, 0.42, 0.2, 0.03), 0x2b2b33, -0.6, 1.08, 1.72), ag(kutu(0.24, 0.03, 1.3, 0.01), 0xffffff, 0.2, 0.975, -1.22), ag(kutu(0.24, 0.03, 1.3, 0.01), 0xffffff, -0.2, 0.975, -1.22)); }
    g.userData = { w: 0.92, l: 1.85 };
  }
  const u = g.userData, m = tekle(g, 0.3); m.userData = u; return m;
}
