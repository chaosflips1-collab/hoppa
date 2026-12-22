/* Bütün oyunları başsız tarayıcıda oynatır: node araclar/dene.cjs [oyun...] ; ekranlar CIKTI klasörüne */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
const KOK = path.join(__dirname, ".."), CIKTI = process.env.CIKTI || path.join(KOK, "deneme"); fs.mkdirSync(CIKTI, { recursive: true });
const BOT = require("./bot.cjs"), srv = require("./sunucu.cjs");
(async () => {
  await new Promise((r) => srv.listen(0, r)); const U = `http://localhost:${srv.address().port}/`; const b = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const ist = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(BOT); let hata = 0;
  for (const id of ist) {
    const p = await b.newPage({ viewport: { width: 390, height: 780 }, hasTouch: true }); const err = []; p.on("pageerror", (e) => err.push(e.stack.split("\n").slice(0, 3).join(" | "))); p.on("console", (m) => { if (m.type() === "error" && !/404/.test(m.text())) err.push(m.text().slice(0, 300)); });
    try {
      await p.goto(U + "?test#" + id); await p.waitForFunction(() => window.__h && window.__h.durum !== "yukle" && window.__h.durum !== "yok", null, { timeout: 60000 });
      await p.evaluate(() => { const m = __h.m; m.ilerle(1.4); }); await p.screenshot({ path: `${CIKTI}/${id}-1.jpg`, type: "jpeg", quality: 82 });
      await p.evaluate((f) => { window.__bot = eval(f); __h.basla(); }, "(" + BOT[id].toString() + ")"); const kes = (process.env.SURE || "7,14,240").split(",").map(Number); let t = 0; const R = [];
      for (let i = 0; i < kes.length; i++) { const r = await p.evaluate(({ a, b }) => { const m = __h.m; let t = a; for (; t < b; t += 1 / 60) { if (__h.durum !== "oyun") break; __bot(m.oyun); m.adim(1 / 60); } m.ciz(); const i = m.r.info; return { t: +t.toFixed(1), durum: __h.durum, skor: document.querySelector("#skor").textContent, cagri: i.render.calls, ucgen: i.render.triangles, geo: i.memory.geometries }; }, { a: t, b: kes[i] }); t = kes[i]; R.push(`${r.t}sn ${r.durum} skor=${r.skor} çizim=${r.cagri} üçgen=${r.ucgen} geo=${r.geo}`); await p.waitForTimeout(r.durum === "son" ? 1300 : 60); await p.screenshot({ path: `${CIKTI}/${id}-${i + 2}.jpg`, type: "jpeg", quality: 82 }); }
      console.log(id.padEnd(9), R.join("  ||  "));
    } catch (e) { err.push(e.message.slice(0, 400)); }
    if (err.length) { hata++; console.log("  HATA", id, [...new Set(err)].slice(0, 4).join("\n    ")); } await p.close();
  }
  await b.close(); srv.close(); process.exit(hata ? 1 : 0);
})();
