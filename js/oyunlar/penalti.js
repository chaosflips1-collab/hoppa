/* Penaltı Kralı: parmağını kaleye savur, falso ver, kaleciyi yanılt */
import { T, EGRI, ara, kis, rast, sec, yak } from "../motor.js";
import { M, MB, R, ag, kutu, kure, silindir, grup, tekle, dokuYap, hayvan, bulut, YAZI } from "../kit.js";
import { ses, E, titre, tirman, hisirti } from "../ses.js";

const KZ = -11, KG = 3.66, KY = 2.75; // kale çizgisi, yarı genişlik, yükseklik
export default function (m, ui) {
  const s = m.sahne; m.gok("#3f8efc", "#bfe3ff"); m.kamera([0, 2.5, 6.2], [0, 1.55, -8], 40, 4.5); m.golge(11, 8, 16); m.gunesYon.set(-7, 13, 4);
  const cim = dokuYap(512, 512, (x) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? "#3c9c45" : "#46aa4e"; x.fillRect(0, i * 64, 512, 64); } for (let i = 0; i < 900; i++) { x.fillStyle = "rgba(255,255,255,.06)"; x.fillRect(rast(512), rast(512), 2, 6); } }, 3, 2);
  const zem = ag(new T.PlaneGeometry(60, 36), M(0xffffff, { map: cim, roughness: 1 }), 0, 0, -8); zem.rotation.x = -Math.PI / 2; zem.castShadow = false; s.add(zem);
  const cizgi = (w, d, x, z) => { const c = ag(new T.PlaneGeometry(w, d), MB({ color: 0xffffff }), x, 0.012, z, false); c.rotation.x = -Math.PI / 2; s.add(c); };
  cizgi(40, 0.14, 0, KZ); cizgi(0.14, 5, -5.6, KZ + 2.5); cizgi(0.14, 5, 5.6, KZ + 2.5); cizgi(11.3, 0.14, 0, KZ + 5); { const n = ag(new T.CircleGeometry(0.17, 20), MB({ color: 0xffffff }), 0, 0.013, 0, false); n.rotation.x = -Math.PI / 2; s.add(n); }
  // Kale
  const direk = R(0xffffff, 0.25), kl = grup(); for (const x of [-KG, KG]) kl.add(ag(silindir(0.09, 0.09, KY + 0.09, 16), direk, x, (KY + 0.09) / 2, KZ)); { const u = ag(silindir(0.09, 0.09, KG * 2 + 0.18, 16), direk, 0, KY + 0.05, KZ); u.rotation.z = Math.PI / 2; kl.add(u); } s.add(kl);
  const agD = dokuYap(64, 64, (x) => { x.clearRect(0, 0, 64, 64); x.strokeStyle = "rgba(255,255,255,.9)"; x.lineWidth = 5; x.strokeRect(0, 0, 64, 64); }, 1, 1);
  const agP = (w, h, ku, kv) => { const d = agD.clone(); d.repeat.set(ku, kv); d.needsUpdate = true; const g = new T.PlaneGeometry(w, h, 24, 10); const q = ag(g, new T.MeshBasicMaterial({ map: d, transparent: true, side: T.DoubleSide, depthWrite: false, opacity: 0.8 }), 0, 0, 0, false); s.add(q); return q; };
  const arka = agP(KG * 2, KY, 24, 9); arka.position.set(0, KY / 2, KZ - 1.6); { const u = agP(KG * 2, 1.6, 24, 5); u.position.set(0, KY, KZ - 0.8); u.rotation.x = Math.PI / 2; for (const x of [-1, 1]) { const y = agP(1.6, KY, 5, 9); y.position.set(x * KG, KY / 2, KZ - 0.8); y.rotation.y = Math.PI / 2; } }
  const agTemel = arka.geometry.attributes.position.array.slice(); let agVur = null;
  // Reklam panosu, tribün
  const pano = ag(new T.BoxGeometry(34, 1.05, 0.2), [R(0x1d3fbb), R(0x1d3fbb), R(0x1d3fbb), R(0x1d3fbb), M(0xffffff, { map: dokuYap(2048, 64, (x) => { const R2 = [["#e63946", "#fff", "HOPPA"], ["#ffc928", "#2b1742", "GOOOL"], ["#1d3fbb", "#fff", "PENALTI KRALI"], ["#2ec4b6", "#fff", "HAYDİ!"]]; for (let i = 0; i < 8; i++) { const q = R2[i % 4]; x.fillStyle = q[0]; x.fillRect(i * 256, 0, 256, 64); x.fillStyle = q[1]; x.font = YAZI(40); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(q[2], i * 256 + 128, 36, 236); } }) }), R(0x1d3fbb)], 0, 0.55, KZ - 3.4); s.add(pano);
  const TN = 7 * 30, tri = new T.InstancedMesh(kapsul2(), M(0xffffff, { roughness: 0.7 }), TN), bas = new T.InstancedMesh(kure(0.24, 12), M(0xffffff, { roughness: 0.6 }), TN), o3 = new T.Object3D(), sey = []; const RK = [0xe63946, 0xffc928, 0xffffff, 0x1d3fbb, 0x2ec4b6, 0xff8fab], TEN = [0xffd9b3, 0xe8b088, 0xb97a50, 0x7d4e33];
  function kapsul2() { return new T.CapsuleGeometry(0.27, 0.34, 4, 10); }
  for (let r = 0; r < 7; r++) { const b = ag(new T.BoxGeometry(36, 0.8, 1.1), r % 2 ? 0x8d99ae : 0xa3aec2, 0, 0.9 + r * 0.72, KZ - 4.8 - r * 1.05); s.add(b); for (let i = 0; i < 30; i++) { const k = r * 30 + i; sey.push({ x: (i - 14.5) * 1.12 + rast(-0.15, 0.15), y: 1.75 + r * 0.72, z: KZ - 4.8 - r * 1.05, f: rast(6), h: rast(0.6, 1.3) }); tri.setColorAt(k, new T.Color(sec(RK))); bas.setColorAt(k, new T.Color(sec(TEN))); } }
  tri.castShadow = bas.castShadow = false; tri.frustumCulled = bas.frustumCulled = false; s.add(tri, bas); let cosku = 0;
  function tribun(dt) { cosku = Math.max(0, cosku - dt * 0.45); for (let k = 0; k < TN; k++) { const q = sey[k], y = q.y + Math.abs(Math.sin(m.z * (3 + cosku * 7) * q.h + q.f)) * (0.06 + cosku * 0.5); o3.position.set(q.x, y, q.z); o3.scale.setScalar(1); o3.updateMatrix(); tri.setMatrixAt(k, o3.matrix); o3.position.y = y + 0.62; o3.updateMatrix(); bas.setMatrixAt(k, o3.matrix); } tri.instanceMatrix.needsUpdate = bas.instanceMatrix.needsUpdate = true; }

  // Bulut ve ışık direkleri
  for (let i = 0; i < 6; i++) { const b = bulut(rast(1.6, 2.8)); b.position.set((i - 2.5) * 6 + rast(-2, 2), rast(12, 20), KZ - 26); s.add(b); }
  for (const q of [-1, 1]) { const g = grup(ag(silindir(0.12, 0.18, 11, 10), 0xdfe5ee, 0, 5.5), ag(kutu(2.6, 1.7, 0.3, 0.1), 0x3a4663, 0, 11.4)); for (let i = 0; i < 6; i++) g.add(ag(kure(0.32, 12), 0xfffbe0, -0.8 + (i % 3) * 0.8, 11.05 + Math.floor(i / 3) * 0.72, 0.16)); const t = tekle(g, 0.4); t.position.set(q * 5.6, 0, KZ - 13.5); t.rotation.y = -q * 0.3; s.add(t); }
  // Top
  const topD = dokuYap(512, 256, (x) => { x.fillStyle = "#fff"; x.fillRect(0, 0, 512, 256); x.fillStyle = "#23202e"; for (const [a, b, r] of [[0, 128, 30], [512, 128, 30], [103, 82, 27], [205, 172, 27], [307, 82, 27], [410, 172, 27], [205, 60, 24], [51, 200, 26], [360, 214, 30], [154, 20, 40], [470, 30, 40], [256, 250, 40]]) { x.beginPath(); for (let i = 0; i < 5; i++) { const q = i / 5 * 6.283; x.lineTo(a + Math.cos(q) * r, b + Math.sin(q) * r * 0.9); } x.fill(); } });
  const top = ag(kure(0.27, 28), M(0xffffff, { map: topD, roughness: 0.35 }), 0, 0.27, 0); s.add(top);
  const izler = []; for (let i = 0; i < 12; i++) { const q = ag(kure(0.24 * (1 - i / 14), 10), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.32 * (1 - i / 12), depthWrite: false }), 0, -5, 0, false); s.add(q); izler.push(q); }
  // Kaleciler sırayla zorlaşır
  const KAD = ["ayi", "penguen", "kedi", "tilki"]; let kal, kNo = -1; const eld = [];
  function kaleci(n) { if (kal) s.remove(kal.g); kNo = n; kal = hayvan(KAD[n % 4]); kal.g.scale.setScalar(1.12); kal.g.position.set(0, 0, KZ + 0.35); for (const k of kal.kol) { const e = ag(kure(0.2, 14), 0xffc928, 0, -0.4, 0); e.scale.set(1, 1.15, 0.7); k.k.add(e); } s.add(kal.g); }
  kaleci(0);
  // Hedef halkası
  const hed = grup(); { for (const [r, c] of [[0.62, 0xe63946], [0.42, 0xffffff], [0.22, 0xe63946]]) { const h = ag(new T.CylinderGeometry(r, r, 0.05, 32), M(c, { roughness: 0.4, emissive: c, emissiveIntensity: 0.25 }), 0, 0, (0.7 - r) * 0.1, false); h.rotation.x = Math.PI / 2; hed.add(h); } hed.position.set(2.7, 2, KZ - 0.15); s.add(hed); }
  let hx = 2.7, hy = 2, hedFaz = 0;
  function hedefKoy() { hx = sec([-1, 1]) * rast(1.6, 2.95); hy = rast(0.75, 2.15); m.gecis(0.35, (k) => hed.scale.setScalar(Math.max(0.01, k)), EGRI.geri); }

  let skor = 0, gol = 0, can = 3, seri = 0, durum = "hazir", at = null, dal = null, bitti = false;
  function sut(tx, ty, sure, falso) {
    durum = "ucus"; at = { t: 0, tx, ty, sure, falso, dir: false }; hisirti(0.12, 0.5, 300, 0.6); ses(170, 0.14, "sine", 0.4, 70); titre(20); m.toz(new T.Vector3(0, 0, 0), 0x9be07a, 7);
    // Kaleci: goller arttıkça daha doğru okur, daha hızlı uçar
    const oku = Math.random() < kis(0.36 + gol * 0.026, 0, 0.8), yan = oku ? tx + rast(-0.7, 0.7) : sec([-2.6, 0, 2.6, -tx]); dal = { x: kis(yan, -2.9, 2.9), y: oku ? kis(ty + rast(-0.4, 0.4), 0.4, 2.4) : rast(0.5, 1.8), g: 0.17 - Math.min(0.09, gol * 0.005), s: 0.44 - Math.min(0.12, gol * 0.007), t: 0 };
  }
  const topYer = (k, v) => v.set(at.tx * k + at.falso * Math.sin(k * Math.PI), ara(0.27, at.ty, Math.pow(k, 0.85)) + Math.sin(k * Math.PI) * (0.35 + at.sure * 0.4), KZ * k);
  function kurtardiMi() { // kalecinin ayak–el doğrusuna uzaklık
    const g = kal.g, a = g.rotation.z, bx = g.position.x, by = g.position.y, L = 2.25, ux = -Math.sin(a), uy = Math.cos(a), t = kis((top.position.x - bx) * ux + (top.position.y - by) * uy, 0.1, L), dx = top.position.x - bx - ux * t, dy = top.position.y - by - uy * t; return Math.hypot(dx, dy) < 0.68;
  }
  function sonuc(ad) {
    const p = top.position.clone();
    if (ad === "gol") {
      gol++; seri++; const isabet = Math.hypot(p.x - hx, p.y - hy) < 0.85, kose = Math.abs(p.x) > 2.5, k = 100 + (seri - 1) * 20 + (kose ? 50 : 0) + (isabet ? 150 : 0); skor += k; cosku = 1; agVur = { x: p.x, y: p.y - KY / 2, t: 0 };
      m.konfeti(p.clone().setZ(KZ + 0.6), isabet ? 70 : 34, 1.1); E.basari(); hisirti(1.4, 0.32, 900, 0.3); titre([20, 30, 40]); m.yazi(p, "+" + k, "#fff27a", true); ui.mesaj(isabet ? "Tam hedef! Goool!" : kose ? "Doksana! Goool!" : seri > 2 ? "Goool ×" + seri : "Goool!"); ui.skor(skor);
    } else { can--; seri = 0; ui.can(can, 3); E.uzgun(); titre([40, 30, 40]); ui.mesaj(ad === "kurtar" ? "Kaleci çıkardı!" : ad === "direk" ? "Direkten döndü!" : "Dışarı!"); if (ad === "kurtar") { m.patla(p, 0xffffff, 10); } if (ad === "direk") { ses(900, 0.5, "triangle", 0.2, 850); m.sars(0.15); } }
    ui.bilgi(gol + " gol"); durum = "son"; m.sonra(1.15, yeni);
  }
  function yeni() {
    if (can <= 0) { bitti = true; return ui.bitti(skor, `${gol} gol attın`); }
    if (Math.floor(gol / 5) !== kNo) { kaleci(Math.floor(gol / 5)); ui.mesaj("Yeni kaleci: " + ["Bal", "Paytak", "Tarçın", "Kızıl"][kNo % 4] + "!"); E.islik(); }
    at = dal = null; durum = "hazir"; top.position.set(0, 0.27, 0); top.rotation.set(0, 0, 0); m.gecis(0.25, (k) => top.scale.setScalar(Math.max(0.01, k)), EGRI.geri); kal.g.position.set(0, 0, KZ + 0.35); kal.g.rotation.set(0, 0, 0); hedefKoy(); for (const q of izler) q.position.y = -5;
  }
  const v = new T.Vector3();
  function dunya(dt) {
    tribun(dt); kal.kirp(dt); hedFaz += dt; hed.position.set(hx + (gol > 7 ? Math.sin(hedFaz * 1.4) * 0.7 : 0), hy, KZ - 0.15); hed.rotation.z += dt;
    const p = arka.geometry.attributes.position; if (agVur) { agVur.t += dt; const g = Math.exp(-agVur.t * 3.2) * Math.cos(agVur.t * 13) * 0.85; for (let i = 0; i < p.count; i++) { const dx = p.getX(i) - agVur.x, dy = p.getY(i) - agVur.y; p.setZ(i, agTemel[i * 3 + 2] - g * Math.exp(-(dx * dx + dy * dy) * 0.55)); } p.needsUpdate = true; if (agVur.t > 1.6) agVur = null; }
    if (durum === "hazir") { kal.yuru(m.z * 7, 0.3); kal.g.position.x = Math.sin(m.z * (1.5 + gol * 0.04)) * Math.min(1.1, 0.35 + gol * 0.05); kal.kol.forEach((k) => { k.k.rotation.z = k.s * 1.3; }); kal.bak(0, -0.4); }
  }
  const api = {
    d: () => ({ bitti, skor, durum, can, gol, kx: kal.g.position.x }), bosta: dunya,
    adim(dt) {
      dunya(dt);
      if (dal && durum !== "hazir") { dal.t += dt; const k = EGRI.cikis(kis((dal.t - dal.g) / dal.s)); if (dal.x0 === undefined) dal.x0 = kal.g.position.x; const yan = kis((dal.x - dal.x0) / 2.6, -1, 1), d2 = Math.abs(dal.x - dal.x0); kal.g.rotation.z = -yan * 1.25 * k; kal.g.position.x = ara(dal.x0, dal.x0 + (dal.x - dal.x0) * (d2 > 1.4 ? 0.45 : 1), k); const kon = kis((dal.t - dal.g - dal.s) / 0.5); kal.g.position.y = (Math.sin(k * 1.57) * Math.max(0, dal.y - 0.9 + (d2 > 1.4 ? 0.35 : 0))) * (1 - kon) + kon * 0.25 * Math.abs(yan); kal.yuru(0, 0); kal.kol.forEach((q) => { q.k.rotation.z = q.s * ara(1.3, 2.9, k); }); if (durum === "son" && seri === 0 && !at.dir && at.sonucAd === "kurtar") kal.kol.forEach((q) => { q.k.rotation.z = q.s * (2.5 + Math.sin(m.z * 16) * 0.3); }); }
      if (durum === "ucus") {
        at.t += dt; const k = at.t / at.sure; topYer(Math.min(1, k), v); top.position.copy(v); top.rotation.x -= dt * 16; top.rotation.y += at.falso * dt * 14; iz();
        if (k >= 0.955) { const yanD = Math.abs(Math.abs(at.tx) - KG) < 0.24 && at.ty < KY + 0.2, ustD = Math.abs(at.ty - KY - 0.05) < 0.2 && Math.abs(at.tx) < KG + 0.2; let ad = "dis"; if (kurtardiMi()) ad = "kurtar"; else if (yanD || ustD) ad = "direk"; else if (Math.abs(at.tx) < KG && at.ty < KY) ad = "gol"; at.sonucAd = ad; at.v = ad === "gol" ? new T.Vector3(at.tx * 0.3, 0, -3) : ad === "dis" ? new T.Vector3(at.tx / at.sure, 1, KZ / at.sure) : new T.Vector3(top.position.x * 0.7 + rast(-1, 1), 3, 7); sonuc(ad); }
      } else if (durum === "son" && at) { const p = top.position, q = at.v; q.y -= 13 * dt; p.addScaledVector(q, dt); if (p.y < 0.27) { p.y = 0.27; q.y *= -0.5; q.x *= 0.85; q.z *= 0.85; } if (at.sonucAd === "gol" && p.z < KZ - 1.3) { p.z = KZ - 1.3; q.z = 0.3; } if (at.sonucAd === "dis" && p.z < KZ - 3 && p.y < 1.1) q.z = Math.abs(q.z) * 0.4; top.rotation.x -= dt * 7; iz(); }
    },
    birak(p, h) {
      if (durum !== "hazir" || h.iptal || h.dy > -28) return; const u = Math.hypot(h.dx, h.dy);
      // Top, parmağın bittiği yere gider
      const y = Math.min(p.y, 0.95), b = m.isin({ x: p.x, y }, "z", KZ); const tx = kis(b.x, -6, 6), ty = kis(b.y, 0.27, 5);
      // Falso: yolun kirişten sapması
      let sap = 0; const A = h.yol[0]; for (const q of h.yol) { const c = ((q[0] - A[0]) * h.dy - (q[1] - A[1]) * h.dx) / u; if (Math.abs(c) > Math.abs(sap)) sap = c; }
      const hz = u / m.H / Math.max(0.05, h.sure); sut(tx, ty, kis(1.02 - hz * 0.14, 0.52, 0.95), kis(-sap / m.W * 9, -2.4, 2.4));
    },
    vur: sut
  };
  function iz() { for (let i = izler.length - 1; i > 0; i--) izler[i].position.copy(izler[i - 1].position); izler[0].position.copy(top.position); }
  ui.can(3, 3); ui.bilgi("0 gol"); return api;
}
