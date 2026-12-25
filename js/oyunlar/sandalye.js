/* Sandalye Kapmaca: müzik susunca dokun, otur. Ayakta kalan çıkar. 2-4 kişi. */
import { T, EGRI, ara, kis, rast, yak } from "../motor.js";
import { M, MB, R, ag, kutu, kure, silindir, grup, hayvan, tekle, dokuYap } from "../kit.js";
import { takim } from "../cok.js";
import { zemin } from "../ortak.js";
import { masa } from "../sus.js";
import { ses, E, titre, tirman, hisirti } from "../ses.js";

const NOTA = [0, 4, 7, 12, 7, 4, 2, 5, 9, 14, 9, 5];
export default function (m, ui, secim) {
  const s = m.sahne, k = takim(m, ui, secim, { hedef: 2 }), n = k.n; m.gok("#ff9ec4", "#ffe7c9"); m.gunesYon.set(-5, 13, 5); m.golge(9); m.kamera([0, 15, 7.6], [0, 0, 0], 42, 3.85, 4.4);
  zemin(s, 0xf7b27a, -0.2, 60, "ahsap"); masa(m, -0.2, [["balon", -0.78, 0.5, 1], ["hediye", 0.72, -0.62, 0.95], ["balon", -0.72, -0.66, 0.9, 2], ["hediye", 0.78, 0.52, 0.8, 1]]); const hali = ag(new T.CircleGeometry(3.75, 60), M(0xffffff, { roughness: 0.95, map: dokuYap(512, 512, (x) => { [["#e8476a", 256], ["#ffd36b", 226], ["#7a4fd0", 208], ["#ff8fb1", 150], ["#ffe9c4", 96]].forEach(([c, r]) => { x.fillStyle = c; x.beginPath(); x.arc(256, 256, r, 0, 7); x.fill(); }); }) }), 0, -0.17, 0); hali.rotation.x = -Math.PI / 2; s.add(hali);
  const pl = grup(ag(silindir(0.5, 0.5, 0.05, 36), 0x1e1a2a), ag(silindir(0.16, 0.16, 0.06, 20), 0xffc928)), kutuP = ag(kutu(1.2, 0.3, 1.2, 0.1), 0x2ec4b6, 0, -0.02); pl.position.y = 0.17; for (const a of [0, 2.1, 4.2]) pl.add(ag(kutu(0.05, 0.03, 0.2, 0.01), 0x7a728c, Math.cos(a) * 0.34, 0.02, Math.sin(a) * 0.34)); s.add(pl, kutuP);
  const sanG = tekle(grup(ag(kutu(0.95, 0.16, 0.95, 0.07), 0xffffff, 0, 0.5), ag(kutu(0.95, 0.9, 0.14, 0.07), 0xffffff, 0, 1.05, -0.42), ...[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => ag(kutu(0.12, 0.5, 0.12, 0.04), 0xd9c7f0, a * 0.38, 0.22, b * 0.38))), 0.5), nota = Array.from({ length: 5 }, (_, i) => { const q = ag(kure(0.1, 10), [0xffc928, 0xffffff, 0x7be0ff][i % 3], 0, -5, 0, false); s.add(q); return q; });
  const P = k.tur.map((tr, i) => { const h = hayvan(tr), d = ag(silindir(0.6, 0.64, 0.1, 30), k.renk(i), 0, 0.02), g = grup(h.g, d); h.g.scale.setScalar(0.82); h.g.position.y = 0.06; s.add(g); return { h, g, d, sag: true, a: 0, ot: -1, tk: 0, ai: 0, x: 0, z: 0, y: 0 }; });
  let SN = [], dur = "say", ilk = true, oto = false, sev = -1, don = 0, muz = 0, not = 0, nt = 0, sira = 0, bekT = 0; const say = () => P.filter((p) => p.sag).length;
  function kur() { SN.forEach((q) => s.remove(q.g)); const c = Math.max(1, say() - 1); SN = Array.from({ length: c }, (_, i) => { const a = i / c * 6.2832 + 0.5, g = new T.Mesh(sanG.geometry, sanG.material); g.castShadow = g.receiveShadow = true; g.position.set(Math.sin(a) * 1.35, -0.12, Math.cos(a) * 1.35); g.rotation.y = a; s.add(g); m.gecis(0.35, (q) => g.scale.setScalar(q + 0.001), EGRI.geri); return { g, a, dolu: -1 }; }); }
  function tur() { dur = "muzik"; sira = 0; kur(); const l = P.filter((p) => p.sag); l.forEach((p, i) => { p.ot = -1; p.tk = 0; p.a = don + i / l.length * 6.2832; }); muz = rast(2.6, 7); not = 0; nt = 0; }
  function basla() { P.forEach((p) => { p.sag = true; p.g.visible = true; p.ot = -1; }); sev = -1; k.tablo(); k.canlar(); dur = "say"; ui.mesaj("Müzik susunca dokun!"); kur(); P.forEach((p, i) => { p.a = don + i / n * 6.2832; }); m.sonra(1.3, tur); }
  function vur(i) {
    const p = P[i]; if (!p || !p.sag || p.ot >= 0 || p.tk > 0) return; if (dur === "muzik") { p.tk = 1; ses(180, 0.12, "square", 0.06, 90); m.yazi(new T.Vector3(p.x, 1.8, p.z), "Erken!", "#fff"); titre(20); return; } if (dur !== "kap") return;
    let e = null, u = 1e9; for (const q of SN) if (q.dolu < 0) { const d = Math.hypot(q.g.position.x - p.x, q.g.position.z - p.z); if (d < u) { u = d; e = q; } } if (!e) return; e.dolu = i; p.ot = SN.indexOf(e); sira++; const x0 = p.x, z0 = p.z; m.gecis(0.22, (q) => { p.x = ara(x0, e.g.position.x, q); p.z = ara(z0, e.g.position.z, q); p.y = Math.sin(q * 3.14) * 0.7 + q * 0.42; }, EGRI.duz); ses(420 + sira * 90, 0.12, "triangle", 0.2, 700); titre(12); if (!k.cok && !i) k.puanEkle(Math.max(5, 30 - bekT * 30));
    if (sira >= SN.length) { dur = "ara"; m.sonra(0.55, ele); }
  }
  function ele() { const i = P.findIndex((p) => p.sag && p.ot < 0), p = P[i]; p.sag = false; E.uzgun(); m.toz(new T.Vector3(p.x, 0.2, p.z), 0xffffff, 12, 1.2); m.gecis(0.5, (q) => { p.y = q * 6; p.h.g.rotation.y += 0.4; p.g.scale.setScalar(1 - q * 0.9); }, EGRI.giris, () => { p.g.visible = false; p.g.scale.setScalar(1); p.y = 0; }); const kal = P.map((q, j) => (q.sag ? j : -1)).filter((j) => j >= 0);
    if (kal.length === 1 || (!k.cok && !i)) { const kz = kal.length === 1 ? kal[0] : kal[Math.floor(rast(kal.length))]; m.sonra(0.7, () => { sev = kz; dur = "son"; m.konfeti(new T.Vector3(P[kz].x, 1.6, P[kz].z), 80, 1.3); k.elSonu(kz, basla, 0); }); return; } ui.mesaj(`${k.ad(i)} çıktı`); m.sonra(1.4, tur); }
  function dun(dt) {
    const y = dur === "muzik" || dur === "bosta"; if (y) { don += dt * 1.25; pl.rotation.y += dt * 4; } nota.forEach((q, i) => { const f = (m.z * 0.7 + i / 5) % 1; q.position.set(Math.sin(i * 2.2 + f * 2) * 0.6, y ? 0.4 + f * 2.4 : -5, Math.cos(i * 1.7 + f) * 0.5); q.scale.setScalar(1 - f * 0.7); });
    P.forEach((p, i) => { p.tk -= dt; if (y && p.sag) p.a += dt * 1.25; if (p.ot < 0 && p.sag) { p.x = Math.sin(p.a) * 3; p.z = Math.cos(p.a) * 3; p.y = y ? Math.abs(Math.sin(m.z * 9 + i)) * 0.16 : 0; p.h.g.rotation.y = p.a + Math.PI / 2; } else if (p.ot >= 0 && p.sag) p.h.g.rotation.y = SN[p.ot].a; p.g.position.set(p.x, p.y, p.z); p.h.g.rotation.z = p.tk > 0 ? Math.sin(m.z * 30) * 0.2 : 0; p.h.kirp(dt); if (sev === i || (p.ot >= 0 && dur !== "son")) p.h.sevin(m.z); else p.h.bekle(m.z * (y ? 2 : 1)); });
  }
  dur = "bosta"; kur(); P.forEach((p, i) => { p.a = i / n * 6.2832 + 0.3; });
  return { d: () => ({ bitti: k.bitti, skor: k.skor, dur, S: k.S, muz, P: P.map((p) => [p.a, p.sag, p.ot, p.tk > 0]) }), vur, oto: () => (oto = true), bosta: dun,
    adim(dt) {
      if (ilk) { ilk = false; k.bolge(); basla(); } dun(dt); if (dur === "muzik") { muz -= dt; nt -= dt; if (nt <= 0) { nt += 0.19; const f = 392 * Math.pow(2, NOTA[not++ % 12] / 12); ses(f, 0.16, "triangle", 0.13); if (not % 2) ses(f / 4, 0.12, "sine", 0.2); } if (muz <= 0) { dur = "kap"; bekT = 0; ses(140, 0.1, "square", 0.06, 90); ui.mesaj("Otur!"); P.forEach((p, i) => { p.ai = rast(0.26, 0.72) - Math.min(0.16, k.S[0] * 0.04); }); } }
      if (dur === "kap") { bekT += dt; P.forEach((p, i) => { if ((k.bot(i) || (oto && !k.cok)) && p.sag && p.ot < 0) { p.ai -= dt; if (p.ai <= 0) vur(i); } }); }
    },
    bas(p) { vur(k.kim(p)); }, tus(q, i = 0) { if (q === "Space" || i) vur(i); } };
}
