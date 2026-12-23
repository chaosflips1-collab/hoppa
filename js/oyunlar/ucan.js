/* Kanat Çırp: dokun, kanat çırp, sütunların arasından geç */
import { T, EGRI, kis, rast, sec } from "../motor.js";
import { M, R, ag, kure, silindir, grup, bulut, yildizGeo, tekle } from "../kit.js";
import { zemin, susle, kahraman } from "../ortak.js";
import { ses, E, titre, tirman, hisirti } from "../ses.js";

export default function (m, ui, secim) {
  const s = m.sahne; m.gok("#5cc4f5", "#ffe9b5"); m.gunesYon.set(-4, 10, 9); m.golge(9); m.kamera([0, 0.6, 19], [0, 0.2, 0], 40, 3.7);
  zemin(s, 0x69aa4c, -6.2); const suslu = grup(); s.add(suslu); const sl = []; for (let i = 0; i < 12; i++) { const g = grup(); susle(g, [[0, -6.2, rast(-9, -4), i % 6, rast(1.2, 2)]]); g.position.x = -11 + i * 2.2; suslu.add(g); sl.push(g); }
  const bl = Array.from({ length: 6 }, (_, i) => { const b = bulut(rast(0.9, 1.8)); b.position.set(-9 + i * 3.6, rast(1, 7), rast(-12, -6)); s.add(b); return b; });
  const h = kahraman(s, secim, "tavuk", -1.4, 0, 0, 0.72, 1.05), PAL = [0xff6f91, 0xffb52e, 0x4cc3a5, 0x6f8bff, 0xb67af0];
  const sutG = silindir(0.62, 0.62, 12, 26), basG = silindir(0.82, 0.82, 0.5, 26), yG = yildizGeo(0.28, 0.55, 0.12), yM = M(0xffd23f, { roughness: 0.25, emissive: 0xffa000, emissiveIntensity: 0.3 });
  const L = []; let y = 0.5, vy = 0, skor = 0, n = 0, bitti = false, son = 0, cirp = 0, seri = 0;
  function ekle(x) { const z = kis(n++ / 40), a = 3.5 - z * 0.75, o = rast(-2.6, 3.1), c = PAL[Math.floor(n / 5) % 5], g = grup(); const d = (yy, k) => { g.add(ag(sutG, c, 0, yy + k * 6, 0), ag(basG, 0xffffff, 0, yy + k * 0.25, 0)); }; d(o + a / 2, 1); d(o - a / 2, -1); const yl = Math.random() < 0.5 ? ag(yG, yM, 0, o + rast(-0.5, 0.5), 0) : null; if (yl) g.add(yl); g.position.x = x; s.add(g); L.push({ g, o, a, yl, h: n > 14 && Math.random() < 0.3 ? rast(0.5, 1) : 0, gec: false }); son = x; }
  for (let i = 0; i < 3; i++) ekle(2 + i * 4.4);
  const cirpin = () => { if (bitti) return; vy = 7.8; cirp = 0.28; ses(rast(420, 470), 0.1, "sine", 0.15, 760); titre(6); };
  const dunya = (dt, v) => { for (const b of bl) { b.position.x -= dt * v * 0.12; if (b.position.x < -11) b.position.x += 22; } for (const g of sl) { g.position.x -= dt * v * 0.75; if (g.position.x < -13) g.position.x += 26.4; } h.kirp(dt); cirp -= dt; if (cirp > 0) h.kanatlan(m.z, 1.3); else h.kol.forEach((k) => (k.k.rotation.z = k.s * 1.1)); };
  function bit() { bitti = true; vy = 6; E.carp(); titre([70, 40, 90]); m.sars(0.35); m.patla(h.g.position, [0xffffff, h.renk], 24, 1.2); m.sonra(1.3, () => ui.bitti(skor, `${L.gecen || 0} sütun geçtin`)); }
  return {
    d: () => { const k = L.find((q) => q.g.position.x > -2.3); return { bitti, skor, y, vy, hy: k ? k.o + k.g.position.y : 0 }; }, bas: cirpin, tus(k) { if (k === "Space" || k === "ArrowUp") cirpin(); },
    bosta(dt) { dunya(dt, 2); y = 0.5 + Math.sin(m.z * 3) * 0.35; h.g.position.y = y - 0.6; if (Math.sin(m.z * 3) > 0) cirp = 0.05; },
    adim(dt) {
      const v = bitti ? 0 : 3.6 + Math.min(1.7, n * 0.03); dunya(dt, v); vy -= 24 * dt; y += vy * dt; if (bitti) { if (y > -5.6) h.g.rotation.z -= dt * 7; else y = -5.6; h.g.position.y = y - 0.6; return; }
      h.g.position.y = y - 0.6; h.g.rotation.z = kis(vy * 0.06, -0.9, 0.4); if (y > 7) { y = 7; vy = 0; }
      for (const k of L) { k.g.position.x -= v * dt; if (k.h) k.g.position.y = Math.sin(m.z * 1.6 + k.o) * k.h; const x = k.g.position.x, o = k.o + k.g.position.y; if (k.yl) { k.yl.rotation.y += dt * 3; if (Math.abs(x + 1.4) < 0.75 && Math.abs(k.yl.position.y + k.g.position.y - y) < 0.95) { const p = new T.Vector3(x, y, 0.6); m.patla(p, 0xffd23f, 8, 0.7); m.yazi(p, "+5", "#ffe14d"); skor += 5; ui.skor(skor); E.altin(); k.g.remove(k.yl); k.yl = null; } }
        if (Math.abs(x + 1.4) < 1.18 && Math.abs(y - o) > k.a / 2 - 0.43) return bit(); if (!k.gec && x < -1.9) { k.gec = true; L.gecen = (L.gecen || 0) + 1; skor += 10; ui.skor(skor); ui.bilgi(L.gecen + " sütun"); tirman(L.gecen % 8, 0.13); if (L.gecen % 10 === 0) { m.konfeti(new T.Vector3(0, 0, 1), 40); ui.mesaj(L.gecen + " sütun!"); } } }
      if (L[0].g.position.x < -8) { s.remove(L[0].g); const g = L.gecen; L.shift(); L.gecen = g; } const e = L[L.length - 1].g.position.x; if (e < 8) ekle(e + 4.5); if (y < -5.6) bit();
    }
  };
}
