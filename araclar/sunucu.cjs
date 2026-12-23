/* Küçük durağan sunucu: node araclar/sunucu.cjs [kapı] */
const http = require("http"), fs = require("fs"), path = require("path"), KOK = path.join(__dirname, "..");
const TIP = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".jpg": "image/jpeg", ".webp": "image/webp", ".png": "image/png", ".woff2": "font/woff2", ".webmanifest": "application/json" };
/* Kökte olmayan dosya site/ içinde aranır; canlı sitede ikisi birleşir */
const ver = (q, r, yan = "") => { const p = path.join(KOK, yan, decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html")); fs.readFile(p, (e, d) => { if (e && !yan) return ver(q, r, "site"); if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { "content-type": TIP[path.extname(p)] || "application/octet-stream" }); r.end(d); }); };
const srv = http.createServer((q, r) => ver(q, r));
module.exports = srv;
if (require.main === module) { const k = +process.argv[2] || 8080; srv.listen(k, () => console.log(`Hoppa: http://localhost:${k}`)); }
