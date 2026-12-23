/* Piyano Yağmuru: tuşlar çizgiye gelince dokun, ezgiyi sen çal */
import { T, EGRI, ara, kis, rast, sec, yak } from "../motor.js";
import { M, MB, R, ag, kutu, kure, silindir, grup, yildizGeo, tekle } from "../kit.js";
import { kahraman, levha } from "../ortak.js";
import { ses, E, titre } from "../ses.js";

/* Halk ezgileri ve klasikler (telifsiz). Nota: yarım ton (0 = do), ardından vuruş */
const EZGI = [
  ["Neşeye Övgü", 116, "4 1 4 1 5 1 7 1 7 1 5 1 4 1 2 1 0 1 0 1 2 1 4 1 4 1.5 2 .5 2 2 4 1 4 1 5 1 7 1 7 1 5 1 4 1 2 1 0 1 0 1 2 1 4 1 2 1.5 0 .5 0 2"],
  ["Küçük Yıldız", 112, "0 1 0 1 7 1 7 1 9 1 9 1 7 2 5 1 5 1 4 1 4 1 2 1 2 1 0 2 7 1 7 1 5 1 5 1 4 1 4 1 2 2 7 1 7 1 5 1 5 1 4 1 4 1 2 2"],
  ["Çanlar", 126, "4 1 4 1 4 2 4 1 4 1 4 2 4 1 7 1 0 1.5 2 .5 4 3 5 1 5 1 5 1.5 5 .5 5 1 4 1 4 1 4 .5 4 .5 4 1 2 1 2 1 4 1 2 2 7 2"],
  ["Elise İçin", 118, "16 .5 15 .5 16 .5 15 .5 16 .5 11 .5 14 .5 12 .5 9 1.5 0 .5 4 .5 9 .5 11 1.5 4 .5 8 .5 11 .5 12 1.5 4 .5 16 .5 15 .5 16 .5 15 .5 16 .5 11 .5 14 .5 12 .5 9 1.5 0 .5 4 .5 9 .5 11 1.5 4 .5 12 .5 11 .5 9 2"],
  ["Yakup Kardeş", 124, "0 1 2 1 4 1 0 1 0 1 2 1 4 1 0 1 4 1 5 1 7 2 4 1 5 1 7 2 7 .5 9 .5 7 .5 5 .5 4 1 0 1 7 .5 9 .5 7 .5 5 .5 4 1 0 1 0 1 -5 1 0 2 0 1 -5 1 0 2"]
].map(([ad, tempo, s]) => { const q = s.split(" ").map(Number), n = []; for (let i = 0; i < q.length; i += 2) n.push([q[i], q[i + 1]]); return { ad, tempo, n }; });
const REN = [0xff5d8f, 0xffb52e, 0x3fc6a8, 0x5a8cff], LX = 1.62, CZ = 3.2;
export default function (m, ui, secim) {
  const s = m.sahne; m.gok("#251a55", "#b0509a", ["#5a2f7a", 22, 46]); m.gunesYon.set(-4, 12, 5); m.golge(9, 9, 20); m.kamera([0, 8.4, 9.6], [0, 0, -1.4], 46, 4.5);
  const yer = ag(new T.PlaneGeometry(90, 90), M(0x3a2568, { roughness: 0.9 }), 0, -0.6, -20); yer.rotation.x = -Math.PI / 2; s.add(yer); const yol = grup(ag(kutu(LX * 4 + 0.5, 0.4, 44, 0.15), 0xf6efff, 0, -0.22, -15.5)); for (const x of [-1, 0, 1]) yol.add(ag(new T.BoxGeometry(0.05, 0.02, 43.6), 0xd9c8f0, x * LX, 0, -15.5)); for (const x of [-1, 1]) yol.add(ag(kutu(0.3, 0.7, 44, 0.14), 0x8a4fd0, x * (LX * 2 + 0.4), -0.1, -15.5)); s.add(tekle(yol, 0.35));
  const tus = REN.map((c, i) => { const g = ag(kutu(LX - 0.18, 0.12, 1.5, 0.05), M(c, { roughness: 0.3, emissive: c, emissiveIntensity: 0.1 }), (i - 1.5) * LX, 0.03, CZ); s.add(g); return g; }); for (let i = 0; i < 12; i++) { const c = ag(kure(rast(0.25, 0.5), 14), M(REN[i % 4], { emissive: REN[i % 4], emissiveIntensity: 0.4 }), (i % 2 ? 1 : -1) * rast(4.6, 7), rast(0, 3), -rast(2, 26), false); s.add(c); c.userData.y = c.position.y; c.userData.balon = 1; } const h = kahraman(s, secim, "kedi", -3.05, 0.55, -4.2, 0.8, 0.5), sp = ag(silindir(0.6, 0.7, 0.5, 26), 0x8a4fd0, -3.05, 0.3, -4.2); s.add(sp); h.g.position.x = sp.position.x = -2.4 - LX * 0.9; const geo = new Map(), mt = REN.map((c) => M(c, { roughness: 0.2 })), sG = yildizGeo(0.24, 0.55, 0.04), bG = MB({ color: 0xffffff });
  let L = [], no = 0, tur = 0, hiz = 6, skor = 0, seri = 0, can = 3, vur = 0, bitti = false, nx = 0, ekz = 0, eski = -1, zil = 0, sevT = 0, ilk = true, top = 0, bekN = 0, bekle = 0;
  const ezgi = () => EZGI[tur % EZGI.length], vz = () => 60 / (ezgi().tempo * (1 + Math.floor(tur / EZGI.length) * 0.12)), MES = 2.35;
  function tas(l, z, n, uz) { const k = Math.round(uz * 10); if (!geo.has(k)) geo.set(k, kutu(LX - 0.26, 0.34, uz, 0.13)); const g = grup(ag(geo.get(k), mt[l]), (() => { const y = ag(sG, bG, 0, 0.18, 0, false); y.rotation.x = -Math.PI / 2; return y; })()); g.position.set((l - 1.5) * LX, 0.2, z); s.add(g); const o = { l, z, n, g, uz }; L.push(o); return o; }
  function basla(t) { tur = t; no = 0; ekz = CZ - 13; hiz = MES / vz(); ui.bilgi(ezgi().ad); ui.mesaj(ezgi().ad); bekle = 0; }
  function doldur() { const e = ezgi(); while (no < e.n.length && ekz > -34) { const [n, b] = e.n[no++]; let l = Math.floor(rast(4)); if (l === eski && Math.random() < 0.8) l = (l + 1 + Math.floor(rast(3))) % 4; eski = l; tas(l, ekz, n, Math.min(1.6, Math.max(0.95, MES * b * 0.72))); ekz -= MES * b; } }
  const cal = (n, v = 0.26) => { const f = 261.63 * 2 ** (n / 12); ses(f, 0.42, "triangle", v); ses(f * 2, 0.24, "sine", v * 0.35); };
  function bas(l) {
    if (bitti || l < 0 || l > 3) return; const t = tus[l]; m.gecis(0.15, (k) => { t.position.y = 0.03 - Math.sin(k * 3.14) * 0.05; t.material.emissiveIntensity = 0.1 + (1 - k) * 0.7; }); const q = L.filter((o) => !o.v && o.l === l && o.z > CZ - 3).sort((a, b) => b.z - a.z)[0]; if (!q || q.z > CZ + 2.2) { if (L.some((o) => !o.v && o.z > CZ - 6)) { seri = 0; ses(150, 0.1, "square", 0.05); } return; }
    q.v = true; const f = Math.abs(q.z - CZ), mk = f < 0.75, p = new T.Vector3(q.g.position.x, 0.5, CZ); cal(q.n); titre(8); seri++; top++; const e = (mk ? 10 : 5) + Math.min(10, Math.floor(seri / 10) * 2); skor += e; ui.skor(skor); if (seri % 10 === 0) { m.yazi(p, "Seri " + seri, "#ffe14d", true); sevT = 1; } else if (mk) m.yazi(p, "Tam!", "#fff"); m.patla(p, [REN[l], 0xffffff], mk ? 8 : 4, 0.7); m.halka(new T.Vector3(p.x, 0.15, CZ), REN[l], 1.1); m.gecis(0.18, (k) => { q.g.scale.set(1 + k * 0.25, 1 - k, 1 + k * 0.25); }, EGRI.duz, () => { s.remove(q.g); q.yok = true; });
  }
  function dunya(dt) { h.kirp(dt); sevT -= dt; if (sevT > 0) h.sevin(m.z); else { h.bekle(m.z * 2); h.gv.rotation.z = Math.sin(m.z * 5) * 0.1; } h.bak(0.6, 0.2); for (const c of s.children) if (c.userData.balon) c.position.y = c.userData.y + Math.sin(m.z * 1.4 + c.position.x * 3) * 0.3; }
  for (let i = 0; i < 12; i++) tas([1, 2, 0, 3, 2, 1, 3, 0, 1, 2, 0, 3][i], 1 - i * 2.1, 0, 1.5); ui.can(3, 3);
  return { d: () => ({ bitti, skor, seri, can, tur, L: L.filter((q) => !q.v).map((q) => ({ l: q.l, z: q.z })), CZ }), basNo: bas, bosta: dunya,
    adim(dt) { if (ilk) { ilk = false; L.forEach((q) => s.remove(q.g)); L = []; basla(0); } dunya(dt); if (bitti) return; const v = hiz * dt; ekz += v; doldur(); for (const q of L) { if (q.v) continue; q.z += v; q.g.position.z = q.z; if (q.z > CZ + 2.4) { q.v = q.yok = true; seri = 0; can--; ui.can(can, 3); titre([40, 30, 40]); m.sars(0.15); ses(140, 0.3, "sawtooth", 0.08, 90); const g = q.g; m.gecis(0.4, (k) => (g.position.y = 0.2 - k * 3), EGRI.giris, () => s.remove(g)); if (can <= 0) { bitti = true; E.uzgun(); return m.sonra(1, () => ui.bitti(skor, `${top} nota çaldın`)); } } } L = L.filter((q) => !q.yok);
      if (!L.length && no >= ezgi().n.length) { if (!bekle) { bekle = 1.8; const e = 100 + tur * 25; skor += e; ui.skor(skor); E.basari(); sevT = 1.8; m.konfeti(new T.Vector3(0, 1, 0), 90, 1.4); ui.mesaj(`Ezgi tamam! +${e}`); if (can < 3) { can++; ui.can(can, 3); } } bekle -= dt; if (bekle <= 0) basla(tur + 1); } },
    bas(p) { const q = m.isin(p, "y", 0.1); bas(kis(Math.floor(q.x / LX + 2), 0, 3)); }, tus(k) { const i = ["KeyD", "KeyF", "KeyJ", "KeyK"].indexOf(k); bas(i >= 0 ? i : ["Digit1", "Digit2", "Digit3", "Digit4"].indexOf(k)); } };
}
