/* Parti sahnesi ve dolap sahnesi: motor bunları da bir oyun gibi yükler */
import { T, EGRI, ara, rast, yak } from "./motor.js";
import { M, R, ag, kutu, kure, silindir, grup, hayvan, yildizGeo } from "./kit.js";
import { giydir } from "./giysi.js";
import { TK } from "./cok.js";
import { etiket } from "./ortak.js";
import { E, ses } from "./ses.js";

/* secim.P: { n, kr, puan, once, dur: "sec" | "ara" | "son", birinci: [no] }. Sütunlar puanla yükselir. */
export function podyum(m, ui, { P }) {
  const s = m.sahne, son = P.dur === "son", sec = P.dur === "sec", n = P.n, ar = n === 2 ? 2.2 : n === 3 ? 1.95 : 1.72, en = (n - 1) / 2 * ar + 1.15; m.gok("#3b1d86", "#ff7d9c"); m.gunesYon.set(-4, 11, 9); m.golge(7); m.gokIsik.intensity = 1;
  const kam = () => { const a = m.W / m.H, h = Math.max(2 * en / a, 6.4), c = 1.35 - h * (sec ? 0.23 : 0.2); m.kamera([0, c + 2, 14], [0, c, 0], Math.atan(h / 28) * 360 / Math.PI * 0.98); }; kam();
  s.add(ag(silindir(9, 9, 0.6, 70), 0x5a2fb0, 0, -0.3, -3), ag(silindir(9.1, 9.1, 0.12, 70), 0xffc928, 0, -0.12, -3.02));
  const I = []; for (let i = 0; i < 26; i++) { const y = ag(yildizGeo(rast(0.09, 0.2), 0.5, 0.04), M(0xfff0b8, { emissive: 0xffd76a, emissiveIntensity: 0.8 }), rast(-8, 8), rast(1.5, 9), rast(-9, -5), false); s.add(y); I.push(y); }
  /* Flama ipi */
  const F = [0xff4d6d, 0xffc928, 0x2ec4b6, 0x3a86ff]; for (let i = 0; i < 17; i++) { const k = i / 16 * 2 - 1, f = ag(new T.ConeGeometry(0.22, 0.42, 3), F[i % 4], k * 6.4, 4.5 + k * k * 1.1, -3.6, false); f.rotation.set(0, 0, Math.PI); f.scale.z = 0.15; s.add(f); }
  const enc = Math.max(1, ...P.puan), boy = (p) => sec ? 0.35 : 0.3 + 1.5 * p / Math.max(enc, 3);
  const L = Array.from({ length: n }, (_, i) => {
    const g = grup(), su = ag(kutu(1.36, 1, 1.36, 0.1), M(TK[i].r, { roughness: 0.4 })), h = hayvan(P.kr[i]), no = ag(new T.PlaneGeometry(0.72, 0.72), etiket("" + P.once[i], "#ffffff", 170), 0, 0, 0.7, false); g.add(su, h.g, no); g.position.x = (i - (n - 1) / 2) * ar; s.add(g); if (son && P.birinci.includes(i)) giydir(h, ["tac"]);
    const q = { g, su, h, no, b: boy(sec ? 0 : P.once[i]), z: rast(6) }; yer(q); return q;
  });
  function yer(q) { q.su.scale.y = q.b; q.su.position.y = q.b / 2; q.h.g.position.y = q.b; q.no.position.y = Math.max(0.42, q.b - 0.42); q.no.scale.setScalar(Math.min(1, q.b * 1.1)); q.no.visible = !sec && q.b > 0.42; }
  let z = 0, kf = 0.6; if (!sec) L.forEach((q, i) => { const f = P.puan[i] - P.once[i]; if (!f) return; m.sonra(0.5 + i * 0.12, () => { const a = q.b, b = boy(P.puan[i]); q.sev = 1.6; ses(330 + f * 60, 0.5, "triangle", 0.12, 700 + f * 90); m.gecis(0.8, (k) => { q.b = a + (b - a) * k; yer(q); }, EGRI.geri || EGRI.cikis, () => { q.no.material = etiket("" + P.puan[i], "#ffffff", 170); m.konfeti(new T.Vector3(q.g.position.x, q.b + 1.6, 0.4), 14 + f * 6, 0.7); }); }); });
  if (son) m.sonra(0.2, () => E.basari());
  const don = (dt) => { z += dt; I.forEach((y, i) => { y.rotation.z = Math.sin(z + i) * 0.4; y.scale.setScalar(0.8 + Math.sin(z * 2.2 + i * 1.7) * 0.25); }); L.forEach((q, i) => { q.h.kirp(dt); if (q.sev > 0) q.sev -= dt; if (q.sev > 0 || (son && P.birinci.includes(i))) q.h.sevin(z + i * 0.3); else q.h.bekle(z + q.z); q.h.g.rotation.y = ara(q.h.g.rotation.y, son && !P.birinci.includes(i) ? Math.atan2(L[P.birinci[0]].g.position.x - q.g.position.x, 2.4) : 0, yak(4, dt)); });
    if (son) { kf -= dt; if (kf < 0) { kf = 0.9; m.konfeti(new T.Vector3(rast(-en, en), rast(3.4, 4.8), rast(-1, 1)), 34, 1); } } };
  return { d: () => ({ b: L.map((q) => +q.b.toFixed(2)) }), bosta: don, adim: don, boyut: kam };
}

