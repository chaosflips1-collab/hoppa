/* Altın, dolap, günlük görev ve seri. Ekrana dokunmaz; kayıt K nesnesinde durur. */
import { OYUN, KATEGORI } from "./katalog.js";
/* [kimlik, ad, yer, fiyat] */
export const ESYA = [
  ["fiyonk", "Fiyonk", "sapka", 60], ["kasket", "Kasket", "sapka", 80], ["parti", "Parti şapkası", "sapka", 100], ["noel", "Kış şapkası", "sapka", 120], ["hasir", "Hasır şapka", "sapka", 150], ["cicek", "Çiçek tacı", "sapka", 170], ["baret", "Baret", "sapka", 190], ["ahci", "Aşçı şapkası", "sapka", 210], ["pervane", "Pervaneli", "sapka", 240], ["kovboy", "Kovboy", "sapka", 280], ["kulaklik", "Kulaklık", "sapka", 320], ["silindir", "Silindir", "sapka", 360], ["korsan", "Korsan", "sapka", 420], ["sihir", "Sihirbaz", "sapka", 480], ["viking", "Viking", "sapka", 540], ["hale", "Hale", "sapka", 650], ["tac", "Kral tacı", "sapka", 900],
  ["yuvarlak", "Yuvarlak", "gozluk", 90], ["gunes", "Güneş", "gozluk", 150], ["ucb", "3B sinema", "gozluk", 200], ["kalp", "Kalpli", "gozluk", 260], ["yildiz", "Yıldızlı", "gozluk", 340],
  ["papyon", "Papyon", "boyun", 90], ["atki", "Atkı", "boyun", 130], ["madalya", "Madalya", "boyun", 260], ["kolye", "Altın kolye", "boyun", 400], ["pelerin", "Pelerin", "boyun", 520],
  ["canta", "Sırt çantası", "sirt", 180], ["balon", "Balon", "sirt", 240], ["kanat", "Kanat", "sirt", 560], ["roket", "Roket", "sirt", 700]
];
export const esya = (id) => ESYA.find((q) => q[0] === id);
/* Yıldızla açılanlar: [kimlik, ad, yıldız]; altınla alınanlar: [kimlik, ad, fiyat] */
export const KRK = [["tavuk", "Gıdık", 0], ["kedi", "Tarçın", 0], ["kurbaga", "Vırak", 4], ["penguen", "Paytak", 8], ["tavsan", "Pamuk", 13], ["ayi", "Bal", 19], ["tilki", "Kızıl", 26]];
export const PARALI = [["civciv", "Civciv", 350], ["zifir", "Zifir", 500], ["kutup", "Buz", 650], ["panda", "Ponpon", 800]];

const sag = (v, k = 1e7) => Math.max(0, Math.min(k, Math.round(+v) || 0)), dizi = (v) => (Array.isArray(v) ? v : []);
export const yildizlar = (K) => Object.values(K.yil).reduce((a, b) => a + b, 0);
/* Eski kayıtlara eksik alanları ekler; ilk açılışta o güne dek toplanan yıldızlar altına çevrilir */
export function hazirla(K) {
  if (typeof K.altin !== "number") K.altin = 40 + yildizlar(K) * 5; K.altin = sag(K.altin); K.esya = dizi(K.esya).filter(esya); K.al = dizi(K.al); if (!K.giy || typeof K.giy !== "object") K.giy = {};
  for (const y of Object.keys(K.giy)) if (!K.esya.includes(K.giy[y])) delete K.giy[y]; if (!K.seri || typeof K.seri !== "object") K.seri = { n: 0, son: "", kal: "" }; return K;
}
export const giysiler = (K) => Object.values(K.giy).filter(Boolean);
export const acik = (K, id) => { const a = KRK.find((q) => q[0] === id); return a ? a[2] <= yildizlar(K) : K.al.includes(id); };
/* Alır ve giyer; giyiliyse çıkarır. Dönen: "aldi", "giydi", "cikti" ya da "yok" (altın yetmedi) */
export function esyaSec(K, id) {
  const [, , y, f] = esya(id); if (!K.esya.includes(id)) { if (K.altin < f) return "yok"; K.altin -= f; K.esya.push(id); K.giy[y] = id; return "aldi"; }
  if (K.giy[y] === id) { delete K.giy[y]; return "cikti"; } K.giy[y] = id; return "giydi";
}
export function karakterAl(K, id) { const q = PARALI.find((p) => p[0] === id); if (!q || K.al.includes(id)) return false; if (K.altin < q[2]) return false; K.altin -= q[2]; K.al.push(id); return true; }

