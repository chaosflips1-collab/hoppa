/* Hoppa oda sunucusu: iki, üç ya da dört telefonu bir kodla buluşturur, mesajlarını birbirine iletir. Hiçbir şey kaydetmez. */
const http = require("http"), { WebSocketServer } = require("ws"), { randomInt, randomBytes } = require("crypto");
const HARF = "ABCDEFGHJKLMNPRSTUVYZ", ENCOK = 1000, BOS = 20 * 60e3, HIZ = 250;
const KAYNAK = (process.env.KAYNAK || "https://hoppa-cc34.onrender.com").split(","), odalar = new Map();
const izinli = (o) => !o || KAYNAK.includes(o) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o);
const yeniKod = () => { let k; do k = Array.from({ length: 5 }, () => HARF[randomInt(HARF.length)]).join(""); while (odalar.has(k)); return k; };
const de = (w, o) => { if (w && w.readyState === 1) w.send(JSON.stringify(o)); };

const srv = http.createServer((q, r) => { r.writeHead(200, { "content-type": "text/plain; charset=utf-8", "access-control-allow-origin": "*", "cache-control": "no-store" }); r.end("hoppa oda"); });
const wss = new WebSocketServer({ server: srv, maxPayload: 32768, verifyClient: (i) => izinli(i.origin) });
const herkes = (o, f) => o.w.forEach((w, i) => { if (w) f(w, i); });
function otur(w, kod, no) {
  const o = odalar.get(kod), eski = o.w[no]; if (eski && eski !== w) { eski.oda = null; eski.close(4000, "baska"); }
  o.w[no] = w; o.an = Date.now(); w.oda = o; w.no = no; de(w, { t: "oda", kod, no, anahtar: o.a[no] }); herkes(o, (d, i) => { if (i === no) return; de(w, { t: "var", no: i, v: 1 }); de(d, { t: "var", no, v: 1 }); });
}
const yeniAnahtar = () => randomBytes(9).toString("base64url"), kisi = (v) => Math.max(2, Math.min(4, v | 0));
wss.on("connection", (w) => {
  w.diri = true; w.say = 0; w.on("pong", () => (w.diri = true)); w.on("error", () => {});
  w.on("message", (d, ikili) => {
    if (ikili || ++w.say > HIZ * 5) return w.close(4001, "hiz"); const y = d.toString();
    /* Odadakiler: ilk karakter kime gideceği, karşıya ilk karakter kimden geldiği olarak ulaşır */
    if (w.oda && y[0] !== "{") { w.oda.an = Date.now(); const k = w.oda.w[y.charCodeAt(0) - 48]; if (k && k !== w && k.readyState === 1) k.send(w.no + y.slice(1)); return; }
    let q; try { q = JSON.parse(y); } catch { return; } if (!q || typeof q !== "object") return;
    if (w.oda) { if (q.t === "en" && w.no === 0) w.oda.en = kisi(q.v); return; }
    if (q.t === "kur") { if (odalar.size >= ENCOK) return de(w, { t: "hata", n: "kalabalik" }); const kod = yeniKod(); odalar.set(kod, { kod, en: kisi(q.en), a: [yeniAnahtar(), null, null, null], w: [null, null, null, null], an: Date.now() }); otur(w, kod, 0); }
    else if (q.t === "gir") {
      const kod = String(q.kod || "").toUpperCase().slice(0, 5), o = odalar.get(kod); if (!o) return de(w, { t: "hata", n: "yok" });
      let i = q.anahtar ? o.a.indexOf(q.anahtar) : -1; if (i >= 0) return otur(w, kod, i);
      /* Önce hiç alınmamış yer, yoksa bağlantısı kopmuş birinin yeri */
      for (let k = 1; k < o.en && i < 0; k++) if (!o.a[k]) i = k; for (let k = 1; k < o.en && i < 0; k++) if (!o.w[k]) i = k; if (i < 0) return de(w, { t: "hata", n: "dolu" });
      if (o.a[i]) herkes(o, (d) => de(d, { t: "var", no: i, v: 0, son: true })); o.a[i] = yeniAnahtar(); otur(w, kod, i);
    }
  });
  /* Bilerek çıkan yerini boşaltır; kopan aynı anahtarla geri döner */
  w.on("close", (kod) => { const o = w.oda; if (!o || o.w[w.no] !== w) return; o.w[w.no] = null; o.an = Date.now(); herkes(o, (d) => de(d, { t: "var", no: w.no, v: 0, son: kod === 4100 })); if (kod === 4100) { if (w.no) o.a[w.no] = null; if (!o.w.some(Boolean)) odalar.delete(o.kod); } });
});
setInterval(() => { for (const w of wss.clients) w.say = 0; }, 5000).unref();
setInterval(() => { for (const w of wss.clients) { if (!w.diri) { w.terminate(); continue; } w.diri = false; w.ping(); } const t = Date.now(); for (const [k, o] of odalar) if (!o.w.some(Boolean) && t - o.an > BOS) odalar.delete(k); }, 20000).unref();
module.exports = { srv, odalar };
if (require.main === module) srv.listen(process.env.PORT || 8090, "0.0.0.0", () => console.log("oda sunucusu hazır"));
