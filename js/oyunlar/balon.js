/* Balon Avcısı: nişan al, aynı renkten üçü patlasın */
import { T, EGRI, ara, kis, rast, sec, yak } from "../motor.js";
import { M, R, ag, kutu, kure, silindir, grup, tekle, bulut, hayvan, agac, cicek } from "../kit.js";
import { ses, E, titre, tirman, hisirti } from "../ses.js";

const EN = 9, r = 0.5, SY = r * Math.sqrt(3), UST = 6.2, XS = EN / 2, ATY = -6.1, SON = -4.1, RENK = [0xff3b5c, 0xffc21a, 0x2f9bff, 0x3ecf5a, 0xb35cff, 0xff8a2b];
export default function (m, ui, secim) {
  const s = m.sahne; m.gok("#3fa9f5", "#d8f5e4"); m.kamera([0, -0.35, 19], [0, -0.35, 0], 38, 5); m.golge(9.5); m.gunesYon.set(-4, 8, 13); m.gunes.intensity = 2.2;
  const bul = []; for (let i = 0; i < 6; i++) { const b = bulut(rast(1.2, 2.2)); b.position.set(rast(-9, 9), rast(-3, 9), rast(-9, -5)); s.add(b); bul.push(b); }
  { const t = ag(kure(14, 40), 0x7ed05a, 0, -20.4, -3); t.scale.z = 0.5; s.add(t); for (const [x, y, b, k] of [[-5.6, -7.6, 1.5, 0], [5.5, -7.7, 1.7, 1], [-7.2, -8.4, 2, 1], [7.4, -8.6, 1.8, 0]]) { const a = agac(k, b); a.position.set(x, y, -3); s.add(a); } }
  for (const q of [-1, 1]) s.add(ag(kutu(0.3, 14.4, 0.7, 0.14), M(0xffffff, { roughness: 0.3 }), q * (XS + 0.17), -0.1, 0)); const tav = ag(kutu(EN + 0.64, 9, 0.8, 0.2), M(0xff7a59, { roughness: 0.4 }), 0, UST + r + 4.5, 0); s.add(tav);
  const cz = grup(); for (let i = 0; i < 18; i++) cz.add(ag(kutu(0.26, 0.05, 0.05, 0.02), 0xffffff, -XS + 0.25 + i * 0.5, SON - 0.12, -0.3)); { const t = tekle(cz); t.castShadow = false; s.add(t); }
  const G = kure(r * 0.97, 26), MAL = RENK.map((c) => new T.MeshPhysicalMaterial({ color: c, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.08, emissive: c, emissiveIntensity: 0.16 })), bombaM = new T.MeshPhysicalMaterial({ color: 0x2b2138, roughness: 0.2, clearcoat: 1 });
  const yap = (c) => { const q = ag(G, c === 9 ? bombaM : MAL[c]); q.receiveShadow = false; if (c === 9) { q.add(ag(kure(0.13, 10), new T.MeshBasicMaterial({ color: 0xffa62b }), 0.22, 0.5, 0.1)); } s.add(q); return q; };
  // Izgara: satır listesi, tek/çift kayması ofs ile
  let sat = [], ofs = 0, inis = 0; const kay = (y) => ((y + ofs) % 2 ? r : 0), en = (y) => (kay(y) ? EN - 1 : EN), yx = (x, y) => -XS + r + x * 1 + kay(y), yy = (y) => UST - y * SY + inis; let renkN = 4;
  const satir = (y) => Array.from({ length: en(y) }, () => null); function rRenk(y, x) { const k = []; const u = sat[y - 1]; if (u && u[x]) k.push(u[x].c); if (sat[y] && sat[y][x - 1]) k.push(sat[y][x - 1].c); return k.length && Math.random() < 0.48 ? sec(k) : Math.floor(rast(renkN)); }
  function doldurS(y) { sat[y] = satir(y); for (let x = 0; x < en(y); x++) { const c = rRenk(y, x); sat[y][x] = { c, m: yap(c), dx: 0, dy: 0 }; } } for (let y = 0; y < 7; y++) doldurS(y);
  const kom = (x, y) => { const k = kay(y) ? 1 : 0; return [[x - 1, y], [x + 1, y], [x - 1 + k, y - 1], [x + k, y - 1], [x - 1 + k, y + 1], [x + k, y + 1]].filter(([a, b]) => b >= 0 && b < sat.length && a >= 0 && a < sat[b].length); };
  const K = hayvan(secim.karakter || "kedi"); K.g.scale.setScalar(1.05); K.g.position.set(-2.35, -8.1, 0.6); K.g.rotation.y = 0.45; s.add(K.g);
  const nam = grup(ag(silindir(0.34, 0.46, 1.5, 26), M(0x5a3fd6, { roughness: 0.25 }), 0, 0.5), ag(new T.TorusGeometry(0.37, 0.09, 10, 30), M(0xffc928, { roughness: 0.25 }), 0, 1.22), ag(kure(0.62, 22), M(0x5a3fd6, { roughness: 0.25 }), 0, -0.15)); nam.children[1].rotation.x = 1.571; nam.position.set(0, ATY - 1.05, -0.45); s.add(nam); s.add(ag(kutu(2.1, 0.7, 1.4, 0.25), M(0xff7a59, { roughness: 0.4 }), 0, ATY - 1.9, -0.4));
  const NOK = 26, nok = new T.InstancedMesh(kure(0.085, 8), new T.MeshBasicMaterial({ color: 0xffffff }), NOK), o3 = new T.Object3D(); nok.frustumCulled = false; nok.count = 0; s.add(nok);
  let el = null, sira = null, uc = null, aci = Math.PI / 2, nisan = false, skor = 0, bitti = false, iska = 0, atis = 0, patl = 0, seri = 0, nese = 0, dusen = [], bolum = 1;
  const hak = () => Math.max(3, 6 - Math.floor(atis / 26)); const varR = () => [...new Set(sat.flat().filter(Boolean).map((q) => q.c))].filter((c) => c !== 9); function yeniR() { if (atis > 5 && Math.random() < 0.05) return 9; const v = varR(); return v.length ? sec(v) : Math.floor(rast(renkN)); }
  function hazirla() { const c = sira ? sira.c : yeniR(); if (sira) { el = sira; const a = el.m.position.clone(), b = new T.Vector3(0, ATY, 0.35), e = el; m.gecis(0.2, (k) => { e.m.position.lerpVectors(a, b, k); e.m.position.y += Math.sin(k * 3.14) * 0.8; e.m.scale.setScalar(ara(0.8, 1, k)); }); } else { el = { c, m: yap(c) }; el.m.position.set(0, ATY, 0.35); } const d = yeniR(); sira = { c: d, m: yap(d) }; const q = sira.m; q.position.set(-1.35, -7.05, 1.3); m.gecis(0.2, (k) => q.scale.setScalar(Math.max(0.01, k * 0.8)), EGRI.geri); }
  hazirla();
  function ates() { if (!el || uc || bitti) return; uc = { c: el.c, m: el.m, vx: Math.cos(aci) * 23, vy: Math.sin(aci) * 23 }; el = null; atis++; ses(420, 0.14, "sine", 0.2, 780); titre(8); m.gecis(0.18, (k) => { nam.scale.y = 1 - Math.sin(k * 3.14) * 0.22; }); nok.count = 0; }
  function yapis(ux, uy) { let e = null, eu = 9; while (sat.length < 16) sat.push(satir(sat.length)); for (let y = 0; y < sat.length; y++) for (let x = 0; x < sat[y].length; x++) if (!sat[y][x]) { if (y > 0 && !kom(x, y).some(([a, b]) => sat[b][a])) continue; const u = Math.hypot(yx(x, y) - ux, yy(y) - uy); if (u < eu) { eu = u; e = [x, y]; } } return e; }
  function carpti() {
    const [x, y] = yapis(uc.m.position.x, uc.m.position.y), o = { c: uc.c, m: uc.m, dx: uc.m.position.x - yx(x, y), dy: uc.m.position.y - yy(y) }; sat[y][x] = o; const vx = uc.vx, vy = uc.vy; uc = null; for (const [a, b] of kom(x, y)) if (sat[b][a]) { sat[b][a].dx += vx * 0.006; sat[b][a].dy += vy * 0.006; } ses(260, 0.06, "sine", 0.15, 180);
    let g = []; if (o.c === 9) { const p = o.m.position; for (let b = 0; b < sat.length; b++) for (let a = 0; a < sat[b].length; a++) if (sat[b][a] && Math.hypot(yx(a, b) - p.x, yy(b) - p.y) < 2.1) g.push([a, b]); m.sars(0.35); E.carp(); m.halka(p.clone(), 0xffb02e, 2.4, true); } else { const gor = new Set([x + "," + y]), k = [[x, y]]; while (k.length) { const q = k.pop(); g.push(q); for (const n of kom(...q)) { const a = n + ""; if (!gor.has(a) && sat[n[1]][n[0]] && sat[n[1]][n[0]].c === o.c) { gor.add(a); k.push(n); } } } }
    if (g.length >= 3 || o.c === 9) {
      seri++; let p = 0; g.forEach(([a, b], i) => { const q = sat[b][a]; sat[b][a] = null; m.sonra(i * 0.028, () => { m.patla(q.m.position, q.c === 9 ? 0xffa62b : RENK[q.c], 8, 0.9, 1); s.remove(q.m); if (i < 9) tirman(i, 0.1); }); p += 10; }); const as = asili(); as.forEach((q) => { dusen.push({ m: q.m, c: q.c, vx: rast(-2, 2), vy: rast(1, 4) }); }); p += as.length * 20; p *= Math.min(4, seri); skor += p; patl += g.length + as.length; ui.skor(skor); ui.seri(Math.min(4, seri)); m.yazi(o.m.position.clone().setZ(1), "+" + p, as.length > 3 ? "#ffe14d" : "#fff", as.length > 3); titre(14 + g.length * 2); if (as.length > 3) { ui.mesaj(as.length + " balon düştü!"); nese = 1.2; m.konfeti(new T.Vector3(0, -2, 1), 34, 1); } else if (g.length > 5) { ui.mesaj("Kocaman patlama!"); nese = 1; } if (!sat.flat().some(Boolean)) temiz();
    } else { seri = 0; ui.seri(0); iska++; if (iska >= hak()) { iska = 0; indir(); } } hakYaz(); if (!bitti) hazirla(); denetle();
  }
  function hakYaz() { ui.bilgi(hak() - iska + " ıska kaldı"); }
  function asili() { const gor = new Set(), k = []; (sat[0] || []).forEach((q, x) => { if (q) { k.push([x, 0]); gor.add(x + ",0"); } }); while (k.length) for (const n of kom(...k.pop())) if (sat[n[1]][n[0]] && !gor.has(n + "")) { gor.add(n + ""); k.push(n); } const l = []; for (let y = 0; y < sat.length; y++) for (let x = 0; x < sat[y].length; x++) if (sat[y][x] && !gor.has(x + "," + y)) { l.push(sat[y][x]); sat[y][x] = null; } return l; }
  function indir(n = 1) { for (let i = 0; i < n; i++) { ofs++; sat.unshift(null); doldurS(0); inis += SY; } renkN = kis(4 + Math.floor(atis / 28), 4, 6); hisirti(0.2, 0.3, 300); m.sars(0.06); }
  function temiz() { bolum++; skor += 500; ui.skor(skor); ui.mesaj("Tertemiz! +500"); E.basari(); m.konfeti(new T.Vector3(0, 0, 1), 90, 1.4); nese = 2; sat = []; indir(6); }
  function denetle() { for (let y = 0; y < sat.length; y++) if (sat[y].some(Boolean) && UST - y * SY - r < SON && !bitti) { bitti = true; E.uzgun(); titre([60, 40, 80]); sat.flat().filter(Boolean).forEach((q, i) => m.sonra(i * 0.012, () => dusen.push({ m: q.m, c: q.c, vx: rast(-2, 2), vy: rast(0, 3) }))); sat = []; m.sonra(1.9, () => ui.bitti(skor, `${patl} balon patlattın`)); return; } }
  function izle(f) { let x = 0, y = ATY, vx = Math.cos(aci), vy = Math.sin(aci); const ad = 0.12; for (let i = 0; i < 260; i++) { x += vx * ad; y += vy * ad; if (x > XS - r) { x = XS - r; vx = -vx; } if (x < -XS + r) { x = -XS + r; vx = -vx; } if (f(x, y, i) || y > UST || deg(x, y)) return [x, y]; } return [x, y]; }
  function deg(x, y) { for (let b = 0; b < sat.length; b++) { const h = yy(b); if (Math.abs(h - y) > 1) continue; for (let a = 0; a < sat[b].length; a++) if (sat[b][a] && (yx(a, b) - x) ** 2 + (h - y) ** 2 < 0.76) return true; } return false; }
  const cizNok = () => { let n = 0; izle((x, y, i) => { if (i % 5 === 4 && n < NOK) { o3.position.set(x, y, 0.3); o3.scale.setScalar(1 - n / NOK * 0.6); o3.updateMatrix(); nok.setMatrixAt(n++, o3.matrix); } return n >= NOK; }); nok.count = n; nok.instanceMatrix.needsUpdate = true; if (el && el.c !== 9) nok.material.color.set(RENK[el.c]).lerp(new T.Color(0xffffff), 0.45); };
  function dunya(dt) {
    inis = ara(inis, 0, yak(7, dt)); if (inis < 0.002) inis = 0; for (const b of bul) { b.position.x += dt * 0.3; if (b.position.x > 12) b.position.x = -12; } for (let y = 0; y < sat.length; y++) for (let x = 0; x < sat[y].length; x++) { const q = sat[y][x]; if (!q) continue; q.dx *= Math.exp(-13 * dt); q.dy *= Math.exp(-13 * dt); q.m.position.set(yx(x, y) + q.dx, yy(y) + q.dy, 0); }
    dusen = dusen.filter((q) => { q.vy -= 22 * dt; q.m.position.x += q.vx * dt; q.m.position.y += q.vy * dt; if (Math.abs(q.m.position.x) > XS - r) q.vx = -q.vx; if (q.m.position.y < -7.2) { m.patla(q.m.position, q.c === 9 ? 0xffa62b : RENK[q.c], 5, 0.9); s.remove(q.m); ses(rast(500, 900), 0.08, "triangle", 0.07); return false; } return true; });
    nese = Math.max(0, nese - dt); nese > 0 ? K.sevin(m.z) : K.bekle(m.z); K.kirp(dt); K.bak(kis(Math.cos(aci) + 0.4, -1, 1), 0.8); nam.rotation.z = ara(nam.rotation.z, aci - 1.5708, yak(18, dt));
  }
  const nisanla = (p) => { const q = m.isin(p, "z", 0), dy = q.y - ATY; aci = kis(Math.atan2(Math.max(0.05, dy), q.x), 0.2, Math.PI - 0.2); nisan = dy > -0.6; };
  const api = {
    d: () => ({ bitti, skor, hazir: !!el && !uc && !bitti }),
    oto() { if (!el || uc || bitti) return; let e = -1, ea = aci; for (let a = 0.25; a < 2.9; a += 0.05) { aci = a; const [x, y] = izle(() => false), k = yapis(x, y); let p = Math.random() * 0.5; if (k) { for (const [b, c] of kom(...k)) if (sat[c][b] && sat[c][b].c === el.c) { p += 1; for (const [d, f] of kom(b, c)) if (sat[f][d] && sat[f][d].c === el.c) p += 1; } p -= k[1] * 0.05; } if (p > e) { e = p; ea = a; } } aci = ea; ates(); },
    bosta: dunya,
    adim(dt) {
      dunya(dt); if (m.tuslar.has("sol")) { aci = Math.min(Math.PI - 0.2, aci + dt * 1.3); nisan = true; } if (m.tuslar.has("sag")) { aci = Math.max(0.2, aci - dt * 1.3); nisan = true; }
      if (uc) { for (let i = 0; i < 5 && uc; i++) { const p = uc.m.position; p.x += uc.vx * dt / 5; p.y += uc.vy * dt / 5; p.z = ara(p.z, 0, 0.1); if (p.x > XS - r) { p.x = XS - r; uc.vx = -Math.abs(uc.vx); ses(500, 0.05, "sine", 0.1); } if (p.x < -XS + r) { p.x = -XS + r; uc.vx = Math.abs(uc.vx); ses(500, 0.05, "sine", 0.1); } if (p.y > UST || deg(p.x, p.y)) carpti(); } } if (nisan && el && !bitti) cizNok(); else nok.count = 0;
    },
    bas(p) { nisanla(p); }, surukle(p) { nisanla(p); }, birak(p, h) { nisanla(p); if (nisan && !h.iptal) ates(); nisan = false; },
    tus(k) { if (k === "Space" || k === "ArrowUp") ates(); if (k === "ArrowDown") degis(); }
  };
  function degis() { if (!el || !sira || uc) return; const a = el.c; el.c = sira.c; sira.c = a; const x = el.m; const pa = el.m.position.clone(), pb = sira.m.position.clone(); el.m = sira.m; sira.m = x; el.m.position.copy(pa); el.m.scale.setScalar(1); sira.m.position.copy(pb); sira.m.scale.setScalar(0.8); E.tik(); }
  const bas0 = api.bas; api.bas = (p) => { const q = m.isin(p, "z", 1); if (q.y < -6.2 && q.x < -0.7) { degis(); nisan = false; api._d = true; return; } api._d = false; bas0(p); }; const bi0 = api.birak, su0 = api.surukle; api.birak = (p, h) => { if (!api._d) bi0(p, h); }; api.surukle = (p) => { if (!api._d) su0(p); };
  hakYaz(); dunya(0.01); return api;
}
