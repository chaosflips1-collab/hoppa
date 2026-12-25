/* Bomba Pası: bomba sana gelince dokun, yandakine at. Kimin elinde patlarsa canı gider. 2-4 kişi. */
import { T, EGRI, ara, kis, rast, yak } from "../motor.js";
import { M, MB, R, ag, kutu, kure, silindir, grup, hayvan } from "../kit.js";
import { zemin, susle } from "../ortak.js";
import { masa, SUS } from "../sus.js";
import { takim, say } from "../cok.js";
import { ses, E, titre, tirman, hisirti } from "../ses.js";

export default function (m, ui, secim) {
  const s = m.sahne, k = takim(m, ui, secim), n = k.n; m.gok("#ffcf6b", "#fff2c4"); m.gunesYon.set(-5, 13, 5); m.golge(9); m.kamera([0, 15, 9.5], [0, 0, 0.1], 42, n === 2 ? 2.95 : 3.75, 6.3); zemin(s, 0xf2b14e, -0.3, 90, "kilim"); masa(m, -0.3, [["hediye", 0, 0.66, 0.85], ["balon", -0.08, -0.86, 0.85]]); { const p = SUS.pasta(); p.position.y = 0.03; s.add(p); } const hl = ag(silindir(3.3, 3.4, 0.24, 60), 0xffe7a8, 0, -0.14); hl.scale.z = 1.62; s.add(hl, ag(silindir(1.1, 1.1, 0.06, 40), 0xf08a4b, 0, 0));
  const YER = n === 2 ? [[0, 4.5], [0, -4.5]] : n === 3 ? [[-2.1, 3.4], [2.1, 3.4], [0, -4.2]] : [[-2.1, 3.9], [2.1, 3.9], [-2.1, -3.9], [2.1, -3.9]], TUR = n === 2 ? [0, 1] : n === 3 ? [0, 2, 1] : [0, 2, 3, 1];
  const P = k.tur.map((tr, i) => { const h = hayvan(tr), d = ag(silindir(0.85, 0.92, 0.16, 36), k.renk(i), 0, 0.02), g = grup(d, h.g); h.g.position.y = 0.1; h.g.scale.setScalar(0.95); h.g.rotation.y = Math.atan2(-YER[i][0], -YER[i][1]) * 0.75; g.position.set(YER[i][0], 0, YER[i][1]); s.add(g); return { h, g, d, can: secim.kisa ? 2 : 3, kilit: 0, ai: 0, sal: 0 }; });
  const govM = M(0x2a2438, { roughness: 0.25 }), bom = grup(ag(kure(0.42, 26), govM), ag(silindir(0.13, 0.15, 0.16, 14), 0x6a6280, 0, 0.44), ag(silindir(0.035, 0.035, 0.24, 8), 0xe9d3a0, 0, 0.62)), kiv = ag(kure(0.12, 10), MB({ color: 0xffd23f }), 0, 0.78, 0, false); for (const q of [-1, 1]) bom.add(ag(kure(0.09, 10), 0xffffff, q * 0.14, 0.08, 0.37), ag(kure(0.05, 8), 0x120e18, q * 0.14, 0.07, 0.44)); bom.add(kiv); s.add(bom);
  let dur = "say", tasi = 0, uc = null, fit = 8, pas = 0, ilk = true, oto = false, sev = -1, tik = 0, gt = 0; const sag = () => P.filter((p) => p.can > 0).length, sonraki = (i) => { let q = TUR.indexOf(i); do q = (q + 1) % n; while (P[TUR[q]].can <= 0); return TUR[q]; };
  const tab = () => k.tablo(-1, P.map((p) => p.can)), el = (i) => new T.Vector3(YER[i][0] * 0.72, 1.05, YER[i][1] * 0.72 + 0.15);
  function dagit(i) { dur = "say"; tasi = i; uc = null; pas = 0; fit = rast(5, 11); sev = -1; bom.visible = true; bom.position.copy(el(i)); P[i].ai = rast(0.3, 0.6); m.sonra(0.9, () => { if (dur === "say" && !k.bitti) { dur = "oyun"; ses(700, 0.1, "square", 0.06, 900); } }); }
  function basla() { P.forEach((p) => { p.can = k.cok && !secim.kisa ? 3 : 2; p.g.visible = true; p.kilit = 0; }); tab(); k.canlar(); dur = "bekle"; say(m, ui, ses, () => dagit(Math.floor(rast(n)))); bom.visible = false; }
  function vur(i) {
    const p = P[i]; if (dur !== "oyun" || !p || p.can <= 0 || p.kilit > 0) return; if (uc || tasi !== i) { p.kilit = 0.5; p.sal = 0.5; ses(170, 0.08, "square", 0.05); m.yazi(new T.Vector3(YER[i][0], 1.8, YER[i][1]), "Erken!", "#fff"); return; }
    const y = sonraki(i); pas++; uc = { a: i, b: y, t: 0, s: Math.max(0.24, 0.5 - pas * 0.012) }; P[y].ai = uc.s + rast(0.1, 0.42) - Math.min(0.1, k.S[0] * 0.03) + (Math.random() < 0.08 ? 0.5 : 0); ses(430 + Math.min(12, pas) * 25, 0.09, "triangle", 0.16, 760); titre(8); p.sal = 0.2; if (k.bot(i) === false && !k.cok) k.puanEkle(5);
  }
  function patla() {
    dur = "ara"; const i = tasi, p = P[i], v = bom.position.clone(); bom.visible = false; p.can--; tab(); m.patla(v, [0xff7a2a, 0xffd23f, 0x3a3048, 0xffffff], 46, 1.8); m.halka(v, 0xffb02e, 3); m.toz(v, 0x6a6280, 12, 1.6); m.sars(0.55); ses(90, 0.5, "sawtooth", 0.3, 35); hisirti(0.5, 0.6, 500); titre([90, 40, 60]);
    if (p.can <= 0) { m.sonra(0.5, () => { m.toz(new T.Vector3(YER[i][0], 0.3, YER[i][1]), 0xffffff, 12, 1.4); p.g.visible = false; }); }
    const kal = P.map((q, j) => (q.can > 0 ? j : -1)).filter((j) => j >= 0); if (kal.length === 1 || (!k.cok && P[0].can <= 0)) { const kz = kal.length === 1 ? kal[0] : kal[Math.floor(rast(kal.length))]; sev = kz; m.sonra(0.6, () => { m.konfeti(new T.Vector3(YER[kz][0], 1.4, YER[kz][1]), 80, 1.3); if (k.cok) { E.basari(); k.son(kz, P.map((q) => q.can)); } else k.elSonu(kz, basla, pas * 2); }); return; }
    ui.mesaj(k.cok ? `Bum! ${k.ad(i)}` : i ? "Bum!" : "Elinde patladı!"); m.sonra(1.5, () => dagit(p.can > 0 ? i : sonraki(i)));
  }
  function dun(dt) { gt += dt * (dur === "oyun" ? 1 + Math.max(0, 6 - fit) * 0.6 : 1); const b = 1 + Math.sin(gt * 9) * 0.05 + (dur === "oyun" ? Math.max(0, 3 - fit) * 0.05 : 0); bom.scale.setScalar(b); govM.color.set(dur === "oyun" && fit < 3 && Math.sin(gt * 14) > 0 ? 0xd8342a : 0x2a2438); kiv.scale.setScalar(0.8 + Math.abs(Math.sin(m.z * 21)) * 0.8); P.forEach((p, i) => { p.kilit -= dt; p.sal -= dt; p.h.kirp(dt); const b2 = dur === "oyun" && tasi === i; if (sev === i) p.h.sevin(m.z); else p.h.bekle(m.z * (b2 ? 3 : 1)); p.h.g.rotation.z = p.sal > 0 ? Math.sin(m.z * 34) * 0.12 : 0; const e = b2 ? 1.18 : 1; p.d.scale.set(ara(p.d.scale.x, e, yak(12, dt)), 1, ara(p.d.scale.z, e, yak(12, dt))); }); }
  P.forEach((p, i) => bom.position.copy(el(0)));
  return { d: () => ({ bitti: k.bitti, skor: k.skor, dur, S: P.map((p) => p.can), tasi, uc: !!uc, fit, kilit: P.map((p) => p.kilit > 0) }), vur, oto: () => (oto = true), bosta: dun,
    adim(dt) {
      if (ilk) { ilk = false; k.bolge(); basla(); } dun(dt); if (dur !== "oyun") return; fit -= dt; tik -= dt; if (tik <= 0) { tik = kis(fit * 0.09, 0.09, 0.6); ses(1100, 0.025, "square", 0.045); }
      if (uc) { uc.t += dt / uc.s; const q = Math.min(1, uc.t), a = el(uc.a), b = el(uc.b); bom.position.lerpVectors(a, b, q); bom.position.y += Math.sin(q * 3.1416) * 1.3; bom.rotation.x += dt * 9; if (q >= 1) { tasi = uc.b; uc = null; bom.rotation.x = 0; ses(300, 0.05, "sine", 0.12); } }
      P.forEach((p, i) => { if (!(k.bot(i) || (oto && !k.cok && i === 0)) || p.can <= 0) return; p.ai -= dt; if (tasi === i && !uc && p.ai <= 0 && p.kilit <= 0) vur(i); }); if (dur === "oyun" && fit <= 0 && !uc) patla();
    },
    bas(p) { vur(k.kim(p)); }, tus(q, i = 0) { if (q === "Space" || i) vur(i); } };
}
