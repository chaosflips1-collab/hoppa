/* Bulut Zıpla: buluttan buluta yukarı */
import { T, EGRI, ara, kis, rast, yak } from "../motor.js";
import { M, R, ag, kure, silindir, kutu, grup, bulut, yildizGeo, tekle } from "../kit.js";
import { zemin, susle, kahraman } from "../ortak.js";
import { ses, E, titre, tirman, hisirti } from "../ses.js";

const GOK = [["#8fdcff", "#fff0c4"], ["#7fb4ff", "#ffd3e6"], ["#ff9d7a", "#ffe0a8"], ["#6a5be0", "#ff9ec4"], ["#141b46", "#5a57c4"]];
export default function (m, ui, secim) {
  const s = m.sahne; m.gok(...GOK[0]); m.gunesYon.set(-3, 11, 9); m.golge(8); m.kamera([0, 1, 18], [0, 0.6, 0], 40, 3.6); const yer = zemin(s, 0x69aa4c, -4.4); const sg = grup(); susle(sg, [[-3.4, -4.4, -3, 0, 1.6], [3.3, -4.4, -4, 1, 1.8], [-2, -4.4, 0.6, 4, 1.4], [2.4, -4.4, 0.4, 3, 1.2]]); s.add(sg);
  const h = kahraman(s, secim, "kurbaga", 0, -4.4, 0, 0.62), tip = { n: () => { const b = bulut(0.72); b.castShadow = true; b.scale.z = 0.5; return b; }, k: () => tekle(grup(ag(kutu(1.7, 0.22, 0.8, 0.1), 0x4cc3a5), ag(kutu(1.3, 0.06, 0.82, 0.02), 0xffffff, 0, 0.08)), 0.4), c: () => tekle(grup(ag(kutu(0.8, 0.2, 0.7, 0.08), 0xc98a4b, -0.42, 0, 0), ag(kutu(0.8, 0.2, 0.7, 0.08), 0xb9743f, 0.42, 0, 0)), 0.7), y: () => { const c = ag(kure(0.6, 18), 0xff5d73, 0, 0.28); c.scale.y = 0.6; return tekle(grup(ag(silindir(0.2, 0.26, 0.4, 12), 0xfff3dc), c, ag(kure(0.09, 8), 0xffffff, 0.2, 0.55, 0.3), ag(kure(0.09, 8), 0xffffff, -0.25, 0.52, 0.28)), 0.4); } }, yG = yildizGeo(0.26, 0.55, 0.1), yM = M(0xffd23f, { roughness: 0.25, emissive: 0xffa000, emissiveIntensity: 0.3 });
  const P = [], Y = []; let x = 0, y = -4.4, vy = 0, hx = 0, ty = -3.4, kam = 0, enY = 0, skor = 0, yp = 0, bitti = false, bol = 0, ez = 0;
  function ekle() { const z = kis(ty / 160), r = Math.random(), t = ty < 6 ? "n" : r < 0.1 ? "y" : r < 0.14 + z * 0.32 ? "k" : r < 0.2 + z * 0.55 ? "c" : "n", g = tip[t](); const px = rast(-2.6, 2.6); g.position.set(px, ty, 0); s.add(g); P.push({ g, t, x: px, y: ty, f: rast(6) }); if (Math.random() < 0.22 && ty > 3) { const q = ag(yG, yM, kis(px + rast(-1, 1), -2.8, 2.8), ty + 1.5, 0); s.add(q); Y.push(q); } ty += rast(1.1, 1.7) + z * 1.05; }
  while (ty < 14) ekle();
  const vit = bulut(1); vit.position.set(0, 1.1, 0); vit.scale.z *= 0.5; vit.visible = false; s.add(vit);
  const zip = (v) => { vy = v; ez = 0.16; };
  const dunya = (dt) => { h.kirp(dt); for (const q of Y) q.rotation.y += dt * 3; for (const p of P) if (p.t === "k") { p.x = Math.sin(m.z * 1.1 + p.f) * 2.5; p.g.position.x = p.x; } };
  return {
    d: () => ({ bitti, skor, x, y, vy, P: P.map((p) => ({ x: p.x, y: p.y, t: p.t })) }), hedef(a) { hx = a; },
    bosta(dt) { dunya(dt); h.g.position.y = 1.4 + Math.abs(Math.sin(m.z * 4)) * 1.3; vit.visible = true; h.g.rotation.y = Math.sin(m.z) * 0.4; },
    adim(dt) {
      vit.visible = false; dunya(dt); if (bitti) return; if (m.tuslar.has("sol")) hx = Math.max(-3.2, hx - 7 * dt); if (m.tuslar.has("sag")) hx = Math.min(3.2, hx + 7 * dt); const ox = x; x = ara(x, kis(hx, -3.2, 3.2), yak(14, dt)); const y0 = y; vy -= 23 * dt; y += vy * dt;
      if (vy < 0) { if (enY < 2 && y < -4.4) { y = -4.4; zip(12.4); ses(400, 0.1, "sine", 0.16, 700); } for (const p of P) { if (p.git || y0 < p.y + 0.1 || y > p.y + 0.3 || Math.abs(p.x - x) > 1.02) continue; y = p.y + 0.3; const q = new T.Vector3(x, p.y + 0.2, 0.4); if (p.t === "y") { zip(20); E.zip(); m.halka(q, 0xffffff, 1.4); titre(20); ui.mesaj("Hoppa!"); m.gecis(0.3, (k) => p.g.scale.set(1 + Math.sin(k * 3.14) * 0.25, 1 - Math.sin(k * 3.14) * 0.4, 1)); } else { zip(12.4); ses(rast(380, 430), 0.1, "sine", 0.16, 700); m.toz(q, 0xffffff, 5, 0.7); titre(5); const g = p.g, b = g.scale.y, y1 = p.y; if (p.t === "c") { p.git = true; hisirti(0.15, 0.25, 700); m.gecis(0.6, (k) => { g.position.y = y1 - k * k * 7; g.rotation.z = k * 1.5; }, EGRI.duz, () => (g.visible = false)); } else m.gecis(0.25, (k) => (g.position.y = y1 - Math.sin(k * 3.14) * 0.2)); } break; } }
      for (let i = Y.length - 1; i >= 0; i--) { const q = Y[i]; if (Math.hypot(q.position.x - x, q.position.y - y - 0.5) < 0.85) { yp += 25; m.patla(q.position, 0xffd23f, 8, 0.7); m.yazi(q.position, "+25", "#ffe14d"); E.altin(); s.remove(q); Y.splice(i, 1); } else if (q.position.y < kam - 9) { s.remove(q); Y.splice(i, 1); } }
      enY = Math.max(enY, y + 4.4); skor = Math.round(enY * 5) + yp; ui.skor(skor); ui.bilgi(Math.round(enY) + " metre"); const b = Math.floor(enY / 45); if (b > bol) { bol = b; m.gok(...GOK[b % 5]); ui.mesaj(b * 45 + " metre!"); m.konfeti(new T.Vector3(x, y + 1, 1), 40); E.basari(); }
      h.g.position.set(x, y, 0); h.g.rotation.y = kis((x - ox) / dt * 0.12, -0.9, 0.9); h.g.rotation.z = -h.g.rotation.y * 0.25; ez -= dt; if (ez > 0) h.ez(0.25); else { h.gv.scale.set(0.95, 1.08, 0.95); } h.kol.forEach((k) => (k.k.rotation.z = k.s * (vy > 0 ? 0.4 : 2.2)));
      kam = Math.max(kam, ara(kam, y - 0.6, yak(7, dt))); m.kamPos.y = 1 + kam; m.kamBak.y = 0.6 + kam; m.gunesYer(0, kam, 0); while (ty < kam + 11) ekle(); while (P.length && P[0].y < kam - 9) s.remove(P.shift().g);
      if (y < kam - 7.6) { bitti = true; E.uzgun(); titre([50, 40, 80]); m.sonra(0.7, () => ui.bitti(skor, `${Math.round(enY)} metre tırmandın`)); }
    },
    bas(p) { hx = m.isin(p, "z", 0).x; }, surukle(p) { hx = m.isin(p, "z", 0).x; }
  };
}
