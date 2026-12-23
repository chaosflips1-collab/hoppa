/* 2, 3 ve 4 kişilik oyunların ortak kısmı: renkler, kadro, kim dokundu, puan tablosu, el ve maç sonu */
import { T, EGRI, ara, yak } from "./motor.js";
import { HAYVAN, hayvan, ag, silindir, kutu, kure, tekle, grup } from "./kit.js";
import { E } from "./ses.js";
export const TK = [{ ad: "Mavi", r: 0x2f7de0 }, { ad: "Kırmızı", r: 0xff4d63 }, { ad: "Yeşil", r: 0x2fae5a }, { ad: "Sarı", r: 0xffb81f }];
const SIRA = ["kedi", "penguen", "tavsan", "kurbaga", "tavuk", "ayi", "tilki", "kostebek"];
/* tekN: tek kişilikte bilgisayarla birlikte kaç oyuncu; hedef: kaç el alan maçı kazanır */
export function takim(m, ui, secim, { tekN = 4, hedef = 3, can = 3 } = {}) {
  const cok = secim.mod === "iki", n = cok ? secim.n || 2 : tekN, HED = secim.kisa ? Math.min(2, hedef) : hedef, ist = secim.kr || [secim.karakter, secim.karakter2], tur = [];
  for (let i = 0; i < n; i++) { const t = ist[i]; tur.push(t && HAYVAN[t] && !tur.includes(t) ? t : SIRA.find((q) => !tur.includes(q) && !ist.includes(q))); }
  const S = Array(n).fill(0), k = {
    cok, n, tur, S, el: 0, skor: 0, can, bitti: false, ben: secim.ben || 0, renk: (i) => TK[i].r,
    ad: (i) => cok ? TK[i].ad : i ? HAYVAN[tur[i]].ad : "Sen", bot: (i) => !cok && i > 0,
    /* Aynı telefonda: 2 kişi alt-üst, 3 kişi alt sol, alt sağ, üst; 4 kişi köşeler. y: ekranın ortası neresi */
    kim(p) { if (p.o !== undefined) return p.o; if (!cok) return 0; const u = p.y > 0, s = p.x > 0; return n === 2 ? (u ? 1 : 0) : n === 3 ? (u ? 2 : s ? 1 : 0) : (u ? 2 : 0) + (s ? 1 : 0); },
    bolge() { if (cok && secim.ben === undefined) ui.bolge(n); },
    tablo(sira = -1, deger = S) { ui.tablo(tur.map((_, i) => ({ ad: k.ad(i), r: i, puan: deger[i], sira: sira === i }))); },
    puanEkle(x) { if (cok) return; k.skor += Math.max(0, Math.round(x)); ui.skor(k.skor); },
    canlar() { if (!cok) ui.can(k.can, can); },
    /* El bitti. kz: kazanan ya da -1. Çok kişide hedefe varan maçı alır; tek kişide kazanmak puan, kaybetmek can */
    elSonu(kz, sonra, ek = 0) {
      if (k.bitti) return; k.el++;
      if (cok) { if (kz >= 0) S[kz]++; E.basari(); ui.mesaj(kz < 0 ? "Berabere!" : `${TK[kz].ad} aldı!`); if (kz >= 0 && S[kz] >= HED) return k.son(kz); return m.sonra(1.9, sonra); }
      if (kz === 0) { const e = 100 + S[0] * 40 + Math.round(ek); S[0]++; k.puanEkle(e); E.basari(); ui.mesaj(`Kazandın! +${e}`); }
      else if (kz < 0) { k.puanEkle(ek / 2 + 30); E.islik(); ui.mesaj("Berabere!"); } else { k.puanEkle(ek / 2); k.can--; k.canlar(); E.uzgun(); ui.mesaj(can > 1 ? `${k.ad(kz)} aldı!` : `${k.ad(kz)} kazandı`); if (k.can <= 0) { k.bitti = true; return m.sonra(1.8, () => ui.bitti(k.skor, `${S[0]} el kazandın`)); } }
      m.sonra(1.9, sonra);
    },
    /* Çok kişilik maçı bitirir. kz -1 berabere */
    son(kz, deger = S) { if (k.bitti) return; k.bitti = true; m.sonra(1.9, () => ui.bitti(0, "", { iki: true, kazanan: kz, baslik: kz < 0 ? "Berabere!" : `${TK[kz].ad} kazandı!`, alt: deger.join(" – ") })); }
  };
  return k;
}
/* Görünmez kumanda kolu: parmağını kendi alanında nereye koyarsan orası orta olur, çektiğin yöne gider.
   Yön dünyada ölçülür (0 = +z, a = x'e doğru); çevrilmiş ekranda ve ayrı telefonda da doğru kalır */
