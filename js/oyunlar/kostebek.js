/* Köstebek Partisi: 60 saniye, tokmağı indir, tavşana dokunma */
import { T, EGRI, ara, kis, rast, sec } from "../motor.js";
import { M, R, ag, kutu, kure, silindir, grup, tekle, dokuYap, hayvan, agac, cicek, cali, bulut } from "../kit.js";
import { ses, E, titre, tirman, hisirti } from "../ses.js";

export default function (m, ui) {
  const s = m.sahne; m.gok("#6fc9f5", "#e6f8d4"); m.kamera([0, 14.5, 12.6], [0, 0.2, -0.85], 30, 3.95); m.golge(8.5); m.gunesYon.set(-5, 13, 5);
  const cim = dokuYap(512, 512, (x) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? "#78bf55" : "#6cb34a"; x.fillRect(i * 128, j * 128, 128, 128); } x.strokeStyle = "rgba(255,255,255,.2)"; x.lineWidth = 4; for (let i = 0; i < 70; i++) { const a = rast(512), b = rast(512); x.beginPath(); x.moveTo(a, b); x.lineTo(a + 4, b - 12); x.stroke(); } }, 5, 5);
  const ze = ag(new T.PlaneGeometry(40, 40), M(0xffffff, { map: cim, roughness: 1 })); ze.rotation.x = -Math.PI / 2; ze.castShadow = false; s.add(ze);
  for (let i = 0; i < 13; i++) { const c = grup(); for (let k = 0; k < 2; k++) { const p = ag(kutu(0.42, 1.2, 0.14, 0.12), 0xffffff, k * 0.55, 0.55); c.add(p); } c.add(ag(kutu(1.12, 0.15, 0.08, 0.03), 0xf4ead8, 0.27, 0.45, -0.1), ag(kutu(1.12, 0.15, 0.08, 0.03), 0xf4ead8, 0.27, 0.8, -0.1)); const t = tekle(c); t.position.set(-7.2 + i * 1.1, 0, -5.3); s.add(t); }
  [[-5, -7, 0, 1.6], [5.2, -7.2, 0, 1.8], [-1.6, -8.4, 1, 1.7], [2, -8, 1, 1.5], [-8, -6.6, 1, 1.6], [8, -6.8, 0, 1.6]].forEach((q) => { const a = agac(q[2], q[3]); a.position.set(q[0], 0, q[1]); s.add(a); });
  for (let i = 0; i < 16; i++) { const y = i % 2 ? 1 : -1, c = i % 5 === 0 ? cali() : cicek(sec([0xff6b8b, 0xffffff, 0xffa62b, 0xb079e8])); c.position.set(y * rast(3.7, 5.4), 0, rast(-4.6, 4.8)); s.add(c); }
  const delik = [], XS = [-2.25, 0, 2.25], ZS = [-3.1, -1.05, 1, 3.05];
  const TUR = {
    normal: () => hayvan("kostebek"),
    kask: () => { const h = hayvan("kostebek"), k = grup(ag(new T.SphereGeometry(0.62, 26, 12, 0, 6.283, 0, 1.45), M(0xffc928, { roughness: 0.25 }), 0, 1.3, 0), ag(silindir(0.64, 0.67, 0.07, 28), M(0xffb400, { roughness: 0.25 }), 0, 1.33, 0.05), ag(kutu(0.15, 0.12, 0.8, 0.05), 0xffe27a, 0, 1.69, 0)); k.children[0].scale.set(0.92, 0.66, 0.92); h.gv.add(k); h.kask = k; return h; },
    altin: () => { const h = hayvan("kostebek", { renk: 0xffc21a, karin: 0xfff0a8, ayak: 0xffe27a }); return h; },
    tavsan: () => hayvan("tavsan")
  };
  const AD = Object.keys(TUR), havuz = { normal: [], kask: [], altin: [], tavsan: [] };
  for (const z of ZS) for (const x of XS) {
    const g = grup(); const d = ag(new T.CircleGeometry(0.82, 36), new T.MeshBasicMaterial({ color: 0x3a2115 }), 0, 0.012, 0, false); d.rotation.x = -Math.PI / 2; g.add(d); const top = grup(); for (let i = 0; i < 15; i++) { const a = i / 15 * 6.283, q = ag(kure(rast(0.2, 0.29), 10), i % 2 ? 0x9b6238 : 0x87522d, Math.cos(a) * 0.93, 0.03, Math.sin(a) * 0.93); q.scale.y = 0.62; top.add(q); } g.add(tekle(top, 0.95)); g.position.set(x, 0, z); s.add(g); delik.push({ x, z, o: null });
  }
  // Tokmak
  const tok = grup(), bas = grup(ag(silindir(0.42, 0.42, 1, 26), M(0xe63946, { roughness: 0.3 })), ag(silindir(0.46, 0.46, 0.16, 26), 0xffffff, 0, 0.44), ag(silindir(0.46, 0.46, 0.16, 26), 0xffffff, 0, -0.44)), sap = ag(silindir(0.1, 0.12, 1.9, 12), 0xd99a5b, 1.05, 0, 0); sap.rotation.z = Math.PI / 2; tok.add(bas, sap); tok.visible = false; s.add(tok); let tokT = 9; const tokP = new T.Vector3();
  let sure = 60, skor = 0, seri = 0, vurulan = 0, can = 3, bitti = false, bek = 0.4, sonS = 99;
  function cikar() {
    const b = delik.filter((d) => !d.o); if (!b.length) return; const d = sec(b), g = 60 - sure, r = Math.random(); let t = "normal"; if (g > 6 && r < 0.17) t = "tavsan"; else if (g > 12 && r < 0.36) t = "kask"; else if (r > 0.94) t = "altin";
    const h = havuz[t].pop() || TUR[t](); if (h.kask) { h.kask.visible = true; h.kask.position.set(0, 0, 0); h.kask.rotation.set(0, 0, 0); } h.g.scale.setScalar(0.98); h.g.visible = true; h.g.position.set(d.x, -2, d.z); h.g.rotation.set(0, rast(-0.25, 0.25), 0); if (!h.g.parent) s.add(h.g);
    const zor = kis(g / 50); d.o = { h, t, f: 0, d: "cik", kal: (t === "altin" ? 0.65 : ara(1.35, 0.62, zor)) * rast(0.85, 1.2), can: t === "kask" ? 2 : 1 }; m.toz(new T.Vector3(d.x, 0, d.z), 0xb98a5e, 5); ses(rast(240, 330), 0.12, "sine", 0.1, 520);
  }
  function vur(d) {
    const o = d.o, p = new T.Vector3(d.x, 1.4, d.z); if (!o || o.d === "vur" || o.f < 0.03) return false; m.sars(0.1);
    if (o.t === "tavsan") { can--; seri = 0; ui.can(can, 3); ui.seri(0); ui.mesaj("Pamuk'a dokunma!"); E.uzgun(); titre([60, 40, 60]); m.yazi(p, "Ah!", "#ff8fa3", true); o.d = "vur"; o.f = 0; o.uz = true; if (can <= 0) son(); return true; }
    o.can--; E.vur(); titre(22);
    if (o.can > 0) { const k = o.h.kask; m.gecis(0.6, (q) => { k.position.set(q * 1.4, Math.sin(q * 2.6) * 2.4, -q * 0.6); k.rotation.z = -q * 7; }, EGRI.duz, () => { k.visible = false; }); o.kal += 0.7; o.h.ez(0.3); m.patla(p, 0xffc928, 8); ses(980, 0.2, "triangle", 0.14, 700); m.yazi(p, "Kask gitti!"); return true; }
    seri++; vurulan++; const k = Math.min(5, 1 + Math.floor(seri / 6)), pu = (o.t === "altin" ? 100 : o.t === "kask" ? 30 : 10) * k; skor += pu; o.d = "vur"; o.f = 0; tirman(seri % 11, 0.15); m.yazi(p, "+" + pu, o.t === "altin" ? "#ffe14d" : "#fff", o.t === "altin"); m.patla(p, o.t === "altin" ? [0xffe14d, 0xffffff] : [0xffffff, 0xffe14d, 0xff8fab], o.t === "altin" ? 26 : 10, 1.1, 0.9); if (o.t === "altin") { m.konfeti(p, 36); ui.mesaj("Altın köstebek! +2 sn"); sure = Math.min(60, sure + 2); E.altin(); } if (seri % 6 === 0 && k < 6) ui.mesaj("Seri " + seri + " · ×" + k); ui.skor(skor); ui.seri(k); return true;
  }
  function son() { if (bitti) return; bitti = true; E.islik(); m.sonra(1.2, () => ui.bitti(skor, `${vurulan} köstebek yakaladın`)); }
  function dunya(dt) {
    for (const d of delik) {
      const o = d.o; if (!o) continue; const h = o.h; o.f += dt; h.kirp(dt); let y = 0;
      if (o.d === "cik") { const k = Math.min(1, o.f / 0.2); y = ara(-2, -0.28, EGRI.geri(k)); h.bekle(m.z * 1.6); if (k >= 1 && o.f > 0.2 + o.kal) { o.d = "in"; o.f = 0; } h.kol.forEach((q) => { q.k.rotation.z = q.s * (1.9 + Math.sin(m.z * 12) * 0.4); }); }
      else if (o.d === "in") { y = ara(-0.28, -2, EGRI.giris(Math.min(1, o.f / 0.22))); if (o.f > 0.22) { if (o.t !== "tavsan" && !bitti && seri > 0) { seri = 0; ui.seri(0); } bosalt(d); continue; } }
      else { h.ez(Math.min(0.62, o.f * 9)); h.goz.forEach((g) => { g.e.scale.y = 0.14; }); y = o.f < 0.22 ? -0.28 : ara(-0.28, -2.2, EGRI.giris(kis((o.f - 0.22) / 0.2))); if (o.f > 0.44) { bosalt(d); continue; } }
      h.g.position.y = y;
    }
    tokT += dt; if (tokT < 0.34) { tok.visible = true; const k = tokT / 0.09, a = k < 1 ? ara(-1.3, 0.12, k * k) : ara(0.12, -0.5, kis((tokT - 0.16) / 0.18)); tok.position.set(tokP.x, tokP.y, tokP.z); tok.rotation.set(0, -0.5, 0); tok.rotateZ(-a); tok.position.y += Math.max(0, -a) * 0.9; tok.scale.setScalar(tokT > 0.26 ? Math.max(0.01, 1 - (tokT - 0.26) / 0.08) : 1); } else tok.visible = false;
  }
  function bosalt(d) { d.o.h.g.visible = false; havuz[d.o.t].push(d.o.h); d.o = null; }
  const vitrin = [[1, "normal"], [4, "kask"], [6, "tavsan"], [11, "altin"], [9, "normal"]];
  for (const [i, t] of vitrin) { const h = TUR[t](), d = delik[i]; h.g.scale.setScalar(0.98); h.g.position.set(d.x, -0.28, d.z); s.add(h.g); d.o = { h, t, f: 0.3, d: "cik", kal: 1e9, can: t === "kask" ? 2 : 1, vit: true }; }
  const api = {
    d: () => ({ bitti, skor, sure, can, acik: delik.map((d, i) => d.o && d.o.d === "cik" && d.o.f > 0.12 ? { i, t: d.o.t, x: d.x, z: d.z } : null).filter(Boolean) }),
    bosta(dt) { dunya(dt); }, vurNo(i) { tokP.set(delik[i].x, 1.55, delik[i].z); tokT = 0; vur(delik[i]); },
    adim(dt) {
      for (const d of delik) if (d.o && d.o.vit) { d.o.vit = false; d.o.kal = rast(0.4, 1.1); d.o.f = 0.2; } dunya(dt); if (bitti) return; sure -= dt; const c = Math.ceil(sure); if (c !== sonS) { sonS = c; ui.sure(Math.max(0, c), c <= 10); if (c <= 5 && c > 0) ses(880, 0.08, "square", 0.05); } if (sure <= 0) return son();
      bek -= dt; if (bek < 0) { const zor = kis((60 - sure) / 50); bek = ara(0.8, 0.34, zor) * rast(0.7, 1.2); cikar(); if (zor > 0.4 && Math.random() < 0.3) cikar(); }
    },
    bas(p) {
      if (bitti) return; let e = null, eu = 1e9; const v = new T.Vector3(); for (const d of delik) { v.set(d.x, d.o ? 0.75 : 0.2, d.z).project(m.cam); const u = Math.hypot((v.x - p.x) * m.W, (v.y - p.y) * m.H) / 2 - (d.o ? 14 : 0); if (u < eu) { eu = u; e = d; } }
      tokP.set(e.x, e.o ? 1.55 : 0.5, e.z); tokT = 0; if (!vur(e)) { hisirti(0.1, 0.2, 400); m.toz(new T.Vector3(e.x, 0.1, e.z), 0xb98a5e, 6); if (seri) { seri = 0; ui.seri(0); } }
    }
  };
  ui.sure(60); ui.can(3, 3); return api;
}
