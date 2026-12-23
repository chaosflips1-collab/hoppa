/* Hoppa: ana sayfa, oyun ekranı, kayıt */
import { OYUN, KATEGORI } from "./katalog.js";
import { Hat, Mac, UZAK } from "./oda.js";
import { ayar, E, titre, ses, muzik, muzikDur, muzikSur, sesUyandir } from "./ses.js";

const $ = (q, k = document) => k.querySelector(q), bul = (id) => OYUN.find((o) => o.id === id), sayi = (n) => Math.round(n).toLocaleString("tr-TR");
const KRK = [["tavuk", "Gıdık", 0], ["kedi", "Tarçın", 0], ["kurbaga", "Vırak", 4], ["penguen", "Paytak", 8], ["tavsan", "Pamuk", 13], ["ayi", "Bal", 19], ["tilki", "Kızıl", 26]];
const S = {
  yildiz: '<path d="M12 2.6l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17l-5.7 3.1 1.2-6.4L2.8 9.300l6.4-.8z"/>', geri: '<path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>', dur: '<rect x="6" y="5" width="4.200" height="14" rx="1.6"/><rect x="13.800" y="5" width="4.200" height="14" rx="1.600"/>', oyna: '<path d="M8 5.200v13.600c0 .9 1 1.400 1.700.9l9.800-6.800c.7-.4.7-1.400 0-1.800L9.700 4.300C9 3.800 8 4.300 8 5.200z"/>', tekrar: '<path d="M5 12a7 7 0 1 0 2.300-5.200M7 3v4.500h4.500" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/>', kalp: '<path d="M12 20.500S3.500 15.400 3.500 9.300C3.500 6.400 5.700 4.500 8 4.500c1.700 0 3.200 1 4 2.500.8-1.500 2.300-2.500 4-2.500 2.300 0 4.500 1.900 4.500 4.800 0 6.100-8.500 11.200-8.500 11.200z"/>', kilit: '<rect x="5" y="10.500" width="14" height="9.500" rx="2.500"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500" fill="none" stroke="currentColor" stroke-width="2.600"/>', nota: '<path d="M9 18.500V6l10-2v12.500" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linejoin="round"/><circle cx="6.500" cy="18.500" r="2.800"/><circle cx="16.500" cy="16.500" r="2.800"/>', ses: '<path d="M4 9.500v5h3.500L12 19V5L7.500 9.500z"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>', titresim: '<rect x="8" y="4" width="8" height="16" rx="2"/><path d="M4.500 8.500v7M19.500 8.500v7" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>'
};
const ik = (n, s = "") => `<svg class="ik ${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${S[n]}</svg>`;

/* ---- kayıt ---- */
let K = { en: {}, yil: {}, fav: [], son: [], kr: "", oyn: {}, ayar: {} };
try { K = { ...K, ...JSON.parse(localStorage.getItem("hoppa1") || "{}") }; } catch (e) {} Object.assign(ayar, K.ayar);
const kaydet = () => { try { localStorage.setItem("hoppa1", JSON.stringify(K)); } catch (e) {} };
const topYil = () => Object.values(K.yil).reduce((a, b) => a + b, 0);
const yilCiz = (n, s = "") => `<span class="yil ${s}" role="img" aria-label="${n} yıldız">${[1, 2, 3].map((i) => ik("yildiz", i <= n ? "dolu" : "")).join("")}</span>`;
const gunun = () => { const d = new Date(); return OYUN[(d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate()) % OYUN.length]; };

