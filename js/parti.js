/* Parti Modu: 2-4 kişi aynı telefonda art arda kısa oyunlar oynar, puanlar toplanır, sonunda kupa verilir */
import { OYUN } from "./katalog.js";
import { KRK, acik, PARALI } from "./kese.js";
import { TK } from "./cok.js";
import { podyum } from "./podyum.js";
import { E, ses, titre, muzik } from "./ses.js";
/* Hızlı oyunlar; sıra beklenen daha uzun oyunlardan partide en çok bir tane çıkar */
const HIZLI = ["bomba", "boya", "iz", "pist", "engel", "sandalye", "kale", "guresi", "sak", "kafa", "halat", "hokey", "tank"], UZUN = ["kutucuk", "hafiza"], bul = (id) => OYUN.find((o) => o.id === id);
const MZ = { tohum: 1009, tempo: 122, kok: 2, akor: 1 };
const kar = (l) => { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
/* Elin sonucu → herkese puan: kaç kişiyi geçtiysen o kadar. Kazanan herkesi geçmiş sayılır */
export function puanla(n, kz, deger) {
  const v = deger.length === n && deger.every((q) => Number.isFinite(q)) ? deger : null;
  return Array.from({ length: n }, (_, i) => { if (i === kz) return n - 1; return v ? v.filter((q, j) => j !== kz && q < v[i]).length : 0; });
}
export function oyunlar(n, boy) { const u = (id) => (bul(id).cok || 2) >= n, l = kar(HIZLI.filter(u)).slice(0, boy); if (boy > 3 && Math.random() < 0.6) l[1 + Math.floor(Math.random() * (boy - 2))] = kar(UZUN.filter(u))[0]; return l; }

let P = null; // yarım kalan parti geri dönünce sürer
export function parti(A) {
  const { K, kaydet, ik, perde, el } = A, kisi = (i) => TK[i].ad; let no = 0; const $ = (q) => perde.querySelector(q);
  const sahne = () => A.sahne(podyum, { P }), kutu = (h, s = "alt") => { perde.className = "perde partiP " + s; perde.innerHTML = `<div class="kutu">${h}</div>`; }, kad = () => [...KRK.map((q) => q[0]), ...PARALI.map((q) => q[0]).filter((q) => acik(K, q))];
  const yuz = (i, b = "") => `<img class="yuz r${i} ${b}" src="resim/k-${P.kr[i]}.webp" alt="" width="220" height="260">`;
  function yeni() { const e = K.parti || {}, k = kad(), kr = (Array.isArray(e.kr) ? e.kr : [K.kr, "kedi"]).filter((q, i, l) => k.includes(q) && l.indexOf(q) === i); for (const q of ["kedi", "penguen", "tavsan", "kurbaga", "tavuk", "ayi"]) if (kr.length < 4 && !kr.includes(q)) kr.push(q); P = { n: [2, 3, 4].includes(e.n) ? e.n : 2, boy: [3, 5, 7].includes(e.boy) ? e.boy : 5, kr: kr.slice(0, 4), puan: [0, 0, 0, 0], once: [0, 0, 0, 0], el: 0, dur: "sec", l: [], birinci: [] }; }
  /* ---- kurulum ---- */
  function kur() {
    no++; muzik(MZ); if (P && P.el > 0 && P.dur !== "son") return devam(); if (!P || P.dur === "son" || P.el) yeni(); P.dur = "sec"; sahne(); ciz();
  }
  function devam() { P.once = [...P.puan]; P.dur = "ara"; sahne(); kutu(`<h2>Parti yarım kaldı</h2><p>${P.el} oyun oynandı, ${P.boy - P.el} oyun var.</p><button class="dug buyuk" id="pSur" type="button">${ik("oyna")}Devam edin</button><button class="dug ikinci" id="pYeni" type="button">Yeni parti kur</button>`); $("#pSur").onclick = sonraki; $("#pYeni").onclick = () => { P = null; kur(); }; }
  function ciz() {
    const sec = (ad, l, v, son) => `<div class="secim" role="group" aria-label="${ad}">${l.map((q) => `<button type="button" data-${son}="${q}" aria-pressed="${q === v}"><b>${q}</b> ${son === "n" ? "kişi" : "oyun"}</button>`).join("")}</div>`;
    kutu(`<h2>Parti Modu</h2>${sec("Kaç kişisiniz", [2, 3, 4], P.n, "n")}<div class="kadroSec">${Array.from({ length: P.n }, (_, i) => `<button type="button" data-i="${i}" class="r${i}" aria-label="${kisi(i)} oyuncunun karakterini değiştir">${yuz(i)}<b>${kisi(i)}</b></button>`).join("")}</div><p class="ince">Karakterini değiştirmek için üstüne dokun.</p>${sec("Kaç oyun", [3, 5, 7], P.boy, "boy")}<button class="dug buyuk" id="pBas" type="button">${ik("oyna")}Partiyi başlat</button>`);
    perde.querySelectorAll("[data-n]").forEach((b) => (b.onclick = () => { P.n = +b.dataset.n; E.tik(); sahne(); ciz(); })); perde.querySelectorAll("[data-boy]").forEach((b) => (b.onclick = () => { P.boy = +b.dataset.boy; E.tik(); ciz(); }));
    perde.querySelectorAll("[data-i]").forEach((b) => (b.onclick = () => { const i = +b.dataset.i, k = kad(); let j = k.indexOf(P.kr[i]); do j = (j + 1) % k.length; while (P.kr.slice(0, P.n).includes(k[j])); const e = P.kr.indexOf(k[j]); if (e >= 0) P.kr[e] = P.kr[i]; P.kr[i] = k[j]; E.zip(); titre(10); sahne(); ciz(); }));
    $("#pBas").onclick = () => { K.parti = { n: P.n, boy: P.boy, kr: P.kr }; kaydet(); P.l = oyunlar(P.n, P.boy); P.top = P.boy; P.puan = P.puan.map(() => 0); P.once = [...P.puan]; E.basari(); sonraki(); };
  }
  /* ---- sıradaki oyun: kapaklar döner, birinde durur ---- */
  const katsayi = () => P.el >= P.boy - 1 ? 2 : 1;
  function sonraki() {
    const b = ++no, o = bul(P.l[P.el]), son = P.el === P.boy - 1, alt = P.el >= P.boy; P.dur = "ara"; P.once = [...P.puan]; if (!P.el) sahne();
    kutu(`<h2>${alt ? "Altın maç!" : son ? "Final oyunu!" : `${P.el + 1}. oyun`}</h2><div class="carkK"><img id="cark" src="resim/${o.id}.jpg" alt="" width="400" height="400"><b id="carkAd">…</b></div><p class="ince">${alt ? "Zirvede eşitlik var. Bu el belirleyecek." : son ? "Bu elde puanlar iki kat!" : `${P.boy} oyunluk parti`}</p>`);
    const h = HIZLI.filter((q) => (bul(q).cok || 2) >= P.n); let i = Math.floor(Math.random() * h.length), g = 60; (function don() { if (b !== no || !$("#cark")) return; if (g > 330) { $("#cark").src = `resim/${o.id}.jpg`; $("#cark").classList.add("dur"); $("#carkAd").textContent = o.ad; E.basari(); titre(40); return void setTimeout(() => b === no && hazir(o, b), 1150); } $("#cark").src = `resim/${h[i++ % h.length]}.jpg`; ses(500 + g, 0.05, "square", 0.04); setTimeout(don, g); g *= 1.17; })();
    A.onYukle(o); }
  async function hazir(o, b) {
    if (!(await A.oyunKur(o))) return; if (b !== no) return; const k = katsayi();
    kutu(`<div class="ust"><h2>${o.ad}</h2>${k > 1 ? `<em class="ikiKat">2 kat</em>` : ""}</div><div class="nasil">${el(o.el)}<p>${o.nasil2}</p></div><div class="kimler">${Array.from({ length: P.n }, (_, i) => `<span class="r${i}">${yuz(i)}<b>${P.puan[i]}</b></span>`).join("")}</div><button class="dug buyuk" id="pOyna" type="button">${ik("oyna")}Hazırız</button>`); $("#pOyna").onclick = () => A.basla(); $("#pOyna").focus({ preventScroll: true });
  }
  /* ---- el bitti ---- */
  function bitti(kz, deger) {
    no++; const k = katsayi(), e = puanla(P.n, kz, deger).map((q) => q * k); P.once = [...P.puan]; e.forEach((q, i) => (P.puan[i] += q)); P.el++; const p = P.puan.slice(0, P.n), enb = Math.max(...p), z = p.map((q, i) => (q === enb ? i : -1)).filter((i) => i >= 0);
    /* Zirvede eşitlik varsa en çok iki altın maç */
    if (P.el >= P.boy && z.length > 1 && P.el < P.boy + 2) P.l[P.el] = kar(HIZLI.filter((q) => (bul(q).cok || 2) >= P.n && q !== P.l[P.el - 1]))[0]; else if (P.el >= P.boy) { P.dur = "son"; P.birinci = z; }
    const l = p.map((q, i) => [i, q]).sort((a, b) => b[1] - a[1]), tablo = `<ol class="partiTablo">${l.map(([i, q]) => `<li class="r${i}">${yuz(i)}<b>${kisi(i)}</b><i>${e[i] ? "+" + e[i] : ""}</i><strong>${q}</strong></li>`).join("")}</ol>`;
    muzik(MZ); sahne();
    if (P.dur === "son") { const al = A.kazan({ parti: true, id: "parti" }); kutu(`<h2>${z.length > 1 ? z.map(kisi).join(" ve ") + " şampiyon!" : kisi(z[0]) + " şampiyon!"}</h2>${tablo}${al}<button class="dug buyuk" id="pBir" type="button">${ik("tekrar")}Bir parti daha</button><button class="dug ikinci" id="pCik" type="button">Oyunlara dön</button>`); $("#pBir").onclick = () => { kur(); }; $("#pCik").onclick = A.cik; }
    else { kutu(`<h2>${kz < 0 ? "Berabere!" : kisi(kz) + " kazandı!"}</h2>${tablo}<button class="dug buyuk" id="pSon" type="button">${P.el >= P.boy ? "Altın maça geç" : P.el === P.boy - 1 ? "Finale geç" : `Sıradaki oyun (${P.el + 1}/${P.boy})`}</button>`); $("#pSon").onclick = () => { E.tik(); sonraki(); }; }
  }
  return { kur, bitti, secim: () => ({ mod: "iki", n: P.n, kr: P.kr.slice(0, P.n), karakter: P.kr[0], karakter2: P.kr[1], kisa: true }), kapat() { no++; }, get n() { return P.n; }, get P() { return P; } };
}
