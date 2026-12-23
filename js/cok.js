/* 2, 3 ve 4 kişilik oyunların ortak kısmı: renkler, kadro, kim dokundu, puan tablosu, el ve maç sonu */
import { T, EGRI, ara, yak } from "./motor.js";
import { HAYVAN, hayvan, ag, silindir, kutu, kure, tekle, grup } from "./kit.js";
import { E } from "./ses.js";
export const TK = [{ ad: "Mavi", r: 0x2f7de0 }, { ad: "Kırmızı", r: 0xff4d63 }, { ad: "Yeşil", r: 0x2fae5a }, { ad: "Sarı", r: 0xffb81f }];
const SIRA = ["kedi", "penguen", "tavsan", "kurbaga", "tavuk", "ayi", "tilki", "kostebek"];
/* tekN: tek kişilikte bilgisayarla birlikte kaç oyuncu; hedef: kaç el alan maçı kazanır */
export function takim(m, ui, secim, { tekN = 4, hedef = 3, can = 3 } = {}) {
  const cok = secim.mod === "iki", n = cok ? secim.n || 2 : tekN, ist = secim.kr || [secim.karakter, secim.karakter2], tur = [];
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
      if (cok) { if (kz >= 0) S[kz]++; E.basari(); ui.mesaj(kz < 0 ? "Berabere!" : `${TK[kz].ad} aldı!`); if (kz >= 0 && S[kz] >= hedef) return k.son(kz); return m.sonra(1.9, sonra); }
      if (kz === 0) { const e = 100 + S[0] * 40 + Math.round(ek); S[0]++; k.puanEkle(e); E.basari(); ui.mesaj(`Kazandın! +${e}`); }
      else if (kz < 0) { k.puanEkle(ek / 2 + 30); E.islik(); ui.mesaj("Berabere!"); } else { k.puanEkle(ek / 2); k.can--; k.canlar(); E.uzgun(); ui.mesaj(can > 1 ? `${k.ad(kz)} aldı!` : `${k.ad(kz)} kazandı`); if (k.can <= 0) { k.bitti = true; return m.sonra(1.8, () => ui.bitti(k.skor, `${S[0]} el kazandın`)); } }
      m.sonra(1.9, sonra);
    },
    /* Çok kişilik maçı bitirir. kz -1 berabere */
    son(kz, deger = S) { if (k.bitti) return; k.bitti = true; m.sonra(1.9, () => ui.bitti(0, "", { iki: true, kazanan: kz, baslik: kz < 0 ? "Berabere!" : `${TK[kz].ad} kazandı!`, alt: deger.join(" – ") })); }
  };
  return k;
}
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