/* ---- ana sayfa ---- */
let kat = "hepsi";
const kart = (o) => `<a class="kart" href="#${o.id}" style="--r:${o.renk}"><img src="resim/${o.id}.jpg" alt="" width="400" height="400" loading="lazy" decoding="async"><b>${o.ad}</b><span class="alt">${K.en[o.id] ? yilCiz(K.yil[o.id] || 0) + `<i>${sayi(K.en[o.id])}</i>` : `<i>${o.ozet}</i>`}</span></a>`;
function anaCiz() {
  const g = gunun(), y = topYil(); $("#toplam").textContent = `${y} / ${OYUN.length * 3}`;
  $("#gunun").innerHTML = `<a href="#${g.id}" style="--r:${g.renk}"><img src="resim/${g.id}.jpg" alt="" width="400" height="400"><span><small>Günün oyunu</small><b>${g.ad}</b><i>${g.ozet}</i></span><em class="dug">Oyna</em></a>`;
  $("#cipler").innerHTML = [["hepsi", "Hepsi"], ...(K.fav.length ? [["fav", "Favorilerim"]] : []), ...KATEGORI.slice(1)].map(([k, a]) => `<button type="button" data-k="${k}" aria-pressed="${k === kat}">${a}</button>`).join("");
  const l = OYUN.filter((o) => kat === "hepsi" || (kat === "fav" ? K.fav.includes(o.id) : o.kat.includes(kat))); $("#izgara").innerHTML = l.map(kart).join("");
  $("#uzakBant").hidden = !UZAK || (kat !== "hepsi" && kat !== "iki");
  const s = K.son.map(bul).filter(Boolean); $("#sonBolum").hidden = s.length < 2 || kat !== "hepsi"; $("#son").innerHTML = s.slice(0, 6).map((o) => `<a href="#${o.id}"><img src="resim/${o.id}.jpg" alt="" width="400" height="400" loading="lazy"><b>${o.ad}</b></a>`).join("");
  $("#kadro").innerHTML = KRK.map(([k, a, n]) => `<button type="button" data-kr="${k}" aria-pressed="${K.kr === k}" ${y < n ? "disabled" : ""}><img src="resim/k-${k}.webp" alt="" width="220" height="260" loading="lazy"><b>${a}</b><small>${y < n ? ik("kilit") + `${n} yıldız` : K.kr === k ? "Seçili" : "Seç"}</small></button>`).join("");
  const sr = KRK.find((q) => q[2] > y); $("#kadroNot").textContent = sr ? `${sr[1]} için ${sr[2] - y} yıldız daha topla.` : "Bütün kadro senin!";
}
$("#cipler").addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (!b) return; kat = b.dataset.k; E.tik(); const x = $("#cipler").scrollLeft; anaCiz(); $("#cipler").scrollLeft = x; });
$("#kadro").addEventListener("click", (e) => { const b = e.target.closest("[data-kr]"); if (!b || b.disabled) return; K.kr = K.kr === b.dataset.kr ? "" : b.dataset.kr; kaydet(); E.basari(); const x = $("#kadro").scrollLeft; anaCiz(); $("#kadro").scrollLeft = x; });

/* ---- oyun ekranı ---- */
const ek = $("#oyun"), sahne = $("#sahne"), perde = $("#perde"); let motor = null, MotorSinif = null, aktif = null, mod = null, durum = "yok", anahtar = 0, mesajT = 0, sonSkor = -1;
const motorAl = async () => { if (!MotorSinif) MotorSinif = (await import("./motor.js")).Motor; if (!motor) motor = new MotorSinif(sahne); return motor; };
const ui = {
  skor(n) { if (n === sonSkor) return; const art = n > sonSkor + 1 && sonSkor >= 0; sonSkor = n; const e = $("#skor"); e.textContent = sayi(n); if (art) { e.classList.remove("zip"); void e.offsetWidth; e.classList.add("zip"); } },
  bilgi(t) { const e = $("#bilgi"); if (e.textContent !== t) e.textContent = t; e.hidden = !t; },
  mesaj(t) { const e = $("#mesaj"); e.textContent = t; e.classList.remove("ac"); void e.offsetWidth; e.classList.add("ac"); clearTimeout(mesajT); mesajT = setTimeout(() => e.classList.remove("ac"), 1300); },
  can(n, en) { $("#can").hidden = false; $("#can").innerHTML = Array.from({ length: en }, (_, i) => ik("kalp", i < n ? "dolu" : "")).join(""); $("#can").setAttribute("aria-label", n + " can"); },
  sure(n, acil) { const e = $("#sure"); e.hidden = false; e.textContent = n + " sn"; e.classList.toggle("acil", !!acil); },
  seri(k) { const e = $("#seri"); e.hidden = k < 2; e.textContent = "×" + k; },
  karsi(a, x, b, y) { const e = $("#karsi"); e.hidden = false; e.innerHTML = ""; const r = aktif && RENK[aktif.id] || []; for (const [t, s] of [[a, "a " + (r[0] || "")], [`${x} – ${y}`, "o"], [b, "b " + (r[1] || "")]]) { const q = document.createElement("span"); q.className = s; q.textContent = t; e.append(q); } },
  bitti(skor, ozet, ekst) { bitir(skor, ozet, ekst); }
};
function hudSifir() { sonSkor = -1; $("#skor").textContent = "0"; $("#skor").hidden = mod === "iki" || mod === "uzak"; $("#uzakNot").hidden = true; for (const q of ["bilgi", "can", "sure", "seri", "karsi"]) $("#" + q).hidden = true; $("#mesaj").classList.remove("ac"); }
const EL = { yukari: "yukari", yan: "yan", dort: "dort", bas: "bas", dokun: "dokun", nisan: "yan" };
const elCiz = (t) => `<span class="el el-${EL[t]}" aria-hidden="true"><i></i><svg viewBox="0 0 40 48"><path d="M14 44c-4-3-8.500-9.500-10.500-14-1.200-2.700 2-4.600 4-2.600l4 4V8.500a3.500 3.500 0 0 1 7 0V22l12.500 2.600c3 .7 4.500 2.700 4.200 5.700L34 40c-.4 2.700-1.800 4.500-3.500 5.500z" fill="#fff" stroke="#2b1742" stroke-width="2.600" stroke-linejoin="round"/></svg></span>`;

