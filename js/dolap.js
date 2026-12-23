/* Dolap (karakter ve kıyafet) ile Bugün (hediye, seri, görevler) ekranları */
import { ESYA, KRK, PARALI, HEDIYE, SANDIK, esya, esyaSec, karakterAl, acik, yildizlar, giysiler, gorevler, gorevAl, sandikAl, seri, hediyeAl, gununOyunu } from "./kese.js";
import { dolapSahne } from "./podyum.js";
import { E, titre, ses } from "./ses.js";
const YERLER = [["kr", "Karakter"], ["sapka", "Şapka"], ["gozluk", "Gözlük"], ["boyun", "Boyun"], ["sirt", "Sırt"]];
export const altinIk = '<svg class="ik altinIk" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#ffb400"/><circle cx="12" cy="12" r="7" fill="#ffd65c"/><path d="M12 7.300l1.400 2.900 3.200.4-2.300 2.200.6 3.200-2.900-1.600-2.900 1.600.6-3.200-2.300-2.200 3.200-.4z" fill="#d98a00"/></svg>';

export function dolap(A) {
  const { K, kaydet, ik, perde } = A, D = { kr: K.kr || "kedi", giy: giysiler(K) }; let yer = "kr", den = null, sc = null; // den: üstünde denenen, henüz alınmamış parça
  const $ = (q) => perde.querySelector(q), krAd = (id) => [...KRK, ...PARALI].find((q) => q[0] === id)[1];
  const uyg = () => { const g = { ...K.giy }; if (den && den !== D.kr && esya(den)) g[esya(den)[2]] = den; D.giy = Object.values(g); };
  function ciz() {
    const kay = $(".rafta") ? $(".rafta").scrollTop : 0, y = yildizlar(K); A.kese();
    const kr = () => [...KRK.map(([id, ad, n]) => [id, ad, y >= n ? "" : ik("yildiz") + n]), ...PARALI.map(([id, ad, f]) => [id, ad, K.al.includes(id) ? "" : altinIk + f])].map(([id, ad, k]) => `<button type="button" data-e="${id}" aria-pressed="${D.kr === id}" class="${k ? "kilitli" : ""}"><img src="resim/k-${id}.webp" alt="" width="220" height="260"><b>${ad}</b><small>${k || (K.kr === id ? "Seçili" : "Senin")}</small></button>`).join("");
    const es = () => ESYA.filter((q) => q[2] === yer).map(([id, ad, , f]) => { const var_ = K.esya.includes(id), us = K.giy[yer] === id; return `<button type="button" data-e="${id}" aria-pressed="${den ? den === id : us}" class="${var_ ? "" : "kilitli"}"><img src="resim/g-${id}.webp" alt="" width="180" height="180"><b>${ad}</b><small>${us ? "Üstünde" : var_ ? "Senin" : altinIk + f}</small></button>`; }).join("");
    let alt = ""; if (den) { const p = PARALI.find((q) => q[0] === den), s = KRK.find((q) => q[0] === den), f = p ? p[2] : s ? 0 : esya(den)[3], ad = p || s ? krAd(den) : esya(den)[1]; alt = s ? `<p class="yok">${ad} için ${s[2] - y} yıldız daha topla.</p>` : K.altin >= f ? `<button class="dug buyuk" id="dAl" type="button">${ad}: ${f} altına al</button>` : `<p class="yok">${ad} için ${f - K.altin} altın daha gerek. <a href="#bugun">Görevlere bak</a></p>`; }
    perde.className = "perde alt dolapP"; perde.innerHTML = `<div class="kutu"><div class="sekme" role="group" aria-label="Bölümler">${YERLER.map(([k, a]) => `<button type="button" data-y="${k}" aria-pressed="${k === yer}">${a}</button>`).join("")}</div><div class="rafta ${yer}">${yer === "kr" ? kr() : es()}</div>${alt}</div>`; $(".rafta").scrollTop = kay;
    perde.querySelectorAll("[data-y]").forEach((b) => (b.onclick = () => { yer = b.dataset.y; if (den) { den = null; D.kr = K.kr || "kedi"; uyg(); sc.giy(); } sc.arka(yer === "sirt"); E.tik(); ciz(); $(".rafta").scrollTop = 0; }));
    perde.querySelectorAll("[data-e]").forEach((b) => (b.onclick = () => dokun(b.dataset.e))); if ($("#dAl")) $("#dAl").onclick = al;
  }
  function dokun(id) {
    titre(10); if (yer === "kr") { D.kr = id; if (acik(K, id)) { den = null; K.kr = id; kaydet(); E.basari(); } else { den = id; E.zip(); } uyg(); sc.giy(); return ciz(); }
    if (K.esya.includes(id)) { den = null; const r = esyaSec(K, id); if (!K.kr) K.kr = D.kr; kaydet(); uyg(); sc.giy(); r === "giydi" ? E.zip() : E.pof(); } else { den = den === id ? null : id; E.zip(); uyg(); sc.giy(); } ciz();
  }
  function al() { const id = den; if (PARALI.some((q) => q[0] === id)) { if (!karakterAl(K, id)) return; K.kr = id; } else { if (esyaSec(K, id) !== "aldi") return; if (!K.kr) K.kr = D.kr; } den = null; kaydet(); uyg(); sc.giy(true); E.basari(); titre([20, 40, 20]); ciz(); }
  return { async kur() { sc = await A.sahne(dolapSahne, { D }); if (sc) ciz(); } };
}

