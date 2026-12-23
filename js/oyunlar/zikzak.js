/* Zikzak: dokun, yön değiştir, yoldan düşme */
import { T, EGRI, ara, kis, rast, yak } from "../motor.js";
import { M, R, ag, kutu, kure, silindir, grup } from "../kit.js";
import { kahraman } from "../ortak.js";
import { ses, E, titre, tirman } from "../ses.js";

const PAL = [["#ffd3a8", "#ff9fb0", 0x5a6bf0], ["#a8e8e0", "#6fb8f0", 0xff7a8f], ["#d8c0ff", "#8f7df0", 0xffb52e], ["#ffe6a0", "#ffa86b", 0x2fb39a], ["#2b2f6a", "#7a4fae", 0xff8fc0]];
export default function (m, ui, secim) {
  const s = m.sahne; m.gok(PAL[0][0], PAL[0][1]); m.gunesYon.set(-7, 12, 2); m.golge(11); m.kamera([9.5, 12, 9.5], [0, 0, 0], 40, 4.2); const D = 1.5, bG = new T.BoxGeometry(D, 7, D), eG = new T.OctahedronGeometry(0.24, 0), eM = M(0xff4fa0, { roughness: 0.15, emissive: 0xff2f8f, emissiveIntensity: 0.35, flatShading: true }); let bM = M(PAL[0][2], { roughness: 0.55 });
  const top = kahraman(s, secim, "tavsan", 0, 0, 0, 0.42), L = []; let x = 0, z = 0, yo = 0, gx = 0, gz = 0, skor = 0, el = 0, bitti = false, v = 4.3, vy = 0, y = 0, ilk = true, kx = 0, kz = 0, bol = 0, donus = 0, no = 0, yk = 0, yn = 0;
  function ekle(a, b, d) { const g = ag(bG, bM, a * D, -3.5, b * D); s.add(g); const q = { g, a, b, no: no++ }; if (d && Math.random() < 0.2) { q.e = ag(eG, eM, a * D, 0.5, b * D); s.add(q.e); } L.push(q); m.gecis(0.3, (k) => (g.position.y = -3.5 - (1 - k) * 2), EGRI.cikis); return q; }
  function uzat() { if (yk <= 0) { yn = 1 - yn; yk = 1 + Math.floor(rast(4)); } if (yn && gx - gz >= 3) { yn = 0; yk = 1 + Math.floor(rast(3)); } else if (!yn && gz - gx >= 3) { yn = 1; yk = 1 + Math.floor(rast(3)); } yk--; if (yn) gz--; else gx--; ekle(gx, gz, true); }
  // yn=0: -x yönü, yn=1: -z yönü
  function kur() { L.splice(0).forEach((q) => { s.remove(q.g); if (q.e) s.remove(q.e); }); no = 0; gx = gz = 0; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) ekle(a, b); gx = -1; gz = 0; yn = 0; yk = 1; for (let i = 0; i < 16; i++) uzat(); x = z = 0; yo = 0; }
  const var2 = () => L.some((q) => !q.dus && Math.abs(x - q.a * D) < D / 2 + 0.12 && Math.abs(z - q.b * D) < D / 2 + 0.12);
  function dok() { if (bitti) return; yo = 1 - yo; donus++; skor++; ui.skor(skor); ses(yo ? 520 : 440, 0.06, "triangle", 0.14, 620); titre(5); }
  function ciz(dt) { top.g.position.set(x, y + 0.02, z); const f = yo ? Math.PI : -Math.PI / 2, q = Math.atan2(Math.sin(f - top.g.rotation.y), Math.cos(f - top.g.rotation.y)); top.g.rotation.y += q * yak(22, dt); top.kirp(dt); if (!bitti) top.yuru(m.z * 1.8); const o = (x + z) / 2; kx = ara(kx, o, yak(4, dt)); m.kamPos.set(9.5 + kx, 12, 9.5 + kx); m.kamBak.set(kx, 0, kx); m.gunesYer(kx, 0, kx); for (const q of L) if (q.e) { q.e.rotation.y += dt * 3; q.e.position.y = 0.55 + Math.sin(m.z * 4 + q.no) * 0.08; } }
  kur();
  return { d: () => { const ile = (n) => { const a = x - (yo ? 0 : n), b = z - (yo ? n : 0); return L.some((q) => !q.dus && Math.abs(a - q.a * D) < D / 2 && Math.abs(b - q.b * D) < D / 2); }; return { bitti, skor, x, z, yo, on: ile(0.75), hiz: v }; }, dok, bosta(dt) { ciz(dt); },
    adim(dt) { if (ilk) { ilk = false; kur(); } if (bitti) { vy -= 26 * dt; y += vy * dt; if (yo) z -= v * dt * 0.6; else x -= v * dt * 0.6; top.g.rotation.x += dt * 6; top.g.position.set(x, y, z); return; } v = 4.3 + Math.min(2.6, donus * 0.022); if (yo) z -= v * dt; else x -= v * dt; ciz(dt); for (const q of L) { if (q.e && Math.hypot(q.e.position.x - x, q.e.position.z - z) < 0.7) { skor += 5; el++; ui.skor(skor); m.patla(q.e.position, 0xff4fa0, 10, 0.8); m.yazi(q.e.position, "+5", "#ff8fc8"); E.altin(); titre(12); s.remove(q.e); q.e = null; } if (!q.dus && (q.a * D - x) + (q.b * D - z) > 3.4) { q.dus = 0.001; } if (q.dus) { q.dus += dt; q.g.position.y -= q.dus * 22 * dt; if (q.e) q.e.visible = false; } } while (L.length && L[0].dus > 1.2) { const q = L.shift(); s.remove(q.g); if (q.e) s.remove(q.e); } while (-(gx + gz) * D < -(x + z) + 17) uzat(); ui.bilgi(donus + " dönüş"); const b = Math.floor(donus / 25); if (b > bol) { bol = b; const p = PAL[b % 5]; m.gok(p[0], p[1]); bM.color.set(p[2]); ui.mesaj(b * 25 + " dönüş!"); E.basari(); m.konfeti(new T.Vector3(x, 1, z), 30); }
      if (!var2()) { bitti = true; vy = 1.5; E.uzgun(); titre([60, 30, 80]); m.sonra(1.1, () => ui.bitti(skor, `${donus} kez döndün`)); } },
    bas: dok, tus(k) { if (k === "Space") dok(); } };
}
