/* Google Play görselleri: node araclar/magaza.cjs [1/2] ; magaza/ klasörüne telefon ekranları (1080×1920) ve tanıtım görseli (1024×500) */
const { chromium } = require("playwright"), path = require("path"), KOK = path.join(__dirname, ".."), C = path.join(KOK, "magaza");
const BOT = require("./bot.cjs"), srv = require("./sunucu.cjs");
const L = [["ana", "80 oyun tek yerde", "#ff5a4f"], ["dilim", "Savur, dilimle", "#7a3ff0", 5], ["sahil", "Trafiğe dalma", "#0a7f8f", 14], ["dusen", "Diz, doldur, sil", "#4a3fc0", 24], ["hokey", "Arkadaşınla kapış", "#1f5fe0", 9], ["burger", "Siparişler yetişsin", "#b8481c", 14], ["ludo", "4 kişiye kadar oynayın", "#c05a1c", 16], ["bomba", "Elinde patlamasın", "#c22b7c", 9]];
(async () => {
  await new Promise((r) => srv.listen(0, r)); const U = `http://localhost:${srv.address().port}/`, b = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] }), [i, n] = (process.argv[2] || "1/1").split("/").map(Number);
  const cer = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [k, [id, yazi, renk, sn]] of L.entries()) {
    if (k % n !== i - 1) continue; const p = await b.newPage({ viewport: { width: 390, height: 694 }, deviceScaleFactor: 2.4, hasTouch: true, colorScheme: "light" }); let s;
    if (id === "ana") { await p.goto(U + "?test"); await p.waitForSelector(".kart"); await p.waitForTimeout(1500); s = await p.screenshot(); }
    else { await p.goto(U + "?test#" + id); await p.waitForFunction(() => window.__h && __h.durum !== "yukle" && __h.durum !== "yok", null, { timeout: 60000 }); await p.evaluate(({ f, sn }) => { const B = eval(f), m = __h.m; __h.basla(); for (let t = 0; t < sn && __h.durum === "oyun"; t += 1 / 60) { B(m.oyun); m.adim(1 / 60); } m.ciz(); }, { f: "(" + BOT[id].toString() + ")", sn }); await p.waitForTimeout(150); s = await p.screenshot(); }
    await p.close(); await cer.goto(U + "gizlilik.html"); await cer.setContent(`<base href="${U}"><link rel="stylesheet" href="stil.css"><style>body{height:1920px;background:${renk};display:grid;grid-template-rows:300px 1fr;justify-items:center;overflow:hidden}h1{align-self:center;color:#fff;font-size:96px;text-align:center;padding-inline:40px}img{width:940px;border-radius:64px 64px 0 0;border:14px solid #2b1742;border-bottom:0}</style><h1>${yazi}</h1><img src="data:image/png;base64,${s.toString("base64")}">`); await cer.evaluate(() => document.fonts.ready); await cer.waitForTimeout(300);
    await cer.screenshot({ path: `${C}/ekran-${k + 1}-${id}.png` }); console.log(id);
  }
  if (i === 1) { await cer.setViewportSize({ width: 1024, height: 500 }); await cer.goto(U + "gizlilik.html"); await cer.setContent(`<base href="${U}"><link rel="stylesheet" href="stil.css"><style>body{height:500px;background:#ffc928;position:relative;overflow:hidden}h1{position:absolute;left:56px;top:120px;font-size:150px;color:#2b1742}p{position:absolute;left:62px;top:290px;font:800 38px/1.15 var(--bas);color:#2b1742}img{position:absolute;right:-20px;bottom:-34px;width:680px;max-width:none}</style><h1>Hoppa</h1><p>79 mini oyun<br>tek uygulamada</p><img src="resim/kadro.webp">`); await cer.evaluate(() => document.fonts.ready); await cer.waitForTimeout(400); await cer.screenshot({ path: C + "/tanitim-1024x500.png" }); }
  await b.close(); process.exit();
})();