export function bugun(A) {
  const { K, kaydet, ik, perde } = A;
  function ciz(yeni = -1) {
    const G = gorevler(K), s = seri(K), g = gununOyunu(), tam = G.l.every((q) => q.al); if (G.devir) { A.ui.mesaj(`Dünden +${G.devir} altın`); G.devir = 0; } kaydet(); A.kese();
    perde.className = "perde orta bugunP"; perde.innerHTML = `<div class="kutu"><div class="ust"><h2>Bugün</h2><b class="seriN">${ik("alev")}${s.n} gün</b></div>
      <ol class="hediyeler">${HEDIYE.map((h, i) => { const al = s.alindi ? i <= s.yer : i < s.yer; return `<li class="${al ? "al" : ""} ${!s.alindi && i === s.yer ? "sira" : ""}"><small>${i + 1}. gün</small>${al ? ik("tamam") : altinIk}<b>${h}</b></li>`; }).join("")}</ol>
      ${s.alindi ? `<p class="ince">Yarın gel, ${HEDIYE[(s.yer + 1) % 7]} altın daha al.</p>` : `${s.kurtardi ? `<p class="ince">Dün gelmedin ama serin bozulmadı. Bu haftalık bir hakkın vardı.</p>` : ""}<button class="dug buyuk" id="hAl" type="button">Hediyeni al: ${s.odul} altın</button>`}
      <h3>Görevler</h3><ul class="gorevler">${G.l.map((q, i) => `<li class="${q.al ? "al" : q.n >= q.h ? "hazir" : ""} ${yeni === i ? "yeni" : ""}"><div><b>${q.id && !q.al ? `<a href="#${q.id}">${q.a}</a>` : q.a}</b><span class="cub" role="img" aria-label="${q.n} / ${q.h}"><i style="width:${q.n / q.h * 100}%"></i></span></div>${q.al ? `<em>${ik("tamam")}</em>` : q.n >= q.h ? `<button type="button" class="mini2" data-g="${i}">${altinIk}Al</button>` : `<em>${altinIk}${q.o}</em>`}</li>`).join("")}
      <li class="sandik ${G.hepsi ? "al" : tam ? "hazir" : ""}"><div><b>Üçünü de bitir</b></div>${G.hepsi ? `<em>${ik("tamam")}</em>` : tam ? `<button type="button" class="mini2" id="sAl">${altinIk}Al</button>` : `<em>${altinIk}${SANDIK}</em>`}</li></ul>
      <a class="gunKart" href="#${g.id}"><img src="resim/${g.id}.jpg" alt="" width="400" height="400"><span><small>Günün oyunu</small><b>${g.ad}</b></span><em class="dug">Oyna</em></a></div>`;
    const v = (n, i) => { if (!n) return; kaydet(); E.basari(); titre([20, 30, 20]); [0, 90, 180].forEach((t) => setTimeout(() => ses(1319, 0.2, "square", 0.04), 350 + t)); A.ui.mesaj(`+${n} altın`); ciz(i); };
    const h = perde.querySelector("#hAl"), sa = perde.querySelector("#sAl"); if (h) h.onclick = () => v(hediyeAl(K), -1); if (sa) sa.onclick = () => v(sandikAl(K), 3); perde.querySelectorAll("[data-g]").forEach((b) => (b.onclick = () => v(gorevAl(K, +b.dataset.g), +b.dataset.g)));
  }
  return { kur: () => ciz() };
}
