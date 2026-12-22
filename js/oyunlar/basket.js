/* Basket Yağmuru: 45 saniye, yukarı savur, seri yap */
import { T, EGRI, ara, kis, rast, yak } from "../motor.js";
import { M, MB, R, ag, kutu, kure, silindir, grup, dokuYap, hayvan, YAZI } from "../kit.js";
import { ses, E, titre, tirman, hisirti } from "../ses.js";

const PR = 0.66, TR = 0.34, G = 15, BZ = 3.2;
export default function (m, ui, secim) {
  const s = m.sahne; m.gok("#4a1f7a", "#e4487d"); m.kamera([0, 2.9, 9.2], [0, 2.55, -2], 40, 3.3); m.golge(9, 8, 10); m.gunesYon.set(-4, 13, 8); m.gokIsik.color.set(0xffe3f2); m.gokIsik.groundColor.set(0xc9772f);
  const par = dokuYap(1024, 1024, (x) => { for (let i = 0; i < 16; i++) for (let j = -1; j < 5; j++) { const o = (i * 97) % 256; x.fillStyle = ["#e9a155", "#f0ad63", "#e2984c", "#eca85c"][(i * 3 + j + 4) % 4]; x.fillRect(i * 64, j * 256 + o, 63, 254); } x.strokeStyle = "#fff"; x.lineWidth = 16; x.beginPath(); x.arc(512, 330, 250, 0, Math.PI); x.stroke(); x.fillStyle = "rgba(230,57,70,.85)"; x.fillRect(372, 0, 280, 330); x.strokeRect(372, -10, 280, 340); });
  const z = ag(new T.PlaneGeometry(18, 18), M(0xffffff, { map: par, roughness: 0.3 }), 0, 0, 3); z.rotation.x = -Math.PI / 2; z.castShadow = false; s.add(z);
  // Arka duvar: lunapark ışıkları
  const dv = ag(new T.PlaneGeometry(26, 14), MB({ map: dokuYap(1024, 560, (x, w, h) => { const q = x.createLinearGradient(0, 0, 0, h); q.addColorStop(0, "#3b1668"); q.addColorStop(1, "#d63f78"); x.fillStyle = q; x.fillRect(0, 0, w, h); x.save(); x.translate(w / 2, h * 0.62); for (let i = 0; i < 24; i++) { x.rotate(Math.PI / 12); x.fillStyle = i % 2 ? "rgba(255,255,255,.09)" : "rgba(0,0,0,0)"; x.beginPath(); x.moveTo(0, 0); x.lineTo(-90, -900); x.lineTo(90, -900); x.fill(); } x.restore(); }) }), 0, 7, -6, false); s.add(dv);
  const amp = new T.InstancedMesh(kure(0.12, 10), new T.MeshBasicMaterial(), 44), o3 = new T.Object3D(), ck = new T.Color(); for (let i = 0; i < 44; i++) { const k = i % 22, x = -9 + k * 0.86; o3.position.set(x, (i < 22 ? 7.6 : 8.7) - Math.sin((k % 11) / 10 * Math.PI) * 0.8, -5.6); o3.updateMatrix(); amp.setMatrixAt(i, o3.matrix); } s.add(amp);
  // Pota
  const pota = grup(); s.add(pota); const HY = 4.05;
  const tah = ag(kutu(2.7, 1.8, 0.12, 0.08), 0xffffff, 0, 1.0, -PR - 0.34), on = ag(new T.PlaneGeometry(2.5, 1.6), M(0xffffff, { map: dokuYap(512, 330, (x, w, h) => { x.fillStyle = "#fff"; x.fillRect(0, 0, w, h); x.strokeStyle = "#e63946"; x.lineWidth = 16; x.strokeRect(12, 12, w - 24, h - 24); x.strokeRect(w / 2 - 74, h - 172, 148, 112); x.fillStyle = "#e63946"; x.font = YAZI(64); x.textAlign = "center"; x.fillText("HOPPA", w / 2, 108); }), roughness: 0.3 }), 0, 1.0, -PR - 0.275); on.castShadow = false;
  const cem = ag(new T.TorusGeometry(PR, 0.055, 12, 44), M(0xff5a1f, { roughness: 0.25 }), 0, 0, 0); cem.rotation.x = Math.PI / 2; pota.add(tah, on, cem, ag(kutu(0.3, 0.12, 0.4, 0.04), 0xff5a1f, 0, 0, -PR - 0.15)); pota.position.set(0, HY, -2);
  const kol = ag(kutu(0.28, 0.28, 3.2, 0.08), 0x3a2a6b, 0, HY + 1, -4.85); s.add(kol);
  const FN = 14, FK = 5, fG = new T.BufferGeometry(), fP = new Float32Array(FN * FK * 2 * 3 * 2); fG.setAttribute("position", new T.BufferAttribute(fP, 3)); const file = new T.LineSegments(fG, new T.LineBasicMaterial({ color: 0xffffff })); file.frustumCulled = false; pota.add(file); let fil = 0, filV = 0;
  function fileCiz() { let n = 0; const nok = (i, k) => { const a = (i + (k % 2) * 0.5) / FN * 6.283, r = PR * (1 - k / FK * 0.42) * (1 + fil * Math.sin(k / FK * 3.14) * 0.35); return [Math.cos(a) * r, -k * 0.17 * (1 + fil * 0.25), Math.sin(a) * r]; }; for (let k = 0; k < FK; k++) for (let i = 0; i < FN; i++) for (const d of [0, 1]) { const a = nok(i, k), b = nok(i + (k % 2 ? d : d - 1), k + 1); fP.set(a, n); fP.set(b, n + 3); n += 6; } fG.attributes.position.needsUpdate = true; }
  fileCiz();
  // Tezahüratçılar
  const T1 = hayvan(secim.karakter || "tilki"), T2 = hayvan("tavsan"); T1.g.position.set(-2.75, 0, -1.4); T2.g.position.set(2.75, 0, -1.4); T1.g.rotation.y = 0.5; T2.g.rotation.y = -0.5; s.add(T1.g, T2.g); let nese = 0;
  const topD = dokuYap(512, 256, (x) => { x.fillStyle = "#f0762b"; x.fillRect(0, 0, 512, 256); for (let i = 0; i < 1500; i++) { x.fillStyle = "rgba(120,45,5,.14)"; x.fillRect(rast(512), rast(256), 3, 3); } x.strokeStyle = "#3a1a10"; x.lineWidth = 7; x.beginPath(); x.moveTo(0, 128); x.lineTo(512, 128); for (const a of [0, 256, 512]) { x.moveTo(a, 0); x.lineTo(a, 256); } x.stroke(); for (const a of [128, 384]) { x.beginPath(); x.ellipse(a, 128, 66, 122, 0, 0, 7); x.stroke(); } }), topM = M(0xffffff, { map: topD, roughness: 0.6 }), topG = kure(TR, 26);
  const toplar = []; let el = null, sure = 45, skor = 0, giren = 0, seri = 0, bitti = false, basladi = false, yanar = 0, sonS = 99;
  function yeniTop() { el = { g: ag(topG, topM, rast(-0.5, 0.5), 0.7, BZ), v: new T.Vector3(), t: 0, uc: false }; if (giren > 9) el.g.position.x = rast(-1.3, 1.3); el.g.rotation.set(rast(1), rast(6), 0.3); s.add(el.g); const e = el; m.gecis(0.28, (k) => { e.g.scale.setScalar(Math.max(0.01, k)); }, EGRI.geri); }
  yeniTop();
  function at(dx, dy, hizO) {
    if (!el || bitti) return; const p = el.g.position, h = pota.position, Tm = 1.02, pf = 1 + kis(hizO, -1, 1) * 0.075;
    const vz = (h.z - p.z) / Tm * pf, vy = (h.y + 0.12 - p.y + 0.5 * G * Tm * Tm) / Tm * (1 + (pf - 1) * 0.6), ger = (h.x - p.x) / Tm; let vx = dx / Math.max(20, -dy) * 11.5; if (Math.abs(vx - ger) < 1.5) vx = ara(vx, ger, 0.62);
    el.v.set(vx, vy, vz); el.uc = true; toplar.push(el); el = null; ses(300, 0.16, "sine", 0.16, 560); m.sonra(0.3, () => { if (!bitti) yeniTop(); });
  }
  const n = new T.Vector3();
  function fizik(t, dt) {
    const p = t.g.position, v = t.v, y0 = p.y; v.y -= G * dt; p.addScaledVector(v, dt); t.t += dt; t.g.rotation.x -= dt * 6;
    const h = pota.position, lx = p.x - h.x, ly = p.y - h.y, lz = p.z - h.z, r = Math.hypot(lx, lz);
    // Çember
    if (r > 0.001) { const cx = lx / r * PR, cz = lz / r * PR; n.set(lx - cx, ly, lz - cz); const d = n.length(), e = TR + 0.055 - d; if (e > 0) { n.divideScalar(d || 1); p.addScaledVector(n, e); const vn = v.dot(n); if (vn < 0) { v.addScaledVector(n, -1.55 * vn); t.demir = true; if (vn < -1.2) { ses(880, 0.18, "triangle", Math.min(0.14, -vn * 0.03), 700); m.sars(0.03); } } } }
    // Tahta
    const bz = -PR - 0.275; if (lz - TR < bz && lz > bz - 0.35 && Math.abs(lx) < 1.35 + TR * 0.5 && ly > 0.1 - TR * 0.5 && ly < 1.9 + TR * 0.5 && v.z < 0) { p.z = h.z + bz + TR; v.z *= -0.6; t.tahta = true; hisirti(0.08, 0.25, 500); }
    // Sayı
    if (!t.girdi && y0 > h.y && p.y <= h.y && Math.hypot(p.x - h.x, p.z - h.z) < PR - 0.08 && v.y < 0) say(t);
    if (t.girdi && p.y > h.y - 0.85 && p.y < h.y) { v.x *= 1 - dt * 9; v.z *= 1 - dt * 9; const q = PR * 0.5; if (Math.hypot(p.x - h.x, p.z - h.z) > q) { p.x = h.x + (p.x - h.x) * 0.9; p.z = h.z + (p.z - h.z) * 0.9; } }
    if (p.y < TR) { p.y = TR; if (v.y < -1) { ses(120, 0.12, "sine", Math.min(0.25, -v.y * 0.03), 70); } v.y *= -0.66; v.x *= 0.86; v.z *= 0.86; if (!t.girdi && !t.kacti) { t.kacti = true; if (seri > 1) ui.mesaj("Seri bitti"); seri = 0; yanar = 0; ui.seri(0); } }
  }
  function say(t) {
    t.girdi = true; giren++; seri++; const temiz = !t.demir && !t.tahta, k = Math.min(5, 1 + Math.floor(seri / 3)), p = (temiz ? 3 : 2) * k; skor += p; filV = 7; nese = 1; hisirti(0.22, 0.4, 2600, 1.2); tirman(Math.min(10, seri - 1), 0.17); titre(18);
    if (temiz) sure = Math.min(60, sure + 1); if (giren % 5 === 0) { sure = Math.min(60, sure + 4); ui.mesaj("+4 saniye"); } else if (temiz) ui.mesaj("Filesiz! +1 sn"); m.yazi(new T.Vector3(pota.position.x, HY + 0.3, -1.6), "+" + p, k > 1 ? "#ffb02e" : "#fff", temiz); if (k > 1) { yanar = 1; m.konfeti(new T.Vector3(pota.position.x, HY - 0.6, -1.6), 12 + k * 6, 0.7); } ui.skor(skor); ui.seri(k);
  }
  function dunya(dt) {
    filV += (-fil * 190 - filV * 7) * dt; fil = kis(fil + filV * dt, -0.6, 1); fileCiz(); nese = Math.max(0, nese - dt); for (const q of [T1, T2]) { nese > 0 ? q.sevin(m.z) : q.bekle(m.z + (q === T1 ? 0 : 1)); q.kirp(dt); }
    for (let i = 0; i < 44; i++) amp.setColorAt(i, ck.set([0xffe14d, 0xff6b9a, 0x6be0ff][(i + Math.floor(m.z * (nese > 0 ? 12 : 3))) % 3])); amp.instanceColor.needsUpdate = true;
  }
  const api = {
    d: () => ({ bitti, skor, sure, giren, hazir: !!el, ex: el ? el.g.position.x : 0, px: pota.position.x }), bosta: dunya,
    adim(dt) {
      dunya(dt); if (!bitti) { sure -= dt; const c = Math.ceil(sure); if (c !== sonS) { sonS = c; ui.sure(Math.max(0, c), c <= 10); if (c <= 5 && c > 0) ses(880, 0.08, "square", 0.05); } if (sure <= 0) { bitti = true; if (el) { const e = el; m.gecis(0.3, (k) => e.g.scale.setScalar(1 - k * 0.99)); } E.islik(); m.sonra(1.7, () => ui.bitti(skor, `${giren} basket attın`)); } }
      const zor = kis((giren - 4) / 20), a = giren >= 4 ? ara(0.7, 1.55, zor) : 0; pota.position.x = ara(pota.position.x, Math.sin(m.z * ara(0.8, 1.7, zor)) * a, yak(5, dt)); if (giren >= 16) pota.position.y = HY + Math.sin(m.z * 1.1) * 0.35; kol.position.x = pota.position.x; kol.position.y = pota.position.y + 1;
      for (const t of toplar) { for (let i = 0; i < 4; i++) fizik(t, dt / 4); if (yanar && !t.kacti && t.t < 1.3) m._at(m.pToz, { x: t.g.position.x, y: t.g.position.y, z: t.g.position.z, vx: rast(-0.3, 0.3), vy: 0.6, vz: 0, r: 0, dr: 0, t: 0.35, g: -1, s: 1.6, sr: 0.95, c: Math.random() < 0.5 ? 0xffb02e : 0xff5a1f }); }
      while (toplar.length && toplar[0].t > 3.2) s.remove(toplar.shift().g);
      if (el) el.g.position.y = 0.7 + Math.sin(m.z * 4) * 0.04;
    },
    birak(p, h) { if (h.iptal || h.dy > -30) return; at(h.dx, h.dy, (Math.hypot(h.dx, h.dy) / m.H / Math.max(0.05, h.sure) - 2.2) * 0.35); },
    tus(k) { if (k === "Space") at(0, -100, 0); }, at
  };
  ui.sure(45); return api;
}
