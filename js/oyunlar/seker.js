/* Şeker Patlat: 7×8 eşleştirme, 4'lü çizgili, 5'li gökkuşağı */
import { T, EGRI, kis, rast, sec, yak } from "../motor.js";
import { M, R, ag, kutu, kure, silindir, grup, tekle, dokuYap, yildizGeo, kalpGeo, hayvan } from "../kit.js";
import { ses, E, titre, tirman, hisirti } from "../ses.js";

const EN = 7, BO = 8, RENK = [0xff3b5c, 0xffb400, 0x35c04b, 0x2a8cff, 0xb14dff, 0xff7ac2];
export default function (m, ui, secim) {
  const s = m.sahne; m.gok("#ff9ec4", "#ffe3b8"); m.kamera([0, -0.75, 15], [0, -0.75, 0], 36, 3.95); m.golge(7.5); m.gunesYon.set(-3.5, 7, 12); m.gunes.intensity = 2.1;
  // Arka plan şekerlemeleri
  const ar = []; for (let i = 0; i < 12; i++) { const g = grup(), c = RENK[i % 6]; if (i % 3 === 0) { const t = ag(new T.TorusGeometry(0.75, 0.33, 14, 30), 0xe0a25a), u = ag(new T.TorusGeometry(0.75, 0.34, 14, 30), M(c, { roughness: 0.2 }), 0, 0, 0.07); u.scale.setScalar(0.98); g.add(t, u); } else if (i % 3 === 1) { g.add(ag(silindir(0.8, 0.8, 0.24, 32), M(0xffffff, { map: dokuYap(256, 256, (x) => { for (let k = 0; k < 12; k++) { x.fillStyle = k % 2 ? "#fff" : "#" + new T.Color(c).getHexString(); x.beginPath(); x.moveTo(128, 128); x.arc(128, 128, 130, k / 12 * 6.283, (k + 1) / 12 * 6.283); x.fill(); } }), roughness: 0.2 })), ag(silindir(0.06, 0.06, 2.2, 10), 0xffffff, 0, 0, 1.7)); g.children[0].rotation.x = 0; g.children[1].rotation.x = Math.PI / 2; } else g.add(ag(kure(0.6, 20), M(c, { roughness: 0.15 }))); g.position.set((i % 2 ? 1 : -1) * rast(1.5, 7), rast(-8, 8), rast(-7, -3.5)); g.rotation.set(rast(-0.5, 0.9), rast(-0.6, 0.6), rast(3)); s.add(g); ar.push({ g, f: rast(6), h: rast(0.2, 0.5) }); }
  const K = hayvan(secim.karakter || "ayi"); K.g.scale.setScalar(1.25); K.g.position.set(0, -7.15, 0.4); s.add(K.g); let nese = 0;
  // Tepsi
  s.add(ag(kutu(EN + 0.7, BO + 0.7, 0.5, 0.45, 5), M(0xffffff, { roughness: 0.3 }), 0, -0.1, -0.72)); s.add(ag(kutu(EN + 0.34, BO + 0.34, 0.3, 0.3, 4), M(0x8c2f63, { roughness: 0.55 }), 0, -0.1, -0.56));
  { const h = new T.InstancedMesh(kutu(0.93, 0.93, 0.1, 0.17), M(0xffffff, { roughness: 0.6 }), EN * BO), o = new T.Object3D(); let k = 0; for (let y = 0; y < BO; y++) for (let x = 0; x < EN; x++) { o.position.set(x - 3, 3.4 - y, -0.4); o.updateMatrix(); h.setColorAt(k, new T.Color((x + y) % 2 ? 0xb24a83 : 0xa53f77)); h.setMatrixAt(k++, o.matrix); } h.receiveShadow = true; s.add(h); }
  const px = (x) => x - 3, py = (y) => 3.4 - y;
  // Şeker biçimleri: her renk ayrı biçim
  const elm = new T.OctahedronGeometry(0.44, 0); const GEO = [kalpGeo(0.29, 0.2), yildizGeo(0.35, 0.56, 0.22), kutu(0.66, 0.66, 0.44, 0.2, 5), kure(0.37, 28), silindir(0.38, 0.38, 0.36, 6), new T.TorusGeometry(0.24, 0.145, 16, 32)]; GEO[4].rotateX(Math.PI / 2); GEO[3].scale(1, 1, 0.8);
  { const e = kutu(0.62, 0.62, 0.34, 0.12, 4); e.rotateZ(Math.PI / 4); GEO[4] = e; elm.dispose(); }
  const MAL = RENK.map((c) => new T.MeshPhysicalMaterial({ color: c, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.12, emissive: c, emissiveIntensity: 0.12 }));
  const gokD = dokuYap(256, 128, (x) => { const q = x.createLinearGradient(0, 0, 256, 0); ["#ff3b5c", "#ffb400", "#35c04b", "#2a8cff", "#b14dff", "#ff3b5c"].forEach((c, i) => q.addColorStop(i / 5, c)); x.fillStyle = q; x.fillRect(0, 0, 256, 128); x.fillStyle = "#fff"; for (let i = 0; i < 40; i++) { x.beginPath(); x.arc(rast(256), rast(128), 4, 0, 7); x.fill(); } }), gokM = new T.MeshPhysicalMaterial({ map: gokD, roughness: 0.15, clearcoat: 1 }), gokG = kure(0.42, 28), seritM = R(0xffffff, 0.2);
  const secG = ag(new T.TorusGeometry(0.5, 0.045, 10, 4), new T.MeshBasicMaterial({ color: 0xffffff }), 0, 0, 0.1, false); secG.rotation.z = Math.PI / 4; secG.visible = false; s.add(secG);
  let T2 = [], hamle = 25, skor = 0, mesgul = true, secili = null, bitti = false, bosT = 0, ipucu = null, patlayan = 0, zincir = 0;
  function tas(r, x, y, oz = 0) { const g = grup(); const o = { r, oz, x, y, g, sil: false }; giydir(o); g.position.set(px(x), py(y), 0); s.add(g); return o; }
  function giydir(o) { o.g.clear(); if (o.oz === 3) { o.g.add(ag(gokG, gokM)); return; } const q = ag(GEO[o.r], MAL[o.r]); o.g.add(q); if (o.oz) { for (const k of [-0.16, 0, 0.16]) { const b = ag(kutu(o.oz === 1 ? 0.8 : 0.075, o.oz === 1 ? 0.075 : 0.8, 0.1, 0.035), seritM, o.oz === 1 ? 0 : k, o.oz === 1 ? k : 0, 0.24); b.scale.setScalar(k ? 0.82 : 1); o.g.add(b); } } }
  const al = (x, y) => (x >= 0 && y >= 0 && x < EN && y < BO ? T2[y][x] : null);
  function esler() { // aynı renkten 3+ sıralar
    const l = []; const tara = (n, k, f) => { for (let a = 0; a < n; a++) { let b = 0; while (b < k) { const o = f(a, b); let e = b + 1; if (o && o.oz !== 3) while (e < k && f(a, e) && f(a, e).oz !== 3 && f(a, e).r === o.r) e++; if (e - b >= 3) l.push(Array.from({ length: e - b }, (_, i) => f(a, b + i))); b = e; } } }; tara(BO, EN, (a, b) => al(b, a)); const n = l.length; tara(EN, BO, (a, b) => al(a, b)); l.forEach((q, i) => (q.yatay = i < n)); return l;
  }
  function hamleBul() { for (let y = 0; y < BO; y++) for (let x = 0; x < EN; x++) for (const [dx, dy] of [[1, 0], [0, 1]]) { const a = al(x, y), b = al(x + dx, y + dy); if (!a || !b) continue; if (a.oz === 3 || b.oz === 3) return [a, b]; takas(a, b); const v = esler().length; takas(a, b); if (v) return [a, b]; } return null; }
  function takas(a, b) { const { x, y } = a; a.x = b.x; a.y = b.y; b.x = x; b.y = y; T2[a.y][a.x] = a; T2[b.y][b.x] = b; }
  function doldur() { for (const r of T2) for (const o of r) s.remove(o.g); do { T2 = []; for (let y = 0; y < BO; y++) { T2.push([]); for (let x = 0; x < EN; x++) { let r; do r = Math.floor(rast(6)); while ((x > 1 && T2[y][x - 1].r === r && T2[y][x - 2].r === r) || (y > 1 && T2[y - 1][x].r === r && T2[y - 2][x].r === r)); T2[y].push({ r, oz: 0, x, y }); } } } while (!hamleBul()); for (let y = 0; y < BO; y++) for (let x = 0; x < EN; x++) { const o = T2[y][x] = tas(T2[y][x].r, x, y), h = py(y); o.g.position.y = h + 11; m.gecis(0.55 + (BO - y) * 0.045 + x * 0.03, (k) => { o.g.position.y = h + 11 * (1 - k); }, EGRI.seker); } m.sonra(1.15, () => { mesgul = false; }); }
  function dene(a, b) {
    if (mesgul || !a || !b) return; mesgul = true; secili = null; secG.visible = false; bosT = 0; ipucu = null; const pa = a.g.position.clone(), pb = b.g.position.clone(); ses(480, 0.1, "sine", 0.12, 640);
    const git = (son) => m.gecis(0.17, (k) => { a.g.position.lerpVectors(pa, pb, k); b.g.position.lerpVectors(pb, pa, k); a.g.position.z = Math.sin(k * Math.PI) * 0.5; }, EGRI.yumus, son);
    git(() => {
      takas(a, b); const gk = a.oz === 3 ? a : b.oz === 3 ? b : null;
      if (gk) { hamle--; zincir = 0; const d = gk === a ? b : a; gokkusagi(gk, d); return; }
      if (!esler().length) { takas(a, b); ses(200, 0.16, "square", 0.05, 150); m.gecis(0.17, (k) => { a.g.position.lerpVectors(pb, pa, k); b.g.position.lerpVectors(pa, pb, k); }, EGRI.yumus, () => { mesgul = false; }); return; }
      hamle--; zincir = 0; ui.bilgi(hamle + " hamle"); coz([a, b]);
    });
  }
  function gokkusagi(g, d) { ui.bilgi(hamle + " hamle"); const l = new Set([g]); for (const r of T2) for (const o of r) if (o && (d.oz === 3 || o.r === d.r)) l.add(o); ui.mesaj("Gökkuşağı!"); E.basari(); m.sars(0.25); isin2(g, [...l]); m.sonra(0.25, () => { yok(l, []); }); }
  function isin2(a, l) { for (const o of l) { const p = a.g.position.clone(), q = o.g.position; for (let i = 0; i < 4; i++) m._at(m.pTop, { x: p.x + (q.x - p.x) * i / 4, y: p.y + (q.y - p.y) * i / 4, z: 0.7, vx: 0, vy: 0, vz: 0, r: 0, dr: 0, t: 0.3, g: 0, s: 0.8, sr: 1, c: 0xffffff }); } }
  function coz(son) {
    const l = esler(); if (!l.length) return bitis(); zincir++; const sil = new Set(), dogan = [];
    for (const q of l) { q.forEach((o) => sil.add(o)); }
    for (const q of l) if (q.length >= 4) { const y = (son && q.find((o) => son.includes(o))) || q[Math.floor(q.length / 2)]; if (!dogan.some((d) => d.o === y)) dogan.push({ o: y, oz: q.length >= 5 ? 3 : q.yatay ? 2 : 1 }); }
    for (const o of sil) if (l.filter((q) => q.includes(o)).length > 1 && !dogan.some((d) => d.o === o)) dogan.push({ o, oz: sec([1, 2]) });
    yok(sil, dogan);
  }
  function yok(sil, dogan) {
    // Çizgililer satır/sütun süpürür, zincirlenir
    const sira = [...sil]; for (let i = 0; i < sira.length; i++) { const o = sira[i]; if (dogan.some((d) => d.o === o) && !o.oz) continue; if (o.oz === 1 || o.oz === 2) { const g = o.oz === 1; for (let k = 0; k < (g ? EN : BO); k++) { const q = g ? al(k, o.y) : al(o.x, k); if (q && !sil.has(q)) { sil.add(q); sira.push(q); } } sup(o, g); } }
    let k = 0; const mer = new T.Vector3(); for (const o of sil) { mer.add(o.g.position); k++; } mer.divideScalar(k); mer.z = 1; const p = k * 10 * zincir + (k > 3 ? (k - 3) * 10 : 0); skor += p || k * 10; patlayan += k; ui.skor(skor); m.yazi(mer, "+" + (p || k * 10), zincir > 1 ? "#ffe14d" : "#fff", zincir > 1 || k > 5); tirman(zincir * 2 - 2 + (k > 4 ? 2 : 0), 0.18); titre(12 + k); if (zincir > 1 || k > 4) nese = 0.9; if (zincir > 1) ui.mesaj(["", "", "Tatlı!", "Şahane!", "Muhteşem!", "Efsane!"][Math.min(5, zincir)] + " ×" + zincir);
    for (const o of sil) { const d = dogan.find((q) => q.o === o); if (d) { o.oz = d.oz; giydir(o); m.gecis(0.3, (q) => o.g.scale.setScalar(1 + Math.sin(q * Math.PI) * 0.5)); m.halka(o.g.position.clone().setZ(0.5), 0xffffff, 1.2, true); E.altin(); continue; } T2[o.y][o.x] = null; m.patla(o.g.position.clone().setZ(0.4), o.oz === 3 ? RENK : RENK[o.r], 7, 0.8, 0.85); m.gecis(0.16, (q) => o.g.scale.setScalar(Math.max(0.01, 1 + q * 0.3 - q * q * 1.3)), EGRI.duz, () => s.remove(o.g)); }
    m.sonra(0.19, dus);
  }
  function sup(o, yat) { const b = ag(kutu(yat ? EN : 0.3, yat ? 0.3 : BO, 0.2, 0.1), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true }), yat ? 0 : px(o.x), yat ? py(o.y) : -0.1, 0.6, false); s.add(b); m.gecis(0.3, (k) => { b.scale[yat ? "y" : "x"] = 1 - k * 0.95; b.material.opacity = 1 - k; }, EGRI.duz, () => s.remove(b)); hisirti(0.25, 0.3, 1800); m.sars(0.12); }
  function dus() {
    let en = 0; for (let x = 0; x < EN; x++) { let b = BO - 1; for (let y = BO - 1; y >= 0; y--) { const o = T2[y][x]; if (o) { if (y !== b) { T2[b][x] = o; T2[y][x] = null; o.y = b; in_(o); en = Math.max(en, b - y); } b--; } } for (let y = b, n = 0; y >= 0; y--, n++) { const o = tas(Math.floor(rast(6)), x, y); T2[y][x] = o; o.g.position.y = py(0) + 1.2 + n; o.g.visible = true; in_(o); en = Math.max(en, b + 1); } }
    m.sonra(0.2 + Math.sqrt(en) * 0.13, () => { ses(330, 0.05, "sine", 0.1, 200); coz(null); });
  }
  function in_(o) { const a = o.g.position.y, b = py(o.y); m.gecis(0.14 + Math.sqrt(Math.max(0, a - b)) * 0.13, (k) => { o.g.position.y = a + (b - a) * k; o.g.position.x = px(o.x); o.g.position.z = 0; }, (x) => x < 0.8 ? (x / 0.8) ** 2 : 1 + Math.sin((x - 0.8) / 0.2 * Math.PI) * 0.03); }
  function bitis() {
    if (hamle <= 0) { // kalan özel şekerler patlar
      const oz = T2.flat().filter((o) => o && o.oz); if (oz.length) { ui.mesaj("Şeker şöleni!"); zincir = 1; const o = oz[0]; if (o.oz === 3) return gokkusagi(o, sec(T2.flat().filter((q) => q !== o))); return yok(new Set([o]), []); }
      bitti = true; m.konfeti(new T.Vector3(0, 0, 2), 90, 1.4); E.basari(); return m.sonra(1.2, () => ui.bitti(skor, `${patlayan} şeker patlattın`)); }
    if (!hamleBul()) { ui.mesaj("Karıştırılıyor…"); return doldur(); } mesgul = false; bosT = 0;
  }
  doldur();
  const hucre = (p) => { const q = m.isin(p, "z", 0.2); return al(Math.round(q.x + 3), Math.round(3.4 - q.y)); }; let bs = null;
  const dunya = (dt) => { nese = Math.max(0, nese - dt); nese > 0 ? K.sevin(m.z) : K.bekle(m.z); K.kirp(dt); K.bak(Math.sin(m.z * 0.8) * 0.6, 1); for (const a of ar) { a.g.rotation.z += dt * a.h; a.g.position.y += Math.sin(m.z * a.h * 2 + a.f) * dt * 0.3; } gokD.offset.x = (m.z * 0.3) % 1; for (const r of T2) for (const o of r) if (o) { o.g.rotation.y = Math.sin(m.z * 1.8 + o.x * 0.5 + o.y * 0.4) * 0.22; if (o.oz === 3) o.g.rotation.y = m.z * 2; } };
  gokD.wrapS = T.RepeatWrapping;
  return Object.assign({
    d: () => ({ bitti, skor, hamle, mesgul }), oto() { const h = !mesgul && !bitti && hamleBul(); if (h) dene(h[0], h[1]); }, bosta: dunya,
    adim(dt) { dunya(dt); if (!mesgul) { bosT += dt; if (bosT > 5 && !ipucu) ipucu = hamleBul(); if (ipucu) for (const o of ipucu) o.g.scale.setScalar(1 + Math.max(0, Math.sin(m.z * 6)) * 0.14); if (secili) { secG.visible = true; secG.position.set(px(secili.x), py(secili.y), 0.1); secG.scale.setScalar(1.28 + Math.sin(m.z * 8) * 0.04); secili.g.scale.setScalar(1.1); } } },
    bas(p) { if (mesgul) return; const o = hucre(p); if (!o) return; if (ipucu) { ipucu.forEach((q) => q.g.scale.setScalar(1)); ipucu = null; bosT = 0; } if (secili && secili !== o && Math.abs(secili.x - o.x) + Math.abs(secili.y - o.y) === 1) { secili.g.scale.setScalar(1); const a = secili; bs = null; return dene(a, o); } if (secili) secili.g.scale.setScalar(1); secili = o; bs = o; ses(700, 0.05, "sine", 0.08); },
    kaydir(y) { if (!bs || mesgul) return; const d = { sag: [1, 0], sol: [-1, 0], yukari: [0, -1], asagi: [0, 1] }[y], b = al(bs.x + d[0], bs.y + d[1]); bs.g.scale.setScalar(1); const a = bs; bs = null; if (b) dene(a, b); }, birak() { bs = null; }
  }, (ui.bilgi("25 hamle"), {}));
}
