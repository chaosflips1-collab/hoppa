/* Meyve Havuzu: aynı iki meyve değince bir büyüğü doğar. Hedef karpuz. */
import { T, EGRI, ara, kis, rast, yak } from "../motor.js";
import { M, MB, R, ag, kutu, silindir, grup, hayvan, bulut, agac, cicek, cali, dokuYap } from "../kit.js";
import { MEYVE, meyve } from "../meyve.js";
import { ses, E, titre, tirman, hisirti } from "../ses.js";

const YAR = [0.3, 0.4, 0.52, 0.62, 0.76, 0.93, 1.08, 1.24, 1.44, 1.68, 1.98], EN = 3, CIZGI = 7.3, BIRAK = 8.75;
export default function (m, ui, secim) {
  const s = m.sahne; m.gok("#6fcdf5", "#ffeab8"); m.gunesYon.set(-3, 11, 9); m.golge(8); m.kamera([0, 6.6, 22], [0, 4.7, 0], 38, 3.75); m.gunesYer(0, 4, 0);
  // Bahçe
  const cim = ag(new T.CircleGeometry(40, 40), M(0x86cf5b, { roughness: 0.9 }), 0, -2.3, -6); cim.rotation.x = -Math.PI / 2; s.add(cim);
  for (const [x, z, t, b] of [[-7, -9, 0, 2.1], [6.5, -10, 1, 2.3], [-3, -15, 1, 2.6], [3.2, -14, 0, 2.4], [10, -13, 0, 2.6], [-11, -14, 0, 2.7]]) { const a = agac(t, b); a.position.set(x, -2.3, z); s.add(a); }
  for (const x of [-4.4, 4.3, 5.6, -5.7]) { const c = x > 5 || x < -5 ? cali() : cicek(x < 0 ? 0xff6b8b : 0xffffff); c.position.set(x, -2.3, 0.5); c.scale.setScalar(1.7); s.add(c); }
  const bul = [-6, 1, 7].map((x, i) => { const b = bulut(1.5); b.position.set(x, 12 + i * 1.4, -12); s.add(b); return b; });
  // Sandık
  const tahta = R(0xc98a4b, 0.6), acik = R(0xe3ab6b, 0.6);
  s.add(ag(kutu(EN * 2 + 0.9, 2.2, 3.6, 0.2), tahta, 0, -1.15, 0), ag(kutu(EN * 2 + 1.1, 0.24, 3.8, 0.1), acik, 0, -0.12, 0));
  const arka = ag(kutu(EN * 2 + 0.2, CIZGI, 0.12, 0.05), M(0xfff3da, { roughness: 0.8 }), 0, CIZGI / 2, -2.05); s.add(arka);
  for (const x of [-1, 1]) { s.add(ag(kutu(0.24, CIZGI + 0.25, 0.3, 0.1), acik, x * (EN + 0.13), CIZGI / 2, 1.55), ag(kutu(0.24, CIZGI + 0.25, 0.3, 0.1), acik, x * (EN + 0.13), CIZGI / 2, -1.95)); const c = ag(new T.BoxGeometry(0.06, CIZGI, 3.2), M(0xd8f3ff, { transparent: true, opacity: 0.35, roughness: 0.1 }), x * (EN + 0.08), CIZGI / 2, -0.2, false); s.add(c); }
  s.add(ag(kutu(EN * 2 + 0.6, 0.2, 0.26, 0.09), acik, 0, CIZGI + 0.08, -2));
  const cizM = MB({ color: 0xff4d6d, transparent: true, opacity: 0.3 }), ciz = grup(); for (let i = 0; i < 12; i++) ciz.add(ag(new T.BoxGeometry(0.3, 0.05, 0.05), cizM, -EN + 0.25 + i * 0.5, CIZGI, 1.5, false)); s.add(ciz);
  // Taban: sıradaki ve evrim sırası
  const yuva = ag(new T.CircleGeometry(0.62, 32), R(0xfff6e2, 0.8), -2.55, -1.1, 1.86, false); s.add(yuva); let sirG = null;
  for (let i = 0; i < 11; i++) { const q = meyve(i), r = 0.13 + i * 0.011; q.scale.setScalar(r); q.position.set(-1.55 + i * 0.44, -1.15, 1.95); s.add(q); }
  // Bulut ve kaptan
  const kap = grup(), bu = bulut(1.05); bu.position.y = 0.72; const h = hayvan(secim.karakter || "kedi"); h.g.scale.setScalar(0.92); h.g.position.set(0, 0.95, 0.1); const ip = ag(silindir(0.025, 0.025, 1, 6), MB({ color: 0xffffff, transparent: true, opacity: 0.55 }), 0, 0, 0, false); kap.add(bu, h.g); s.add(kap, ip);
  const B = []; let el = null, sirada = 0, hx = 0, kx = 0, hazir = 0, skor = 0, bitti = false, zincir = 0, zinT = 0, enB = 0, tehlike = 0, basili = false, say = 0;
  const secK = () => Math.floor(rast(say < 4 ? 3 : 5));
  function siraKur() { sirada = secK(); if (sirG) s.remove(sirG); sirG = meyve(sirada); const r = 0.27 + sirada * 0.055; sirG.position.set(-2.55, -1.12, 1.98); s.add(sirG); m.gecis(0.3, (k) => sirG.scale.setScalar(r * k + 0.001), EGRI.geri); }
  function eleAl() { const k = sirada; el = { k, r: YAR[k], g: meyve(k) }; s.add(el.g); const g = el.g, r = el.r; m.gecis(0.25, (q) => g.scale.setScalar(r * q + 0.001), EGRI.geri); siraKur(); }
  sirada = secK(); eleAl();
  function koy(k, x, y, o = {}) { const g = o.g || meyve(k); if (!o.g) s.add(g); const b = { k, r: YAR[k], hr: YAR[k], x, y, px: x, py: y, vx: 0, vy: 0, a: 0, w: 0, g, yas: 0, ust: 0, ...o }; B.push(b); return b; }
  function birak() { if (!el || hazir > 0 || bitti) return; const x = kis(kx, -EN + el.r, EN - el.r); koy(el.k, x, BIRAK - el.r, { g: el.g, vy: -3 }); el = null; hazir = 0.5; say++; ses(340, 0.12, "sine", 0.16, 190); titre(8); h.ez(0.2); m.sonra(0.42, () => { if (!bitti) eleAl(); }); }
  function birles(a, b) {
    a.yok = b.yok = true; s.remove(a.g, b.g); const k = a.k + 1, x = (a.x + b.x) / 2, y = (a.y + b.y) / 2, p = new T.Vector3(x, y, 1.6); zincir = zinT > 0 ? zincir + 1 : 0; zinT = 0.9;
    const pu = (k * (k + 1) / 2) * (1 + zincir * 0.5) * 2; skor += Math.round(pu); ui.skor(skor); tirman(Math.min(10, k - 1 + zincir), 0.17); m.patla(p, [MEYVE[a.k].renk, 0xffffff], 8 + k, 0.7 + k * 0.05, 0.7 + k * 0.08); m.halka(p, 0xffffff, YAR[Math.min(10, k)] * 1.3, true); titre(10 + k * 3); if (k > 3) m.yazi(p, "+" + Math.round(pu), zincir > 1 ? "#ffe14d" : "#fff", k > 6 || zincir > 1);
    if (k > 10) { skor += 500; ui.skor(skor); m.konfeti(p, 120, 1.5); E.basari(); ui.mesaj("Çifte karpuz! +500"); m.sars(0.3); return; }
    const c = koy(k, x, y, { r: Math.max(a.r, YAR[k] * 0.72), vx: (a.vx + b.vx) / 2, vy: (a.vy + b.vy) / 2, a: (a.a + b.a) / 2, yas: 0.3 }); c.pat = 0.22; if (k > enB) { enB = k; if (k > 4) { ui.mesaj(k === 10 ? "Karpuz oldu!" : "İlk " + MEYVE[k].ad.toLocaleLowerCase("tr") + "!"); ui.bilgi("En büyük: " + MEYVE[k].ad); } if (k === 10) { m.konfeti(p, 100, 1.4); E.basari(); } } if (zincir > 1) ui.mesaj("Zincir ×" + (zincir + 1)); if (k > 5) m.sars(0.02 * k);
  }
  const D = [];
  function surtun(b, c, nx, ny) { const tx = -ny, ty = nx, mb = b.r * b.r, mc = c ? c.r * c.r : 1e9; const q = b.vx * tx + b.vy * ty + b.w * b.r - (c ? c.vx * tx + c.vy * ty - c.w * c.r : 0), J = -q / (3 / mb + (c ? 3 / mc : 0)) * 0.35; b.vx += J / mb * tx; b.vy += J / mb * ty; b.w += 2 * J / (mb * b.r); if (c) { c.vx -= J / mc * tx; c.vy -= J / mc * ty; c.w += 2 * J / (mc * c.r); } }
  function fizik(dt) {
    const N = 6, q = dt / N;
    for (let n = 0; n < N; n++) {
      D.length = 0; for (const b of B) { b.vy -= 24 * q; b.px = b.x; b.py = b.y; b.x += b.vx * q; b.y += b.vy * q; b.r = Math.min(b.hr, b.r + q * 2.4); }
      for (let t = 0; t < 3; t++) {
        for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
          const a = B[i], b = B[j]; if (a.yok || b.yok) continue; let nx = b.x - a.x, ny = b.y - a.y; const R2 = a.r + b.r, d2 = nx * nx + ny * ny; if (d2 >= R2 * R2) continue; if (a.k === b.k && a.yas > 0.05 && b.yas > 0.05) { birles(a, b); continue; }
          const d = Math.sqrt(d2) || 0.001; nx /= d; ny /= d; const u = Math.min(0.1, R2 - d), ma = a.r * a.r, mb = b.r * b.r, f = u / (ma + mb); a.x -= nx * f * mb; a.y -= ny * f * mb; b.x += nx * f * ma; b.y += ny * f * ma; if (!t) D.push([a, b, nx, ny]);
        }
        for (const b of B) { if (b.y < b.r) { b.y = b.r; if (!t) D.push([b, null, 0, -1]); } if (b.x < -EN + b.r) { b.x = -EN + b.r; if (!t) D.push([b, null, -1, 0]); } if (b.x > EN - b.r) { b.x = EN - b.r; if (!t) D.push([b, null, 1, 0]); } }
      }
      for (const b of B) { const vy = b.vy; b.vx = kis((b.x - b.px) / q, -9, 9) * 0.998; b.vy = kis((b.y - b.py) / q, -16, 7); if (vy < -5 && b.vy > -1.5 && !b.deg) { b.deg = true; ses(150 + rast(40) - b.k * 6, 0.09, "sine", 0.14, 80); } b.w = kis(b.w, -14, 14) * 0.997; }
      for (const [a, b, nx, ny] of D) if (!a.yok && !(b && b.yok)) surtun(a, b, nx, ny); for (const b of B) b.a += b.w * q; for (let i = B.length - 1; i >= 0; i--) if (B[i].yok) B.splice(i, 1);
    }
  }
  const dunya = (dt) => { for (const b of bul) { b.position.x += dt * 0.3; if (b.position.x > 12) b.position.x = -12; } h.bekle(m.z); h.kirp(dt); };
  function son() { bitti = true; E.uzgun(); titre([60, 40, 90]); m.sars(0.2); B.forEach((b, i) => { m.sonra(0.5 + i * 0.035, () => { s.remove(b.g); m.patla(new T.Vector3(b.x, b.y, 1), MEYVE[b.k].renk, 5, 0.8); ses(500 + i * 18, 0.05, "triangle", 0.06); }); }); m.sonra(1.1 + B.length * 0.035, () => ui.bitti(skor, `En büyük meyven ${MEYVE[enB].ad.toLocaleLowerCase("tr")}`)); }
  function kapYer(dt) { const r = el ? el.r : 0.4; kx = ara(kx, kis(hx, -EN + r, EN - r), yak(24, dt)); kap.position.set(kx, BIRAK, 0); kap.rotation.z = kis((kx - hx) * 0.25, -0.3, 0.3); h.bak(kis(hx - kx, -1, 1), -1); if (el) { el.g.position.set(kx, BIRAK - el.r, 0.2); el.g.rotation.z = kap.rotation.z; } ip.visible = !!el && basili; if (ip.visible) { let y = 0; for (const b of B) { const dx = Math.abs(b.x - kx); if (dx < b.r + r) y = Math.max(y, b.y + Math.sqrt(Math.max(0, (b.r + r) ** 2 - dx * dx)) - r); } const u = BIRAK - r * 2 - y; ip.scale.y = Math.max(0.01, u); ip.position.set(kx, y + u / 2, 0); } }
  function yerle() { for (const b of B) { b.g.position.set(b.x, b.y, 0); b.g.rotation.z = b.a; let e = 0; if (b.pat > 0) e = Math.sin((0.22 - b.pat) / 0.22 * Math.PI) * 0.14; b.g.scale.setScalar(b.r * (1 + e)); } }
  // Girişte dolu bir sandık görünsün
  const vitrin = [[9, 1.2, 1.7], [7, -1.6, 1.3], [5, -1.9, 3.3], [4, 0.1, 3.7], [3, 1.7, 4.2], [2, -0.6, 4.7], [1, 2.6, 3.4], [6, 0.4, 5.6], [0, -2.6, 4.5]].map(([k, x, y]) => koy(k, x, y, { yas: 1 }));
  const api = {
    d: () => ({ bitti, skor, hazir: !!el && hazir <= 0, n: B.length, el: el ? el.k : -1, B: B.map((b) => ({ k: b.k, x: b.x, y: b.y, r: b.r })) }), koy: (k, x) => koy(k, x, 5), at(x) { hx = kx = x; kapYer(0.02); birak(); },
    oto() { if (!el) return; let e = null; for (const b of B) if (b.k === el.k && (!e || b.y > e.y)) { if (!B.some((q) => q !== b && Math.abs(q.x - b.x) < q.r + el.r * 0.6 && q.y > b.y)) e = b; } if (e) return api.at(e.x); let iy = 1e9, ix = 0; for (let x = -EN + el.r; x <= EN - el.r; x += 0.25) { let y = 0; for (const b of B) { const dx = Math.abs(b.x - x); if (dx < b.r + el.r) y = Math.max(y, b.y + Math.sqrt((b.r + el.r) ** 2 - dx * dx)); } if (y < iy) { iy = y; ix = x; } } api.at(ix); },
    bosta(dt) { dunya(dt); fizik(dt); yerle(); hx = Math.sin(m.z * 0.8) * 1.8; kapYer(dt); },
    adim(dt) {
      if (vitrin.length) { vitrin.length = 0; for (const b of B) s.remove(b.g); B.length = 0; hx = 0; skor = 0; ui.skor(0); enB = 0; ui.bilgi(null); }
      dunya(dt); kapYer(dt); if (m.tuslar.has("sol")) hx = Math.max(-EN, hx - dt * 6); if (m.tuslar.has("sag")) hx = Math.min(EN, hx + dt * 6); hazir -= dt; zinT -= dt; if (!bitti) { fizik(dt); let t = 0; for (const b of B) { b.yas += dt; if (b.pat > 0) b.pat -= dt; const u = b.y + b.r; if (b.yas > 1) t = Math.max(t, u); if (u > CIZGI + 0.05 && b.yas > 1) { b.ust += dt; if (b.ust > 1.8) { son(); break; } } else b.ust = 0; } const y = t > CIZGI - 0.9; if (y && !tehlike) ui.mesaj("Çizgiye yaklaştın!"); tehlike = y; cizM.opacity = y ? 0.6 + Math.sin(m.z * 9) * 0.35 : 0.3; } yerle();
    },
    bas(p) { basili = true; hx = m.isin(p, "z", 0).x; }, surukle(p) { hx = m.isin(p, "z", 0).x; }, birak(p, q) { basili = false; if (q.iptal) return; const r = el ? el.r : 0; hx = kis(m.isin(p, "z", 0).x, -EN + r, EN - r); kx = hx; birak(); }, tus(k) { if (k === "Space" || k === "ArrowDown") birak(); }
  };
  return api;
}
