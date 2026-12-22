/* Zıp Zıp Göl: basılı tut, bırak, yaprağın ortasına in */
import { T, EGRI, kis, rast, sec, yak } from "../motor.js";
import { M, R, ag, kutu, kure, silindir, grup, tekle, dokuYap, hayvan, cicek } from "../kit.js";
import { ses, E, titre, tirman, hisirti } from "../ses.js";

export default function (m, ui, secim) {
  const s = m.sahne; m.gok("#7fdcd0", "#2fa9b8"); m.kamera([7.5, 9.5, 9], [0, 0, 0], 38, 3.7); m.golge(9); m.gunesYon.set(-4, 13, 7); m.gokIsik.groundColor.set(0x7fc9c4);
  const suD = dokuYap(512, 512, (x) => { x.fillStyle = "#36b3bf"; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 46; i++) { x.strokeStyle = i % 2 ? "rgba(255,255,255,.17)" : "rgba(10,110,130,.18)"; x.lineWidth = rast(4, 9); x.lineCap = "round"; const a = rast(512), b = rast(512), w = rast(20, 60); for (const o of [-512, 0, 512]) { x.beginPath(); x.moveTo(a + o, b); x.quadraticCurveTo(a + o + w / 2, b - 11, a + o + w, b); x.stroke(); } } }, 7, 7);
  const su = ag(new T.PlaneGeometry(90, 90), M(0xffffff, { map: suD, roughness: 0.25 }), 0, -0.55, 0); su.rotation.x = -Math.PI / 2; su.castShadow = false; s.add(su);

  // Yaprak türleri: hepsinin üstü y=0
  const damar = dokuYap(256, 256, (x) => { x.fillStyle = "#62c552"; x.fillRect(0, 0, 256, 256); x.strokeStyle = "#8fe070"; x.lineWidth = 6; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; x.beginPath(); x.moveTo(128, 128); x.lineTo(128 + Math.cos(a) * 128, 128 + Math.sin(a) * 128); x.stroke(); } x.strokeStyle = "rgba(47,140,58,.35)"; x.lineWidth = 10; x.beginPath(); x.arc(128, 128, 112, 0, 7); x.stroke(); });
  const TUR = {
    yaprak(r) { const g = grup(), a = new T.CylinderGeometry(r, r * 0.94, 0.16, 40, 1, false, 0.22, 6.283 - 0.44), y = ag(a, [R(0x3f9e45, 0.6), M(0xffffff, { map: damar, roughness: 0.5 }), R(0x3f9e45)], 0, -0.08); y.rotation.y = rast(6); g.add(y); if (Math.random() < 0.5) { const c = lotus(); c.position.set(Math.cos(1) * r * 0.86, -0.02, -Math.sin(1) * r * 0.86); c.scale.setScalar(0.6); g.add(c); } return g; },
    kutuk(r) { const g = grup(ag(silindir(r, r * 1.03, 0.9, 32), 0x8a5a34, 0, -0.46), ag(silindir(r * 0.94, r * 0.94, 0.04, 32), 0xf0c48a, 0, -0.01)); for (const k of [0.3, 0.55, 0.78]) { const h = ag(new T.TorusGeometry(r * k, 0.022, 6, 36), 0xc48b52, 0, 0.012); h.rotation.x = Math.PI / 2; g.add(h); } g.add(ag(kure(0.16, 10), 0x6cc24a, r * 0.8, -0.1, r * 0.55)); return g; },
    mantar(r) { const g = grup(), k = ag(new T.SphereGeometry(r * 1.08, 32, 12, 0, 6.283, 0, 1.57), 0xe63946, 0, -0.42); k.scale.y = 0.42 / (r * 1.08); g.add(k, ag(silindir(r * 0.42, r * 0.5, 0.8, 20), 0xfff3dc, 0, -0.75)); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283, b = ag(kure(0.13, 12), 0xffffff, Math.cos(a) * r * 0.75, -0.12, Math.sin(a) * r * 0.75); b.scale.y = 0.45; g.add(b); } return g; },
    kaplumba(r) { const g = grup(), k = ag(new T.SphereGeometry(r * 1.05, 28, 14, 0, 6.283, 0, 1.57), 0x3f9a6b, 0, -0.44); k.scale.y = 0.44 / (r * 1.05); g.add(k); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283, b = ag(silindir(r * 0.24, r * 0.24, 0.06, 6), 0x66c88f, Math.cos(a) * r * 0.62, -0.09, Math.sin(a) * r * 0.62); b.rotation.set(Math.sin(a) * 0.42, 0, -Math.cos(a) * 0.42); g.add(b); } g.add(ag(silindir(r * 0.27, r * 0.27, 0.05, 6), 0x66c88f, 0, -0.015)); const b = ag(kure(0.26, 16), 0x9bd96b, 0, -0.34, r * 1.2); g.add(b); for (const q of [-1, 1]) g.add(ag(kure(0.055, 8), 0x1c1420, q * 0.12, -0.26, r * 1.2 + 0.2)); return g; },
    simit(r) { const g = grup(), t = ag(new T.TorusGeometry(r * 0.78, 0.24, 16, 40), 0xff5d73, 0, -0.24); t.rotation.x = Math.PI / 2; g.add(t, ag(silindir(r * 0.7, r * 0.7, 0.06, 32), 0xfff6e6, 0, -0.03)); for (let i = 0; i < 4; i++) { const q = ag(new T.TorusGeometry(r * 0.78, 0.25, 16, 8, 0.45), 0xffffff, 0, -0.24); q.rotation.set(Math.PI / 2, 0, i * 1.57); g.add(q); } return g; }
  };
  function lotus() { const g = grup(ag(kure(0.13, 10), 0xffc928, 0, 0.14)); for (let k = 0; k < 2; k++) for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283 + k * 0.45, p = ag(kure(0.2, 10), k ? 0xffd0e2 : 0xff9cc0, Math.cos(a) * (0.26 - k * 0.08), 0.12 + k * 0.06, Math.sin(a) * (0.26 - k * 0.08)); p.scale.set(0.5, 1.15, 0.28); p.rotation.set(0, -a + 1.57, 0); p.rotateX(0.75 - k * 0.35); g.add(p); } return tekle(g); }
  // Uzak süs yaprakları
  const susler = []; for (let i = 0; i < 26; i++) { const g = i % 3 ? TUR.yaprak(rast(0.35, 0.7)) : lotus(); const q = i % 3 ? tekle(g.clone(), 0.6) : g; if (i % 3) { q.material = R(0x4fb35a, 0.6); } q.position.set(rast(-16, 16), -0.5, rast(-16, 16)); s.add(q); susler.push(q); }

  const K = hayvan(secim.karakter || "kurbaga"); K.g.scale.setScalar(0.72); s.add(K.g);
  const yaprak = []; const pz = new T.Vector3(); let yon = "x", hedef = 0, skor = 0, seri = 0, guc = 0, basili = false, durum = "bekle", ucus = null, bitti = false, adet = 0; const kam = new T.Vector3();
  function ekle(x, z, r, tip) { const o = { g: TUR[tip](r), x, z, r, tip, dx: 0, faz: rast(6) }; o.g.position.set(x, 0, z); s.add(o.g); m.gecis(0.45, (k) => { o.g.scale.setScalar(Math.max(0.01, k)); }, EGRI.geri); yaprak.push(o); return o; }
  function sonraki() {
    const son = yaprak[yaprak.length - 1]; adet++; const zor = kis(adet / 45); yon = Math.random() < 0.5 ? "x" : "z";
    const r = rast(1.15 - zor * 0.45, 1.3 - zor * 0.4), u = rast(2.7, 4 + zor * 1.1), tip = adet % 9 === 0 ? "simit" : sec(["yaprak", "yaprak", "kutuk", "mantar", "kaplumba"]);
    const o = ekle(son.x + (yon === "x" ? -0 + u * 1 : 0), son.z - (yon === "z" ? u : 0), r, tip); if (yon === "x") o.g.rotation.y = 0;
    if (tip === "kaplumba" && adet > 6) { o.sal = rast(0.25, 0.45) + zor * 0.3; o.ax = yon; o.x0 = o.x; o.z0 = o.z; }
    if (yaprak.length > 7) { const e = yaprak.shift(); hedef--; m.gecis(0.4, (k) => { e.g.position.y = -k * 1.5; }, EGRI.giris, () => s.remove(e.g)); }
  }
  ekle(0, 0, 1.25, "yaprak"); sonraki(); hedef = 1;
  const nis = ag(new T.RingGeometry(0.24, 0.32, 28), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.75, depthWrite: false }), 0, 0.02, 0, false); nis.rotation.x = -Math.PI / 2; s.add(nis);
  // Güç çubuğu: karakterin etrafında dolan halka
  const gH = ag(new T.RingGeometry(0.8, 0.98, 40), new T.MeshBasicMaterial({ color: 0xffe14d, transparent: true, opacity: 0.95, side: T.DoubleSide, depthWrite: false }), 0, 0.05, 0, false); gH.rotation.x = -Math.PI / 2; gH.visible = false; s.add(gH);
  const HMAX = 6.6;
  function birak() {
    if (!basili) return; basili = false; gH.visible = false; const u = guc * HMAX, h = yaprak[hedef]; durum = "ucus";
    const dx = h.x - pz.x, dz = h.z - pz.z, L = Math.hypot(dx, dz) || 1; ucus = { t: 0, x0: pz.x, z0: pz.z, x1: pz.x + dx / L * u, z1: pz.z + dz / L * u, sure: 0.42 + u * 0.045, h: 1.5 + u * 0.2 }; ses(260, 0.3, "sine", 0.22, 620 + guc * 300); m.toz(pz, 0xffffff, 5); guc = 0;
  }
  function in_() {
    const h = yaprak[hedef], e = yaprak[hedef - 1], d = Math.hypot(pz.x - h.x, pz.z - h.z);
    if (d < h.r + 0.12) {
      durum = "bekle"; m.gecis(0.32, (k) => { h.g.position.y = -Math.sin(k * Math.PI) * 0.22; }); const orta = d < 0.33;
      if (orta) { seri++; const p = 2 + seri * 2; skor += p; m.halka(new T.Vector3(h.x, 0.06, h.z), 0xffffff, h.r * 1.5); if (seri > 1) m.halka(new T.Vector3(h.x, 0.07, h.z), 0xffe14d, h.r * 2.1); m.konfeti(new T.Vector3(pz.x, 0.6, pz.z), 10 + seri * 5, 0.7); tirman(seri, 0.2); titre(18); m.yazi(new T.Vector3(pz.x, 1.7, pz.z), "+" + p, "#fff27a", true); ui.mesaj(seri > 1 ? "Tam orta ×" + seri : "Tam orta!"); }
      else { seri = 0; skor += 1; E.pof(); m.yazi(new T.Vector3(pz.x, 1.7, pz.z), "+1"); }
      if (h.tip === "simit") { skor += 5; ui.mesaj("Can simidi +5"); E.altin(); }
      m.toz(pz, 0xffffff, 5); hedef++; sonraki(); ui.skor(skor); ui.bilgi(adet - 1 + ". yaprak");
    } else if (Math.hypot(pz.x - e.x, pz.z - e.z) < e.r + 0.1) { durum = "bekle"; seri = 0; E.pof(); }
    else { durum = "bat"; bitti = true; m.patla(new T.Vector3(pz.x, -0.4, pz.z), [0xffffff, 0xa9ecf2, 0x5fd0dc], 34, 1.4, 1.2); for (let i = 0; i < 3; i++) m.sonra(i * 0.16, () => m.halka(new T.Vector3(pz.x, -0.5, pz.z), 0xffffff, 2.4)); hisirti(0.5, 0.45, 700, 0.5); ses(500, 0.45, "sine", 0.2, 90); titre([50, 30, 80]); m.sonra(1.35, () => ui.bitti(skor, `${adet - 1} yaprak geçtin`)); }
  }
  const dunya = (dt) => { suD.offset.x += dt * 0.006; suD.offset.y += dt * 0.004; for (const y of yaprak) if (y.sal) { const a = Math.sin(m.z * 1.5 + y.faz) * y.sal; if (y !== yaprak[hedef - 1]) { if (y.ax === "x") y.x = y.x0 + a; else y.z = y.z0 + a; y.g.position.x = y.x; y.g.position.z = y.z; } } K.kirp(dt); };
  const api = {
    d: () => { const h = yaprak[hedef]; return { bitti, skor, durum, uzak: h ? Math.hypot(h.x - pz.x, h.z - pz.z) / HMAX : 0, guc }; },
    bosta(dt) { dunya(dt); K.bekle(m.z); yer(0); },
    adim(dt) {
      dunya(dt); const h = yaprak[hedef] || yaprak[yaprak.length - 1];
      if (durum === "bekle") { if (basili) { guc = Math.min(1, guc + dt * 0.72); K.bekle(m.z); K.ez(0.12 + guc * 0.42); const e = yaprak[hedef - 1]; e.g.position.y = -guc * 0.16; pz.y = -guc * 0.16; gH.visible = true; gH.geometry.dispose(); gH.geometry = new T.RingGeometry(0.8, 0.98, 40, 1, 0, Math.max(0.01, guc * 6.283)); gH.position.set(pz.x, 0.06, pz.z); if (Math.random() < dt * 14) ses(180 + guc * 500, 0.05, "sine", 0.05); } else { K.bekle(m.z); pz.y = 0; } }
      if (durum === "ucus") { ucus.t += dt; const k = Math.min(1, ucus.t / ucus.sure); pz.set(ucus.x0 + (ucus.x1 - ucus.x0) * k, Math.sin(k * Math.PI) * ucus.h, ucus.z0 + (ucus.z1 - ucus.z0) * k); K.yuru(1, 0.3); K.gv.rotation.x = k * 6.283; K.kanatlan(m.z, 0.3); if (k >= 1) { pz.y = 0; K.gv.rotation.x = 0; in_(); } }
      if (durum === "bat") { pz.y -= dt * 5; }
      yer(dt, h);
    },
    bas() { if (durum === "bekle" && !bitti) { basili = true; guc = 0; } }, birak() { birak(); },
    tus(k) { if (k === "Space") api.bas(); }, tusBirak(k) { if (k === "Space") birak(); }
  };
  function yer(dt, h = yaprak[hedef]) {
    K.g.position.copy(pz); const a = Math.atan2(h.x - pz.x, h.z - pz.z); if (durum === "bekle") { let f = a - K.g.rotation.y; f = Math.atan2(Math.sin(f), Math.cos(f)); K.g.rotation.y += f * yak(10, dt); }
    nis.position.set(h.x, 0.025, h.z); nis.scale.setScalar(1 + Math.sin(m.z * 5) * 0.12);
    kam.lerp(new T.Vector3((pz.x + h.x) / 2, 0, (pz.z + h.z) / 2), dt ? yak(4, dt) : 1); m.kamPos.set(kam.x - 6.2, 10.2, kam.z + 9.2); m.kamBak.set(kam.x, 0.3, kam.z); m.gunesYer(kam.x, 0, kam.z); su.position.x = Math.round(kam.x / 12.857) * 12.857; su.position.z = Math.round(kam.z / 12.857) * 12.857;
    for (const q of susler) { if (q.position.x < kam.x - 17) q.position.x += 34; if (q.position.z > kam.z + 17) q.position.z -= 34; }
  }
  ui.bilgi("0. yaprak"); return api;
}
