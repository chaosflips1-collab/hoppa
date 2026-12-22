/* Meyve Dilimi: havaya fırlayan meyveleri parmağınla kes */
import { T, EGRI, kis, rast, sec } from "../motor.js";
import { M, MB, R, ag, kure, silindir, grup, dokuYap, hayvan } from "../kit.js";
import { MEYVE, meyve, yarim } from "../meyve.js";
import { ses, E, titre, tirman, hisirti } from "../ses.js";

const G = 11, TUR = [1, 3, 4, 5, 7, 8, 9, 10], BOY = { 1: 0.72, 3: 0.75, 4: 0.72, 5: 0.82, 7: 0.85, 8: 0.98, 9: 1.08, 10: 1.25 };
export default function (m, ui, secim) {
  const s = m.sahne; m.gok("#2b7a78", "#17464f"); m.gunesYon.set(-4, 7, 12); m.golge(9); m.kamera([0, 0, 17], [0, 0, 0], 44, 3.7);
  const duvar = ag(new T.PlaneGeometry(44, 26), M(0xffffff, { roughness: 0.85, map: dokuYap(1024, 1024, (x, w, h) => { const R0 = ["#2f8f8a", "#2a8480", "#34988f", "#2c8a86"]; for (let i = 0; i < 8; i++) { const y = i * 128; x.fillStyle = R0[i % 4]; x.fillRect(0, y, w, 128); x.strokeStyle = "rgba(255,255,255,.07)"; x.lineWidth = 3; for (let k = 0; k < 5; k++) { x.beginPath(); const a = y + 18 + k * 22; x.moveTo(0, a); x.bezierCurveTo(w * 0.3, a + rast(-9, 9), w * 0.6, a + rast(-9, 9), w, a); x.stroke(); } x.fillStyle = "rgba(10,40,45,.55)"; x.fillRect(0, y, w, 5); x.fillStyle = "rgba(255,255,255,.12)"; x.fillRect(0, y + 5, w, 3); const d = (i * 377) % w; x.fillStyle = "rgba(10,40,45,.5)"; x.fillRect(d, y, 5, 128); } }, 2.4, 1.4) }), 0, 0, -3); duvar.castShadow = false; s.add(duvar);
  const usta = hayvan(secim.karakter || "ayi"); usta.g.scale.setScalar(1.5); usta.g.position.set(0, -6.3, -1.2); s.add(usta.g); { const b = ag(new T.TorusGeometry(0.56, 0.09, 8, 28), 0xe63946, 0, 1.27, 0); b.rotation.x = Math.PI / 2; usta.gv.add(b, ag(kure(0.12, 10), 0xe63946, 0.12, 1.27, -0.58)); }
  const bomba = () => { const g = grup(ag(kure(0.78, 26), M(0x23232e, { roughness: 0.25 })), ag(silindir(0.2, 0.24, 0.24, 14), 0x55586a, 0, 0.8), ag(silindir(0.045, 0.045, 0.4, 6), 0xd9b98a, 0.05, 1.05)); for (const r of [0.78, -0.78]) { const c = ag(new T.BoxGeometry(0.62, 0.15, 0.06), M(0xff3b52, { emissive: 0xff0022, emissiveIntensity: 0.5 }), 0, 0, 0.78, false); c.rotation.z = r; g.add(c); } return g; };
  const L = [], Y = []; let can = 3, skor = 0, bitti = false, bek = 0.6, dalgaNo = 0, kom = 0, komT = 0, komP = null, kesilen = 0, sevT = 0;
  function firlat(tur, x, vx, tepe) {
    const g = tur === "bomba" ? bomba() : meyve(tur), r = tur === "bomba" ? 0.78 : BOY[tur], altin = tur !== "bomba" && dalgaNo > 3 && Math.random() < 0.045; if (tur !== "bomba") g.scale.setScalar(r); if (altin) { const h = ag(new T.TorusGeometry(1.35, 0.09, 8, 36), M(0xffd23f, { emissive: 0xffaa00, emissiveIntensity: 0.6 })); g.add(h); }
    g.position.set(x, -8.6, 0); s.add(g); L.push({ tur, g, r, altin, vx, vy: Math.sqrt(2 * G * (tepe + 8.6)), dx: rast(-2, 2), dz: rast(-3, 3) }); ses(tur === "bomba" ? 150 : rast(260, 340), 0.2, "sine", 0.1, tur === "bomba" ? 90 : 620);
  }
  function dalga() {
    dalgaNo++; const z = kis(dalgaNo / 26), n = dalgaNo < 3 ? 1 : dalgaNo % 7 === 0 ? 5 + Math.floor(z * 3) : 1 + Math.floor(rast(1.4 + z * 3)), art = dalgaNo % 7 === 0 ? 0.07 : rast(0.08, 0.34);
    for (let i = 0; i < n; i++) m.sonra(i * art, () => { if (bitti) return; const x = rast(-2.5, 2.5); firlat(sec(TUR), x, -x * rast(0.1, 0.42) + rast(-0.35, 0.35), rast(0.8, 4.2)); });
    if (dalgaNo > 3 && Math.random() < 0.28 + z * 0.4) for (let i = 0; i < (z > 0.6 && Math.random() < 0.4 ? 2 : 1); i++) m.sonra(rast(0.1, 0.5), () => { if (!bitti) { const x = rast(-2.4, 2.4); firlat("bomba", x, -x * rast(0.1, 0.4), rast(0.5, 3.4)); } }); bek = n * art + rast(1.0, 1.7) - z * 0.35;
  }
  function leke(x, y, c) { const g = grup(), mt = MB({ color: c, transparent: true, opacity: 0.6, depthWrite: false }); for (let i = 0; i < 7; i++) { const a = rast(6.28), u = i ? rast(0.4, 1.3) : 0, q = ag(new T.CircleGeometry(i ? rast(0.1, 0.32) : 0.75, 18), mt, Math.cos(a) * u, Math.sin(a) * u, 0, false); g.add(q); } g.position.set(x * 1.15, y * 1.15, -2.93 + rast(0.03)); s.add(g); m.gecis(3, (k) => { mt.opacity = 0.6 * (1 - k); g.position.y -= 0.004; }, EGRI.giris, () => { s.remove(g); g.children.forEach((q) => q.geometry.dispose()); mt.dispose(); }); }
  const canGit = (t) => { can--; ui.can(can, 3); if (can <= 0) son(); else if (t) ui.mesaj(t); };
  function kes(o, dx, dy) {
    o.yok = true; s.remove(o.g); const p = o.g.position, u = Math.hypot(dx, dy) || 1, n = new T.Vector3(-dy / u, dx / u, 0);
    if (o.tur === "bomba") { E.carp(); titre([80, 40, 120]); m.sars(0.6); m.patla(p, [0xffb02e, 0xff5a1f, 0x44444f], 44, 2, 1.6); m.toz(p, 0xdddddd, 18, 3); m.halka(p, 0xffb02e, 4, true); for (const q of L) if (q !== o && !q.yok) { q.vx += Math.sign(q.g.position.x - p.x) * 4; q.muaf = true; } return canGit("Bomba!"); }
    const c = MEYVE[o.tur]; kesilen++; for (const y of [1, -1]) { const h = yarim(o.tur), v = n.clone().multiplyScalar(y); h.scale.setScalar(o.r); h.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), v); h.position.copy(p).addScaledVector(v, 0.1); s.add(h); const e = v.clone().negate().cross(new T.Vector3(0, 0, 1)).normalize(); h.rotateOnWorldAxis(e, 0.75); Y.push({ g: h, vx: o.vx + v.x * 2.6, vy: Math.max(-1, o.vy * 0.5) + v.y * 2.6 + 1.2, vz: 1, e, d: rast(0.3, 1.5), t: 0 }); }
    m.patla(p, [c.ic, c.renk], 12, 1.3, 0.9); leke(p.x, p.y, c.ic); hisirti(0.12, 0.35, 3200, 1.4); ses(rast(620, 760), 0.09, "triangle", 0.1, 300); titre(12); kom++; komT = 0.28; komP = p.clone(); let pu = 10; if (o.altin) { pu = 100; m.konfeti(p, 50); m.yavas(1.2, 0.35); ui.mesaj("Altın meyve! +100"); E.altin(); if (can < 3) { can++; ui.can(can, 3); } } skor += pu; ui.skor(skor); if (kom > 1) tirman(kom - 1, 0.13); sevT = 0.5;
  }
  const son = () => { if (bitti) return; bitti = true; E.uzgun(); m.sonra(1.3, () => ui.bitti(skor, `${kesilen} meyve kestin`)); };
  // Kılıç izi
  const N = 14, izG = new T.BufferGeometry(); izG.setAttribute("position", new T.BufferAttribute(new Float32Array(N * 6), 3)); { const i = []; for (let k = 0; k < N - 1; k++) i.push(k * 2, k * 2 + 1, k * 2 + 2, k * 2 + 1, k * 2 + 3, k * 2 + 2); izG.setIndex(i); } const iz = new T.Mesh(izG, MB({ color: 0xffffff, side: T.DoubleSide, transparent: true, opacity: 0.92, depthTest: false })); iz.frustumCulled = false; iz.renderOrder = 9; s.add(iz); let P = [];
  function izCiz(dt) { for (const q of P) q.t -= dt; P = P.filter((q) => q.t > 0).slice(-N); iz.visible = P.length > 1; if (!iz.visible) return; const a = izG.attributes.position; for (let k = 0; k < N; k++) { const q = P[Math.min(k, P.length - 1)], o = P[Math.max(0, Math.min(k, P.length - 1) - 1)], r = P[Math.min(P.length - 1, k + 1)], x = r.x - o.x, y = r.y - o.y, u = Math.hypot(x, y) || 1, w = k >= P.length ? 0 : 0.17 * Math.sin((k + 0.6) / P.length * Math.PI) * Math.min(1, q.t * 9); a.setXYZ(k * 2, q.x - y / u * w, q.y + x / u * w, 2.4); a.setXYZ(k * 2 + 1, q.x + y / u * w, q.y - x / u * w, 2.4); } a.needsUpdate = true; }
  const son0 = new Map();
  function cizgi(id, p) { const q = m.isin(p, "z", 0), w = m.isin(p, "z", 2.4); P.push({ x: w.x, y: w.y, t: 0.17 }); const a = son0.get(id); son0.set(id, q); if (!a || bitti) return; const dx = q.x - a.x, dy = q.y - a.y, l2 = dx * dx + dy * dy; if (l2 < 0.0004) return; for (const o of L) { if (o.yok) continue; const g = o.g.position, t = kis(((g.x - a.x) * dx + (g.y - a.y) * dy) / l2), u = Math.hypot(a.x + dx * t - g.x, a.y + dy * t - g.y); if (u < o.r * (o.tur === "bomba" ? 0.85 : 1.12)) kes(o, dx, dy); } }
  function ucur(dt) {
    for (let i = L.length - 1; i >= 0; i--) { const o = L[i], g = o.g; if (o.yok) { L.splice(i, 1); continue; } o.vy -= G * dt; g.position.x += o.vx * dt; g.position.y += o.vy * dt; g.rotation.x += o.dx * dt * 0.4; g.rotation.z += o.dz * dt * 0.6; if (o.tur === "bomba" && Math.random() < dt * 40) m._at(m.pToz, { x: g.position.x - Math.sin(g.rotation.z) * 1.2, y: g.position.y + Math.cos(g.rotation.z) * 1.2, z: 0.3, vx: rast(-1, 1), vy: rast(1, 2), vz: 0, r: 0, dr: 0, t: 0.25, g: 0, s: 0.8, sr: 1, c: sec([0xffe14d, 0xff8a1f]) }); if (g.position.y < -8.8 && o.vy < 0) { s.remove(g); L.splice(i, 1); if (o.tur !== "bomba" && !o.muaf && !bitti) { ses(200, 0.25, "sawtooth", 0.07, 90); titre(40); m.yazi(new T.Vector3(kis(g.position.x, -2.8, 2.8), -5.2, 0), "Kaçtı!", "#ff8fa3", true); canGit(); } } }
    for (let i = Y.length - 1; i >= 0; i--) { const o = Y[i]; o.vy -= G * 1.15 * dt; o.g.position.x += o.vx * dt; o.g.position.y += o.vy * dt; o.g.position.z += o.vz * dt; o.g.rotateOnWorldAxis(o.e, o.d * dt); if (o.g.position.y < -10) { s.remove(o.g); Y.splice(i, 1); } }
  }
  const dunya = (dt) => { usta.kirp(dt); sevT -= dt; if (sevT > 0) usta.sevin(m.z); else usta.bekle(m.z); const o = L[0]; usta.bak(o ? kis(o.g.position.x / 3, -1, 1) : 0, 1); };
  // Giriş vitrini
  const vit = [[10, -1.6, 2.6], [3, 1.7, 3.4], [8, 1.5, 0.3], [1, -1.9, -0.6], [5, 0, 4.9]].map(([k, x, y]) => { const g = meyve(k); g.scale.setScalar(BOY[k]); g.position.set(x, y, 0); s.add(g); return { g, y, f: rast(6) }; });
  const api = {
    d: () => ({ bitti, skor, can, L: L.map((o, i) => ({ i, b: o.tur === "bomba", x: o.g.position.x, y: o.g.position.y, vy: o.vy })) }), kesNo(i) { const a = rast(-0.8, 0.8); if (L[i] && !L[i].yok) kes(L[i], Math.cos(a), Math.sin(a)); }, goster(l) { vit.forEach((v) => s.remove(v.g)); for (const [k, x, y, a] of l) { firlat(k, x, 0, 0); const o = L[L.length - 1]; o.g.position.set(x, y, 0); o.vy = 1; if (a !== undefined) kes(o, Math.cos(a), Math.sin(a)); } },
    bosta(dt) { dunya(dt); for (const v of vit) { v.g.position.y = v.y + Math.sin(m.z * 1.6 + v.f) * 0.25; v.g.rotation.z = Math.sin(m.z * 1.1 + v.f) * 0.3; } },
    adim(dt) { while (vit.length) { const v = vit.pop(); m.gecis(0.4, (k) => { v.g.position.y = v.y - k * 14; }, EGRI.giris, () => s.remove(v.g)); } dunya(dt); ucur(dt); izCiz(dt); if (komT > 0) { komT -= dt; if (komT <= 0) { if (kom > 2) { const e = kom * 10; skor += e; ui.skor(skor); m.yazi(komP, `Kombo ×${kom} +${e}`, "#ffe14d", true); m.konfeti(komP, 14, 0.7); E.basari(); } kom = 0; } } if (bitti) return; bek -= dt; if (bek <= 0) dalga(); },
    bas(p) { son0.delete(p.id); P = []; cizgi(p.id, p); }, surukle(p) { cizgi(p.id, p); }, birak(p) { son0.delete(p.id); }
  };
  ui.can(3, 3); return api;
}
