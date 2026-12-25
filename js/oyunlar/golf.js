/* Mini Golf: çek, nişan al, bırak. Dokuz delik. */
import { T, EGRI, kis, rast, yak } from "../motor.js";
import { M, MB, R, ag, kutu, kure, silindir, grup, hayvan, agac, cicek, cali, dokuYap, tekle } from "../kit.js";
import { desenli } from "../ortak.js";
import { ses, E, titre, tirman, hisirti } from "../ses.js";

/* Alan x -3.5..3.5, z -8..6. top, delik, par; k: duvar [x,z,en,boy]; m: mantar; kum, su: [x,z,en,boy]; don: dönen kol [x,z,boy,hız]; git: kayan duvar [x,z,en,boy,genlik,hız] */
const BOL = [
  { t: [0, 4.6], d: [0, -5.6], par: 2, k: [[-2.6, -1, 1.8, 0.5], [2.6, -1, 1.8, 0.5]] },
  { t: [-2, 4.6], d: [2, -5.6], par: 2, k: [[-1.3, 0.2, 4.4, 0.6]] },
  { t: [0, 4.6], d: [0, -5.8], par: 2, m: [[-1.5, -1.2], [1.5, -1.2], [0, 1.2]], kum: [[0, -3.6, 2.6, 1.2]] },
  { t: [2.3, 4.6], d: [-2.3, -5.8], par: 3, k: [[1.3, 1.6, 4.4, 0.6], [-1.3, -2.4, 4.4, 0.6]] },
  { t: [0, 4.6], d: [0, -5.8], par: 2, don: [[0, -0.6, 4.6, 1.3]] },
  { t: [-2.2, 4.6], d: [2.2, -5.4], par: 3, su: [[1.4, -0.6, 4.2, 2.2]], m: [[-2.4, -4.2]] },
  { t: [0, 4.6], d: [0, -6.2], par: 3, git: [[0, 0.8, 2.4, 0.6, 2.1, 1.2], [0, -2.8, 2.4, 0.6, -2.1, 1.5]] },
  { t: [2.2, 4.6], d: [2.2, -5.8], par: 3, k: [[2, 0.4, 3, 0.6], [0.7, -3, 0.6, 3]], kum: [[-2.2, -1.6, 2.4, 2.2]], m: [[-2, -5.4]] },
  { t: [0, 4.8], d: [0, -5.8], par: 3, k: [[-2.5, -3.4, 2, 0.6], [2.5, -3.4, 2, 0.6]], don: [[0, 0.9, 3.6, -1.6]], su: [[-2.3, -1.5, 2.4, 1.3], [2.3, -1.5, 2.4, 1.3]], m: [[0, -3.4]] }
];
const TR = 0.23, DR = 0.4, ENX = 3.5, Z0 = -8, Z1 = 6;
export default function (m, ui, secim) {
  const s = m.sahne; m.gok("#78cdf6", "#dff3c8"); m.gunesYon.set(-6, 12, 4); m.golge(10); m.kamera([0, 17.5, 11.5], [0, 0, -0.7], 44, 4.35);
  const cim = ag(new T.PlaneGeometry(70, 70), desenli("cim", 0x64aa4e, 70, 70), 0, -0.36, 0); cim.rotation.x = -Math.PI / 2; s.add(cim);
  const pis = ag(kutu(ENX * 2 + 0.2, 0.3, Z1 - Z0 + 0.2, 0.05), [0, 0, 1, 0, 0, 0].map((q) => q ? M(0xffffff, { roughness: 0.95, map: dokuYap(128, 256, (x) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 8; j++) { x.fillStyle = (i + j) % 2 ? "#7fc65c" : "#74bb52"; x.fillRect(i * 32, j * 32, 32, 32); } }) }) : R(0x74bb52, 0.9)), 0, -0.15, -1); s.add(pis);
  const cit = grup(); for (const x of [-1, 1]) cit.add(ag(kutu(0.42, 0.62, 14.8, 0.15), 0xe0673f, x * (ENX + 0.2), 0.05, -1), ag(kutu(0.44, 0.1, 14.8, 0.04), 0xfff1dc, x * (ENX + 0.2), 0.36, -1)); for (const z of [Z0 - 0.2, Z1 + 0.2]) cit.add(ag(kutu(ENX * 2 + 0.8, 0.62, 0.42, 0.15), 0xe0673f, 0, 0.05, z), ag(kutu(ENX * 2 + 0.8, 0.1, 0.44, 0.04), 0xfff1dc, 0, 0.36, z)); s.add(tekle(cit, 0.5));
  for (const [x, z, k] of [[-5.2, -8.4, 0], [5.1, -7, 1], [-5.1, -3, 3], [5, -2, 0], [-5, 2, 0], [5, 3, 3], [-4.7, 5.6, 2], [4.7, 6.6, 2], [-2.8, -9.4, 3], [3, -9.6, 0], [0, 7.6, 2], [-2.6, 7.6, 3]]) { const o = k < 2 ? agac(k, 1) : k === 2 ? cicek(x > 0 ? 0xffffff : 0xff6b8b) : cali(); o.position.set(x, -0.36, z); if (k > 1) o.scale.setScalar(1.4); s.add(o); }
  const h = hayvan(secim.karakter || "penguen"); s.add(h.g);
  const top = ag(kure(TR, 20), M(0xffffff, { roughness: 0.25 }), 0, TR, 0); s.add(top); { const n = ag(kure(0.05, 8), 0xff4d6d, 0, 0, TR * 0.88, false); top.add(n); const k = n.clone(); k.position.set(0, TR * 0.88, 0); top.add(k); }
  const ok = grup(), okM = MB({ color: 0xffffff, transparent: true, opacity: 0.95 }); for (let i = 0; i < 9; i++) { const q = ag(new T.CircleGeometry(0.12 - i * 0.006, 14), okM, 0, 0.04, -0.5 - i * 0.42, false); q.rotation.x = -Math.PI / 2; ok.add(q); } ok.visible = false; s.add(ok); const cem = ag(new T.RingGeometry(0.34, 0.42, 28), MB({ color: 0xffffff, transparent: true, opacity: 0.8 }), 0, 0.03, 0, false); cem.rotation.x = -Math.PI / 2; s.add(cem);
  let no = -1, B = null, g = null, vx = 0, vz = 0, x = 0, z = 0, dur = "hazir", vurus = 0, skor = 0, topVur = 0, topPar = 0, bitti = false, nis = null, sonX = 0, sonZ = 0, hareket = 0, ay = 1, Hr = [], bay = null, ses0 = 0, birde = 0;
  const kum = M(0xf2d694, { roughness: 1 }), su = M(0x3aa9e8, { roughness: 0.08 }), bez = R(0xffffff, 0.5);
  function kur(n) {
    no = n; if (g) s.remove(g); g = grup(); s.add(g); Hr = []; const q = BOL[n % BOL.length]; ay = Math.random() < 0.5 ? -1 : 1; const X = (l) => (l || []).map((a) => [a[0] * ay, ...a.slice(1)]);
    B = { t: [q.t[0] * ay, q.t[1]], d: [q.d[0] * ay, q.d[1]], par: q.par, k: X(q.k), m: X(q.m), kum: X(q.kum), su: X(q.su), don: X(q.don).map((a) => ({ x: a[0], z: a[1], l: a[2], h: a[3] * ay, a: 0 })), git: X(q.git).map((a) => ({ x0: a[0], x: a[0], z: a[1], w: a[2], l: a[3], g0: a[4], h: a[5] })) };
    for (const a of B.kum) g.add(ag(kutu(a[2], 0.06, a[3], 0.03), kum, a[0], 0.0, a[1])); for (const a of B.su) { g.add(ag(kutu(a[2] + 0.2, 0.05, a[3] + 0.2, 0.02), 0xd9c08a, a[0], 0, a[1]), ag(kutu(a[2], 0.07, a[3], 0.03), su, a[0], 0.005, a[1])); }
    for (const a of B.k) g.add(tekle(grup(ag(kutu(a[2], 0.6, a[3], 0.14), 0xb9743f, a[0], 0.28, a[1]), ag(kutu(a[2] + 0.04, 0.12, a[3] + 0.04, 0.05), 0xffe3b8, a[0], 0.56, a[1])), 0.5));
    for (const a of B.m) { const c = grup(ag(silindir(0.24, 0.3, 0.5, 16), 0xfff3dc, 0, 0.25), (() => { const k = ag(kure(0.58, 24), 0xff4d5e, 0, 0.5); k.scale.y = 0.66; return k; })()); for (let i = 0; i < 6; i++) { const b = i / 6 * 6.283, k = ag(kure(0.1, 8), 0xffffff, Math.cos(b) * 0.42, 0.74, Math.sin(b) * 0.42); c.add(k); } c.add(ag(kure(0.13, 8), 0xffffff, 0, 0.86, 0)); const k = tekle(c, 0.35), o = grup(k); o.position.set(a[0], 0, a[1]); g.add(o); a.g = o; }
    for (const a of B.don) { a.g = grup(ag(kutu(a.l, 0.42, 0.34, 0.14), 0x7a5cff, 0, 0.34), ag(silindir(0.34, 0.38, 0.7, 20), 0xffd23f, 0, 0.35)); for (const e of [-1, 1]) a.g.add(ag(kure(0.27, 14), 0xffffff, e * a.l / 2, 0.34)); a.g.position.set(a.x, 0, a.z); g.add(a.g); }
    for (const a of B.git) { a.g = tekle(grup(ag(kutu(a.w, 0.62, a.l, 0.18), 0xff8a3d, 0, 0.32), ag(kutu(a.w * 0.7, 0.1, a.l + 0.03, 0.04), 0xffffff, 0, 0.42)), 0.4); a.g.position.z = a.z; g.add(a.g); }
    const [dx, dz] = B.d, dl = ag(new T.CircleGeometry(DR, 32), MB({ color: 0x1d2b1c }), dx, 0.012, dz, false), hl = ag(new T.RingGeometry(DR, DR + 0.09, 32), MB({ color: 0xffffff }), dx, 0.014, dz, false); dl.rotation.x = hl.rotation.x = -Math.PI / 2; g.add(dl, hl); bay = grup(ag(silindir(0.045, 0.045, 2.2, 10), bez, 0, 1.1)); const f = new T.Shape(); f.moveTo(0, 0); f.lineTo(0.95, -0.3); f.lineTo(0, -0.62); const fl = ag(new T.ExtrudeGeometry(f, { depth: 0.04, bevelEnabled: false }), 0xff3f5f, 0.04, 2.18, -0.02); bay.add(fl); bay.fl = fl; bay.position.set(dx, 0, dz); g.add(bay);
    h.g.position.set(kis(dx + (dx > 0 ? -1.5 : 1.5), -2.7, 2.7), 0, -7.35); h.g.rotation.y = 0; h.g.scale.setScalar(0.85); vurus = 0; [x, z] = B.t; koy(); hareket = 0; ui.bilgi(`Delik ${n + 1}/9 · Par ${B.par}`); g.position.y = 0; m.gecis(0.45, (k) => g.scale.set(1, 0.02 + 0.98 * k, 1), EGRI.geri);
  }
  function koy() { vx = vz = 0; dur = "hazir"; sonX = x; sonZ = z; top.visible = true; top.scale.setScalar(1); top.position.set(x, TR, z); }
  function vur(dx, dz) { if (dur !== "hazir" || bitti) return; const g = Math.hypot(dx, dz); if (g < 0.09) return; const p = Math.min(1, g), a = (2.5 + p * 14.5) / g; vx = dx * a; vz = dz * a; dur = "yol"; hareket = 0; vurus++; sonX = x; sonZ = z; ses(520, 0.07, "square", 0.09, 260); hisirti(0.06, 0.3 * p, 2600); titre(10 + p * 14); ui.bilgi(`Delik ${no + 1}/9 · Par ${B.par} · ${vurus}. vuruş`); }
  const cinla = (g) => { if (m.z - ses0 > 0.06 && g > 0.6) { ses0 = m.z; ses(300 + g * 12, 0.06, "triangle", Math.min(0.16, g * 0.02), 200); } };
  function yans(nx, nz, sek = 0.78, v0 = 0) { const q = vx * nx + vz * nz; if (q < 0) { vx -= (1 + sek) * q * nx; vz -= (1 + sek) * q * nz; cinla(-q); } if (v0) { vx += nx * v0; vz += nz * v0; } }
  function duvar(cx, cz, w, l) { const px = kis(x, cx - w / 2, cx + w / 2), pz = kis(z, cz - l / 2, cz + l / 2); let dx = x - px, dz = z - pz, d = Math.hypot(dx, dz); if (d >= TR) return; if (d < 1e-4) { const a = w / 2 + TR - Math.abs(x - cx), b = l / 2 + TR - Math.abs(z - cz); if (a < b) { const s = Math.sign(x - cx) || 1; x += s * a; yans(s, 0); } else { const s = Math.sign(z - cz) || 1; z += s * b; yans(0, s); } return; } dx /= d; dz /= d; x = px + dx * TR; z = pz + dz * TR; yans(dx, dz); }
  const ic = (a) => Math.abs(x - a[0]) < a[2] / 2 && Math.abs(z - a[1]) < a[3] / 2;
  function adimTop(q) {
    x += vx * q; z += vz * q; if (x < -ENX + TR) { x = -ENX + TR; yans(1, 0); } if (x > ENX - TR) { x = ENX - TR; yans(-1, 0); } if (z < Z0 + TR) { z = Z0 + TR; yans(0, 1); } if (z > Z1 - TR) { z = Z1 - TR; yans(0, -1); }
    for (const a of B.k) duvar(a[0], a[1], a[2], a[3]); for (const a of B.git) duvar(a.x, a.z, a.w, a.l);
    for (const a of B.m) { const dx = x - a[0], dz = z - a[1], d = Math.hypot(dx, dz) || 0.01; if (d < TR + 0.5) { x = a[0] + dx / d * (TR + 0.5); z = a[1] + dz / d * (TR + 0.5); yans(dx / d, dz / d, 0.9, 1.6); ses(560, 0.16, "sine", 0.18, 900); titre(12); const o = a.g; m.gecis(0.25, (k) => o.scale.set(1 + Math.sin(k * 3.14) * 0.22, 1 - Math.sin(k * 3.14) * 0.25, 1 + Math.sin(k * 3.14) * 0.22)); } }
    for (const a of B.don) { const c = Math.cos(a.a), i = Math.sin(a.a), dx = x - a.x, dz = z - a.z, u = kis(dx * c - dz * i, -a.l / 2, a.l / 2), px = a.x + u * c, pz = a.z - u * i, ex = x - px, ez = z - pz, r = Math.abs(u) > a.l / 2 - 0.1 ? 0.27 : Math.abs(u) < 0.3 ? 0.34 : 0.17, d = Math.hypot(ex, ez) || 0.01; if (d < r + TR) { const nx = ex / d, nz = ez / d; x = px + nx * (r + TR); z = pz + nz * (r + TR); const kv = a.h * u, wx = -i * kv, wz = -c * kv; vx -= wx; vz -= wz; yans(nx, nz, 0.8); vx += wx; vz += wz; } }
    const v = Math.hypot(vx, vz), kf = B.kum.some(ic), su = B.su.some(ic), y = Math.max(0, v - (0.7 * v + 1.5 + (kf ? 5 * v + 3 : 0)) * q); if (v > 0) { vx *= y / v; vz *= y / v; } if (su) return suya(); const dx = B.d[0] - x, dz = B.d[1] - z, d = Math.hypot(dx, dz);
    if (d < DR * 0.82 && v < 8.5) return girdi(); if (d < DR && v < 13) { vx += dx / d * 26 * q; vz += dz / d * 26 * q; } if (y < 0.1) { vx = vz = 0; }
  }
  function suya() { dur = "su"; vx = vz = 0; vurus++; ses(260, 0.3, "sine", 0.2, 90); hisirti(0.35, 0.35, 900); titre(40); m.patla(new T.Vector3(x, 0.2, z), [0x3aa9e8, 0xffffff, 0x9bdcff], 22, 1.1, 1); m.halka(new T.Vector3(x, 0.08, z), 0xffffff, 1.2); ui.mesaj("Suya düştü! +1 vuruş"); top.visible = false; m.sonra(0.8, () => { if (vurus >= 8) return gec(false); x = sonX; z = sonZ; koy(); }); }
  function girdi() {
    dur = "delik"; const a = [x, z], [dx, dz] = B.d; vx = vz = 0; m.gecis(0.28, (k) => { top.position.set(a[0] + (dx - a[0]) * k, TR - k * k * 0.5, a[1] + (dz - a[1]) * k); top.scale.setScalar(1 - k * 0.5); }, EGRI.duz, () => { top.visible = false; const p = new T.Vector3(dx, 0.4, dz); m.konfeti(p, vurus === 1 ? 120 : 50, vurus === 1 ? 1.4 : 1); vurus === 1 ? E.basari() : tirman(4, 0.2); m.halka(p, 0xffffff, 1.6); }); gec(true); titre([20, 30, 40]);
  }
  function gec(ok) {
    dur = "gecis"; topVur += vurus; topPar += B.par; const f = vurus - B.par, pu = !ok ? 0 : vurus === 1 ? 300 : f < 0 ? 200 : f === 0 ? 120 : f === 1 ? 70 : 30; if (vurus === 1 && ok) birde++; skor += pu; ui.skor(skor); ui.mesaj(!ok ? "Bu delik zormuş, sıradaki!" : vurus === 1 ? "Tek vuruşta! +300" : f < 0 ? "Par altı! +200" : f === 0 ? "Par! +120" : `${vurus} vuruş, +${pu}`); if (pu) h.zafer = 1.4;
    m.sonra(1.5, () => { if (no >= 8) { bitti = true; const e = topVur - topPar; m.sonra(0.2, () => ui.bitti(skor, `${topVur} vuruş, par ${e > 0 ? "+" + e : e === 0 ? "tam" : e}${birde ? `, ${birde} tek vuruş` : ""}`)); } else kur(no + 1); });
  }
  function dunya(dt) {
    for (const a of B.don) { a.a += a.h * dt; a.g.rotation.y = a.a; } for (const a of B.git) { a.x = a.x0 + Math.sin(m.z * a.h) * a.g0; a.g.position.x = a.x; } h.kirp(dt); if (h.zafer > 0) { h.zafer -= dt; h.sevin(m.z); } else h.bekle(m.z); h.bak(kis((x - h.g.position.x) * 0.3, -1, 1), -0.6); if (bay) { bay.fl.rotation.y = Math.sin(m.z * 2.6) * 0.25; const u = Math.hypot(x - B.d[0], z - B.d[1]); bay.position.y += ((u < 1.6 && dur !== "hazir" ? 1.3 : 0) - bay.position.y) * yak(9, dt); }
    cem.visible = dur === "hazir" && !nis && m.oynuyor; cem.position.set(x, 0.03, z); cem.scale.setScalar(1 + Math.sin(m.z * 5) * 0.12);
  }
  kur(0);
  const cek = (p) => { const b = nis.b, k = 1 / (Math.min(m.W, m.H) * 0.42); let dx = -(p.px - b.px) * k, dz = -(p.py - b.py) * k; const g = Math.hypot(dx, dz); if (g > 1) { dx /= g; dz /= g; } nis.dx = dx; nis.dz = dz; const u = Math.min(1, g); ok.visible = u > 0.09; ok.position.set(x, 0.02, z); ok.rotation.y = Math.atan2(-dx, -dz); ok.children.forEach((q, i) => { q.visible = i < 1 + u * 8; }); okM.color.setHSL(0.16 - u * 0.16, 1, 1 - u * 0.4); };
  return {
    d: () => ({ bitti, skor, dur, no, x, z, B, vurus }), vur, kur,
    bosta: dunya,
    adim(dt) { dunya(dt); if (dur !== "yol") return; hareket += dt; const n = 6, ex = x, ez = z; for (let i = 0; i < n && dur === "yol"; i++) adimTop(dt / n); if (dur !== "yol") return; top.position.set(x, TR, z); const dx = x - ex, dz = z - ez, u = Math.hypot(dx, dz); if (u > 1e-4) top.rotateOnWorldAxis(new T.Vector3(dz / u, 0, -dx / u), u / TR); if ((vx === 0 && vz === 0) || hareket > 12) { if (vurus >= 8) return gec(false); koy(); } },
    bas(p) { if (dur === "hazir" && !bitti) { nis = { b: p, id: p.id, dx: 0, dz: 0 }; } }, surukle(p) { if (nis && p.id === nis.id) { if (dur === "hazir") cek(p); } }, birak(p, b) { if (!nis || p.id !== nis.id) return; const n = nis; nis = null; ok.visible = false; if (!b.iptal) vur(n.dx, n.dz); }
  };
}