/* secim.D: { kr, giy: [..] }. Parmakla çevrilir. */
export function dolapSahne(m, ui, { D }) {
  const s = m.sahne; m.gok("#5a34c4", "#c58bff"); m.gunesYon.set(-5, 11, 9); m.golge(4); const kam = () => { const h = Math.max(3.3 * m.H / m.W, 5.6), c = 1.2 - h * 0.24; m.kamera([0, c + 1.6, 12], [0, c, 0], Math.atan(h / 24) * 360 / Math.PI * 0.98); }; kam();
  s.add(ag(silindir(14, 14, 0.3, 60), 0x7a4fe0, 0, -0.5, -4)); const tb = grup(ag(silindir(1.35, 1.45, 0.26, 50), 0xffc928, 0, -0.14, 0), ag(silindir(1.2, 1.2, 0.05, 50), 0xfff2c0, 0, 0, 0)); s.add(tb);
  for (const x of [-1, 1]) for (let i = 0; i < 4; i++) { const p = ag(kure(0.13, 12), M(0xfff2c0, { emissive: 0xffd76a, emissiveIntensity: 1 }), x * 2.35, 0.4 + i * 0.95, -2.2, false); s.add(ag(kutu(0.5, 0.86, 0.3, 0.1), 0x4a28a8, x * 2.35, 0.4 + i * 0.95, -2.42), p); }
  let h = null, aci = -0.35, hiz = 0, tut = 0, z = 0, sev = 0; const don = grup(); s.add(don);
  function giy(kut) { if (h) { don.remove(h.g); h.g.traverse((q) => q.geometry && q.geometry.dispose()); } h = hayvan(D.kr); giydir(h, D.giy); h.g.position.y = 0.03; don.add(h.g); if (kut) { sev = 1.1; m.konfeti(new T.Vector3(0, 2.2, 0.6), 40, 0.9); } else m.gecis(0.28, (k) => { don.scale.setScalar(0.9 + k * 0.1); }, EGRI.geri || EGRI.cikis); } giy();
  const ad = (dt) => { z += dt; if (!tut) { hiz *= Math.exp(-3 * dt); aci += hiz * dt; if (Math.abs(hiz) < 0.4) aci += dt * 0.35; } don.rotation.y = aci; h.kirp(dt); if (sev > 0) { sev -= dt; h.sevin(z); } else h.bekle(z); };
  return { d: () => ({ aci }), giy, arka(k) { aci = k ? Math.PI - 0.6 : -0.35; hiz = 0; }, bosta: ad, adim: ad, boyut: kam, bas() { tut = 1; hiz = 0; }, surukle(p, dx, dy, b) { aci += dx * 0.012; hiz = dx * 0.5; }, birak() { tut = 0; } };
}