export function kol(m, kim) {
  const P = new Map(), A = [], T4 = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }, W4 = { KeyA: [-1, 0], KeyD: [1, 0], KeyW: [0, -1], KeyS: [0, 1] };
  const sil = (q) => { if (q.e) q.e.remove(); };
  return {
    yon: (i) => A[i], unut(i) { A[i] = undefined; }, tutuyor: (i) => [...P.values()].some((q) => q.i === i), sifir() { P.forEach(sil); P.clear(); A.length = 0; },
    bas(p) { const i = kim(p), w = m.isin(p, "y", 0), q = { i, x: w.x, z: w.z, px: p.px, py: p.py }; if (p.o === undefined) { q.e = document.createElement("i"); q.e.className = "kol r" + i; q.e.style.translate = `${p.px}px ${p.py}px`; q.e.append(document.createElement("i")); m.yaziKat.append(q.e); } P.set(p.id, q); return i; },
    surukle(p) {
      const q = P.get(p.id); if (!q) return; const w = m.isin(p, "y", 0), dx = w.x - q.x, dz = w.z - q.z, d = Math.hypot(dx, dz); if (d > 0.22) A[q.i] = Math.atan2(dx, dz); if (d > 1.1) { q.x = w.x - dx / d * 1.1; q.z = w.z - dz / d * 1.1; }
      if (q.e) { const ex = p.px - q.px, ey = p.py - q.py, u = Math.hypot(ex, ey), b = Math.min(1, 40 / (u || 1)); if (u > 58) { q.px = p.px - ex / u * 58; q.py = p.py - ey / u * 58; q.e.style.translate = `${q.px}px ${q.py}px`; } q.e.firstChild.style.translate = `${ex * b}px ${ey * b}px`; }
    },
    birak(p) { const q = P.get(p.id); if (!q) return -1; sil(q); P.delete(p.id); return q.i; },
    tus(k, i, cok) { const v = T4[k] || W4[k]; if (!v) return -1; const j = W4[k] && cok ? 1 : i; A[j] = Math.atan2(v[0], v[1]); return j; }
  };
}
/* Yan yana oynanan yatay oyunlar: her oyuncunun kendi yarısında sol, sağ ve zıpla. Dokunma alanı görünen düğmeden geniştir */
export function dugmeler(m, iki, kim) {
  const P = new Map(), bol = (p) => { const f = (p.x + 1) / 2, yarim = iki && p.o === undefined, i = p.o !== undefined ? p.o : yarim && f > 0.5 ? 1 : 0, u = yarim ? (f % 0.5) * 2 : f, e = yarim ? [0.31, 0.62] : [0.2, 0.42]; return { i, t: u < e[0] ? "sol" : u < e[1] ? "sag" : "zipla" }; }; let D = [];
  const isik = () => D.forEach((d) => d.e.classList.toggle("ac", [...P.values()].some((q) => q.i === d.i && q.t === d.t)));
  return {
    ciz(ben) { D.forEach((d) => d.e.remove()); D = []; const yarim = iki && ben === undefined; for (const i of yarim ? [0, 1] : [ben || 0]) { const b = document.createElement("div"); b.className = `dugmeler r${i}` + (yarim ? " yarim" : ""); if (yarim) b.style.left = i * 50 + "%"; for (const [t, y] of [["sol", "‹"], ["sag", "›"], ["zipla", "Zıpla"]]) { const e = document.createElement("i"); e.className = t; e.textContent = y; b.append(e); D.push({ e, i, t }); } m.yaziKat.append(b); } },
    git(i) { let y = 0; for (const q of P.values()) if (q.i === i && q.t !== "zipla") y = q.t === "sol" ? -1 : 1; return y; },
    bas(p) { const q = bol(p); P.set(p.id, q); isik(); return q; },
    surukle(p) { const e = P.get(p.id); if (!e || e.t === "zipla") return; const q = bol(p); if (q.i === e.i && q.t !== "zipla") { e.t = q.t; isik(); } },
    birak(p) { P.delete(p.id); isik(); }, tus(id, i, t) { P.set(id, { i, t }); isik(); }, tusBirak(id) { P.delete(id); isik(); }, sifir() { P.clear(); isik(); }
  };
}
/* Açıyı hedefe en çok h kadar çevir */
export const don = (a, b, h) => { const f = Math.atan2(Math.sin(b - a), Math.cos(b - a)); return a + Math.max(-h, Math.min(h, f)); };
/* "Hazır, başla!" sayımı */
export function say(m, ui, ses, f) { ["Hazır", "Başla!"].forEach((t, i) => m.sonra(0.4 + i * 0.8, () => { ui.mesaj(t); ses(i ? 880 : 440, i ? 0.3 : 0.12, "square", 0.07); if (i) f(); })); }
/* Üç boyutlu zar: at(deger, sonra) yuvarlar, üstte deger kalır */
const NOK = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, 1], [-1, 1], [1, -1]], 5: [[-1, -1], [1, 1], [-1, 1], [1, -1], [0, 0]], 6: [[-1, -1], [1, 1], [-1, 1], [1, -1], [-1, 0], [1, 0]] };
const YUZ = { 1: [0, 0, 0], 6: [Math.PI, 0, 0], 2: [-Math.PI / 2, 0, 0], 5: [Math.PI / 2, 0, 0], 3: [0, 0, Math.PI / 2], 4: [0, 0, -Math.PI / 2] };
let zarG = null;
export function zar(s, m, boy = 0.9) {
  if (!zarG) { const g = grup(ag(kutu(1, 1, 1, 0.2), 0xfffdf6)); for (const [v, e] of Object.entries(YUZ)) { const y = grup(); for (const [a, b] of NOK[v]) { const n = ag(kure(0.105, 12), v === "1" ? 0xff3d5e : 0x2b1742, a * 0.24, 0.475, b * 0.24); n.scale.y = 0.4; y.add(n); } y.rotation.set(-e[0], -e[1], -e[2]); g.add(y); } zarG = tekle(g, 0.3); }
  const g = new T.Mesh(zarG.geometry, zarG.material); g.castShadow = true; g.scale.setScalar(boy); s.add(g); const z = { g, v: 1, don: false, y0: boy / 2,
    at(v, sure, son) { z.v = v; z.don = true; const [a, , c] = YUZ[v], x = g.position.x, zz = g.position.z; m.gecis(sure, (k) => { const q = 1 - k; g.rotation.set(a + q * 11, q * 5, c + q * 7); g.position.set(x, z.y0 + Math.abs(Math.sin(k * 9.42)) * q * 1.6, zz); }, EGRI.cikis, () => { z.don = false; son && son(v); }); },
    koy(v) { z.v = v; const [a, , c] = YUZ[v]; g.rotation.set(a, 0, c); } };
  z.koy(1); return z;
}
/* Masa oyunlarında oyuncuların köşesi: sırası gelen zıplar, kazanan sevinir */
export function oturan(s, k, yer, boy = 0.8) {
  const L = k.tur.map((tr, i) => { const h = hayvan(tr), d = ag(silindir(0.86, 0.92, 0.14, 34), k.renk(i), 0, 0, 0), g = grup(d, h.g); h.g.position.y = 0.07; g.position.set(...yer[i]); g.scale.setScalar(boy); h.g.rotation.x = -0.35; s.add(g); return { h, d, g }; });
  return { L, dun(dt, z, sira, sev) { L.forEach((p, i) => { const b = sira === i, e = b ? 1.14 : 0.86; p.h.kirp(dt); if (sev === i) p.h.sevin(z); else { p.h.bekle(z * (b ? 2 : 1)); if (b) p.h.gv.position.y += Math.abs(Math.sin(z * 5)) * 0.16; } p.d.scale.set(ara(p.d.scale.x, e, yak(9, dt)), 1, ara(p.d.scale.z, e, yak(9, dt))); }); } };
}
