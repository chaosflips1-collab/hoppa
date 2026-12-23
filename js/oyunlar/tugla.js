/* Tuğla Kır: raketi sürükle, topla duvarı erit */
import { T, EGRI, kis, rast, sec, ara, yak } from "../motor.js";
import { M, MB, R, ag, kutu, kure, silindir, grup, kalpGeo, dokuYap } from "../kit.js";
import { kahraman, levha } from "../ortak.js";
import { ses, E, titre, tirman, hisirti } from "../ses.js";

const RENK = [0xff5d73, 0xff9a3d, 0xffd12e, 0x4cc35a, 0x37a8f0, 0x9a62e8, 0xff7ac0], W = 3.5, UST = 5.4, RY = -4.5;
const DES = [["1111111", "2222222", "3333333", "4444444"], ["1.1.1.1", ".2.2.2.", "3.3.3.3", ".4.4.4.", "5.5.5.5"], ["..111..", ".12221.", "1233321", ".12221.", "..111.."], ["66.6.66", "6666666", "6666666", ".66666.", "..666..", "...6..."], ["9999999", "5555555", "5.....5", "5.777.5", "5555555"], ["1234567", "2345671", "3456712", "4567123", "5671234"], ["9.9.9.9", "7777777", ".9.9.9.", "3333333", "9.9.9.9"], ["7.....7", "57...75", "9577759", "..575..", ".95559."]];
export default function (m, ui, secim) {
  const s = m.sahne; m.gok("#3d2f8f", "#a45ad6"); m.gunesYon.set(-4, 8, 12); m.golge(8); m.kamera([0, -1.6, 18.5], [0, 0.2, 0], 40, 3.95);
  const ark = ag(new T.PlaneGeometry(50, 34), M(0x5a3fb8, { roughness: 0.95 }), 0, 0, -1); ark.castShadow = false; s.add(ark); const nk = M(0x6b4fd0, { roughness: 0.95 }); for (let i = 0; i < 40; i++) { const q = ag(new T.CircleGeometry(rast(0.1, 0.5), 20), nk, rast(-6, 6), rast(-9, 9), -0.98, false); q.receiveShadow = true; s.add(q); }
  const ker = M(0xffffff, { roughness: 0.3 }); for (const x of [-1, 1]) s.add(ag(kutu(0.3, 12.4, 0.8, 0.12), ker, x * (W + 0.15), -0.6, 0)); s.add(ag(kutu(W * 2 + 0.6, 0.3, 0.8, 0.12), ker, 0, UST + 0.15, 0));
  const rk = grup(), rg = ag(kutu(1.8, 0.36, 0.7, 0.17), 0xffd12e); for (const x of [-0.72, 0.72]) rg.add(ag(kutu(0.32, 0.39, 0.74, 0.17), 0xff4d63, x, 0, 0)); const h = kahraman(rk, secim, "kedi", 0, -1.1, 0.25, 0.62); rk.add(rg); s.add(rk);
  const tG = kutu(0.92, 0.42, 0.55, 0.12), topG = kure(0.19, 18), topM = M(0xffffff, { roughness: 0.15, emissive: 0xffffff, emissiveIntensity: 0.25 }), mt = RENK.map((c) => M(c, { roughness: 0.25 })), tas = M(0xb9c2d6, { roughness: 0.2, metalness: 0.5 });
  let B = [], Tp = [], G = [], rx = 0, hx = 0, gen = 1, genT = 0, can = 3, skor = 0, bol = 0, bitti = false, seri = 0, bekle = true, alev = 0;
  function kur(n) { bol = n; B.forEach((b) => s.remove(b.g)); B = []; DES[n % DES.length].forEach((r, i) => [...r].forEach((c, j) => { if (c === ".") return; const t = c === "9", g = ag(tG, t ? tas : mt[c - 1]); g.position.set((j - 3) * 0.98, UST - 1.1 - i * 0.5, 0); s.add(g); const b = { g, x: g.position.x, y: g.position.y, can: t ? 2 : 1, c: t ? 0xb9c2d6 : RENK[c - 1] }; B.push(b); m.gecis(0.3 + (i + j) * 0.03, (k) => g.scale.setScalar(k + 0.001), EGRI.geri); })); ui.bilgi(`Bölüm ${n + 1}`); }
  function top(x, y, vx, vy) { const g = ag(topG, topM, x, y, 0); s.add(g); const o = { g, x, y, vx, vy }; Tp.push(o); return o; }
  function hazirla() { Tp.forEach((t) => s.remove(t.g)); Tp = []; top(rx, RY + 0.4, 0, 0); bekle = true; seri = 0; }
  const hiz = () => 8.4 + Math.min(3.2, bol * 0.35), firlat = () => { if (!bekle || bitti) return; bekle = false; const a = rast(-0.5, 0.5), v = hiz(); Tp[0].vx = Math.sin(a) * v; Tp[0].vy = Math.cos(a) * v; E.zip(); };
  const TUR = [["genis", 0x4cc35a, "↔"], ["uc", 0x37a8f0, "3"], ["alev", 0xff7a2e, "★"], ["can", 0xff4d6d, "♥"]];
  function kir(b) { b.can--; const p = b.g.position; if (b.can > 0) { b.g.material = mt[4]; b.c = RENK[4]; ses(700, 0.06, "square", 0.05, 500); return; } b.yok = true; s.remove(b.g); seri++; const pu = 10 + Math.min(9, Math.floor(seri / 4)) * 5; skor += pu; ui.skor(skor); m.patla(p, b.c, 8, 0.9); tirman(seri % 11, 0.13); titre(7); if (seri % 8 === 0) m.yazi(p, "Seri " + seri, "#ffe14d", true); if (Math.random() < 0.13) { const t = Math.random() < 0.12 && can < 3 ? TUR[3] : TUR[Math.floor(rast(3))], g = grup(ag(kure(0.34, 18), t[1]), (() => { const l = levha(t[2], 0.5, "#fff", 170); l.position.z = 0.35; return l; })()); g.position.copy(p); s.add(g); G.push({ g, t: t[0] }); } }
  function al(t) { E.altin(); titre(20); const p = new T.Vector3(rx, RY + 0.5, 0.5); m.konfeti(p, 14, 0.6); if (t === "genis") { gen = 1.55; genT = 12; ui.mesaj("Geniş raket!"); } if (t === "alev") { alev = 5; ui.mesaj("Alev topu!"); } if (t === "can") { can = Math.min(3, can + 1); ui.can(can, 3); } if (t === "uc") { ui.mesaj("Üç top!"); for (const a of [-0.5, 0.5]) { const o = Tp[0]; top(o.x, o.y, o.vx * Math.cos(a) - o.vy * Math.sin(a), o.vx * Math.sin(a) + o.vy * Math.cos(a)); } } }
  function adimT(t, dt) {
    t.x += t.vx * dt; t.y += t.vy * dt; if (t.x < -W + 0.19) { t.x = -W + 0.19; t.vx = Math.abs(t.vx); ses(300, 0.04, "sine", 0.1); } if (t.x > W - 0.19) { t.x = W - 0.19; t.vx = -Math.abs(t.vx); ses(300, 0.04, "sine", 0.1); } if (t.y > UST - 0.19) { t.y = UST - 0.19; t.vy = -Math.abs(t.vy); ses(300, 0.04, "sine", 0.1); }
    const g = 0.9 * gen; if (t.vy < 0 && t.y < RY + 0.38 && t.y > RY - 0.25 && Math.abs(t.x - rx) < g + 0.15) { const a = kis((t.x - rx) / g, -1, 1) * 1.05, v = hiz(); t.vx = Math.sin(a) * v; t.vy = Math.cos(a) * v; t.y = RY + 0.38; seri = 0; ses(420, 0.08, "triangle", 0.18, 620); titre(8); m.gecis(0.16, (k) => (rg.position.y = -Math.sin(k * 3.14) * 0.12)); h.ez(0.25); }
    for (const b of B) { if (b.yok) continue; const px = kis(t.x, b.x - 0.46, b.x + 0.46), py = kis(t.y, b.y - 0.21, b.y + 0.21), dx = t.x - px, dy = t.y - py; if (dx * dx + dy * dy > 0.0361) continue; kir(b); if (alev > 0) continue; if (Math.abs(dx) > Math.abs(dy)) t.vx = Math.sign(dx) * Math.abs(t.vx); else t.vy = (Math.sign(dy) || -Math.sign(t.vy)) * Math.abs(t.vy); break; }
    if (Math.abs(t.vy) < 1.6) t.vy = (Math.sign(t.vy) || 1) * 1.6;
  }
  kur(2); hazirla(); let ilk = true;
  ui.can(3, 3); return {
    d: () => ({ bitti, skor, bekle, rx, bol, T: Tp.map((t) => ({ x: t.x, y: t.y, vy: t.vy })) }), hedef(x) { hx = x; }, firlat,
    bosta(dt) { h.kirp(dt); h.bekle(m.z); hx = Math.sin(m.z) * 1.6; rx = ara(rx, hx, yak(9, dt)); rk.position.set(rx, RY, 0); Tp[0].g.position.set(rx, RY + 0.4, 0); },
    adim(dt) {
      if (ilk) { ilk = false; kur(0); } if (m.tuslar.has("sol")) hx -= dt * 9; if (m.tuslar.has("sag")) hx += dt * 9; const g = 0.9 * gen; hx = kis(hx, -W + g, W - g); rx = ara(rx, hx, yak(30, dt)); rk.position.set(rx, RY, 0); rk.rotation.z = kis((rx - hx) * 0.12, -0.2, 0.2); rg.scale.x = ara(rg.scale.x, gen, yak(12, dt)); h.kirp(dt); h.bekle(m.z); const t0 = Tp[0]; if (t0) h.bak(kis((t0.x - rx) * 0.4, -1, 1), 1); if (bitti) return;
      genT -= dt; if (genT < 0) gen = 1; alev -= dt; topM.emissive.set(alev > 0 ? 0xff5500 : 0xffffff); topM.color.set(alev > 0 ? 0xffb02e : 0xffffff);
      if (bekle) { Tp[0].x = rx; Tp[0].y = RY + 0.4; } else for (let k = 0; k < 4; k++) for (const t of Tp) adimT(t, dt / 4); for (const t of Tp) { t.g.position.set(t.x, t.y, 0); if (alev > 0) m._at(m.pToz, { x: t.x, y: t.y, z: 0, vx: 0, vy: 0, vz: 0, r: 0, dr: 0, t: 0.25, g: 0, s: 1, sr: 1, c: 0xff8a1f }); }
      for (let i = Tp.length - 1; i >= 0; i--) if (Tp[i].y < -7.4) { s.remove(Tp[i].g); Tp.splice(i, 1); } for (let i = G.length - 1; i >= 0; i--) { const q = G[i]; q.g.position.y -= 3.2 * dt; q.g.rotation.y = Math.sin(m.z * 4) * 0.4; if (Math.abs(q.g.position.y - RY) < 0.5 && Math.abs(q.g.position.x - rx) < g + 0.3) { al(q.t); s.remove(q.g); G.splice(i, 1); } else if (q.g.position.y < -8) { s.remove(q.g); G.splice(i, 1); } } B = B.filter((b) => !b.yok);
      if (!Tp.length) { can--; ui.can(can, 3); E.uzgun(); titre([50, 30, 70]); m.sars(0.2); if (can <= 0) { bitti = true; return m.sonra(0.9, () => ui.bitti(skor, `${bol + 1}. bölüme ulaştın`)); } hazirla(); }
      if (!B.length) { skor += 100; ui.skor(skor); E.basari(); m.konfeti(new T.Vector3(0, 1, 1), 90, 1.3); ui.mesaj("Duvar bitti! +100"); G.forEach((q) => s.remove(q.g)); G = []; hazirla(); kur(bol + 1); }
    },
    bas(p) { hx = m.isin(p, "z", 0).x; }, surukle(p) { hx = m.isin(p, "z", 0).x; }, birak() { firlat(); }, tus(k) { if (k === "Space") firlat(); }
  };
}
