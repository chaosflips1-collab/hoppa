/* Pasta Kulesi: kayan katı tam üstüne oturt */
import { T, EGRI, ara, rast, yak } from "../motor.js";
import { M, R, ag, kutu, kure, silindir, grup, hayvan, bulut, tekle } from "../kit.js";
import { ses, E, titre, tirman, hisirti } from "../ses.js";

const H = 0.72, PAL = [[0xff8fb1, 0xffffff], [0x8a4b2a, 0xffe3c2], [0xfff0c9, 0xff6f91], [0x9fdcc4, 0xffffff], [0xc7a4f0, 0xfff3ff], [0xffc14d, 0xfff7e0], [0x6b3a24, 0xff9fbf], [0x8fd0ff, 0xffffff]], GOK = [["#ffb8d2", "#fff1d6"], ["#8fd8ff", "#fff3cf"], ["#ffb27d", "#ffe9c4"], ["#7c8df5", "#ffd0e4"], ["#3b2f7a", "#c86fb0"], ["#141b46", "#4d5fc4"]];
export default function (m, ui, secim) {
  const s = m.sahne; m.gok(...GOK[0]); m.gunesYon.set(6, 12, 3); m.golge(9); m.kamera([9, 8.6, 9], [0, 0, 0], 40, 3.9);
  const tab = grup(ag(silindir(3.3, 3.1, 0.24, 48), 0xffffff, 0, -0.12), ag(silindir(0.7, 1.1, 1.5, 28), 0xffffff, 0, -0.95), ag(silindir(1.7, 1.9, 0.24, 36), 0xffffff, 0, -1.7)); for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283; tab.add(ag(kure(0.16, 10), 0xff8fb1, Math.cos(a) * 3.25, -0.16, Math.sin(a) * 3.25)); } s.add(tekle(tab, 0.3));
  const masa = ag(silindir(14, 14, 0.5, 60), M(0xff9fb8, { roughness: 0.7 }), 0, -2.1, 0); s.add(masa);
  const bul = []; for (let i = 0; i < 12; i++) { const b = bulut(rast(1, 2)); b.position.set(rast(-14, 2), 7 + i * 5, rast(-14, 2) - 9); s.add(b); bul.push(b); }
  const h = hayvan(secim.karakter || "tavsan"); h.g.position.set(3.1, -1.85, 3.6); h.g.rotation.y = 0.7; h.g.scale.setScalar(1.15); s.add(h.g);
  const K = [], D = []; let el = null, yon = 0, t = 0, skor = 0, seri = 0, n = 0, bitti = false, kam = 0, enSeri = 0;
  function kat(w, d, no) { const [a, b] = PAL[Math.floor(no / 2) % PAL.length], g = grup(ag(kutu(w, H - 0.16, d, 0.12), a, 0, (H - 0.16) / 2)), k = ag(kutu(w + 0.05, 0.2, d + 0.05, 0.1), b, 0, H - 0.09); g.add(k); const ad = Math.floor((w + d) * 1.1); for (let i = 0; i < ad; i++) { const y = i % 2, q = ag(kure(0.09, 8), b, y ? w / 2 : rast(-w / 2 + 0.12, w / 2 - 0.12), H - 0.17 - rast(0.05, 0.16), y ? rast(-d / 2 + 0.12, d / 2 - 0.12) : d / 2); q.scale.set(1, rast(1.2, 2.2), 1); g.add(q); } return tekle(g, 0.4); }
  function ekle(x, z, w, d, no) { const g = kat(w, d, no); g.position.set(x, no * H, z); s.add(g); const o = { g, x, z, w, d, c: PAL[Math.floor(no / 2) % PAL.length] }; K.push(o); return o; }
  ekle(0, 0, 3.4, 3.4, 0);
  function yeni() { const u = K[K.length - 1]; n = K.length; yon = n % 2; const g = kat(u.w, u.d, n); s.add(g); el = { g, w: u.w, d: u.d, x: u.x, z: u.z }; t = n % 4 < 2 ? -1 : 1; el.b = t; el.f = 0; yer(); }
  function yer() { const p = Math.sin(el.f * (1.55 + Math.min(1.5, n * 0.028)) + (el.b < 0 ? -1.57 : 1.57)) * 4.6, u = K[K.length - 1]; if (yon) { el.x = u.x + p; el.z = u.z; } else { el.z = u.z + p; el.x = u.x; } el.g.position.set(el.x, n * H, el.z); }
  function dusur(x, z, w, d, sx, sz) { const g = kat(w, d, n); g.position.set(x, n * H, z); s.add(g); D.push({ g, vx: sx * 1.8, vz: sz * 1.8, vy: 0, rx: sz * 2, rz: -sx * 2 }); }
  function birak() {
    if (bitti || !el) return; const u = K[K.length - 1], e = yon ? "x" : "z", b = yon ? "w" : "d", f = el[e] - u[e], yn = Math.sign(f) || 1, k = u[b] - Math.abs(f); s.remove(el.g); el.g.geometry.dispose();
    if (k <= 0.06) { dusur(el.x, el.z, el.w, el.d, yon ? yn : 0, yon ? 0 : yn); el = null; bitti = true; E.uzgun(); titre([60, 40, 80]); return final(); }
    let y; if (Math.abs(f) < 0.13) { seri++; enSeri = Math.max(enSeri, seri); let w = u.w, d = u.d; if (seri >= 4) { if (yon) w = Math.min(3.4, w + 0.22); else d = Math.min(3.4, d + 0.22); } y = ekle(u.x, u.z, w, d, n); const pu = 10 + Math.min(10, seri) * 5; skor += pu; tirman(seri - 1, 0.18); titre(14); const p = new T.Vector3(y.x, n * H + 0.1, y.z); m.halka(p, 0xffffff, w * 0.95); m.yazi(p.clone().setY(n * H + 1), seri > 1 ? `Tam! ×${seri}` : "Tam!", "#ffe14d", seri > 2); if (seri >= 4) { m.konfeti(p, 16, 0.8); if (seri === 4) ui.mesaj("Kat genişliyor!"); } ui.seri(seri); }
    else { seri = 0; ui.seri(0); const c = u[e] + f / 2; y = yon ? ekle(c, u.z, k, u.d, n) : ekle(u.x, c, u.w, k, n); const ds = Math.abs(f), dc = c + yn * (k / 2 + ds / 2); yon ? dusur(dc, u.z, Math.max(0.05, ds), u.d, yn, 0) : dusur(u.x, dc, u.w, Math.max(0.05, ds), 0, yn); skor += 10; ses(230, 0.13, "triangle", 0.2, 130); hisirti(0.1, 0.18, 800); titre(8); }
    const g = y.g; m.gecis(0.25, (q) => { g.scale.y = 1 - Math.sin(q * Math.PI) * 0.18; g.scale.x = g.scale.z = 1 + Math.sin(q * Math.PI) * 0.03; }); ui.skor(skor); ui.bilgi(n + " kat"); if (n % 12 === 0) { m.gok(...GOK[(n / 12) % GOK.length]); ui.mesaj(n + " kat!"); m.konfeti(new T.Vector3(y.x, n * H + 1, y.z), 50); E.basari(); } yeni();
  }
  function final() {
    const u = K[K.length - 1], y = K.length * H, a0 = m.kamPos.clone(), b0 = m.kamBak.clone(), uz = Math.max(1, (y + 6) / 11.5); h.g.position.set(u.x, y + 9, u.z);
    m.sonra(0.5, () => { m.gecis(1.1, (k) => { m.kamPos.set(ara(a0.x, 9 * uz, k), ara(a0.y, y * 0.5 + 8 * uz, k), ara(a0.z, 9 * uz, k)); m.kamBak.set(0, ara(b0.y, y * 0.5 + 0.6, k), 0); }, EGRI.yumus); });
    m.sonra(0.6, () => m.gecis(0.7, (k) => { h.g.position.y = y + 9 * (1 - k); h.kanatlan(m.z); }, EGRI.giris, () => { E.basari(); m.konfeti(h.g.position, 70, 1.2); h.zafer = true; })); m.sonra(2.5, () => ui.bitti(skor, `${K.length - 1} katlı pasta`));
  }
  function dunya(dt) { h.kirp(dt); if (h.zafer) h.sevin(m.z); else if (!bitti) { h.bekle(m.z); h.bak(-0.5, 0.8); } for (let i = D.length - 1; i >= 0; i--) { const o = D[i]; o.vy -= 20 * dt; o.g.position.x += o.vx * dt; o.g.position.y += o.vy * dt; o.g.position.z += o.vz * dt; o.g.rotation.x += o.rx * dt; o.g.rotation.z += o.rz * dt; if (o.g.position.y < n * H - 16) { s.remove(o.g); o.g.geometry.dispose(); D.splice(i, 1); } } for (const b of bul) { b.position.x += dt * 0.3; if (b.position.x > 8) b.position.x = -18; } }
  const vit = []; for (let i = 1; i < 7; i++) { const b = 3.4 - i * 0.18; vit.push(ekle(rast(-0.05, 0.05), 0, b, b, i)); } const mum = grup(ag(kure(0.4, 20), 0xe63946, 0, 7 * H + 0.3), ag(silindir(0.03, 0.03, 0.5, 6), 0x4aa844, 0.08, 7 * H + 0.85)); s.add(mum); m.kamPos.y += 2; m.kamBak.y += 2;
  let bas = false; const basla = () => { bas = true; s.remove(mum); for (const v of vit) { s.remove(v.g); } K.length = 1; m.kamPos.y -= 2; m.kamBak.y -= 2; yeni(); };
  return {
    d: () => ({ bitti, skor, n, fark: el ? (yon ? el.x - K[K.length - 1].x : el.z - K[K.length - 1].z) : 9, en: K[K.length - 1] }), birak2: birak, bosta: dunya,
    adim(dt) { if (!bas) basla(); dunya(dt); if (bitti) return; if (el) { el.f += dt; yer(); } const y = Math.max(0, n * H - 1.6); kam = ara(kam, y, yak(5, dt)); m.kamPos.y = 8.6 + kam; m.kamBak.y = kam; m.gunesYer(0, kam, 0); for (const b of bul) if (b.position.y < kam - 12) b.position.y += 60; },
    bas: birak, tus(k) { if (k === "Space") birak(); }
  };
}
