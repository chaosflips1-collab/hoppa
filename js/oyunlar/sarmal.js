/* Sarmal Kule: kuleyi çevir, top boşluklardan insin */
import { T, EGRI, ara, kis, rast, sec, yak } from "../motor.js";
import { M, R, ag, kure, silindir, grup, bulut } from "../kit.js";
import { ses, E, titre, tirman, hisirti } from "../ses.js";

const ARA = 2.7, IC = 0.72, DIS = 2.15, KAL = 0.36, TR = 0.3, TY = 1.5, N = 12, D = Math.PI * 2 / N;
const PAL = [["#7b5cff", "#ffb3d9", 0xffffff, 0x3df0c2, 0xffd23f], ["#ff7e5f", "#ffd9a0", 0xfff6e8, 0x2a9dff, 0xffffff], ["#14b8a6", "#d5ffd0", 0xffffff, 0xff8a3d, 0xff4d8d], ["#2563eb", "#a5e8ff", 0xffffff, 0xffd23f, 0xff5da2], ["#e0457b", "#ffd0b0", 0xfff2f7, 0x6d4bff, 0x35e0a1]];
export default function (m, ui) {
  const s = m.sahne; m.kamera([0, 4.4, 9.4], [0, -0.5, 0], 42, 3); m.golge(5); m.gunesYon.set(-3, 13, 5);
  const kule = grup(); s.add(kule); let donus = 0, donH = 0, tema = 0; const orta = ag(silindir(IC, IC, 60, 40), M(PAL[0][2], { roughness: 0.35 })); s.add(orta);
  const matA = M(PAL[0][3], { roughness: 0.3 }), matK = M(0xff2e4d, { roughness: 0.3, emissive: 0xff0022, emissiveIntensity: 0.25 }), topM = M(PAL[0][4], { roughness: 0.2, emissive: 0x000000 });
  const bul = []; for (let i = 0; i < 9; i++) { const b = bulut(rast(0.8, 1.6)); b.position.set((i % 2 ? 1 : -1) * rast(3, 8), rast(-9, 9), rast(-9, -5)); s.add(b); bul.push(b); }
  const geoB = new Map(); function dilim(n) { if (geoB.has(n)) return geoB.get(n); const a = n * D, sh = new T.Shape(), b = 0.05; sh.absarc(0, 0, DIS - b, 0.012, a - 0.012, false); sh.absarc(0, 0, IC * 0.9, a - 0.012, 0.012, true); const g = new T.ExtrudeGeometry(sh, { depth: KAL - b * 2, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 2, curveSegments: Math.max(4, n * 4) }); g.rotateX(-Math.PI / 2); g.translate(0, -KAL + b, 0); geoB.set(n, g); return g; }
  // Kat: 12 dilim (0 boş, 1 sağlam, 2 yakan)
  const katlar = []; let sonNo = -1, onceki = 0;
  function kat() {
    const n = ++sonNo, d = Array(N).fill(1), zor = kis(n / 70), g = grup(); if (n === 0) { d[8] = d[7] = 0; }
    else { let b = (onceki + Math.floor(rast(2, 10))) % N; const en = Math.random() < 0.3 + (1 - zor) * 0.4 ? 3 : 2; onceki = b; for (let i = 0; i < en; i++) d[(b + i) % N] = 0; if (Math.random() < 0.3) { const c = (b + 6) % N; d[c] = d[(c + 1) % N] = 0; } const kz = n < 3 ? 0 : Math.round(1 + zor * 3.4 + rast(-0.5, 0.8)); for (let i = 0; i < kz; i++) { const q = Math.floor(rast(N)); if (d[q] === 1) d[q] = 2; } if (n >= 3 && Math.random() < 0.35 + zor * 0.3) { const q = (b + en) % N; if (d[q] === 1) d[q] = 2; } if (d.filter((q) => q === 1).length < 3) for (let i = 0; i < N; i++) if (d[i] === 2 && Math.random() < 0.5) d[i] = 1; }
    let i0 = 0; while (i0 < N && d[i0] === d[(i0 + N - 1) % N]) i0++; for (let k = 0; k < N;) { const a = (i0 + k) % N, t = d[a]; let e = 1; while (k + e < N && d[(i0 + k + e) % N] === t) e++; if (t) { const q = ag(dilim(e), t === 1 ? matA : matK); q.rotation.y = a * D; g.add(q); } k += e; }
    g.position.y = -n * ARA; kule.add(g); const o = { n, d, g, y: -n * ARA, don: n > 14 && Math.random() < 0.2 + zor * 0.25 ? sec([-1, 1]) * rast(0.35, 0.8) : 0, a: 0 }; katlar.push(o); return o;
  }
  for (let i = 0; i < 9; i++) kat();
  const top = ag(kure(TR, 26), topM, 0, 1.6, TY); s.add(top); const golgeli = []; for (let i = 0; i < 9; i++) { const q = ag(kure(TR * (1 - i / 11), 12), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.25 * (1 - i / 9), depthWrite: false }), 0, 1.6, TY, false); s.add(q); golgeli.push(q); }
  const lekeG = new T.CircleGeometry(0.3, 20); function leke(k, a) { const l = ag(lekeG, new T.MeshBasicMaterial({ color: topM.color, transparent: true, opacity: 0.75, depthWrite: false }), Math.sin(a) * TY, 0.012, Math.cos(a) * TY, false); l.rotation.x = -Math.PI / 2; l.scale.set(rast(0.8, 1.25), rast(0.8, 1.25), 1); k.g.add(l); m.gecis(2, (q) => { l.material.opacity = 0.75 * (1 - q); }, EGRI.giris, () => k.g.remove(l)); }
  let vy = 0, gecen = 0, seri = 0, skor = 0, bitti = false, alev = false, kamY = 0, bolum = 0;
  function temaKur(n) { tema = n; const p = PAL[n % PAL.length]; m.gok(p[0], p[1]); orta.material.color.set(p[2]); matA.color.set(p[3]); topM.color.set(p[4]); } temaKur(0);
  // Topun altındaki dilim: kule açısı geri alınır
  const dilimNo = (k, da = 0) => { const w = Math.atan2(-TY, 0) - (donus + k.a) + da; return Math.floor((((w % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) / D) % N; };
  function dagit(k, hizli) { k.git = true; for (const q of [...k.g.children]) { if (!q.geometry || q.geometry === lekeG) { k.g.remove(q); continue; } const a = q.rotation.y + 0.5, x = Math.cos(a), z = -Math.sin(a), y0 = q.position.y, dn = rast(-3, 3); m.gecis(0.7, (t) => { q.position.set(x * t * 5, y0 + t * 2.2 - t * t * 7, z * t * 5); q.rotation.x = t * dn; q.rotation.z = t * dn; q.scale.setScalar(1 - t * 0.5); }, EGRI.duz); } m.sonra(0.72, () => { kule.remove(k.g); k.g.children.forEach((q) => q.material.opacity !== undefined && q.geometry === lekeG && q.material.dispose()); }); }
  const dunya = (dt) => { for (const b of bul) { b.position.x += dt * 0.25; if (b.position.x > 10) b.position.x = -10; const u = b.position.y - kamY; if (u > 11) b.position.y -= 22; } donus = ara(donus, donH, yak(22, dt)); kule.rotation.y = donus; for (const k of katlar) if (k.don && !k.git) { k.a += k.don * dt; k.g.rotation.y = k.a; } };
  const api = {
    d: () => { const k = katlar.find((q) => !q.git); return { bitti, skor, gecen, y: top.position.y, vy, dil: k.d, no: dilimNo(k), donH, katY: k.y }; }, cevir(a) { donH += a; },
    bosta(dt) { donH += dt * 0.35; dunya(dt); top.position.y = TR + Math.abs(Math.sin(m.z * 3.2)) * 1.3; },
    adim(dt) {
      if (m.tuslar.has("sol")) donH -= dt * 3.4; if (m.tuslar.has("sag")) donH += dt * 3.4; dunya(dt); if (bitti) return;
      vy = Math.max(-17, vy - 25 * dt); const y0 = top.position.y; let y = y0 + vy * dt; const k = katlar.find((q) => !q.git);
      if (vy < 0 && y - TR <= k.y && y0 - TR >= k.y - KAL * 1.2) {
        const t = k.d[dilimNo(k)], kom = [k.d[dilimNo(k, 0.13)], k.d[dilimNo(k, -0.13)]];
        if (t === 0 && !(kom[0] && kom[1])) { gecen++; seri++; const p = 10 * seri; skor += p; ui.skor(skor); tirman(seri - 1, 0.15); if (seri > 1) m.yazi(new T.Vector3(0.9, k.y + 0.4, TY), "+" + p, seri > 2 ? "#ffe14d" : "#fff", seri > 2); dagit(k); if (seri === 3) { alev = true; ui.mesaj("Alev topu!"); titre(20); } const b = Math.floor(gecen / 20); if (b > bolum) { bolum = b; temaKur(b); m.konfeti(new T.Vector3(0, k.y - 1, TY), 60, 1); E.basari(); ui.mesaj(b + 1 + ". bölüm"); skor += 100; } ui.bilgi(gecen + " kat"); }
        else if (alev) { dagit(k); alev = false; seri = 0; gecen++; skor += 50; ui.skor(skor); m.sars(0.28); m.patla(new T.Vector3(0, k.y, TY), [PAL[tema % 5][3], 0xffffff, 0xffb02e], 30, 1.4, 1.3); m.yazi(new T.Vector3(0, k.y + 0.6, TY), "Kırdın! +50", "#ffe14d", true); hisirti(0.35, 0.45, 600, 0.5); titre(40); vy = 8.3; y = k.y + TR; ui.bilgi(gecen + " kat"); }
        else if (t === 2 || (t === 0 && (kom[0] === 2 || kom[1] === 2))) { y = k.y + TR; bitti = true; E.carp(); titre([60, 30, 90]); m.sars(0.35); m.patla(new T.Vector3(0, y, TY), topM.color.getHex(), 30, 1.2, 1.3); top.visible = false; golgeli.forEach((q) => (q.visible = false)); m.sonra(1.1, () => ui.bitti(skor, `${gecen} kat indin`)); }
        else { y = k.y + TR; vy = 8.3; seri = 0; ses(rast(380, 430), 0.12, "sine", 0.2, 620); leke(k, -donus - k.a); m.patla(new T.Vector3(0, k.y + 0.05, TY), topM.color.getHex(), 4, 0.5, 0.6); titre(6); }
      }
      top.position.y = y; const e = kis(Math.abs(vy) * 0.018, 0, 0.25); top.scale.set(1 - e * 0.5, 1 + e, 1 - e * 0.5); topM.emissive.set(alev ? 0xff4400 : 0); topM.emissiveIntensity = alev ? 0.9 : 0;
      for (let i = golgeli.length - 1; i > 0; i--) golgeli[i].position.y = golgeli[i - 1].position.y; golgeli[0].position.y = y; golgeli.forEach((q) => q.material.color.set(alev ? 0xff8a1f : 0xffffff)); if (alev && Math.random() < dt * 60) m._at(m.pToz, { x: rast(-0.2, 0.2), y: y + 0.2, z: TY, vx: 0, vy: 2, vz: 0, r: 0, dr: 0, t: 0.4, g: 0, s: 1.4, sr: 1, c: sec([0xffb02e, 0xff5a1f]) });
      while (katlar.length && katlar[0].git) katlar.shift(); while (katlar.length < 9) kat();
      const hy = Math.min(kamY, Math.max(y - 0.3, katlar[0].y)); kamY = y < katlar[0].y + 0.2 && vy < -9 ? ara(kamY, y - 0.4, yak(12, dt)) : ara(kamY, Math.min(kamY, katlar[0].y + 0.3), yak(6, dt)); if (kamY - y > 2.5) kamY = y + 2.5; m.kamPos.y = kamY + 4.4; m.kamBak.y = kamY - 0.8; orta.position.y = kamY; m.gunesYer(0, kamY, 0);
    },
    surukle(p, dx) { donH += dx / m.W * 5.2; }
  };
  ui.bilgi("0 kat"); return api;
}