/* ---- gün ---- */
export const gunYaz = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const gunFark = (a, b) => Math.round((Date.parse(b + "T00:00:00Z") - Date.parse(a + "T00:00:00Z")) / 864e5);
export const gununOyunu = (g = gunYaz()) => { const [y, a, d] = g.split("-").map(Number); return OYUN[(y * 372 + (a - 1) * 31 + d) % OYUN.length]; };
function zarci(g) { let r = 7; for (const c of g) r = (r * 31 + c.charCodeAt(0)) % 2147483646 + 1; return () => (r = (r * 16807) % 2147483647) / 2147483647; }
/* Her gün bir kolay, bir orta, bir zor görev */
export function gorevler(K, g = gunYaz()) {
  if (K.gun && K.gun.g === g) return K.gun; let devir = 0; if (K.gun) devir = topla(K); const z = zarci(g), sec = (l) => l[Math.floor(z() * l.length)], ad = (o) => o.ad, gn = gununOyunu(g), yeniler = OYUN.filter((o) => !K.oyn[o.id] && o !== gn), kt = sec(KATEGORI.slice(1).filter((q) => q[0] !== "iki" && q[0] !== "klasik")), solo = OYUN.filter((o) => o !== gn && !["ludo", "merdiven", "dama"].includes(o.id)), o2 = sec(solo), o3 = sec(solo.filter((o) => o !== o2));
  const A = [{ t: "el", h: 4, o: 30, a: "4 el oyun oyna" }, { t: "kat", k: kt[0], h: 2, o: 30, a: `${kt[1]} bölümünden 2 el oyna` }, { t: "gunun", id: gn.id, h: 1, o: 30, a: `Günün oyununu oyna: ${ad(gn)}` }], B = [{ t: "yil", h: 4, o: 45, a: "Bugün 4 yıldız topla" }, { t: "farkli", h: 3, o: 45, a: "3 farklı oyun oyna" }, { t: "puan1", id: o2.id, h: 1, o: 45, a: `${ad(o2)}: 1 yıldız al` }], C = [{ t: "uc", h: 1, o: 70, a: "Bir oyunda 3 yıldız yap" }, { t: "puan2", id: o3.id, h: 1, o: 70, a: `${ad(o3)}: 2 yıldız al` }];
  if (yeniler.length > 5) B.push({ t: "yeni", h: 1, o: 45, a: "Hiç açmadığın bir oyunu dene" }); if (Object.keys(K.en).length > 3) C.push({ t: "rekor", h: 1, o: 70, a: "Bir rekorunu kır" });
  K.gun = { g, l: [sec(A), sec(B), sec(C)].map((q) => ({ ...q, n: 0, al: 0 })), hepsi: 0, oy: [], devir }; return K.gun;
}
export const SANDIK = 80;
/* Dünden alınmamış ödül yanmaz, ertesi gün kendiliğinden eklenir */
function topla(K) { let t = 0; for (const q of dizi(K.gun.l)) if (q.n >= q.h && !q.al) t += q.o; K.altin += t; return t; }
/* Bir el bitti: o elde tamamlanan görevleri döner */
export function elBitti(K, e, g = gunYaz()) {
  const G = gorevler(K, g), o = OYUN.find((q) => q.id === e.id), ye = !G.oy.includes(e.id); if (ye) G.oy.push(e.id);
  return G.l.filter((q) => { if (q.n >= q.h) return false; const a = { el: 1, kat: o && o.kat.includes(q.k) ? 1 : 0, gunun: e.id === q.id ? 1 : 0, yil: e.yl || 0, farkli: ye ? 1 : 0, puan1: e.id === q.id && e.yl >= 1 ? 1 : 0, uc: e.yl >= 3 ? 1 : 0, puan2: e.id === q.id && e.yl >= 2 ? 1 : 0, yeni: e.ilk ? 1 : 0, rekor: e.rekor && e.eski ? 1 : 0 }[q.t] || 0; q.n = Math.min(q.h, q.n + a); return q.n >= q.h; });
}
export function gorevAl(K, i) { const q = K.gun.l[i]; if (!q || q.n < q.h || q.al) return 0; q.al = 1; K.altin += q.o; return q.o; }
export function sandikAl(K) { if (K.gun.hepsi || !K.gun.l.every((q) => q.al)) return 0; K.gun.hepsi = 1; K.altin += SANDIK; return SANDIK; }
/* Seri: her gün hediye. Haftada bir gün kaçırmak seriyi bozmaz */
export const HEDIYE = [20, 25, 30, 40, 50, 60, 150];
export function seri(K, g = gunYaz()) {
  const s = K.seri, f = s.son ? gunFark(s.son, g) : 99; if (f <= 0) return { n: s.n, alindi: true, yer: (Math.max(1, s.n) - 1) % 7 };
  const surer = f === 1 || (f === 2 && (!s.kal || gunFark(s.kal, g) > 7)), n = surer ? s.n + 1 : 1; return { n, alindi: false, yer: (n - 1) % 7, odul: HEDIYE[(n - 1) % 7], kurtardi: surer && f === 2, koptu: !surer && s.n > 1 };
}
export function hediyeAl(K, g = gunYaz()) { const s = seri(K, g); if (s.alindi) return 0; K.seri = { n: s.n, son: g, kal: s.kurtardi ? g : K.seri.kal || "" }; K.altin += s.odul; return s.odul; }
export const bekleyen = (K) => { const G = gorevler(K); return (seri(K).alindi ? 0 : 1) + G.l.filter((q) => q.n >= q.h && !q.al).length + (!G.hepsi && G.l.every((q) => q.al) ? 1 : 0); };
/* Bir elin altını */
export const kazanc = (e) => (e.parti ? 60 : e.iki ? 12 : 4 + (e.yl || 0) * 5 + (e.rekor && e.eski ? 10 : 0));
