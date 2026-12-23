/* Boya Kapmaca: hiç durmadan koş, bastıkça dön, en çok kareyi kendi rengine boya. 2-4 kişi. */
import { T, EGRI, ara, kis, rast, yak } from "../motor.js";
import { M, MB, R, ag, kutu, kure, silindir, grup, hayvan, yildizGeo } from "../kit.js";
import { zemin } from "../ortak.js";
import { takim, say } from "../cok.js";
import { ses, E, titre, tirman, hisirti } from "../ses.js";

const W = 13, H = 18, B = 0.62, SURE = 30, HIZ = 3.7, DON = 3.9;
export default function (m, ui, secim) {
  const s = m.sahne, k = takim(m, ui, secim, { hedef: 2 }), n = k.n; m.gok("#5fd0c5", "#d8fff0"); m.gunesYon.set(-5, 13, 5); m.golge(9); m.kamera([0, 17.5, 6.6], [0, 0, 0.25], 42, 4.35); zemin(s, 0x4fb8a8, -0.5);
  s.add(ag(kutu(W * B + 0.5, 0.4, H * B + 0.5, 0.16), 0xffffff, 0, -0.24, 0)); const I = new T.InstancedMesh(kutu(B * 0.95, 0.12, B * 0.95, 0.05), M(0xffffff, { roughness: 0.5 }), W * H), o = new T.Object3D(), C = new T.Color(), X = (i) => (i % W - (W - 1) / 2) * B, Z = (i) => (Math.floor(i / W) - (H - 1) / 2) * B; I.frustumCulled = false; I.receiveShadow = true; s.add(I);
  const A = new Int8Array(W * H).fill(-1), zp = new Float32Array(W * H), PAS = [0x8fd0ff, 0xff9fb0, 0x8fe3a8, 0xffe08a], bos = 0xe9f3f1; let dur = "say", t = SURE, ilk = true, sonS = 0, yil = null, yilT = 6, oto = false, sev = -1; const tut = new Map(), P = k.tur.map((tr, i) => { const h = hayvan(tr), d = ag(silindir(0.52, 0.56, 0.1, 30), k.renk(i), 0, 0.05), ok = grup(ag(new T.ConeGeometry(0.2, 0.42, 4), k.renk(i), 0, 0, 0.92), ag(kure(0.1, 8), 0xffffff, 0.42, 0, 0.62)); ok.children[0].rotation.x = Math.PI / 2; ok.position.y = 0.1; h.g.scale.setScalar(0.62); h.g.position.y = 0.1; const g = grup(h.g, d, ok); s.add(g); return { h, g, ok, x: 0, z: 0, a: 0, yon: 1, bas: 0, ai: 0, aiT: 0, hed: 0, hizT: 0 }; });
  const YER = n === 2 ? [[0, 1], [0, -1]] : n === 3 ? [[-1, 1], [1, 1], [0, -1]] : [[-1, 1], [1, 1], [-1, -1], [1, -1]], sy = () => { const c = Array(n).fill(0); for (const q of A) if (q >= 0) c[q]++; return c; };
  const kare = (x, z) => { const a = Math.round(x / B + (W - 1) / 2), b = Math.round(z / B + (H - 1) / 2); return a < 0 || b < 0 || a >= W || b >= H ? -1 : b * W + a; };
  function boya(i, q) { if (q < 0 || A[q] === i) return; A[q] = i; zp[q] = 1; }
  function diz() { A.fill(-1); P.forEach((p, i) => { const [a, b] = YER[i]; Object.assign(p, { x: a * W * B * 0.3, z: b * H * B * 0.36, a: b > 0 ? Math.PI : 0, yon: 1, bas: 0, hizT: 0 }); }); tut.clear(); if (yil) { s.remove(yil.g); yil = null; } yilT = 5; t = SURE; sev = -1; }
  function basla() { dur = "say"; diz(); k.tablo(-1, sy()); k.canlar(); ui.sure(SURE); say(m, ui, ses, () => (dur = "oyun")); }
  function bit() { dur = "son"; E.islik(); const c = sy(), e = Math.max(...c), l = c.filter((q) => q === e).length > 1 ? -1 : c.indexOf(e); sev = l; k.tablo(-1, c); if (l >= 0) m.konfeti(new T.Vector3(P[l].x, 1, P[l].z), 80, 1.3); k.elSonu(l, basla, c[0]); }
  /* Bilgisayar: yakındaki en az boyalı yöne döner */
  function akil(p, i, dt) { p.aiT -= dt; if (p.aiT <= 0) { p.aiT = rast(0.12, 0.3) + Math.max(0, 0.2 - k.S[0] * 0.05); let e = -1e9, y = 0; for (let j = -3; j <= 3; j++) { const a = p.a + j * 0.55; let u = -Math.abs(j) * 0.35 + rast(0.8); for (let r = 1; r <= 6; r++) { const q = kare(p.x + Math.sin(a) * r * 0.62, p.z + Math.cos(a) * r * 0.62); u += q < 0 ? -2.2 : A[q] === i ? -0.3 : A[q] < 0 ? 0.8 : 1; } if (yil) { const d = Math.atan2(yil.x - p.x, yil.z - p.z), f = Math.abs(Math.atan2(Math.sin(d - a), Math.cos(d - a))); u += Math.max(0, 1 - f) * 4; } if (u > e) { e = u; y = j; } } p.hed = p.a + y * 0.55; } const f = p.hed - p.a; return Math.abs(f) < 0.12 ? 0 : Math.sign(f); }
  function dun(dt) {
    for (let i = 0; i < W * H; i++) { zp[i] = Math.max(0, zp[i] - dt * 4); o.position.set(X(i), Math.sin(zp[i] * 3.14) * 0.22, Z(i)); o.scale.setScalar(1); o.updateMatrix(); I.setMatrixAt(i, o.matrix); I.setColorAt(i, C.set(A[i] < 0 ? bos : zp[i] > 0.6 ? 0xffffff : PAS[A[i]])); } I.instanceMatrix.needsUpdate = I.instanceColor.needsUpdate = true;
    P.forEach((p, i) => { p.g.position.set(p.x, 0.06, p.z); p.h.g.rotation.y = p.a; p.ok.rotation.y = p.a; p.ok.children[1].position.x = p.yon * 0.42 * (p.bas ? -1 : 1); p.h.kirp(dt); if (sev === i) p.h.sevin(m.z); else { p.h.bekle(m.z); if (dur === "oyun") p.h.gv.position.y += Math.abs(Math.sin(m.z * 13 + i)) * 0.16; } }); if (yil) { yil.g.rotation.y += dt * 3; yil.g.position.y = 0.75 + Math.sin(m.z * 4) * 0.12; }
  }
  diz(); for (let q = 0; q < 130; q++) for (let i = 0; i < n; i++) { const p = P[i]; p.a += akil(p, i, 0.05) * DON * 0.05; adimla(p, 0.05); boya(i, kare(p.x, p.z)); }
  function adimla(p, dt) { const v = HIZ * (p.hizT > 0 ? 1.45 : 1), x = W * B / 2 - 0.25, z = H * B / 2 - 0.25; p.x += Math.sin(p.a) * v * dt; p.z += Math.cos(p.a) * v * dt; if (Math.abs(p.x) > x) { p.x = kis(p.x, -x, x); p.a = -p.a; } if (Math.abs(p.z) > z) { p.z = kis(p.z, -z, z); p.a = Math.PI - p.a; } p.a = Math.atan2(Math.sin(p.a), Math.cos(p.a)); }
  const bas = (i, id) => { const p = P[i]; if (!p || dur !== "oyun") return; p.yon *= -1; p.bas = 1; tut.set(id, i); ses(420 + i * 60, 0.05, "triangle", 0.08, 560); };
  const birak = (id) => { const i = tut.get(id); if (i === undefined) return; tut.delete(id); if (![...tut.values()].includes(i)) P[i].bas = 0; };
  return { d: () => ({ bitti: k.bitti, skor: k.skor, dur, S: k.S, t, P: P.map((p) => [p.x, p.z, p.a, p.yon, p.bas]), c: sy() }), oto: () => (oto = true), bosta: dun,
    adim(dt) {
      if (ilk) { ilk = false; k.bolge(); basla(); } dun(dt); if (dur !== "oyun") return; t -= dt; const c = Math.max(0, Math.ceil(t)); if (c !== sonS) { sonS = c; ui.sure(c, c <= 5); k.tablo(-1, sy()); if (c <= 5 && c) ses(880, 0.07, "square", 0.05); }
      P.forEach((p, i) => { p.hizT -= dt; p.a += (k.bot(i) || (oto && !k.cok) ? akil(p, i, dt) : p.bas ? -p.yon : 0) * DON * dt; adimla(p, dt); boya(i, kare(p.x, p.z)); if (yil && Math.hypot(p.x - yil.x, p.z - yil.z) < 0.65) { const g = yil; yil = null; s.remove(g.g); yilT = rast(4, 7); p.hizT = 3; for (let q = 0; q < W * H; q++) if (Math.hypot(X(q) - g.x, Z(q) - g.z) < 1.75) boya(i, q); m.patla(new T.Vector3(g.x, 0.5, g.z), [k.renk(i), 0xffffff, 0xffe14d], 26, 1.3); m.halka(new T.Vector3(g.x, 0.2, g.z), k.renk(i), 2.4); tirman(5, 0.2); titre(25); } });
      for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) { const p = P[a], q = P[b], dx = q.x - p.x, dz = q.z - p.z, u = Math.hypot(dx, dz) || 0.01; if (u < 0.85) { const e = (0.85 - u) / 2; p.x -= dx / u * e; p.z -= dz / u * e; q.x += dx / u * e; q.z += dz / u * e; } }
      yilT -= dt; if (!yil && yilT <= 0 && t > 4) { const g = ag(yildizGeo(0.34, 0.55, 0.14), 0xffc928); s.add(g); yil = { g, x: rast(-2.8, 2.8), z: rast(-4, 4) }; g.position.set(yil.x, 0.75, yil.z); ses(990, 0.12, "sine", 0.12, 1300); } if (t <= 0) bit();
    },
    bas(p) { bas(k.kim(p), p.id); }, birak(p) { birak(p.id); }, tus(q, i = 0) { if (q === "Space" || i) { bas(i, "k" + i); m.sonra(0.25, () => birak("k" + i)); } } };
}