async function ac(id) {
  const o = bul(id), no = ++anahtar; aktif = o; durum = "yukle"; mod = o.modlar ? o.modlar[0][0] : null; document.title = o.ad + " · Hoppa"; ek.hidden = false; document.documentElement.classList.add("kilit"); $("#ana").inert = true; ek.style.setProperty("--r", o.renk); hudSifir();
  perde.className = "perde yukleniyor"; perde.innerHTML = `<div class="yuk"><img src="resim/${o.id}.jpg" alt="" width="400" height="400"><b>${o.ad}</b><span class="cubuk"><i></i></span></div>`; $("#geri").focus({ preventScroll: true });
  try {
    const [m, kod] = await Promise.all([motorAl(), import(`./oyunlar/${o.id}.js`), document.fonts.load('800 40px "Baloo 2 Variable"', "ŞĞİ").catch(() => {})]); if (no !== anahtar) return; o.kod = kod.default; m.boyut(); kurOyun(); girisEkran();
  } catch (e) { console.error(e); if (no !== anahtar) return; durum = "hata"; perde.className = "perde orta"; perde.innerHTML = `<div class="kutu"><h2>Oyun açılamadı</h2><p>Tarayıcın 3B çizimi (WebGL) desteklemiyor ya da bağlantı koptu.</p><button class="dug" id="yeniden" type="button">Yeniden dene</button></div>`; $("#yeniden").onclick = () => ac(id); }
}
function kurOyun() { motor.oynuyor = false; hudSifir(); motor.yukle(aktif.kod, ui, { mod: mod === "uzak" ? "iki" : mod, karakter: K.kr }); motor.bas(); }
function girisEkran() {
  const o = aktif; durum = "giris"; perde.className = "perde alt"; const f = K.fav.includes(o.id);
  perde.innerHTML = `<div class="kutu giris"><div class="ust"><h2>${o.ad}</h2><button type="button" class="yuvar fav" id="fav" aria-pressed="${f}" aria-label="Favorilere ekle">${ik("kalp")}</button></div>${o.modlar ? `<div class="modlar" role="group" aria-label="Oyuncu sayısı">${o.modlar.map(([k, a, b]) => `<button type="button" data-mod="${k}" aria-pressed="${k === mod}"><b>${a}</b><small>${b}</small></button>`).join("")}${UZAK ? `<button type="button" class="genis" data-mod="uzak" aria-pressed="${mod === "uzak"}"><b>2 telefon</b><small>Linkle çağır, ayrı ayrı oynayın</small></button>` : ""}</div>` : ""}<div class="nasil">${elCiz(o.el)}<p id="nasil">${mod === "iki" || (mod === "uzak" && SIRALI.includes(o.id)) ? o.nasil2 : o.nasil}</p></div>${K.en[o.id] ? `<p class="rekor">${yilCiz(K.yil[o.id] || 0)} Rekorun <b>${sayi(K.en[o.id])}</b></p>` : ""}${mod === "uzak" ? `<button class="dug buyuk" id="basla" type="button">Davet linki oluştur</button>${KOD}` : `<button class="dug buyuk" id="basla" type="button">${ik("oyna")}Başla</button>`}</div>`;
  $("#basla").onclick = mod === "uzak" ? odaKur : basla; $("#fav").onclick = (e) => { const i = K.fav.indexOf(o.id); i < 0 ? K.fav.push(o.id) : K.fav.splice(i, 1); kaydet(); e.currentTarget.setAttribute("aria-pressed", i < 0); E.tik(); };
  perde.querySelectorAll("[data-mod]").forEach((b) => (b.onclick = () => { mod = b.dataset.mod; E.tik(); if (mod === "uzak") new Hat({}).uyandir(); kurOyun(); girisEkran(); })); $("#basla").focus({ preventScroll: true });
}
function basla() { sesUyandir(); perde.className = "perde bos"; perde.innerHTML = ""; durum = "oyun"; E.zip(); titre(15); muzik(aktif.muzik); motor.oynuyor = true; K.son = [aktif.id, ...K.son.filter((q) => q !== aktif.id)].slice(0, 8); K.oyn[aktif.id] = (K.oyn[aktif.id] || 0) + 1; kaydet(); if (document.activeElement) document.activeElement.blur(); }
function yeniden() { if (mac) return; kurOyun(); basla(); }
const ayarDug = () => `<div class="ayarlar">${[["muzik", "nota", "Müzik"], ["efekt", "ses", "Ses"], ["titresim", "titresim", "Titreşim"]].map(([k, i, a]) => `<button type="button" data-ayar="${k}" aria-pressed="${ayar[k]}">${ik(i)}<span>${a}</span></button>`).join("")}</div>`;
perde.addEventListener("click", (e) => { const b = e.target.closest("[data-ayar]"); if (!b) return; const k = b.dataset.ayar; ayar[k] = !ayar[k]; K.ayar = { ...ayar }; kaydet(); b.setAttribute("aria-pressed", ayar[k]); E.tik(); titre(20); });
function durakla() {
  if (durum !== "oyun") return; durum = "mola"; motor.dur(); muzikDur(); if (mac) { mac.mola = true; de({ mola: 1 }); } perde.className = "perde orta"; perde.innerHTML = `<div class="kutu mola" role="dialog" aria-label="Mola"><h2>Mola</h2>${ayarDug()}<button class="dug buyuk" id="surdur" type="button">${ik("oyna")}Devam et</button><div class="${mac ? "" : "iki"}"><button class="dug ikinci" id="bastan" type="button" ${mac ? "hidden" : ""}>${ik("tekrar")}Baştan</button><button class="dug ikinci" id="cik" type="button">Oyunlar</button></div></div>`;
  $("#surdur").onclick = surdur; $("#bastan").onclick = yeniden; $("#cik").onclick = cik; $("#surdur").focus({ preventScroll: true });
}
function surdur() { if (durum !== "mola") return; sesUyandir(); perde.className = "perde bos"; perde.innerHTML = ""; durum = "oyun"; muzikSur(); if (mac) { mac.mola = false; de({ mola: 0 }); } motor.bas(); }
function bitir(skor, ozet, ekst) {
  if (durum !== "oyun") return; durum = "son"; muzikDur(); const o = aktif, once = topYil(), eski = K.en[o.id] || 0; skor = Math.round(skor); let yl = 0, rekor = false; const iki = ekst && ekst.iki;
  if (!iki) { yl = o.esik.filter((q) => skor >= q).length; rekor = skor > eski && skor > 0; if (rekor) K.en[o.id] = skor; K.yil[o.id] = Math.max(K.yil[o.id] || 0, yl); kaydet(); }
  const acilan = KRK.filter((q) => q[2] > once && q[2] <= topYil())[0], hed = o.esik.find((q) => skor < q), oneri = OYUN.filter((q) => q !== o).sort((a, b) => (K.oyn[a.id] || 0) - (K.oyn[b.id] || 0) || Math.random() - 0.5).slice(0, 3);
  perde.className = "perde orta son"; perde.innerHTML = `<div class="kutu" role="dialog" aria-label="Sonuç">${iki ? `<h2>${ekst.baslik}</h2><p class="puan">${ekst.alt}</p>` : `<div class="yil-buyuk">${[1, 2, 3].map((i) => ik("yildiz", i <= yl ? "dolu y" + i : "")).join("")}</div><p class="puan" id="puan">0</p><p class="alt2">${rekor && eski ? "<mark>Yeni rekor!</mark> " : ""}${ozet}${rekor ? "" : `. Rekorun ${sayi(eski)}`}</p>${hed ? `<p class="hedef">${yl + 1}. yıldız için ${sayi(hed)} puan</p>` : ""}`}${acilan ? `<div class="acilan"><img src="resim/k-${acilan[0]}.webp" alt="" width="220" height="260"><span><b>${acilan[1]} kadroya katıldı!</b><button type="button" class="mini" id="sec">Onunla oyna</button></span></div>` : ""}<button class="dug buyuk" id="tekrar" type="button">${ik("tekrar")}Tekrar oyna</button><div class="oneri"><small>Bir de bunları dene</small><div>${oneri.map((q) => `<a href="#${q.id}" data-gec><img src="resim/${q.id}.jpg" alt="" width="400" height="400"><b>${q.ad}</b></a>`).join("")}</div></div></div>`;
  $("#tekrar").onclick = yeniden; if (acilan) $("#sec").onclick = () => { K.kr = acilan[0]; kaydet(); yeniden(); }; $("#tekrar").focus({ preventScroll: true });
  if (!iki) { for (let i = 1; i <= yl; i++) setTimeout(() => { ses(520 * Math.pow(1.26, i), 0.4, "triangle", 0.18); titre(20); }, 250 + i * 260); const t0 = performance.now(), p = $("#puan"); (function say(t) { const k = Math.min(1, (t - t0) / 800); if (!p.isConnected) return; p.textContent = sayi(skor * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(say); })(t0); setTimeout(() => { if (p.isConnected) p.textContent = sayi(skor); }, 1000); } if (yl === 3 || iki) E.basari();
}

/* ---- ayrı telefondan iki kişi ---- */
const SIRALI = ["tank", "bilardo", "kutucuk", "dortlu", "hafiza"], RENK = { bilardo: ["Sarı", "Kırmızı"], dortlu: ["Sarı", "Kırmızı"], hafiza: ["Pembe", "Mavi"] }, SENSIN = { Mavi: "mavisin", Kırmızı: "kırmızısın", Sarı: "sarısın", Pembe: "pembesin" }, renkler = (id) => RENK[id] || ["Mavi", "Kırmızı"], ikiler = () => OYUN.filter((o) => o.modlar);
const KOD = `<form class="kodGir"><input name="kod" maxlength="5" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Kodun varsa yaz" aria-label="Oda kodu"><button class="dug" type="submit">Katıl</button></form>`;
let hat = null, mac = null, oda = null; const de = (v) => hat && hat.yolla(v);
$("#uzakBant").innerHTML = `<div><b>Ayrı telefonlardan oynayın</b><p>2 kişilik bir oyun aç, “2 telefon”u seç, linki gönder.</p></div>${KOD}`;
document.addEventListener("submit", (e) => { if (!e.target.matches(".kodGir")) return; e.preventDefault(); const k = e.target.kod.value.trim().toUpperCase(); if (!/^[A-Z]{5}$/.test(k)) { e.target.kod.focus(); return; } odaGir(k); });
function perdeKutu(h, sinif = "orta") { ek.hidden = false; document.documentElement.classList.add("kilit"); $("#ana").inert = true; perde.className = "perde " + sinif; perde.innerHTML = `<div class="kutu">${h}</div>`; }
function odaKapat() { macKapat(); if (hat) hat.kapat(); hat = null; oda = null; $("#uzakNot").hidden = true; }
function macKapat() { if (mac) { mac.kapat(); mac = null; } }
const not = (t, s = "") => { const e = $("#uzakNot"); e.hidden = !t; if (e.textContent !== t) e.textContent = t; e.className = s; };
function hatAc() {
  odaKapat(); oda = { id: aktif ? aktif.id : null, no: 0, es: false, tek: [false, false], S: [0, 0], mno: 0, bekleyen: [], kr: "" };
  const o = oda; hat = new Hat({
    oda(q) { o.no = q.no; o.kod = q.kod; try { sessionStorage.setItem("hoppaOda", JSON.stringify([q.kod, q.anahtar])); } catch (e) {} if (!mac && !o.es) odaEkran(); },
    durum(t, n) { if (!mac && n > 1) { const e = $("#odaNot"); if (e) e.textContent = "Oda sunucusu uyanıyor. İlk seferde bir dakikayı bulabilir."; } },
    hata(n) { macKapat(); hat = null; odaHata({ yok: "Bu oda artık yok. Arkadaşından yeni bir link iste.", dolu: "Bu odada zaten iki kişi var.", kalabalik: "Şu an çok oda açık. Birazdan yeniden dene.", baska: "Oyunu başka bir sekmede açtın, burası kapandı." }[n] || "Odaya girilemedi."); },
    es(v, yeni) {
      o.es = v; if (!v) { if (yeni) { macKapat(); motor && motor.dur(); muzikDur(); o.S = [0, 0]; o.tek = [false, false]; odaEkran("Arkadaşın çıktı. Aynı linkle geri gelebilir."); } return; }
      if (yeni) { macKapat(); muzikDur(); o.tek = [false, false]; if (o.no) { de({ kr: K.kr }); odaEkran(); } else o.kr = null; }
    },
    mesaj(v) { odaMesaj(v); }
  });
}
function odaKur() { sesUyandir(); E.tik(); hatAc(); odaEkran(); hat.kur(); }
function odaGir(kod) { sesUyandir(); E.zip(); let a = null; try { const q = JSON.parse(sessionStorage.getItem("hoppaOda") || "null"); if (q && q[0] === kod) a = q[1]; } catch (e) {} hatAc(); oda.kod = kod; oda.misafir = true; odaEkran(); hat.gir(kod, a); }
const link = () => `${location.origin}${location.pathname}#oda-${oda.kod}`;
function davetEkran(kod) { perdeKutu(`<h2>Arkadaşın seni oyuna çağırıyor</h2><p>İkiniz kendi telefonunuzdan oynayacaksınız. Oda kodu: <b>${kod}</b></p><button class="dug buyuk" id="katil" type="button">${ik("oyna")}Katıl</button>`); durum = "oda"; new Hat({}).uyandir(); motorAl().catch(() => {}); $("#katil").onclick = () => odaGir(kod); $("#katil").focus({ preventScroll: true }); }
function odaHata(t) { durum = "oda"; perdeKutu(`<h2>Odaya girilemedi</h2><p>${t}</p><button class="dug buyuk" id="odaCik" type="button">Oyunlara dön</button>`); $("#odaCik").onclick = cik; }
function odaEkran(uyari) {
  durum = "oda"; const o = oda, k = o.kod, b = (t) => `<p class="bekliyor" id="odaNot">${t}</p>`, cikB = `<button class="dug ikinci" id="odaCik" type="button">Vazgeç</button>`;
  if (o.es || o.no || o.misafir) perdeKutu(`<h2>${o.es ? "İkiniz de buradasınız" : "Odaya giriliyor"}</h2>${b(o.es ? "Oyun açılıyor…" : uyari || "Arkadaşına bağlanılıyor…")}${cikB}`);
  else if (!k) perdeKutu(`<h2>Oda açılıyor</h2>${b("Bağlanılıyor…")}${cikB}`);
  else { perdeKutu(`<h2>Linki arkadaşına gönder</h2>${uyari ? `<p>${uyari}</p>` : ""}<p class="kod" aria-label="Oda kodu ${k.split("").join(" ")}">${k}</p><button class="dug buyuk" id="paylas" type="button">Linki gönder</button><button class="dug ikinci" id="kopya" type="button">Linki kopyala</button>${b("Arkadaşın bekleniyor. Gelince oyun kendiliğinden başlar.")}${cikB}`); $("#paylas").hidden = !navigator.share; $("#paylas").onclick = () => navigator.share({ title: "Hoppa", text: `Hadi ${aktif ? aktif.ad : "oyun"} oynayalım!`, url: link() }).catch(() => {}); $("#kopya").onclick = async (e) => { const t = e.currentTarget; try { await navigator.clipboard.writeText(link()); t.textContent = "Kopyalandı"; } catch (h) { t.textContent = link(); } E.tik(); }; }
  $("#odaCik").onclick = cik;
}
/* Oda sahibi: iki taraf da hazır ve ekran açıkken maçı başlatır */
function odaBak() { if (!hat || !oda || oda.no || !oda.es || oda.kr === null || document.hidden || mac || oda.acil) return; if (oda.S[0] + oda.S[1] + oda.mno === 0 || oda.yeni) macBaslat(oda.id); }
function macBaslat(id) { const o = oda, k0 = K.kr || (o.kr === "kedi" ? "tavuk" : "kedi"), v = { basla: { id, mno: o.mno + 1, tohum: Math.floor(Math.random() * 4294967296), kr: [k0, o.kr === k0 ? "" : o.kr || ""], S: o.S } }; o.yeni = false; de(v); macAc(v.basla); }
async function macAc(b) {
  const o = oda, no = ++anahtar; macKapat(); o.mno = b.mno; o.id = b.id; o.S = b.S; o.tek = [false, false]; o.bekleyen = []; o.acil = true; o.mola = false; aktif = bul(b.id); mod = "uzak"; document.title = aktif.ad + " · Hoppa"; ek.style.setProperty("--r", aktif.renk); if (location.hash !== "#" + b.id) history.replaceState(null, "", "#" + b.id);
  try { const [m, kod] = await Promise.all([motorAl(), import(`./oyunlar/${b.id}.js`), document.fonts.load('800 40px "Baloo 2 Variable"', "ŞĞİ").catch(() => {})]); if (oda !== o || o.mno !== b.mno || no !== anahtar) return; ek.hidden = false; m.boyut(); hudSifir(); const R = renkler(b.id);
    const u = { ...ui, karsi: (a, x, c, y) => ui.karsi(o.no ? a : "Sen", x, o.no ? "Sen" : c, y), bitti: (s, z, e) => macBitti(e, R) }; o.notT = 5;
    mac = new Mac(m, hat, b.id, kod.default, u, { mod: "iki", karakter: b.kr[0], karakter2: b.kr[1], ben: o.no }, b.tohum, b.mno, { bekle(t) { o.bekT = t; if (t > 60 && durum === "oyun") { macKapat(); motor.dur(); muzikDur(); odaEkran("Arkadaşının bağlantısı koptu."); } }, kaydi() { if (o.no) return; console.warn("eşleşme kaydı"); setTimeout(() => { if (oda === o && mac) { ui.mesaj("Baştan!"); macBaslat(o.id); } }, 0); } });
    o.acil = false; for (const v of o.bekleyen) mac.gelen(v); o.bekleyen = []; basla(); m.bas(); if (document.hidden) durakla();
  } catch (e) { console.error(e); o.acil = false; if (oda === o) { odaKapat(); odaHata("Oyun açılamadı. Bağlantını kontrol edip yeniden dene."); } }
}
setInterval(() => { if (!mac || !oda || durum !== "oyun") { if (oda && durum !== "oyun") not(""); return; } const o = oda, y = motor.oyun; o.notT -= 0.2; if (o.mola) return not("Arkadaşın mola verdi", "uyari"); if (o.bekT > 0.8 || !o.es) return not(o.es ? "Arkadaşın bekleniyor…" : "Bağlantı koptu, bekleniyor…", "uyari"); if (o.notT > 0) return not("Sen " + SENSIN[renkler(o.id)[o.no]], "sen"); if (y && y.sirasi) { const b = y.sirasi() === o.no; return not(b ? "Sıra sende" : "Sıra arkadaşında", b ? "sen" : ""); } not(""); }, 200);
function macBitti(e, R) {
  if (!mac || durum !== "oyun") return; mac.bitir(); durum = "son"; muzikDur(); not(""); const o = oda, k = R.findIndex((r) => e.baslik.startsWith(r)), ben = o.no; if (k >= 0) o.S = o.S.map((s, i) => s + (i === k ? 1 : 0)); const hed = ikiler().filter((q) => q.id !== o.id);
  setTimeout(() => { if (oda !== o || durum !== "son") return; macKapat(); perde.className = "perde orta son"; perde.innerHTML = `<div class="kutu" role="dialog" aria-label="Sonuç"><h2>${k < 0 ? "Berabere!" : k === ben ? "Kazandın!" : "Arkadaşın kazandı"}</h2><p class="puan">${e.alt.includes("–") && ben ? e.alt.split("–").map((q) => q.trim()).reverse().join(" – ") : e.alt}</p><p class="alt2">Aranızda: sen ${o.S[ben]}, arkadaşın ${o.S[1 - ben]}</p><button class="dug buyuk" id="rovans" type="button">${ik("tekrar")}Rövanş</button><div class="oneri hep"><small>Birlikte başka oyuna geçin</small><div class="ikiSec">${hed.map((q) => `<button type="button" data-uzak="${q.id}"><img src="resim/${q.id}.jpg" alt="" width="400" height="400">${q.ad}</button>`).join("")}</div></div></div>`; if (o.tek[1 - ben]) $("#rovans").textContent = "Arkadaşın rövanş istiyor"; if (k === ben) E.basari(); else if (k >= 0) E.uzgun();
    $("#rovans").onclick = () => { o.tek[ben] = true; de({ tekrar: 1 }); const r = $("#rovans"); r.textContent = "Arkadaşın bekleniyor…"; r.disabled = true; E.tik(); ikisi(); }; perde.querySelectorAll("[data-uzak]").forEach((b) => (b.onclick = () => { E.zip(); if (o.no) de({ sec: b.dataset.uzak }); else macBaslat(b.dataset.uzak); })); ikisi(); }, 0);
}
function ikisi() { if (oda && !oda.no && oda.tek[0] && oda.tek[1] && !mac && !oda.acil) macBaslat(oda.id); }
function odaMesaj(v) {
  const o = oda; if (!o) return; if (v.g !== undefined || v.h !== undefined) { if (v.m !== o.mno) return; return mac ? mac.gelen(v) : void o.bekleyen.push(v); }
  if (v.kr !== undefined && !o.no) { o.kr = KRK.some((q) => q[0] === v.kr) ? v.kr : ""; o.yeni = true; odaEkran(); odaBak(); }
  else if (v.basla && o.no && bul(v.basla.id) && bul(v.basla.id).modlar) macAc(v.basla);
  else if (v.mola !== undefined) o.mola = !!v.mola;
  else if (v.tekrar) { o.tek[1 - o.no] = true; const r = $("#rovans"); if (r && !o.tek[o.no]) r.textContent = "Arkadaşın rövanş istiyor"; ikisi(); }
  else if (v.sec && !o.no && durum === "son" && bul(v.sec) && bul(v.sec).modlar) macBaslat(v.sec);
}
function kapat() { odaKapat(); anahtar++; durum = "yok"; aktif = null; muzik(null); if (motor) { motor.oynuyor = false; motor.bosalt(); } ek.hidden = true; document.documentElement.classList.remove("kilit"); $("#ana").inert = false; document.title = "Hoppa oyunları"; anaCiz(); }
function cik() { if (location.hash) { if (gelindi) history.back(); else location.hash = ""; } else kapat(); }
$("#geri").onclick = () => { if (durum === "oyun") durakla(); else cik(); }; $("#mola").onclick = () => (durum === "oyun" ? durakla() : surdur());
document.addEventListener("visibilitychange", () => { if (document.hidden) { durakla(); muzikDur(); } else if (hat) { hat.uyan(); odaBak(); } }); window.addEventListener("keydown", (e) => { if (e.code === "Escape" || e.code === "KeyP") { if (durum === "oyun") durakla(); else if (durum === "mola") surdur(); } });
let gelindi = false; const yol = () => { const h = location.hash.slice(1), od = h.match(/^oda-([a-z]{5})$/i); if (od && UZAK) { if (aktif) kapat(); davetEkran(od[1].toUpperCase()); } else if (bul(h)) { if (!aktif || aktif.id !== h) { if (aktif && motor) { odaKapat(); motor.dur(); muzik(null); } ac(h); } } else if (aktif || !ek.hidden) kapat(); };
window.addEventListener("hashchange", () => { gelindi = true; yol(); }); $("#rast").onclick = () => { E.tik(); location.hash = OYUN[Math.floor(Math.random() * OYUN.length)].id; };
anaCiz(); yol(); (window.requestIdleCallback || ((f) => setTimeout(f, 1200)))(() => { import("./motor.js").catch(() => {}); import("./kit.js").catch(() => {}); });
if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol) && window.top === window) navigator.serviceWorker.register("sw.js").catch(() => {});
if (/[?&]test/.test(location.search) || window.__HOPPA_TEST) window.__m = window.__h = { get m() { return motor; }, get durum() { return durum; }, basla: () => basla(), motorAl, bitir, get mac() { return mac; }, get hat() { return hat; } };
