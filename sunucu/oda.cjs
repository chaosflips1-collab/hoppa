/* Hoppa oda sunucusu: iki telefonu bir kodla buluşturur, mesajlarını birbirine iletir. Hiçbir şey kaydetmez. */
const http = require("http"), { WebSocketServer } = require("ws"), { randomInt, randomBytes } = require("crypto");
const HARF = "ABCDEFGHJKLMNPRSTUVYZ", ENCOK = 1000, BOS = 20 * 60e3, HIZ = 250;
const KAYNAK = (process.env.KAYNAK || "https://hoppa-cc34.onrender.com").split(","), odalar = new Map();
const izinli = (o) => !o || KAYNAK.includes(o) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o);
const yeniKod = () => { let k; do k = Array.from({ length: 5 }, () => HARF[randomInt(HARF.length)]).join(""); while (odalar.has(k)); return k; };
const de = (w, o) => { if (w && w.readyState === 1) w.send(JSON.stringify(o)); };

const srv = http.createServer((q, r) => { r.writeHead(200, { "content-type": "text/plain; charset=utf-8", "access-control-allow-origin": "*", "cache-control": "no-store" }); r.end("hoppa oda"); });
const wss = new WebSocketServer({ server: srv, maxPayload: 32768, verifyClient: (i) => izinli(i.origin) });
function otur(w, kod, no) {
  const o = odalar.get(kod), eski = o.w[no]; if (eski && eski !== w) { eski.oda = null; eski.close(4000, "baska"); }
  o.w[no] = w; o.an = Date.now(); w.oda = o; w.no = no; de(w, { t: "oda", kod, no, anahtar: o.a[no] }); const d = o.w[1 - no]; if (d) { de(w, { t: "var", v: 1 }); de(d, { t: "var", v: 1 }); }
}
wss.on("connection", (w) => {
  w.diri = true; w.say = 0; w.on("pong", () => (w.diri = true)); w.on("error", () => {});
  w.on("message", (d, ikili) => {
    if (ikili || ++w.say > HIZ * 5) return w.close(4001, "hiz"); const y = d.toString();
    if (w.oda) { w.oda.an = Date.now(); const k = w.oda.w[1 - w.no]; if (k && k.readyState === 1) k.send(y); return; }
    let q; try { q = JSON.parse(y); } catch { return; } if (!q || typeof q !== "object") return;
    if (q.t === "kur") { if (odalar.size >= ENCOK) return de(w, { t: "hata", n: "kalabalik" }); const kod = yeniKod(); odalar.set(kod, { kod, a: [randomBytes(9).toString("base64url"), null], w: [null, null], an: Date.now() }); otur(w, kod, 0); }
    else if (q.t === "gir") {
      const kod = String(q.kod || "").toUpperCase().slice(0, 5), o = odalar.get(kod); if (!o) return de(w, { t: "hata", n: "yok" });
      const i = q.anahtar ? o.a.indexOf(q.anahtar) : -1; if (i >= 0) return otur(w, kod, i); if (o.a[1]) return de(w, { t: "hata", n: "dolu" }); o.a[1] = randomBytes(9).toString("base64url"); otur(w, kod, 1);
    }
  });
  /* Bilerek çıkan yerini boşaltır; kopan aynı anahtarla geri döner */
  w.on("close", (kod) => { const o = w.oda; if (!o || o.w[w.no] !== w) return; o.w[w.no] = null; o.an = Date.now(); de(o.w[1 - w.no], { t: "var", v: 0, son: kod === 4100 }); if (kod === 4100) { if (w.no === 1) o.a[1] = null; else if (!o.w[1]) odalar.delete(o.kod); } });
});
setInterval(() => { for (const w of wss.clients) w.say = 0; }, 5000).unref();
setInterval(() => { for (const w of wss.clients) { if (!w.diri) { w.terminate(); continue; } w.diri = false; w.ping(); } const t = Date.now(); for (const [k, o] of odalar) if (!o.w[0] && !o.w[1] && t - o.an > BOS) odalar.delete(k); }, 20000).unref();
module.exports = { srv, odalar };
if (require.main === module) srv.listen(process.env.PORT || 8090, "0.0.0.0", () => console.log("oda sunucusu hazır"));
