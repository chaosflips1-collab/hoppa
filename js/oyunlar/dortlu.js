/* Dörtlü: dört pulu yan yana diz. Tek kişi turnuva ya da aynı telefonda iki kişi. */
import { T, EGRI, ara, kis, rast, yak } from "../motor.js";
import { M, MB, R, ag, kutu, kure, silindir, grup, hayvan, HAYVAN, yildizGeo, kalpGeo, bulut, agac, cali, cicek } from "../kit.js";
import { ses, E, titre, tirman, hisirti } from "../ses.js";

const W = 7, H = 6, CIZ = []; for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) for (const [dr, dc] of [[0, 1], [1, 0], [1, 1], [1, -1]]) { const l = [0, 1, 2, 3].map((k) => [r + dr * k, c + dc * k]); if (l.every(([a, b]) => a < H && b >= 0 && b < W)) CIZ.push(l.map(([a, b]) => a * W + b)); }
const SIRA = [3, 2, 4, 1, 5, 0, 6], RAK = ["kurbaga", "tavuk", "tavsan", "penguen", "ayi", "tilki", "kostebek"];
const bosR = (G, c) => { for (let r = 0; r < H; r++) if (!G[r * W + c]) return r; return -1; };
const kazan = (G, o) => CIZ.find((l) => l.every((q) => G[q] === o));
function puan(G, o) { let p = 0; for (const l of CIZ) { let a = 0, b = 0; for (const q of l) { if (G[q] === o) a++; else if (G[q]) b++; } if (a && b) continue; if (a) p += a === 3 ? 12 : a === 2 ? 3 : 1; if (b) p -= b === 3 ? 13 : b === 2 ? 3 : 1; } for (let r = 0; r < H; r++) { if (G[r * W + 3] === o) p += 2; } return p; }
function ara2(G, d, a, b, o, ben) { if (kazan(G, 3 - o)) return o === ben ? -10000 - d : 10000 + d; if (!d) return puan(G, ben); let v = o === ben ? -1e9 : 1e9, var1 = false; for (const c of SIRA) { const r = bosR(G, c); if (r < 0) continue; var1 = true; G[r * W + c] = o; const q = ara2(G, d - 1, a, b, 3 - o, ben); G[r * W + c] = 0; if (o === ben) { v = Math.max(v, q); a = Math.max(a, v); } else { v = Math.min(v, q); b = Math.min(b, v); } if (a >= b) break; } return var1 ? v : 0; }
function sec2(G, d, hata, ben) { const L = SIRA.filter((c) => bosR(G, c) >= 0); let e = -1e9, k = L[0]; for (const c of L) { const r = bosR(G, c); G[r * W + c] = ben; const q = (kazan(G, ben) ? 1e5 : ara2(G, d - 1, -1e9, 1e9, 3 - ben, ben)) + rast(-1, 1) * hata; G[r * W + c] = 0; if (q > e) { e = q; k = c; } } return k; }

