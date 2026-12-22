/* Firari Tavuk: üç şeritli çiftlik kaçışı */
import { T, bukum, kis, rast, sec, yak } from "../motor.js";
import { M, R, ag, kutu, kure, silindir, grup, tekle, dokuYap, agac, cicek, cali, bulut, ev, hayvan } from "../kit.js";
import { ses, E, titre, tirman, hisirti } from "../ses.js";

const S = 2.3; // şerit aralığı
export default function (m, ui, secim) {
  const s = m.sahne; m.gok("#58b8f0", "#d9f3ff", ["#cdeefd", 48, 112]); m.kamera([0, 5.1, 7.6], [0, 1.2, -6], 52, 5.2); m.golge(13, 9, 26);
  bukum.egim.value.set(0, 0.0014); bukum.uzak.value = 12;

  const yolD = dokuYap(256, 256, (x) => {
    x.fillStyle = "#d9a767"; x.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 240; i++) { x.fillStyle = i % 3 ? "rgba(150,98,48,.16)" : "rgba(255,232,190,.25)"; x.beginPath(); x.ellipse(rast(256), rast(256), rast(2, 7), rast(1, 4), 0, 0, 7); x.fill(); }
    x.fillStyle = "rgba(160,104,54,.35)"; for (const k of [43, 128, 213]) for (const d of [-13, 13]) x.fillRect(k + d - 5, 0, 10, 256);
  }, 1, 26);
  const cimD = dokuYap(256, 256, (x) => { x.fillStyle = "#74c257"; x.fillRect(0, 0, 256, 256); x.fillStyle = "#68b74c"; x.fillRect(0, 0, 256, 128); x.strokeStyle = "rgba(255,255,255,.18)"; x.lineWidth = 3; for (let i = 0; i < 46; i++) { const a = rast(256), b = rast(256); x.beginPath(); x.moveTo(a, b); x.lineTo(a + 3, b - 9); x.stroke(); } }, 12, 26);
  const yer = (w, mat, y) => { const g = new T.PlaneGeometry(w, 156, 1, 60); g.rotateX(-Math.PI / 2); const q = ag(g, mat, 0, y, -66); q.castShadow = false; s.add(q); return q; };
  yer(70, M(0xffffff, { map: cimD, roughness: 1 }), -0.03); yer(7.4, M(0xffffff, { map: yolD, roughness: 1 }), 0);
  for (const k of [-1, 1]) { const b = ag(new T.BoxGeometry(0.34, 0.22, 156, 1, 1, 60), 0x5fae3f, k * 3.8, 0.02, -66); s.add(b); }
  // Çit: tekrarlayan öbek, kayar
  const cit = grup(); { const p = grup(); for (let i = 0; i < 40; i++) for (const k of [-1, 1]) p.add(ag(kutu(0.2, 1.1, 0.2, 0.06, 1), 0xffffff, k * 4.9, 0.5, -i * 3)); for (const k of [-1, 1]) for (const y of [0.45, 0.82]) for (let i = 0; i < 40; i++) p.add(ag(new T.BoxGeometry(0.09, 0.15, 3), 0xf4ead8, k * 4.9, y, -i * 3 - 1.5)); const t = tekle(p, 0.7); t.frustumCulled = false; cit.add(t); s.add(cit); }
  // Süsler
  const YAP = [() => agac(0, 1.5), () => agac(1, 1.6), () => cali(), () => cicek(sec([0xff6b8b, 0xffffff, 0xb079e8])), () => { const g = grup(); for (let i = 0; i < 3; i++) { const b = ag(silindir(0.7, 0.7, 1.2, 20), 0xf0c04a, i === 2 ? 0 : i ? 0.75 : -0.75, i === 2 ? 1.8 : 0.7, 0); b.rotation.x = Math.PI / 2; g.add(b); } return tekle(g, 0.9); }, () => ev(0xc8402f, 0xffffff, 1), () => ev(0xfff4e0, 0xe4572e, 2), () => { const g = grup(ag(silindir(0.06, 0.08, 2, 6), 0x4aa844, 0, 1), ag(silindir(0.28, 0.28, 0.12, 16), 0x6b4226, 0, 2.1, 0.08)); g.children[1].rotation.x = 1.4; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283, p = ag(kure(0.16, 8), 0xffc928, Math.cos(a) * 0.4, 2.1 + Math.sin(a) * 0.4, 0.05); p.scale.z = 0.35; g.add(p); } return tekle(g); }];
  const sus = []; for (let i = 0; i < 46; i++) { const t = i % 11 === 5 ? 5 + (i % 2) : sec([0, 0, 1, 2, 3, 3, 4, 7, 7]), o = YAP[t](), yan = i % 2 ? 1 : -1; o.position.set(yan * (t > 4 && t < 7 ? rast(11, 14) : rast(6, 15)), 0, -i * 2.6 + 6); o.rotation.y = t > 4 && t < 7 ? -yan * 0.9 : rast(6); s.add(o); sus.push(o); }
  const bul = []; for (let i = 0; i < 7; i++) { const b = bulut(rast(1.6, 3)); b.position.set(rast(-34, 34), rast(13, 21), rast(-75, -45)); s.add(b); bul.push(b); }

  // Oyuncu
  const K = hayvan(secim.karakter || "tavuk"); K.g.rotation.y = Math.PI; s.add(K.g); K.g.scale.setScalar(0.95);
  const kalkanM = ag(kure(1.25, 24), new T.MeshStandardMaterial({ color: 0x7fe3ff, transparent: true, opacity: 0.3, roughness: 0.05 }), 0, 0.9, 0, false); kalkanM.visible = false; s.add(kalkanM);

  // Engel kalıpları: alt/üst = çarpılan yükseklik aralığı
  const KAL = {
    saman: { alt: 0, ust: 0.95, d: 0.5, yap() { const g = grup(ag(silindir(0.62, 0.62, 1.75, 24), 0xf2c14e, 0, 0.62)); g.children[0].rotation.z = Math.PI / 2; for (const x of [-0.45, 0.45]) { const h = ag(new T.TorusGeometry(0.63, 0.045, 8, 28), 0xd1493f, x, 0.62); h.rotation.y = Math.PI / 2; g.add(h); } for (const x of [-0.88, 0.88]) for (const r of [0.2, 0.42]) { const h = ag(new T.TorusGeometry(r, 0.035, 6, 22), 0xd69f2e, x, 0.62); h.rotation.y = Math.PI / 2; g.add(h); } return tekle(g, 0.9); } },
    kutuk: { alt: 0, ust: 0.8, d: 0.45, yap() { const g = grup(); for (const x of [-0.75, 0, 0.75]) { g.add(ag(kutu(0.62, 0.62, 0.62, 0.08), 0xd9803a, x, 0.34), ag(kure(0.2, 10), 0xe63946, x - 0.12, 0.7), ag(kure(0.2, 10), 0xff6b4a, x + 0.14, 0.68, 0.1)); } return tekle(g, 0.7); } },
    kemer: { alt: 1.0, ust: 4, d: 0.35, yap() { const g = grup(); for (const x of [-1, 1]) g.add(ag(kutu(0.2, 2.5, 0.2, 0.06), 0xffffff, x, 1.25)); g.add(ag(kutu(2.25, 0.95, 0.24, 0.1), 0xe63946, 0, 1.92)); for (let i = -2; i < 3; i++) { const c = ag(kutu(0.2, 0.96, 0.26, 0.03), 0xffffff, i * 0.46, 1.92); g.add(c); } return tekle(g, 0.5); } },
    traktor: { alt: 0, ust: 3, d: 1.7, yap() { const g = grup(ag(kutu(1.1, 0.8, 2.6, 0.2), 0x2f9e5b, 0, 1.0), ag(kutu(1.25, 0.14, 1.3, 0.06), 0xffc928, 0, 2.45, -0.5), ag(kutu(1.0, 0.95, 1.05, 0.12), 0x26384f, 0, 1.9, -0.5), ag(silindir(0.07, 0.07, 0.9, 8), 0x3a3f4a, 0.3, 1.8, 0.8), ag(kutu(0.8, 0.45, 0.1, 0.04), 0xffc928, 0, 1.05, 1.3)); for (const x of [-1, 1]) { const t = ag(silindir(0.72, 0.72, 0.42, 20), 0x2a2a32, x * 0.76, 0.72, -0.75), j = ag(silindir(0.38, 0.38, 0.45, 14), 0xffc928, x * 0.76, 0.72, -0.75), t2 = ag(silindir(0.42, 0.42, 0.32, 18), 0x2a2a32, x * 0.7, 0.42, 0.85), j2 = ag(silindir(0.2, 0.2, 0.35, 12), 0xffc928, x * 0.7, 0.42, 0.85); for (const q of [t, j, t2, j2]) q.rotation.z = Math.PI / 2; g.add(t, j, t2, j2, ag(kure(0.13, 10), 0xfff6cf, x * 0.38, 1.25, 1.3)); } return tekle(g, 0.45); } }
  };
  const havuz = {}, engel = [];
  const al = (t) => { const h = havuz[t] || (havuz[t] = []); const o = h.pop() || { t, g: KAL[t].yap() }; o.g.visible = true; o.g.rotation.set(0, 0, 0); if (!o.g.parent) s.add(o.g); o.vur = false; return o; };
  const sal = (o) => { o.g.visible = false; (havuz[o.t] || (havuz[o.t] = [])).push(o); };
  // Mısırlar (örnekli)
  const MN = 90, misirG = tekle(grup(ag(kure(0.24, 14), 0xffc928), ag(kure(0.13, 8), 0x5fbf4a, -0.1, -0.24), ag(kure(0.13, 8), 0x4aa844, 0.1, -0.24)), 0.3); misirG.geometry.scale(1, 1.45, 1);
  const misirI = new T.InstancedMesh(misirG.geometry, misirG.material, MN); misirI.frustumCulled = false; misirI.castShadow = true; s.add(misirI); const o3 = new T.Object3D(); let misir = [];
  const gucler = []; const GUC = { kalkan: 0x55c8ff, miknatis: 0xff4d6d, cift: 0xb079e8 };
  const gucYap = (t) => { const g = grup(ag(kure(0.48, 20), new T.MeshStandardMaterial({ color: GUC[t], transparent: true, opacity: 0.42, roughness: 0.05 }), 0, 0, 0, false)); if (t === "miknatis") { const q = ag(new T.TorusGeometry(0.17, 0.07, 10, 18, Math.PI), 0xe63946, 0, 0.02); g.add(q, ag(silindir(0.07, 0.07, 0.14, 10), 0xffffff, -0.17, -0.05), ag(silindir(0.07, 0.07, 0.14, 10), 0xffffff, 0.17, -0.05)); } else if (t === "kalkan") g.add(ag(kutu(0.34, 0.42, 0.14, 0.12), 0xffffff)); else g.add(ag(kutu(0.42, 0.12, 0.12, 0.05), 0xffffff), ag(kutu(0.12, 0.42, 0.12, 0.05), 0xffffff)); return g; };

  let serit = 0, x = 0, y = 0, vy = 0, egil = 0, hiz = 11.5, yol = 0, kalan = 26, faz = 0, bitti = false, toplanan = 0, seriM = 0, sonM = 0, kalkan = 0, mik = 0, cift = 0, dokunulmaz = 0, bekleyen = false, sonRapor = 0, dusus = 0;
  const puan = () => Math.floor(yol) + toplanan * 10;
  function sira(z) {
    const zor = kis(yol / 900), kap = sec([-1, 0, 1]), l = {};
    const r = Math.random(), dolu = r < 0.42 - zor * 0.25 ? 1 : r < 0.85 - zor * 0.2 ? 2 : 3;
    const S2 = [-1, 0, 1].sort(() => Math.random() - 0.5).slice(0, dolu); let trk = 0;
    for (const q of S2) { let t = sec(yol < 60 ? ["saman", "kutuk"] : ["saman", "kutuk", "kemer", "traktor", "traktor"]); if (t === "traktor" && (trk >= 2 || (dolu === 3 && trk >= 1 && Math.random() < 0.6))) t = sec(["saman", "kemer", "kutuk"]); if (t === "traktor") trk++; l[q] = t; const o = al(t); o.g.position.set(q * S, 0, z); o.serit = q; o.z = z; engel.push(o); }
    // Mısır yayı: boş ya da atlanabilir şeritte
    const uy = [-1, 0, 1].filter((q) => l[q] !== "traktor"), c = uy.length ? sec(uy) : kap, t = l[c], n = 5;
    if (Math.random() < 0.8) for (let i = 0; i < n; i++) { const d = (i - 2) * 1.45; misir.push({ x: c * S, y: t === "saman" || t === "kutuk" ? 0.7 + Math.max(0, 1.9 - d * d * 0.2) : t === "kemer" ? 0.45 : 0.75, z: z + d }); }
    if (yol > 90 && Math.random() < 0.085 && !gucler.length) { const g = sec(Object.keys(GUC)), k = gucYap(g); k.position.set(sec([-1, 0, 1]) * S, 1, z - 7); s.add(k); gucler.push({ t: g, g: k }); }
  }
  for (let z = -30; z > -92; z -= 19) sira(z);
  function carp(o) {
    if (dokunulmaz > 0) return;
    if (kalkan) { kalkan = 0; kalkanM.visible = false; dokunulmaz = 1.2; o.vur = true; m.patla(o.g.position.clone().setY(0.8), [0xf2c14e, 0xffffff, 0x7fe3ff], 22, 1.4, 1.4); sal(o); engel.splice(engel.indexOf(o), 1); E.pof(); m.sars(0.3); titre(40); ui.mesaj("Kalkan kurtardı!"); return; }
    bitti = true; dusus = 0; m.sars(0.55); m.yavas(0.45, 0.35); E.carp(); titre([60, 40, 90]);
    m.patla(new T.Vector3(x, 1, 0), [K.renk, 0xffffff, 0xfff3d6], 26, 1.4, 1.3); m.sonra(1.25, () => ui.bitti(puan(), `${Math.floor(yol)} metre kaçtın, ${toplanan} mısır topladın`));
  }
  function guc(t) { E.basari(); titre(25); if (t === "kalkan") { kalkan = 1; kalkanM.visible = true; ui.mesaj("Kalkan!"); } else if (t === "miknatis") { mik = 8; ui.mesaj("Mıknatıs!"); } else { cift = 8; ui.mesaj("Mısırlar ×2!"); } }

  function sahne(dt, v) {
    yolD.offset.y = (yolD.offset.y + v * dt / 6) % 1; cimD.offset.y = (cimD.offset.y + v * dt / 6) % 1; cit.position.z = (cit.position.z + v * dt) % 3 + 0; if (cit.position.z < 0) cit.position.z += 3;
    for (const o of sus) { o.position.z += v * dt; if (o.position.z > 9) o.position.z -= 119.6; }
    for (const b of bul) { b.position.x += dt * 0.5; if (b.position.x > 40) b.position.x = -40; }
    bukum.egim.value.x = Math.sin(m.z * 0.13) * 0.0016;
  }
  cit.position.z = 6;
  const api = {
    d: () => ({ bitti, serit, x, y, hiz, yol, puan: puan(), engel: engel.map((o) => ({ t: o.t, s: o.serit, z: o.z })) }),
    bosta(dt) { sahne(dt, 7); faz += dt * 11; K.yuru(faz, 0.8); K.kirp(dt); for (const o of engel) { } },
    adim(dt) {
      if (bitti) { dusus += dt; K.g.position.y = Math.max(0, 2.6 * Math.sin(Math.min(1, dusus * 1.6) * Math.PI)) + 0; K.g.rotation.x = -Math.min(1.55, dusus * 5); K.g.position.z = Math.min(1.6, dusus * 3); if (dusus > 0.62) K.g.position.y = 0.35; K.kanatlan(m.z, 0.6); hiz = Math.max(0, hiz - dt * 60); sahne(dt, 0); return; }
      hiz = Math.min(27, 11.5 + yol * 0.0135); const v = hiz; yol += v * dt; sahne(dt, v); dokunulmaz -= dt; mik -= dt; cift -= dt; egil -= dt;
      if (bekleyen && y <= 0.35 && vy <= 0) { bekleyen = false; zipla(); }
      x += (serit * S - x) * yak(15, dt); vy -= 34 * (egil > 0 && y > 0 ? 2.6 : 1) * dt; y += vy * dt; if (y <= 0) { if (vy < -8) { m.toz(new T.Vector3(x, 0, 0.1), 0xf0d9ae, 6); hisirti(0.08, 0.1, 700); } y = 0; vy = 0; }
      K.g.position.set(x, y, 0); K.g.rotation.y = Math.PI - (serit * S - x) * 0.28; K.g.rotation.z = (serit * S - x) * -0.1;
      faz += dt * (9 + v * 0.42);
      if (y > 0.05) { K.yuru(0.6, 0.25); K.kanatlan(m.z); } else K.yuru(faz, 1); if (egil > 0) K.ez(0.52); K.kirp(dt); K.bak(0, 0.3);
      if (y <= 0 && Math.random() < dt * 9) m.toz(new T.Vector3(x, 0, 0.5), 0xe9cfa0, 1, 0.6);
      kalkanM.position.set(x, y + 0.85, 0); kalkanM.scale.setScalar(1 + Math.sin(m.z * 6) * 0.03);
      const boy = egil > 0 ? 0.85 : 1.55;
      for (let i = engel.length - 1; i >= 0; i--) {
        const o = engel[i], k = KAL[o.t]; o.z += v * dt; o.g.position.z = o.z;
        if (Math.abs(o.z) < k.d + 0.28 && Math.abs(x - o.serit * S) < 1.25 && y < k.ust && y + boy > k.alt) { carp(o); if (bitti) return; continue; }
        if (o.z > 9) { engel.splice(i, 1); sal(o); }
      }
      kalan -= v * dt; if (kalan <= 0) { kalan += 12.5 + v * 0.55; sira(-92); }
      misir = misir.filter((c) => {
        c.z += v * dt; if (mik > 0 && c.z > -9 && c.z < 2) { c.x += (x - c.x) * yak(12, dt); c.y += (y + 0.8 - c.y) * yak(12, dt); }
        if (Math.abs(c.z) < 0.7 && Math.abs(c.x - x) < 0.85 && c.y > y - 0.35 && c.y < y + 2) { const n = cift > 0 ? 2 : 1; toplanan += n; seriM = m.z - sonM < 0.5 ? seriM + 1 : 0; sonM = m.z; tirman(seriM % 11, 0.11); m.patla(new T.Vector3(c.x, c.y, 0), 0xffd84d, 4, 0.7, 0.7); return false; } return c.z < 8;
      });
      for (let i = gucler.length - 1; i >= 0; i--) { const g = gucler[i]; g.g.position.z += v * dt; g.g.rotation.y += dt * 2.5; g.g.position.y = 1 + Math.sin(m.z * 4) * 0.12; const al2 = Math.abs(g.g.position.z) < 0.9 && Math.abs(g.g.position.x - x) < 1.2 && y < 1.9; if (al2) guc(g.t); if (al2 || g.g.position.z > 8) { s.remove(g.g); gucler.splice(i, 1); } }
      misirCiz();
      m.kamPos.x = x * 0.55; m.kamBak.x = x * 0.4; m.kamPos.y = 5.1 + y * 0.18;
      ui.skor(puan()); if (Math.floor(yol / 250) > sonRapor) { sonRapor = Math.floor(yol / 250); ui.mesaj(sonRapor * 250 + " metre!"); E.basari(); }
      ui.bilgi(mik > 0 ? "Mıknatıs " + Math.ceil(mik) : cift > 0 ? "×2 " + Math.ceil(cift) : toplanan + " mısır");
    },
    kaydir(yon) { if (bitti) return; if (yon === "sol") yana(-1); if (yon === "sag") yana(1); if (yon === "yukari") { if (y < 0.35 && vy <= 0) zipla(); else bekleyen = true; } if (yon === "asagi") { egil = 0.62; if (y > 0) vy = Math.min(vy, -9); ses(420, 0.15, "sine", 0.12, 180); } },
    tus(k) { if (k === "Space") api.kaydir("yukari"); }
  };
  function yana(d) { const y2 = kis(serit + d, -1, 1); if (y2 !== serit) { serit = y2; ses(500, 0.08, "sine", 0.1, 760); } }
  function zipla() { vy = 12.4; egil = 0; E.zip(); m.toz(new T.Vector3(x, 0, 0.2), 0xf0d9ae, 5); }
  function misirCiz() { misirI.count = Math.min(MN, misir.length); for (let i = 0; i < misirI.count; i++) { const c = misir[i]; o3.position.set(c.x, c.y, c.z); o3.rotation.y = m.z * 3 + c.z * 0.3; o3.updateMatrix(); misirI.setMatrixAt(i, o3.matrix); } misirI.instanceMatrix.needsUpdate = true; }
  misirCiz(); ui.bilgi("0 mısır"); return api;
}
