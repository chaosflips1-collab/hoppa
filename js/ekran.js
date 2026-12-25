/* Ekran yönü. Aynı cihazda çok kişilik oyunda tam ekrana geçer ve oyunu cihazın kendisine sabitler:
   tablet ortada dururken sistem ekranı döndürse de saha yerinden oynamaz.
   "dik": karşılıklı oyun, uzun kenar iki oyuncunun arasına gelir. "yatay": yan yana oynanan geniş saha. "dur": yalnız tam ekran ve kilit */
const dokunmatik = () => matchMedia("(pointer: coarse)").matches, aci = () => (screen.orientation ? screen.orientation.angle : window.orientation || 0), yatik = () => innerWidth > innerHeight;
let kip = null, taban = 0, ek = null, haber = null, tam = false, don = 0;
export const ekran = { get don() { return don; } };
export function ekranKur(e, f) { ek = e; haber = f; addEventListener("resize", koy); if (screen.orientation && screen.orientation.addEventListener) screen.orientation.addEventListener("change", koy); }
function koy() {
  const o = don; don = !kip || kip === "dur" ? 0 : kip === "yatay" ? (yatik() ? 0 : 90) : (((taban - aci()) % 360) + 360) % 360;
  /* Kilitlenince açı değeri değişip ekran yerinde kalabilir: ekranın biçimi açıdan önce gelir */
  if (kip === "dik" && (don % 180 !== 0) !== yatik()) don = (o % 180 !== 0) === yatik() ? o : (don + 90) % 360;
  const s = ek.style;
  if (!don) { if (o) s.inset = s.width = s.height = s.transform = ""; } else { const yan = don % 180 !== 0, W = innerWidth, H = innerHeight, w = yan ? H : W, h = yan ? W : H; s.inset = "auto"; s.left = (W - w) / 2 + "px"; s.top = (H - h) / 2 + "px"; s.width = w + "px"; s.height = h + "px"; s.transform = `rotate(${don}deg)`; }
  ek.classList.toggle("donuk", !!don); if (o !== don || don) haber && haber();
}
export function ekranTut(k, tamEkran = true) {
  if (!dokunmatik()) return; if (kip !== k) { kip = k; taban = (yatik() ? 90 : 0) + aci(); } koy();
  if (!tamEkran || !/Android/.test(navigator.userAgent) || window.HoppaApp || !ek.requestFullscreen) return;
  const kilit = () => { const s = screen.orientation; if (s && s.lock) s.lock(kip === "yatay" ? "landscape" : s.type).catch(() => {}); };
  if (document.fullscreenElement) return kilit(); document.documentElement.requestFullscreen({ navigationUI: "hide" }).then(() => { tam = true; if (!kip) return ekranBirak(); kilit(); }).catch(() => {});
}
export function ekranBirak() { if (kip) { kip = null; koy(); } if (tam) { tam = false; if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); } }
