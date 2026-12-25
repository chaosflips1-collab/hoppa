/* Sayı Küpleri: kaydır, aynı sayıları birleştir, 2048'e ulaş */
import { T, EGRI, kis, rast, sec } from "../motor.js";
import { M, R, ag, kutu, grup, tekle } from "../kit.js";
import { zemin, susle, kahraman, etiket } from "../ortak.js";
import { ses, E, titre, tirman, hisirti } from "../ses.js";

const RENK = [0, 0xfff0d2, 0xffd9a0, 0xffb066, 0xff8a4d, 0xff6457, 0xff3f6c, 0xe04fc0, 0x9a5cf0, 0x5a7cf5, 0x2fa8e8, 0x22c3a6, 0x3fbf4e, 0xffc928], YON = { sol: [0, -1], sag: [0, 1], yukari: [-1, 0], asagi: [1, 0] };
export default function (m, ui, secim) {
  const s = m.sahne; m.gok("#ffb3a0", "#ffe9c9"); m.gunesYon.set(-5, 12, 5); m.golge(8); m.kamera([0, 13, 8.4], [0, 0, 0.5], 42, 3.15); zemin(s, 0xffc9a3, -0.6, 90, "nokta");
  const t0 = grup(ag(kutu(5.9, 0.6, 5.9, 0.28), 0x8c5a86, 0, -0.32)); for (let i = 0; i < 16; i++) t0.add(ag(kutu(1.26, 0.1, 1.26, 0.05, 1), 0xb583ad, (i % 4 - 1.5) * 1.38, 0, (Math.floor(i / 4) - 1.5) * 1.38)); s.add(tekle(t0, 0.7));
  const h = kahraman(s, secim, "tilki", 0, -0.6, 4.6, 0.95); h.g.rotation.x = -0.65; susle(s, [[-2.4, -0.6, 4.8, 4, 1.5], [2.4, -0.6, 4.7, 5, 1.5], [-3.2, -0.6, -4.6, 3, 1], [3.1, -0.6, -4.7, 3, 1.1], [0, -0.6, -4.9, 4, 1.4]]);
  const geo = kutu(1.24, 0.9, 1.24, 0.22), pg = new T.PlaneGeometry(1.05, 1.05), mt = RENK.map((c, i) => M(c, { roughness: 0.3, emissive: i > 10 ? c : 0, emissiveIntensity: i > 10 ? 0.25 : 0 }));
  let G = Array(16).fill(null), skor = 0, bitti = false, kilit = 0, en = 1, sevT = 0, bekle = null;
  const yer = (i) => [(i % 4 - 1.5) * 1.38, (Math.floor(i / 4) - 1.5) * 1.38];
  function kup(k, i) { const g = grup(ag(geo, mt[Math.min(13, k)], 0, 0.5, 0)), t = String(2 ** k), y = ag(pg, etiket(t, k < 3 ? "#7a4a5a" : "#ffffff", [0, 170, 140, 105, 82, 66][t.length]), 0, 0.96, 0, false); y.rotation.x = -Math.PI / 2; g.add(y); const [x, z] = yer(i); g.position.set(x, 0, z); s.add(g); return { k, g, i }; }
  function yeni(k = Math.random() < 0.9 ? 1 : 2) { const b = G.map((q, i) => (q ? -1 : i)).filter((i) => i >= 0); if (!b.length) return; const i = sec(b), q = (G[i] = kup(k, i)); m.gecis(0.2, (a) => q.g.scale.setScalar(a + 0.001), EGRI.geri); }
  function oyna(y) {
    if (bitti) return; if (kilit > 0) { bekle = y; return; } const [dr, dc] = YON[y], sira = [...Array(16).keys()]; if (dr > 0 || dc > 0) sira.reverse(); let oldu = false, pu = 0, bir = 0; const bi = new Set();
    for (const i of sira) { const q = G[i]; if (!q) continue; let r = Math.floor(i / 4), c = i % 4; while (true) { const a = r + dr, b = c + dc; if (a < 0 || b < 0 || a > 3 || b > 3) break; const o = G[a * 4 + b]; if (!o) { r = a; c = b; continue; } if (o.k === q.k && !bi.has(o)) { r = a; c = b; } break; } const j = r * 4 + c; if (j === i) continue; oldu = true; G[i] = null; const [x1, z1] = yer(j), x0 = q.g.position.x, z0 = q.g.position.z, o = G[j]; m.gecis(0.11, (k) => { q.g.position.x = x0 + (x1 - x0) * k; q.g.position.z = z0 + (z1 - z0) * k; }, EGRI.cikis);
      if (o) { const n = kup(o.k + 1, j); n.g.visible = false; G[j] = n; bi.add(n); pu += 2 ** n.k; bir++; m.sonra(0.1, () => { s.remove(q.g, o.g); n.g.visible = true; m.gecis(0.18, (k) => n.g.scale.setScalar(1 + Math.sin(k * 3.14) * 0.2)); m.patla(new T.Vector3(x1, 0.8, z1), RENK[Math.min(13, n.k)], 4 + n.k, 0.6); if (n.k > 4) m.yazi(new T.Vector3(x1, 1.2, z1), "+" + 2 ** n.k, "#fff", n.k > 6); }); if (n.k > en) { en = n.k; if (en > 5) m.sonra(0.12, () => { ui.mesaj(2 ** en + "!"); E.basari(); m.konfeti(new T.Vector3(x1, 1, z1), en * 9); sevT = 1.2; }); ui.bilgi("En büyük " + 2 ** en); } } else G[j] = q; }
    if (!oldu) { ses(190, 0.08, "square", 0.04); return; } kilit = 0.13; skor += pu; ui.skor(skor); bir ? tirman(Math.min(10, Math.log2(pu)), 0.17) : ses(330, 0.06, "triangle", 0.12, 260); titre(bir ? 14 : 5); m.sonra(0.12, () => { yeni(); if (!G.includes(null) && !G.some((q, i) => (i % 4 < 3 && G[i + 1].k === q.k) || (i < 12 && G[i + 4].k === q.k))) { bitti = true; ui.mesaj("Hamle kalmadı"); E.uzgun(); titre([50, 40, 70]); m.sonra(1.6, () => ui.bitti(skor, `En büyük küpün ${2 ** en}`)); } });
  }
  [1, 2, 3, 0, 7, 6, 5, 4, 8, 9, 10, 11, 0, 0, 1, 2].forEach((k, i) => { if (k) G[i] = kup(k, i); }); let ilk = true;
  const api = { d: () => ({ bitti, skor, kilit, G: G.map((q) => (q ? q.k : 0)) }), kaydir: (y) => oyna(y), bosta(dt) { h.kirp(dt); h.bekle(m.z); },
    adim(dt) { if (ilk) { ilk = false; G.forEach((q) => q && s.remove(q.g)); G.fill(null); yeni(1); yeni(1); } kilit -= dt; h.kirp(dt); sevT -= dt; if (sevT > 0) h.sevin(m.z); else h.bekle(m.z); if (kilit <= 0 && bekle) { const b = bekle; bekle = null; oyna(b); } } };
  return api;
}
