/* Renk Şişeleri: aynı renkleri tek şişede topla */
import { T, EGRI, ara, kis, rast } from "../motor.js";
import { M, MB, R, ag, kutu, kure, silindir, torna, grup, hayvan, cicek, cali } from "../kit.js";
import { ses, E, titre, tirman, hisirti } from "../ses.js";

const RENK = [0xff4d5e, 0x2f9bf5, 0xffd02e, 0x46c25a, 0xa259ec, 0xff8a2b, 0xff86c3, 0x25cfc0, 0x8a5a3a], KAP = 4, B = 0.62, YR = 0.36;
const ust = (l) => { let n = 0; const c = l[l.length - 1]; for (let i = l.length - 1; i >= 0 && l[i] === c; i--) n++; return [c, n]; };
const olur = (D, a, b) => a !== b && D[a].length && D[b].length < KAP && (!D[b].length || D[b][D[b].length - 1] === D[a][D[a].length - 1]);
const bitik = (l) => l.length === KAP && l.every((q) => q === l[0]);
/* Derin arama: çözüm hamle dizisi ya da null */
export function coz(D0, sinir = 25000) {
  const g = new Set(); let n = 0; const yol = []; const an = (D) => D.map((l) => l.join("")).sort().join("|");
  const git = (D) => { if (D.every((l) => !l.length || bitik(l))) return true; if (++n > sinir) return false; const k = an(D); if (g.has(k)) return false; g.add(k); const H = [];
    for (let a = 0; a < D.length; a++) { if (!D[a].length || bitik(D[a])) continue; const [, u] = ust(D[a]); let bos = false; for (let b = 0; b < D.length; b++) if (olur(D, a, b)) { if (!D[b].length) { if (bos || u === D[a].length) continue; bos = true; } H.push([a, b, D[b].length ? (u <= KAP - D[b].length ? 0 : 2) : 1]); } } H.sort((p, q) => p[2] - q[2]);
    for (const [a, b] of H) { const E2 = D.map((l) => [...l]); const [c, u] = ust(E2[a]), t = Math.min(u, KAP - E2[b].length); for (let i = 0; i < t; i++) { E2[a].pop(); E2[b].push(c); } yol.push([a, b]); if (git(E2)) return true; yol.pop(); } return false; };
  return git(D0) ? yol : null;
}
export default function (m, ui, secim) {
  const s = m.sahne; m.gok("#ffcf9e", "#ffeeda"); m.gunesYon.set(-4, 9, 10); m.golge(8); m.kamera([0, 1.6, 20], [0, -0.35, 0], 38, 3.45);
  const duv = ag(new T.PlaneGeometry(60, 40), M(0xffd9b0, { roughness: 0.95 }), 0, 0, -1.6); duv.castShadow = false; s.add(duv); for (let i = -9; i < 10; i++) { const q = ag(new T.PlaneGeometry(0.75, 40), M(0xffcfa0, { roughness: 0.95 }), i * 1.5, 0, -1.59); q.castShadow = false; s.add(q); }
  const zem = ag(kutu(40, 1, 6, 0.1), R(0xb9743f, 0.6), 0, -6.75, 0.5); s.add(zem);
  const h = hayvan(secim.karakter || "tilki"); h.g.position.set(-2.3, -6.25, 1.6); h.g.scale.setScalar(0.95); s.add(h.g); const sk = grup(ag(torna([[0, 0], [0.42, 0], [0.55, 0.7], [0.6, 0.72], [0.6, 0.85], [0, 0.85]]), 0xe4623f)); for (let i = 0; i < 5; i++) { const c = cicek([0xff6b8b, 0xffffff, 0xffc928][i % 3]); c.scale.setScalar(1.7); c.position.set(Math.cos(i * 1.3) * 0.25, 0.7, Math.sin(i * 1.3) * 0.25); c.rotation.z = -Math.cos(i * 1.3) * 0.4; sk.add(c); } sk.position.set(2.4, -6.25, 1.2); s.add(sk);
  const camG = torna([[0.02, 0], [0.25, 0.02], [0.4, 0.14], [0.45, 0.34], [0.45, 2.75], [0.5, 2.84], [0.5, 2.94], [0.43, 2.95]], 30), camM = M(0xffffff, { transparent: true, opacity: 0.24, roughness: 0.05, depthWrite: false, side: T.DoubleSide }), sivG = silindir(YR + 0.03, YR + 0.03, B, 26), dipG = torna([[0.001, 0], [0.22, 0.02], [0.34, 0.11], [0.39, 0.28], [0.39, B], [0.001, B]], 26), rM = RENK.map((c) => M(c, { roughness: 0.2, emissive: c, emissiveIntensity: 0.12 })), parM = MB({ color: 0xffffff, transparent: true, opacity: 0.5, depthWrite: false });
  const kapsulG = new T.CapsuleGeometry(0.035, 1.9, 4, 8);
  let D = [], S = [], raf = null, no = 0, sec = -1, skor = 0, can = 3, geriHak = 3, gecmis = [], kilit = false, bitti = false, bekle = null, hamle = 0, ip = 0, bas0 = null, zafer = 0;
  const RS = (n) => Math.min(9, 3 + Math.floor((n - 1) / 1.5) - (n > 8 ? 1 : 0));
  function karis(n) { for (let t = 0; ; t++) { const l = []; for (let i = 0; i < n; i++) for (let k = 0; k < KAP; k++) l.push(i); for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(rast(i + 1)); [l[i], l[j]] = [l[j], l[i]]; } const c = RENK.map((_, i) => i).sort(() => Math.random() - 0.5), q = []; for (let i = 0; i < n; i++) q.push(l.slice(i * 4, i * 4 + 4).map((x) => c[x])); q.push([], []); if (q.some(bitik)) continue; if (coz(q)) return q; } }
  function siseYap(i) { const g = grup(), l = grup(), c = ag(camG, camM, 0, 0, 0, false); c.renderOrder = 3; const p = ag(kapsulG, parM, -0.27, 1.5, 0.36, false); p.renderOrder = 4; g.add(l, c, p); s.add(g); return { g, l, i, x: 0, y: 0 }; }

  function dol(k, kes = null) { const q = S[k]; q.l.clear(); D[k].forEach((c, i) => { const a = ag(i ? sivG : dipG, rM[c], 0, 0.07 + (i ? B * i + B / 2 : 0), 0); a.castShadow = i === 0; q.l.add(a); }); if (D[k].length) { const y = ag(new T.CircleGeometry(YR + 0.03, 26), M(RENK[D[k][D[k].length - 1]], { roughness: 0.3, emissive: 0xffffff, emissiveIntensity: 0.12 }), 0, 0.075 + B * D[k].length, 0, false); y.rotation.x = -Math.PI / 2; q.l.add(y); } }
  function kur(n, ayni) {
    no = n; S.forEach((q) => s.remove(q.g)); if (raf) s.remove(raf); if (!ayni) bas0 = karis(RS(n)); D = bas0.map((l) => [...l]); gecmis = []; geriHak = 3; sec = -1; hamle = 0; ip = 0; const t = D.length, sat = t > 4 ? 2 : 1, her = Math.ceil(t / sat); raf = grup(); s.add(raf); S = []; const ar = Math.min(1.45, 6.35 / her), yk = sat > 2 ? 3.55 : 4.1;
    for (let r = 0; r < sat; r++) { const b = Math.min(her, t - r * her), y = (sat - 1) / 2 * yk - r * yk - 1.55 + (sat > 2 ? 0.5 : 0.3); raf.add(ag(kutu(6.6, 0.22, 1.7, 0.08), 0xc98a4b, 0, y - 0.12, -0.1), ag(kutu(0.2, 0.5, 1, 0.06), 0xa86d36, -2.5, y - 0.45, -0.5), ag(kutu(0.2, 0.5, 1, 0.06), 0xa86d36, 2.5, y - 0.45, -0.5)); for (let i = 0; i < b; i++) { const q = siseYap(r * her + i); q.x = (i - (b - 1) / 2) * ar; q.y = y; q.g.position.set(q.x, y, 0.1); S.push(q); m.gecis(0.35 + i * 0.05, (k) => q.g.scale.setScalar(0.001 + k), EGRI.geri); } } D.forEach((_, i) => dol(i)); ui.bilgi(`Bölüm ${n} · Geri al ${geriHak}`);
  }
  const kaldir = (k, a) => { const q = S[k], y0 = q.g.position.y, y1 = q.y + (a ? 0.45 : 0); m.gecis(0.13, (t) => { if (!q.mesgul) q.g.position.y = ara(y0, y1, t); }, EGRI.cikis); };
  function dok(k) {
    if (bitti) return; if (kilit) { bekle = k; return; } if (sec < 0) { if (!D[k].length || bitik(D[k])) { if (D[k].length) ses(300, 0.08, "sine", 0.08); return; } sec = k; kaldir(k, true); ses(480, 0.08, "sine", 0.13, 620); titre(6); return; }
    if (sec === k) { kaldir(k, false); sec = -1; ses(420, 0.07, "sine", 0.1, 340); return; } if (olur(D, sec, k)) return bosalt(sec, k); const q = S[k]; m.gecis(0.25, (t) => (q.g.position.x = q.x + Math.sin(t * 19) * 0.07 * (1 - t))); ses(200, 0.12, "square", 0.05, 150); titre(20); kaldir(sec, false); sec = -1; if (D[k].length && !bitik(D[k])) { sec = k; kaldir(k, true); }
  }
  function bosalt(a, b) {
    const [c, u] = ust(D[a]), t = Math.min(u, KAP - D[b].length); gecmis.push(D.map((l) => [...l])); hamle++; sec = -1; kilit = true; const A = S[a], Z = S[b], yn = Z.x > A.x || (Z.x === A.x && Z.x <= 0) ? 1 : -1, hx = Z.x - yn * 1.32, hy = Z.y + 2.62, x0 = A.x, y0 = A.g.position.y, n0 = D[b].length; A.mesgul = true; A.g.position.z = 0.9;
    m.gecis(0.2, (k) => { A.g.position.x = ara(x0, hx, k); A.g.position.y = ara(y0, hy, k); A.g.rotation.z = -yn * 1.12 * k; }, EGRI.yumus, () => {
      for (let i = 0; i < t; i++) D[a].pop(); dol(a); const ak = ag(silindir(0.07, 0.07, 1, 10), rM[c], Z.x, 0, 0.5), y1 = hy + 1.1; s.add(ak); const yeni = ag(n0 ? sivG : dipG, rM[c], 0, 0, 0); Z.l.add(yeni); hisirti(0.24, 0.16, 700, 2); ses(330 + n0 * 60, 0.22, "sine", 0.12, 520 + n0 * 90); for (let i = 0; i < t; i++) D[b].push(c);
      m.gecis(0.09 + t * 0.07, (k) => { const hh = Math.max(0.01, t * k); yeni.scale.y = hh; yeni.position.y = 0.07 + B * n0 + (n0 ? B * hh / 2 : 0); const al = Z.y + 0.07 + B * (n0 + hh); ak.scale.y = y1 - al; ak.position.y = (y1 + al) / 2; }, EGRI.duz, () => {
        s.remove(ak); dol(b); titre(8); m.gecis(0.2, (k) => { A.g.position.x = ara(hx, A.x, k); A.g.position.y = ara(hy, A.y, k); A.g.rotation.z = -yn * 1.12 * (1 - k); }, EGRI.yumus, () => { A.mesgul = false; A.g.position.set(A.x, A.y, 0.1); }); kilit = false; if (bitik(D[b])) tamam(b); kontrol(); if (bekle !== null) { const q = bekle; bekle = null; if (!kilit && S[q] !== A) dok(q); } });
    });
  }
  function tamam(k) { const q = S[k], p = new T.Vector3(q.x, q.y + 3, 0.6), n = D.filter(bitik).length; skor += 20; ui.skor(skor); const c = ag(silindir(0.4, 0.36, 0.36, 22), 0xb9824c, 0, 3.6, 0); q.g.add(c); m.gecis(0.25, (t) => (c.position.y = ara(3.8, 2.98, t)), EGRI.giris, () => { m.patla(p, [RENK[D[k][0]], 0xffffff], 12, 0.8); ses(180, 0.12, "sine", 0.22, 90); }); tirman(n + 1, 0.18); m.yazi(p, "+20", "#fff"); titre(25); zafer = 0.7; }
  function kontrol() {
    if (D.every((l) => !l.length || bitik(l))) { kilit = true; const e = Math.max(0, RS(no) * 10 - Math.max(0, hamle - RS(no) * 3) * 2) + geriHak * 5; skor += e; ui.skor(skor); zafer = 2; m.sonra(0.45, () => { E.basari(); m.konfeti(new T.Vector3(0, 0, 2), 90, 1.4); ui.mesaj(`Bölüm ${no} tamam! +${e}`); }); m.sonra(1.7, () => { kilit = false; bekle = null; kur(no + 1); }); return; }
    let v = false; for (let a = 0; a < D.length; a++) for (let b = 0; b < D.length; b++) if (olur(D, a, b) && !bitik(D[a]) && !(D[b].length === 0 && ust(D[a])[1] === D[a].length)) v = true; if (v) return; if (geriHak > 0) { ui.mesaj("Çıkmaz! Hayvana dokun: geri al"); ip = 3; return; } yan();
  }
  function yan() { can--; ui.can(can, 3); E.uzgun(); titre([50, 40, 60]); kilit = true; if (can <= 0) { bitti = true; m.sonra(1.2, () => ui.bitti(skor, `${no}. bölüme ulaştın`)); return ui.mesaj("Hamle kalmadı"); } ui.mesaj("Hamle kalmadı, baştan!"); m.sonra(1.2, () => { kilit = false; bekle = null; kur(no, true); }); }
  function geri() { if (kilit || bitti) return; h.ez(0.3); if (!gecmis.length) return; if (geriHak <= 0) { ses(180, 0.12, "square", 0.05); ui.mesaj("Geri alma hakkın bitti"); return; } geriHak--; D = gecmis.pop(); if (sec >= 0) kaldir(sec, false); sec = -1; S.forEach((q, i) => { while (q.g.children.length > 3) q.g.remove(q.g.children[3]); dol(i); if (bitik(D[i])) { q.g.add(ag(silindir(0.4, 0.36, 0.36, 22), 0xb9824c, 0, 2.98, 0)); } }); ses(620, 0.18, "sine", 0.14, 300); titre(12); ui.bilgi(`Bölüm ${no} · Geri al ${geriHak}`); }
  function dunya(dt) { h.kirp(dt); zafer -= dt; ip -= dt; if (zafer > 0 || ip > 0) h.sevin(m.z); else h.bekle(m.z); h.bak(sec >= 0 ? kis(S[sec].x / 3 + 0.5, -1, 1) : 0.4, 0.9); }
  kur(5); let ilk = true;
  return { d: () => ({ bitti, skor, no, kilit, D, can }), dok, geri, kur, coz: () => coz(D), sec: () => sec, bosta: dunya,
    adim(dt) { if (ilk) { ilk = false; kur(1); } dunya(dt); },
    bas(p) { const v = new T.Vector3(); v.set(h.g.position.x, h.g.position.y + 0.8, h.g.position.z).project(m.cam); if (Math.hypot((v.x - p.x) * m.W, (v.y - p.y) * m.H) / 2 < m.H * 0.075) return geri(); let e = -1, eu = 1e9; S.forEach((q, i) => { v.set(q.x, q.y + 1.5, 0.1).project(m.cam); const dx = Math.abs(v.x - p.x) * m.W / 2, dy = Math.abs(v.y - p.y) * m.H / 2, u = dx + dy * 0.35; if (u < eu && dy < m.H * 0.16) { eu = u; e = i; } }); if (e >= 0 && eu < m.H * 0.09) dok(e); } };
}