export default function (m, ui, secim) {
  const iki = secim.mod === "iki", s = m.sahne; m.gok("#ff9f8a", "#ffe6b8"); m.gunesYon.set(-5, 9, 11); m.golge(9); m.kamera([0, 4.6, 20], [0, 2.3, 0], 40, 4.1); m.gunesYer(0, 2, 0);
  const zem = ag(new T.CircleGeometry(40, 48), M(0x9ed068, { roughness: 0.95 }), 0, -2.6, -4); zem.rotation.x = -Math.PI / 2; s.add(zem); for (const [x, z, t, b] of [[-7, -8, 0, 2.4], [7, -8, 1, 2.4], [-3, -13, 1, 2.6], [3.4, -13, 0, 2.6]]) { const a = agac(t, b); a.position.set(x, -2.6, z); s.add(a); } for (const x of [-3.9, 3.9]) { const c = cali(); c.position.set(x, -2.6, 0.4); c.scale.setScalar(1.6); s.add(c); } const bl = bulut(1.6); bl.position.set(-4, 11, -12); s.add(bl);
  // Tahta: delikli mavi ön yüz
  const sh = new T.Shape(), a = 3.75, u = 6.15, al = -0.15, k0 = 0.35; sh.moveTo(-a + k0, al); sh.lineTo(a - k0, al); sh.quadraticCurveTo(a, al, a, al + k0); sh.lineTo(a, u - k0); sh.quadraticCurveTo(a, u, a - k0, u); sh.lineTo(-a + k0, u); sh.quadraticCurveTo(-a, u, -a, u - k0); sh.lineTo(-a, al + k0); sh.quadraticCurveTo(-a, al, -a + k0, al); for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) { const q = new T.Path(); q.absarc(c - 3, r + 0.5, 0.4, 0, 6.2832, true); sh.holes.push(q); }
  const pg = new T.ExtrudeGeometry(sh, { depth: 0.14, bevelEnabled: true, bevelSize: 0.035, bevelThickness: 0.04, bevelSegments: 2, curveSegments: 14 }), pm = M(0x2f6fed, { roughness: 0.3 }); s.add(ag(pg, pm, 0, 0, 0.16), ag(pg, M(0x2459c4, { roughness: 0.4 }), 0, 0, -0.3)); for (const x of [-1, 1]) s.add(ag(kutu(0.5, 8.6, 0.8, 0.2), 0xffc22e, x * 3.98, 1.75, 0), ag(kutu(0.7, 0.35, 2.4, 0.15), 0xf0a81c, x * 3.98, -2.45, 0), ag(kure(0.34, 18), 0xffffff, x * 3.98, 6.2, 0)); s.add(ag(kutu(7.5, 0.3, 0.7, 0.12), 0xffc22e, 0, -0.35, 0));
  const PR = [0, 0xffd12e, 0xff4d63], pulG = silindir(0.45, 0.45, 0.24, 34); pulG.rotateX(Math.PI / 2); const hG = new T.TorusGeometry(0.35, 0.035, 8, 30), sG = [0, yildizGeo(0.21, 0.55, 0.05), kalpGeo(0.17, 0.05)], pM = [0, M(PR[1], { roughness: 0.25 }), M(PR[2], { roughness: 0.25 })], iM = [0, M(0xffe88a, { roughness: 0.3 }), M(0xffa3ad, { roughness: 0.3 })];
  const pul = (o) => { const g = grup(ag(pulG, pM[o])); for (const z of [0.12]) { g.add(ag(hG, iM[o], 0, 0, z, false), ag(sG[o], iM[o], 0, 0, z, false)); } return g; };
  const ben = hayvan(secim.karakter || "kedi"); ben.g.position.set(-2, -2.6, 2.6); ben.g.rotation.y = 0.45; s.add(ben.g); let ra = null, no = 0, G = Array(42).fill(0), P = [], sira = 1, dur = "hazir", hv = null, hs = 3, hx = 0, skor = 0, S = [0, 0, 0], bitti = false, bekT = 0, basla1 = 1, sevin = 0, hamle = 0, gosterP = [], basili = false; const isa = grup(); s.add(isa);
  const ad = () => HAYVAN[RAK2[no % RAK2.length]].ad, RAK2 = RAK.filter((q) => q !== ben.tur);
  function rakip() { if (ra) s.remove(ra.g); ra = hayvan(iki ? secim.karakter2 || (ben.tur === "penguen" ? "tavsan" : "penguen") : RAK2[no % RAK2.length]); ra.g.position.set(2, -2.6, 2.6); ra.g.rotation.y = -0.45; s.add(ra.g); m.gecis(0.4, (k) => ra.g.scale.setScalar(k + 0.001), EGRI.geri); }
  const tabela = () => iki ? ui.karsi("Sarı", S[1], "Kırmızı", S[2]) : ui.bilgi(`${no + 1}. rakip: ${ad()}`);
  function temizle(f) { const l = P; P = []; G = Array(42).fill(0); isa.clear(); l.forEach((q) => { const y = q.g.position.y; m.gecis(0.5, (k) => (q.g.position.y = y - k * k * 12 - 0), EGRI.duz, () => s.remove(q.g)); }); if (l.length) hisirti(0.5, 0.3, 700); m.sonra(l.length ? 0.6 : 0.01, f); }
  function yeniEl() { hamle = 0; sira = basla1; dur = "hazir"; tabela(); elYap(); if (!iki && sira === 2) bekT = 0.7; else if (iki) ui.mesaj(sira === 1 ? "Sarı başlar" : "Kırmızı başlar"); }
  function elYap() { if (hv) s.remove(hv); hv = pul(sira); hx = hs - 3; hv.position.set(hx, 6.95, 0); s.add(hv); m.gecis(0.18, (k) => hv && hv.scale.setScalar(k + 0.001), EGRI.geri); }
  function at(c) {
    if (dur !== "hazir" || bitti) return; const r = bosR(G, c); if (r < 0) { ses(180, 0.12, "square", 0.05); titre(20); return; } const o = sira, g = hv || pul(o); hv = null; dur = "dus"; G[r * W + c] = o; hamle++; P.push({ g, i: r * W + c }); const y0 = 6.95, y1 = r + 0.5; g.position.x = c - 3; g.scale.setScalar(1); let v = 0, y = y0, z = 0; ses(560, 0.06, "sine", 0.1);
    D.push({ g, y, v, y1, z, son: () => { const k = kazan(G, o); if (k) return bit(o, k); if (hamle >= 42) return bit(0); sira = 3 - o; dur = "hazir"; elYap(); if (!iki && sira === 2) bekT = rast(0.45, 0.8); } });
  }
  const D = [];
  function bit(o, l) {
    dur = "bitti"; if (o) { l.forEach((q, i) => { const p = P.find((e) => e.i === q); m.sonra(0.15 + i * 0.13, () => { tirman(i * 2, 0.2); const c = ag(new T.TorusGeometry(0.44, 0.07, 10, 34), M(0xffffff, { emissive: 0xffffff, emissiveIntensity: 0.6 }), (q % W) - 3, Math.floor(q / W) + 0.5, 0.36, false); isa.add(c); m.gecis(0.3, (k) => c.scale.setScalar(k + 0.001), EGRI.geri); }); gosterP.push(p.g); }); }
    m.sonra(0.85, () => {
      if (iki) { if (o) { S[o]++; m.konfeti(new T.Vector3(o === 1 ? -2 : 2, 1, 3), 80, 1.3); E.basari(); titre(60); } tabela(); sevin = o; ui.mesaj(o ? (o === 1 ? "Sarı kazandı!" : "Kırmızı kazandı!") : "Berabere!"); if (S[o] >= 3 && o) { bitti = true; return m.sonra(1.6, () => ui.bitti(0, "", { iki: true, baslik: o === 1 ? "Sarı kazandı!" : "Kırmızı kazandı!", alt: `${S[1]} – ${S[2]}` })); } }
      else if (o === 1) { const e = 200 + no * 60 + Math.max(0, 21 - Math.ceil(hamle / 2)) * 10; skor += e; ui.skor(skor); sevin = 1; m.konfeti(new T.Vector3(-1, 2, 3), 90, 1.4); E.basari(); titre(60); ui.mesaj(`${ad()} yenildi! +${e}`); no++; m.sonra(1.6, rakip); }
      else if (!o) { skor += 100; ui.skor(skor); ui.mesaj("Berabere! +100"); } else { sevin = 2; bitti = true; E.uzgun(); titre([60, 40, 80]); ui.mesaj(ad() + " kazandı"); return m.sonra(1.9, () => ui.bitti(skor, `${no} rakip yendin`)); }
      basla1 = 3 - basla1; m.sonra(1.7, () => temizle(() => { sevin = 0; gosterP = []; yeniEl(); }));
    });
  }
  function dunya(dt) {
    ben.kirp(dt); ra.kirp(dt); const s1 = sira === 1 && dur === "hazir", s2 = sira === 2 && dur === "hazir"; for (const [h, no1, b] of [[ben, 1, s1], [ra, 2, s2]]) { if (sevin === no1) h.sevin(m.z); else { h.bekle(m.z * (b ? 2.2 : 1)); if (b) h.gv.position.y += Math.abs(Math.sin(m.z * 5)) * 0.14; if (sevin) h.ez(0.18); } h.bak(kis((hx - h.g.position.x) * 0.25, -1, 1), 0.9); }
    for (let i = D.length - 1; i >= 0; i--) { const q = D[i]; q.v -= 34 * dt; q.y += q.v * dt; if (q.y <= q.y1) { q.y = q.y1; if (q.v < -3.2) { ses(rast(240, 280), 0.08, "triangle", Math.min(0.24, -q.v * 0.02), 150); if (!q.z) titre(14); q.v *= -0.3; q.z++; } else { D.splice(i, 1); q.g.position.y = q.y1; q.son(); continue; } } q.g.position.y = q.y; }
    if (hv) { hx = ara(hx, hs - 3, yak(20, dt)); hv.position.x = hx; hv.position.y = 6.95 + Math.sin(m.z * 5) * 0.05; } gosterP.forEach((g, i) => (g.rotation.y = Math.sin(m.z * 5 + i * 0.5) * 0.4)); bl.position.x += dt * 0.2;
  }
  rakip(); const vit = [[0, 3, 1], [0, 2, 2], [1, 3, 2], [0, 4, 1], [1, 4, 1], [2, 3, 2], [1, 2, 1], [0, 5, 2], [2, 4, 1], [0, 1, 1], [3, 4, 2], [1, 5, 2]].map(([r, c, o]) => { const g = pul(o); g.position.set(c - 3, r + 0.5, 0); s.add(g); return g; }); let ilk = true;
  const kol = (p) => kis(Math.round(m.isin(p, "z", 0).x + 3), 0, 6), izin = () => dur === "hazir" && !bitti && (iki || sira === 1);
  return { d: () => ({ bitti, skor, dur, sira, G, no, S }), at, sirasi: () => sira - 1, oto(d = 4) { if (izin()) at(sec2(G, d, 0, sira)); }, bosta: dunya,
    adim(dt) { if (ilk) { ilk = false; vit.forEach((g) => s.remove(g)); yeniEl(); } dunya(dt); if (bekT > 0 && dur === "hazir" && !bitti) { bekT -= dt; if (bekT <= 0) { const d = Math.min(6, 1 + Math.floor((no + 1) / 1.3)), c = sec2(G, d, Math.max(0, 9 - no * 2.5), 2); hs = c; m.sonra(0.3, () => at(c)); } } },
    bas(p) { if (izin()) { basili = true; hs = kol(p); } }, surukle(p) { if (basili && izin()) hs = kol(p); }, birak(p, q) { if (!basili) return; basili = false; if (izin() && !q.iptal) { hs = kol(p); at(hs); } }, kaydir(y, b) { if (b || !izin()) return; if (y === "sol") hs = Math.max(0, hs - 1); if (y === "sag") hs = Math.min(6, hs + 1); if (y === "asagi") at(hs); }, tus(k) { if (k === "Space" && izin()) at(hs); } };
}
