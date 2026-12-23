/* Masa Hokeyi: tek kişilik turnuva ya da aynı telefonda iki kişi */
import { T, EGRI, ara, kis, rast, sec, yak } from "../motor.js";
import { M, MB, R, ag, kutu, kure, silindir, grup, torna, dokuYap, hayvan, HAYVAN, YAZI } from "../kit.js";
import { ses, E, titre, hisirti } from "../ses.js";

const W = 2.35, L = 3.75, PR = 0.3, MR = 0.46, KG = 0.85;
export default function (m, ui, secim) {
  const iki = secim.mod === "iki", s = m.sahne; m.gok("#1b2f6b", "#5b8def"); m.golge(6.5); m.gunesYon.set(3, 14, 3);
  if (iki) m.kamera([0, 14, 0.02], [0, 0, 0], 38, 2.95); else m.kamera([0, 11.8, 6.3], [0, 0, -0.55], 40, 3.05);
  // Zemin karosu ve masa
  const z = ag(new T.PlaneGeometry(60, 60), M(0xffffff, { map: dokuYap(256, 256, (x) => { x.fillStyle = "#3566c9"; x.fillRect(0, 0, 256, 256); x.fillStyle = "#3e72da"; x.fillRect(0, 0, 128, 128); x.fillRect(128, 128, 128, 128); }, 14, 14), roughness: 0.6 }), 0, -1.6, 0); z.rotation.x = -Math.PI / 2; s.add(z);
  const buz = ag(new T.PlaneGeometry(W * 2, L * 2), M(0xffffff, { map: dokuYap(640, 1024, (x, w, h) => { x.fillStyle = "#f5fbff"; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(255,93,115,.13)"; x.fillRect(0, 0, w, h / 2); x.fillStyle = "rgba(46,160,240,.13)"; x.fillRect(0, h / 2, w, h / 2); x.lineWidth = 9; x.strokeStyle = "#ff5d73"; x.beginPath(); x.moveTo(0, h / 2); x.lineTo(w, h / 2); x.stroke(); x.beginPath(); x.arc(w / 2, h / 2, 108, 0, 7); x.stroke(); x.fillStyle = "#ff5d73"; x.beginPath(); x.arc(w / 2, h / 2, 15, 0, 7); x.fill(); x.strokeStyle = "#ff5d73"; x.beginPath(); x.arc(w / 2, 0, 150, 0, Math.PI); x.stroke(); x.strokeStyle = "#2ea0f0"; x.beginPath(); x.arc(w / 2, h, 150, Math.PI, 0); x.stroke(); x.fillStyle = "rgba(60,110,170,.17)"; for (let i = 12; i < w; i += 27) for (let j = 12; j < h; j += 27) { x.beginPath(); x.arc(i, j, 2.6, 0, 7); x.fill(); } }), roughness: 0.12 })); buz.rotation.x = -Math.PI / 2; buz.castShadow = false; s.add(buz);
  const kenar = M(0xffc928, { roughness: 0.25 }), kl = 0.34, alt = ag(kutu(W * 2 + 0.9, 1.2, L * 2 + 0.9, 0.3), 0x24449c, 0, -0.7, 0); s.add(alt);
  for (const q of [-1, 1]) { s.add(ag(kutu(kl, 0.4, L * 2 + kl * 2, 0.14), kenar, q * (W + kl / 2), 0.1, 0)); const uz = W - KG; for (const k of [-1, 1]) s.add(ag(kutu(uz, 0.4, kl, 0.14), kenar, k * (KG + uz / 2), 0.1, q * (L + kl / 2))); s.add(ag(kutu(KG * 2, 0.12, 0.6, 0.05), 0x14224f, 0, -0.04, q * (L + 0.3))); }
  // Tokmaklar ve pak
  const tokmak = (renk) => { const g = grup(ag(torna([[0, 0.02], [MR * 0.94, 0.02], [MR, 0.08], [MR, 0.2], [MR * 0.9, 0.27], [MR * 0.5, 0.27], [MR * 0.36, 0.34], [MR * 0.34, 0.52], [MR * 0.3, 0.6], [0, 0.63]], 40), M(renk, { roughness: 0.2, side: T.DoubleSide })), ag(new T.TorusGeometry(MR * 0.7, 0.025, 8, 36), 0xffffff, 0, 0.275)); g.children[1].rotation.x = Math.PI / 2; s.add(g); return { g, x: 0, z: 0, vx: 0, vz: 0, hx: 0, hz: 0, id: null }; };
  const A = tokmak(0x2ea0f0), B = tokmak(0xff5d73); // A altta (oyuncu), B üstte
  const pakG = grup(ag(silindir(PR, PR, 0.13, 36), M(0x2b1742, { roughness: 0.25 }), 0, 0.085), ag(silindir(PR * 0.68, PR * 0.68, 0.02, 30), M(0xffe14d, { emissive: 0xffc928, emissiveIntensity: 0.5 }), 0, 0.16)); s.add(pakG); const pak = { x: 0, z: 0, vx: 0, vz: 0 };
  const iz = []; for (let i = 0; i < 9; i++) { const q = ag(new T.CircleGeometry(PR * (1 - i / 11), 24), new T.MeshBasicMaterial({ color: 0xff9f1c, transparent: true, opacity: 0.32 * (1 - i / 9), depthWrite: false }), 0, 0.02 + i * 0.0006, 0, false); q.rotation.x = -Math.PI / 2; s.add(q); iz.push(q); }

  const RAK = [["penguen", 2.7, 0.5], ["kedi", 3.6, 0.36], ["ayi", 4.4, 0.26], ["tilki", 5.6, 0.16], ["tavuk", 7, 0.08]]; let tur = 0, kh; const ben = hayvan(secim.karakter || "tavsan"); ben.g.scale.setScalar(0.85); ben.g.rotation.y = Math.PI; ben.g.position.set(0, -0.6, L + 1.35);
  if (!iki) { s.add(ben.g); ben.g.visible = false; }
  function rakip(n) { if (kh) s.remove(kh.g); kh = hayvan(RAK[n % 5][0]); kh.g.scale.setScalar(1.2); kh.g.position.set(0, -0.55, -L - 1.25); if (iki) kh.g.visible = false; s.add(kh.g); }
  rakip(0);
  // Skor levhası masanın yanında
  const HED = secim.kisa || !iki ? 3 : 5; let ga = 0, gb = 0, skor = 0, durum = "bekle", bekT = 0.8, bitti = false, dur = 0, geri = 0, px0 = 0, pz0 = 0, nese = 0, aiT = 0, aiH = 0;
  function sifir(yon) { pak.x = 0; pak.z = yon * 1.2; pak.vx = pak.vz = 0; durum = "bekle"; bekT = 0.7; pakG.visible = true; m.gecis(0.3, (k) => pakG.scale.setScalar(Math.max(0.01, k)), EGRI.geri); for (const q of iz) q.position.set(0, q.position.y, 99); }
  function yerlestir() { A.hx = A.x = 0; A.hz = A.z = L - 1; B.hx = B.x = 0; B.hz = B.z = -L + 1; } yerlestir(); sifir(iki ? sec([-1, 1]) : 1);
  const yazSkor = () => ui.karsi(iki ? "Mavi" : "Sen", ga, iki ? "Kırmızı" : HAYVAN[RAK[tur % 5][0]].ad, gb);
  function gol(benim) {
    durum = "gol"; pakG.visible = false; const p = new T.Vector3(kis(pak.x, -KG, KG), 0.3, benim ? -L : L); m.konfeti(p, 50, 1); m.sars(0.18); E.basari(); titre([30, 30, 50]); nese = benim ? -1 : 1;
    if (benim) { ga++; skor += 100 + tur * 50; m.yazi(p, iki ? "Gol!" : "+" + (100 + tur * 50), "#fff27a", true); } else { gb++; m.yazi(p, "Gol!", "#ffd0d6", true); } yazSkor(); if (!iki) ui.skor(skor);
    if (ga >= HED || gb >= HED) return m.sonra(1.3, mac); m.sonra(1, () => sifir(benim ? -1 : 1));
  }
  function mac() {
    if (iki) { bitti = true; return ui.bitti(Math.max(ga, gb), ga > gb ? "Mavi kazandı!" : "Kırmızı kazandı!", { iki: true, baslik: ga > gb ? "Mavi kazandı" : "Kırmızı kazandı", alt: `${ga} – ${gb}` }); }
    if (ga > gb) { const bon = 300 + tur * 150 + (gb === 0 ? 200 : 0); skor += bon; tur++; ui.skor(skor); ui.mesaj(gb === 0 ? "Gol yemeden geçtin! +" + bon : "Turu geçtin! +" + bon); m.konfeti(new T.Vector3(0, 1, 0), 90, 1.3); m.sonra(1.5, () => { ga = gb = 0; rakip(tur); ui.mesaj("Rakip: " + HAYVAN[RAK[tur % 5][0]].ad); ui.bilgi(tur + 1 + ". tur"); yazSkor(); sifir(1); }); }
    else { bitti = true; ui.bitti(skor, tur ? `${tur} rakip yendin` : "İlk rakibi geç!"); }
  }
  // Rakip aklı: savunma çizgisi + fırsat bulunca vuruş
  function akil(dt) {
    const [, hizR, hata] = RAK[tur % 5], hz = hizR + Math.floor(tur / 5) * 1.2; aiT -= dt; if (aiT < 0) { aiT = rast(0.2, 0.45); aiH = rast(-hata, hata) * 1.4; }
    let tx, tz; if (geri > 0) { geri -= dt; tx = 0; tz = -L + 1.5; } else if (pak.z < 0.1 && pak.vz < 2.5 && durum === "oyun") { const g = pak.z < B.z - 0.1; tx = pak.x + aiH * 0.5 + (g ? (pak.x > 0 ? -0.7 : 0.7) : 0); tz = g ? pak.z - 0.9 : pak.z - 0.12; } else { const t = pak.vz < -0.5 ? kis((B.z - pak.z) / pak.vz, 0, 0.8) : 0; let px = pak.x + pak.vx * t; const e = W - PR; if (px > e) px = 2 * e - px; if (px < -e) px = -2 * e - px; tx = px * 0.72 + aiH; tz = -L + 1.05; }
    const dx = tx - B.hx, dz = tz - B.hz, d = Math.hypot(dx, dz), a = Math.min(d, hz * dt); if (d > 0.001) { B.hx += dx / d * a; B.hz += dz / d * a; }
  }
  function tokmakYur(t, dt, ust) {
    t.hx = kis(t.hx, -W + MR, W - MR); t.hz = ust ? kis(t.hz, -L + MR, -MR * 0.9) : kis(t.hz, MR * 0.9, L - MR); let dx = t.hx - t.x, dz = t.hz - t.z; const d = Math.hypot(dx, dz), mx = 24 * dt; if (d > mx) { dx *= mx / d; dz *= mx / d; } t.x += dx; t.z += dz; t.vx = ara(t.vx, dx / dt, 0.5); t.vz = ara(t.vz, dz / dt, 0.5);
  }
  function carp(t) {
    const dx = pak.x - t.x, dz = pak.z - t.z, d = Math.hypot(dx, dz), r = PR + MR; if (d >= r || d < 1e-5) return; const nx = dx / d, nz = dz / d; pak.x = t.x + nx * r; pak.z = t.z + nz * r; const vn = (pak.vx - t.vx) * nx + (pak.vz - t.vz) * nz;
    if (vn < 0) { pak.vx -= 1.75 * vn * nx; pak.vz -= 1.75 * vn * nz; const g = Math.min(1, -vn / 14); if (g > 0.06) { ses(620 + g * 500, 0.07, "square", 0.05 + g * 0.08, 300); hisirti(0.05, 0.12 + g * 0.3, 3000); titre(g * 18); m.patla(new T.Vector3(t.x + nx * MR, 0.2, t.z + nz * MR), 0xffffff, Math.ceil(g * 7), 0.6, 0.5); if (g > 0.65) m.sars(0.05); } }
  }
  function fizik(dt) {
    tokmakYur(A, dt, false); tokmakYur(B, dt, true); if (durum !== "oyun") return;
    pak.x += pak.vx * dt; pak.z += pak.vz * dt; const su = Math.exp(-0.32 * dt); pak.vx *= su; pak.vz *= su; const h = Math.hypot(pak.vx, pak.vz); if (h > 15) { pak.vx *= 15 / h; pak.vz *= 15 / h; } carp(A); carp(B); pak.vx = kis(pak.vx, -15, 15); pak.vz = kis(pak.vz, -15, 15);
    const duv = (f) => { ses(330, 0.06, "triangle", kis(Math.abs(f) * 0.015, 0.02, 0.14), 240); }; if (pak.x > W - PR) { pak.x = W - PR; duv(pak.vx); pak.vx = -Math.abs(pak.vx) * 0.92; } if (pak.x < -W + PR) { pak.x = -W + PR; duv(pak.vx); pak.vx = Math.abs(pak.vx) * 0.92; }
    const ic = Math.abs(pak.x) < KG - PR * 0.55; for (const q of [-1, 1]) if (pak.z * q > L - PR && !ic) { pak.z = q * (L - PR); duv(pak.vz); pak.vz = -q * Math.abs(pak.vz) * 0.92; }
    if (pak.z < -L - 0.12) gol(true); else if (pak.z > L + 0.12) gol(false);
  }
  const dunya = (dt) => { kh.kirp(dt); nese -= Math.sign(nese) * Math.min(Math.abs(nese), dt * 0.8); nese > 0.05 ? kh.sevin(m.z) : kh.bekle(m.z); if (nese < -0.05) kh.ez(0.2); kh.g.position.x = ara(kh.g.position.x, B.x * 0.8, yak(6, dt)); kh.bak(kis(pak.x - kh.g.position.x, -1, 1), -0.8); if (nese <= 0.05) { const k = kh.kol[B.x > kh.g.position.x ? 1 : 0].k; k.rotation.x = -1.2; } for (const t of [A, B]) t.g.position.set(t.x, 0, t.z); pakG.position.set(pak.x, 0, pak.z); };
  const api = {
    d: () => ({ bitti, skor, durum, ga, gb, tur, pak: { ...pak }, A: { x: A.x, z: A.z } }), bosta: dunya, hedef(x, zz) { A.hx = x; A.hz = zz; },
    adim(dt) {
      if (durum === "bekle") { bekT -= dt; if (bekT < 0) { durum = "oyun"; E.tik(); } } if (!iki) { akil(dt); const v = 8 * dt; if (m.tuslar.has("sol")) A.hx -= v; if (m.tuslar.has("sag")) A.hx += v; if (m.tuslar.has("yukari")) A.hz -= v; if (m.tuslar.has("asagi")) A.hz += v; }
      for (let i = 0; i < 5; i++) fizik(dt / 5);
      // Pak köşede kalırsa ortaya it
      if (durum === "oyun") { if (Math.hypot(pak.x - px0, pak.z - pz0) > 0.55) { px0 = pak.x; pz0 = pak.z; dur = 0; } else { dur += dt; if (dur > (pak.z < 0 && !iki ? 0.9 : 3.5)) { dur = 0; geri = 0.7; pak.vx = -pak.x * 1.5 + rast(-0.5, 0.5); pak.vz = -Math.sign(pak.z || 1) * rast(2.2, 3.6); } } } else dur = 0;
      const hiz = Math.hypot(pak.vx, pak.vz); for (let i = iz.length - 1; i > 0; i--) { iz[i].position.x = iz[i - 1].position.x; iz[i].position.z = iz[i - 1].position.z; iz[i].visible = hiz > 6 && durum === "oyun"; } iz[0].position.x = pak.x; iz[0].position.z = pak.z; iz[0].visible = iz[1].visible; dunya(dt);
    },
    bas(p) { const q = m.isin(p, "y", 0.2), t = iki && m.kim(p, q.z < 0) ? B : A; if (t.id !== null) return; t.id = p.id; t.of = { x: 0, z: iki ? 0 : -0.55 }; t.hx = q.x; t.hz = q.z + t.of.z; },
    surukle(p) { for (const t of [A, B]) if (t.id === p.id) { const q = m.isin(p, "y", 0.2); t.hx = q.x; t.hz = q.z + t.of.z; } },
    birak(p) { for (const t of [A, B]) if (t.id === p.id) t.id = null; }
  };
  yazSkor(); if (!iki) { ui.bilgi("1. tur"); } else ui.bilgi("5 olan kazanır"); dunya(0.01); return api;
}
