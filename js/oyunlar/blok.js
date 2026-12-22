/* Blok Bahçesi: parçaları 8×8 tahtaya yerleştir, satır ve sütunları doldur */
import { T, EGRI, kis, rast, sec } from "../motor.js";
import { M, MB, R, ag, kutu, grup, hayvan, cicek, cali, agac, tekle } from "../kit.js";
import { ses, E, titre, tirman, hisirti } from "../ses.js";

const N = 8, RENK = [0xff5d73, 0xffb52e, 0x4cc35a, 0x37a8f0, 0x9a62e8, 0xff7ac0, 0x22c3b6];
const S0 = [["1", 4], ["11", 6], ["111", 7], ["1111", 6], ["11111", 4], ["11/11", 8], ["111/111", 5], ["111/111/111", 4], ["10/11", 7], ["100/100/111", 4], ["10/10/11", 6], ["111/010", 6], ["110/011", 5], ["10/01", 3], ["111/101", 1]];
const cevir = (p) => p[0].map((_, i) => p.map((r) => r[i]).reverse()); const SEK = []; for (const [t, a] of S0) { let p = t.split("/").map((r) => [...r].map(Number)); const g = new Set(), l = []; for (let i = 0; i < 4; i++) { const k = JSON.stringify(p); if (!g.has(k)) { g.add(k); l.push(p); } p = cevir(p); const y = JSON.stringify(p.map((r) => [...r].reverse())); if (!g.has(y)) { g.add(y); l.push(JSON.parse(y)); } } SEK.push({ l, a }); } const TOP = SEK.reduce((a, b) => a + b.a, 0);
const rastSek = () => { let r = rast(TOP); for (const q of SEK) if ((r -= q.a) < 0) return sec(q.l); return SEK[0].l[0]; };
export default function (m, ui, secim) {
  const s = m.sahne; m.gok("#8ad4f7", "#d9f2b8"); m.gunesYon.set(-5, 12, 5); m.golge(11); m.kamera([0, 19, 9.6], [0, 0, 1.15], 42, 4.75);
  const cim = ag(new T.PlaneGeometry(60, 60), M(0x68ad4a, { roughness: 0.95 }), 0, -0.62, 0); cim.rotation.x = -Math.PI / 2; s.add(cim);
  const z0 = grup(ag(kutu(N + 0.9, 0.7, N + 0.9, 0.3), 0x8b5a34, 0, -0.3)); for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) z0.add(ag(kutu(0.92, 0.12, 0.92, 0.05, 1), (r + c) % 2 ? 0xe9c691 : 0xf3d6a6, c - 3.5, 0.07, r - 3.5)); s.add(tekle(z0, 0.75));
  const tep = ag(kutu(9, 0.34, 2.9, 0.16), 0xfff1d8, 0, -0.42, 6.5); s.add(tep);
  for (const [x, z, k] of [[-5.6, -5, 0], [5.6, -4.6, 0], [-5.4, 1, 1], [5.5, 2.4, 2], [-3.2, -5.6, 2], [3.4, -5.8, 1], [0.6, -5.9, 3], [5.6, -1, 3], [-5.5, 4, 2], [-1.6, 9.3, 1], [2.6, 9.6, 2], [-4.6, 9.4, 3], [4.8, 9, 0]]) { const o = k === 0 ? agac(0, 0.9) : k === 1 ? cicek(0xff6b8b) : k === 2 ? cicek(0xffffff) : cali(); o.position.set(x, -0.62, z); if (k) o.scale.setScalar(1.5); s.add(o); }
  const h = hayvan(secim.karakter || "kurbaga"); h.g.position.set(-1.4, -0.55, -5.9); h.g.scale.setScalar(1.05); s.add(h.g); let sevT = 0;
  const geo = kutu(0.95, 0.62, 0.95, 0.2, 3), mat = RENK.map((c) => M(c, { roughness: 0.22 })), hayM = MB({ color: 0xffffff, transparent: true, opacity: 0.55, depthWrite: false }), hayG = kutu(0.9, 0.08, 0.9, 0.03, 1);
  const blok = (c) => ag(geo, mat[c], 0, 0.44, 0), G = Array.from({ length: N }, () => Array(N).fill(null)), hay = Array.from({ length: 9 }, () => { const q = ag(hayG, hayM, 0, 0.17, 0, false); q.visible = false; s.add(q); return q; });
  let P = [null, null, null], el = null, skor = 0, seri = 0, bitti = false, temiz = 0, parlak = [], basz = null;
  const huc = (p) => { const l = []; p.forEach((r, i) => r.forEach((v, j) => v && l.push([i, j]))); return l; };
  const sigar = (p, r, c) => huc(p).every(([i, j]) => r + i >= 0 && c + j >= 0 && r + i < N && c + j < N && !G[r + i][c + j]); const biryer = (p) => { for (let r = 0; r <= N - p.length; r++) for (let c = 0; c <= N - p[0].length; c++) if (sigar(p, r, c)) return true; return false; };
  const EV = [-3.05, 0, 3.05];
  function parca(p, i) { const c = Math.floor(rast(7)), g = grup(); for (const [a, b] of huc(p)) { const q = blok(c); q.position.x = b - (p[0].length - 1) / 2; q.position.z = a - (p.length - 1) / 2; g.add(q); } const ol = Math.min(0.56, 2.6 / Math.max(p.length, p[0].length)); s.add(g); const o = { p, g, c, i, ol }; g.position.set(EV[i], -0.3, 6.5); m.gecis(0.35, (k) => g.scale.setScalar(ol * k + 0.001), EGRI.geri); return o; }
  function dagit() { let l; for (let d = 0; d < 60; d++) { l = [rastSek(), rastSek(), rastSek()]; if (l.filter(biryer).length >= (d < 40 ? 3 : 1)) break; } P = l.map(parca); ses(420, 0.12, "triangle", 0.1, 640); renkle(); }
  function renkle() { for (const q of P) if (q) { const u = biryer(q.p); q.g.children.forEach((b) => (b.material = u ? mat[q.c] : R(0xb9b4ac, 0.6))); q.ok = u; } }
  const dolu = (ek) => { const v = (r, c) => G[r][c] || ek.has(r * 8 + c), R0 = [], C0 = []; for (let i = 0; i < N; i++) { let a = true, b = true; for (let j = 0; j < N; j++) { if (!v(i, j)) a = false; if (!v(j, i)) b = false; } if (a) R0.push(i); if (b) C0.push(i); } return [R0, C0]; };
  const sondur = () => { for (const [b, q] of parlak) b.material = q; parlak = []; hay.forEach((q) => (q.visible = false)); };
  const hedef = (o) => { const g = o.g.position, r = Math.round(g.z - (o.p.length - 1) / 2 + 3.5), c = Math.round(g.x - (o.p[0].length - 1) / 2 + 3.5); return sigar(o.p, r, c) ? [r, c] : null; };
  function yerles(o, r, c) {
    sondur(); P[o.i] = null; const l = huc(o.p), yn = new Set(); s.remove(o.g); for (const [i, j] of l) { const b = blok(o.c); b.position.set(c + j - 3.5, 0.44, r + i - 3.5); s.add(b); G[r + i][c + j] = b; yn.add((r + i) * 8 + c + j); m.gecis(0.22, (k) => { b.position.y = 0.44 + (1 - k) * 0.7; b.scale.set(1 + Math.sin(k * 3.14) * 0.1, 1 - Math.sin(k * 3.14) * 0.2, 1 + Math.sin(k * 3.14) * 0.1); }, EGRI.duz); } skor += l.length; ses(260, 0.1, "triangle", 0.2, 170); titre(10);
    const [R0, C0] = dolu(new Set()), n = R0.length + C0.length;
    if (n) { seri++; temiz += n; const pu = 10 * n * n * Math.min(8, seri), sil = new Set(); for (const q of R0) for (let k = 0; k < N; k++) sil.add(q * 8 + k); for (const q of C0) for (let k = 0; k < N; k++) sil.add(k * 8 + q); skor += pu; const or = [r + o.p.length / 2, c + o.p[0].length / 2];
      for (const q of sil) { const a = Math.floor(q / 8), b = q % 8, g = G[a][b]; G[a][b] = null; const gc = Math.hypot(a - or[0], b - or[1]) * 0.028; m.sonra(gc + 0.08, () => { m.patla(g.position, g.material.color.getHex(), 3, 0.8, 1); m.gecis(0.26, (k) => { g.scale.setScalar(1 - k * 0.98); g.position.y = 0.44 + Math.sin(k * 2) * 0.9; g.rotation.y = k * 2.5; }, EGRI.duz, () => s.remove(g)); }); }
      const p = new T.Vector3(kis(or[1] - 4, -2.6, 2.6), 1.6, or[0] - 4); m.yazi(p, "+" + pu, "#ffe14d", n > 1 || seri > 2); tirman(seri + n - 2, 0.2); if (n > 1) E.basari(); m.sars(0.05 * n + 0.03); titre(20 + n * 12); sevT = 0.8; ui.seri(seri); if (n > 1) { ui.mesaj(["", "", "İkili!", "Üçlü!", "Dörtlü!"][n] || "Muhteşem!"); m.konfeti(p, 16 * n); } else if (seri > 2) ui.mesaj("Seri ×" + seri); if (G.every((q) => q.every((b) => !b))) { skor += 200; ui.mesaj("Tertemiz! +200"); m.konfeti(new T.Vector3(0, 2, 0), 100, 1.4); }
    } else { seri = 0; ui.seri(0); }
    ui.skor(skor); ui.bilgi(temiz + " sıra"); if (P.every((q) => !q)) dagit(); else renkle(); if (P.every((q) => !q || !q.ok)) son();
  }
  function son() { bitti = true; ui.mesaj("Yer kalmadı"); E.uzgun(); titre([50, 40, 80]); let i = 0; for (let r = N - 1; r >= 0; r--) for (let c = 0; c < N; c++) { const g = G[r][c]; if (g) m.sonra(0.5 + i++ * 0.014, () => { g.material = R(0xb9b4ac, 0.6); }); } m.sonra(1.7, () => ui.bitti(skor, `${temiz} sıra temizledin`)); }
  const tut = (p) => { const q = m.isin(p, "y", 0.9); el.g.position.set(q.x, 1.1, q.z - 1.7 - el.p.length / 2); sondur(); const t = hedef(el); if (!t) return; const e = new Set(); huc(el.p).forEach(([i, j], k) => { hay[k].visible = true; hay[k].position.set(t[1] + j - 3.5, 0.17, t[0] + i - 3.5); e.add((t[0] + i) * 8 + t[1] + j); }); const [R0, C0] = dolu(e), yk = new Set(); const y = (b) => { if (b && !yk.has(b)) { yk.add(b); parlak.push([b, b.material]); b.material = mat[el.c]; } }; for (const r of R0) G[r].forEach(y); for (const c of C0) for (let r = 0; r < N; r++) y(G[r][c]); const an = t + ""; if (an !== basz) { basz = an; ses(700, 0.03, "sine", 0.05); } };
  // Vitrin: boş tahta sıkıcı durmasın
  const vit = []; ["00000000", "00000000", "10000000", "11000006", "11330066", "22334466", "22534416", "55511117"].forEach((r, i) => [...r].forEach((v, j) => { if (+v) { const b = blok((+v - 1) % 7); b.position.set(j - 3.5, 0.44, i - 3.5); s.add(b); vit.push(b); } })); dagit();
  const api = {
    d: () => ({ bitti, skor, temiz, bos: P.map((q) => q && { p: q.p, x: q.g.position.x, z: q.g.position.z }) }),
    oto() { let e = -1e9, k = null; for (const o of P) if (o) for (let r = 0; r <= N - o.p.length; r++) for (let c = 0; c <= N - o.p[0].length; c++) if (sigar(o.p, r, c)) { const l = huc(o.p), y = new Set(l.map(([i, j]) => (r + i) * 8 + c + j)), [a, b] = dolu(y); let v = (a.length + b.length) * 40 + Math.random(); for (const [i, j] of l) for (const [x, z] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) { const f = r + i + x, g = c + j + z; if (f < 0 || g < 0 || f >= N || g >= N || G[f][g]) v += 1; } if (v > e) { e = v; k = [o, r, c]; } } if (k) yerles(...k); },
    bosta(dt) { h.bekle(m.z); h.kirp(dt); },
    adim(dt) { while (vit.length) s.remove(vit.pop()); h.kirp(dt); sevT -= dt; if (sevT > 0) h.sevin(m.z); else h.bekle(m.z); h.bak(el ? kis(el.g.position.x / 4, -1, 1) : 0, -0.6); },
    bas(p) { if (bitti || el) return; const q = m.isin(p, "y", 0); if (q.z < 4.5) return; const o = P.filter(Boolean).sort((a, b) => Math.abs(EV[a.i] - q.x) - Math.abs(EV[b.i] - q.x))[0]; if (!o || Math.abs(EV[o.i] - q.x) > 1.8) return; el = o; el.id = p.id; E.tik(); titre(6); m.gecis(0.12, (k) => o.g.scale.setScalar(o.ol + (1 - o.ol) * k)); tut(p); },
    surukle(p) { if (el && p.id === el.id) tut(p); },
    birak(p, b) { if (!el || p.id !== el.id) return; const o = el; el = null; const t = b.iptal ? null : hedef(o); sondur(); if (t) return yerles(o, ...t); const a = o.g.position.clone(); ses(300, 0.12, "sine", 0.1, 200); m.gecis(0.22, (k) => { o.g.position.set(a.x + (EV[o.i] - a.x) * k, a.y + (-0.3 - a.y) * k, a.z + (6.5 - a.z) * k); o.g.scale.setScalar(1 + (o.ol - 1) * k); }, EGRI.cikis); }
  };
  ui.bilgi("0 sıra"); return api;
}
