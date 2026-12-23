/* Pist Yarışı: basılı tut gazla, virajda bırak; hızlı girersen savrulursun. 2-4 kişi. */
import { T, EGRI, ara, kis, rast, yak } from "../motor.js";
import { M, MB, R, ag, kutu, kure, silindir, grup, hayvan, araba, tekle, dokuYap } from "../kit.js";
import { zemin, susle } from "../ortak.js";
import { takim } from "../cok.js";
import { ses, E, titre, tirman, hisirti } from "../ses.js";

const TURSAY = 4, SINIR = 13, VMAX = 9.2, N = 360;
const YOLLAR = [[[-2.5, 4.3], [0, 5], [2.6, 4.2], [2.7, 1.6], [0.5, 0.5], [0.6, -1.3], [2.6, -2.4], [2.4, -4.6], [0, -5.1], [-2.6, -4.4], [-2.7, -1], [-2.7, 2]], [[-2.4, 4.6], [0.6, 4.9], [2.7, 3.4], [1.6, 1.4], [-0.6, 0.9], [-0.5, -0.8], [2.3, -1.2], [2.7, -3.4], [1, -5], [-1.9, -4.7], [-2.7, -2.4], [-2.8, 1.4]], [[-1.4, 4.9], [2.3, 4.7], [2.7, 2.2], [2.5, -0.6], [2.7, -3.7], [0.9, -5.1], [-0.5, -3.4], [0.1, -0.9], [-0.9, 0.6], [-2.6, 1.4], [-2.8, 3.6]]];
export default function (m, ui, secim) {
  const s = m.sahne, k = takim(m, ui, secim, { hedef: 2 }), n = k.n; m.gok("#8fd8ff", "#e6f8d8"); m.gunesYon.set(-5, 13, 5); m.golge(9); m.kamera([0, 17.5, 6.2], [0, 0, 0.2], 42, 4.15); zemin(s, 0x74c46a, -0.12);
  let yol = [], ypg = null, dur = "say", ilk = true, oto = false, sev = -1, t = 0, YN = Math.floor(rast(3)); const tut = new Map(), SER = (i) => (i - (n - 1) / 2) * 0.38, EN = n * 0.38 + 0.3;
  const P = k.tur.map((tr, i) => { const a = araba("spor", k.renk(i)), h = hayvan(tr); a.scale.setScalar(0.34); a.rotation.y = Math.PI; h.g.scale.setScalar(0.27); h.g.position.set(0, 0.2, -0.02); const ic = grup(a, h.g), g = grup(ic); s.add(g); return { g, ic, h, u: 0, v: 0, bas: 0, sav: 0, tur: 0, dn: 0, ox: 0, us: 1, kay: 0 }; });
  function kurYol() {
    if (ypg) s.remove(ypg); const e = new T.CatmullRomCurve3(YOLLAR[YN % 3].map(([x, z]) => new T.Vector3(x, 0, z)), true, "centripetal"), L = e.getLength(); yol = []; const nk = e.getSpacedPoints(N); for (let i = 0; i < N; i++) { const a = nk[(i - 3 + N) % N], b = nk[(i + 3) % N], c = nk[i], v1x = c.x - a.x, v1z = c.z - a.z, v2x = b.x - c.x, v2z = b.z - c.z, d = Math.atan2(v1x * v2z - v1z * v2x, v1x * v2x + v1z * v2z); yol.push({ x: c.x, z: c.z, a: Math.atan2(b.x - a.x, b.z - a.z), k: d / (Math.hypot(v2x, v2z) || 1) }); } yol.L = L; const K = yol.map((q) => q.k); yol.forEach((q, i) => { let t = 0; for (let j = -7; j <= 7; j++) t += K[(i + j + N) % N]; q.k = t / 15; });
    const serit = (a, b, y, f) => { const p = [], c = [], ix = [], r = new T.Color(); for (let i = 0; i <= N; i++) { const q = yol[i % N], nx = Math.cos(q.a), nz = -Math.sin(q.a); p.push(q.x + nx * a, y, q.z + nz * a, q.x + nx * b, y, q.z + nz * b); r.set(f(i)); c.push(r.r, r.g, r.b, r.r, r.g, r.b); if (i < N) { const j = i * 2; ix.push(j, j + 2, j + 1, j + 1, j + 2, j + 3); } } const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(p, 3)); g.setAttribute("color", new T.Float32BufferAttribute(c, 3)); g.setIndex(ix); g.computeVertexNormals(); const o = new T.Mesh(g, M(0xffffff, { vertexColors: true, roughness: 0.9, side: T.DoubleSide })); o.receiveShadow = true; return o; };
    ypg = grup(serit(-EN / 2, EN / 2, 0, () => 0x4c4a5e)); for (const y of [-1, 1]) ypg.add(serit(y * EN / 2, y * (EN / 2 + 0.13), 0.02, (i) => Math.floor(i / 6) % 2 ? 0xffffff : 0xf0484f)); for (let i = 0; i < n; i++) ypg.add(serit(SER(i) - 0.025, SER(i) + 0.025, 0.012, () => k.renk(i))); const q = yol[0], b = ag(kutu(EN, 0.03, 0.34, 0.01), M(0xffffff, { map: dokuYap(256, 32, (x) => { for (let a = 0; a < 16; a++) for (let c = 0; c < 2; c++) { x.fillStyle = (a + c) % 2 ? "#fff" : "#1e1a2a"; x.fillRect(a * 16, c * 16, 16, 16); } }) }), q.x, 0.025, q.z, false); b.rotation.y = q.a; ypg.add(b); s.add(ypg);
  }
  const yer = (u, o) => { const f = ((u % 1) + 1) % 1 * N, i = Math.floor(f), g = f - i, a = yol[i], b = yol[(i + 1) % N], w = Math.atan2(Math.sin(b.a - a.a), Math.cos(b.a - a.a)), y = a.a + w * g; return { x: ara(a.x, b.x, g) + Math.cos(y) * o, z: ara(a.z, b.z, g) - Math.sin(y) * o, a: y, k: a.k }; };
  const sira = () => P.map((p, i) => i).sort((a, b) => P[b].u - P[a].u), tab = () => k.tablo(-1, P.map((p) => `${Math.min(TURSAY, Math.max(1, Math.floor(p.u) + 1))}/${TURSAY}`));
  function diz() { P.forEach((p) => Object.assign(p, { u: 0, v: 0, bas: 0, sav: 0, dn: 0, ox: 0, kay: 0, us: rast(0.72, 0.9) + Math.min(0.09, k.S[0] * 0.02) })); tut.clear(); sev = -1; t = 0; }
  function basla() { dur = "say"; kurYol(); diz(); tab(); k.canlar(); [["3", 330], ["2", 330], ["1", 330], ["Bas gaza!", 660]].forEach(([y, f], i) => m.sonra(0.4 + i * 0.6, () => { ui.mesaj(y); ses(f, i === 3 ? 0.4 : 0.12, "square", 0.08); if (i === 3) dur = "oyun"; })); }
  function akil(p, i) { let e = VMAX; for (let j = 0; j < 26; j += 2) { const q = Math.abs(yol[(Math.floor(((p.u % 1) + 1) % 1 * N) + j) % N].k), w = Math.sqrt(SINIR * p.us / Math.max(0.05, q)); e = Math.min(e, Math.sqrt(w * w + 2 * 6.5 * j / N * yol.L)); } return p.v < e; }
  function surt(p, i, dt) {
    if (p.sav > 0) { p.sav -= dt; p.v = 0; p.dn += dt * 13 * Math.min(1, p.sav); p.ox += p.oy * dt * 2.6 * Math.max(0, p.sav - 0.7); if (p.sav <= 0) { p.ox = 0; p.dn = 0; p.kay = 0; } return; }
    p.v = kis(p.v + (p.bas ? 6.4 : -7.2) * dt, 0, VMAX); const q = yer(p.u, 0), g = p.v * p.v * Math.abs(q.k) / SINIR; p.kay = ara(p.kay, -Math.sign(q.k) * Math.min(1, g) * 0.42, yak(9, dt)); if (g > 0.75 && Math.random() < 0.25) { const y = yer(p.u, SER(i)); m.toz(new T.Vector3(y.x, 0, y.z), 0xffffff, 1, 0.5); }
    if (g > 1) { p.sav = 1.35; p.oy = q.k > 0 ? 1 : -1; ses(500, 0.45, "sawtooth", 0.09, 140); hisirti(0.4, 0.3, 1600); titre(50); if (!i || k.cok) m.sars(0.14); return; } const o = Math.floor(p.u); p.u += p.v * dt / yol.L; if (Math.floor(p.u) > o) { tab(); if (p.u < TURSAY) tirman(Math.floor(p.u) + 2, 0.12); }
  }
  function dun(dt) { P.forEach((p, i) => { const y = yer(p.u, SER(i) + p.ox * 1), g = p.g; g.position.set(y.x, 0.02, y.z); g.rotation.y = y.a; p.ic.rotation.y = p.dn + p.kay; p.h.kirp(dt); if (sev === i) p.h.sevin(m.z); else p.h.bekle(m.z); }); }
  kurYol(); P.forEach((p, i) => { p.us = 0.8; p.u = 0.02 + i * 0.045; }); susle(s, [[-4.6, -0.1, -5.5, 0, 0.9], [4.7, -0.1, -5, 1, 0.9], [-4.7, -0.1, 5.4, 1, 0.8], [4.6, -0.1, 5.6, 0, 0.8], [-1.2, -0.1, -2.6, 3, 1], [-1.3, -0.1, 2.6, 4, 1], [1.5, -0.1, 2.9, 5, 1], [0.6, -0.1, -3.4, 4, 1]]);
  const bas = (i, id) => { const p = P[i]; if (!p) return; p.bas = 1; tut.set(id, i); }, birak = (id) => { const i = tut.get(id); if (i === undefined) return; tut.delete(id); if (![...tut.values()].includes(i)) P[i].bas = 0; };
  return { d: () => ({ bitti: k.bitti, skor: k.skor, dur, S: k.S, P: P.map((p) => [p.u, p.v, p.sav, p.bas]) }), oto: () => (oto = true), bosta(dt) { P.forEach((p, i) => { p.bas = akil(p, i) ? 1 : 0; surt(p, i, dt); }); dun(dt); },
    adim(dt) {
      if (ilk) { ilk = false; YN = 0; k.bolge(); basla(); } dun(dt); if (dur !== "oyun") return; t += dt; P.forEach((p, i) => { if (k.bot(i) || (oto && !k.cok)) p.bas = akil(p, i) ? 1 : 0; surt(p, i, dt); });
      const b = sira()[0]; if (P[b].u >= TURSAY) { dur = "son"; sev = b; const y = yer(P[b].u, SER(b)); m.konfeti(new T.Vector3(y.x, 0.6, y.z), 90, 1.3); tab(); YN++; k.elSonu(b, basla, Math.max(0, 60 - t) * 2); }
    },
    bas(p) { bas(k.kim(p), p.id); }, birak(p) { birak(p.id); }, tus(q, i = 0) { if (q === "Space" || i) bas(i, "k" + i); }, tusBirak(q) { if (q === "Space") birak("k0"); } };
}
