/* Zemin desenleri: beyaz üstüne çizilir, zeminin kendi rengiyle çarpılır. Hepsi kenarından kusursuz tekrar eder.
   Kendi zarını kullanır: iki telefonda aynı oyun aynı kalır */
import { dokuYap } from "./kit.js";

const B = 512, zar = (t) => () => { t = (t + 0x6d2b79f5) | 0; let x = Math.imul(t ^ (t >>> 15), 1 | t); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
/* Kenardan taşan parça öteki kenarda da çizilsin */
const sar = (x, y, r, f) => { for (const a of [-B, 0, B]) for (const b of [-B, 0, B]) if (x + a > -r && x + a < B + r && y + b > -r && y + b < B + r) f(x + a, y + b); };
const yap = (kare, ciz) => (boy) => dokuYap(B, B, (c) => { c.fillStyle = "#fff"; c.fillRect(0, 0, B, B); ciz(c, zar(7)); }, boy / kare, boy / kare);
const benek = (c, r, n, buyuk, renk) => { for (let i = 0; i < n; i++) { const q = buyuk * (0.5 + r()); sar(r() * B, r() * B, q, (x, y) => { const g = c.createRadialGradient(x, y, 0, x, y, q); g.addColorStop(0, renk); g.addColorStop(1, renk.replace(/[\d.]+\)$/, "0)")); c.fillStyle = g; c.fillRect(x - q, y - q, q * 2, q * 2); }); } };

export const DESEN = {
  yok: null,
  cim: yap(9, (c, r) => {
    benek(c, r, 10, 120, "rgba(20,80,10,0.09)"); benek(c, r, 12, 70, "rgba(255,255,170,0.5)"); c.lineCap = "round";
    for (let i = 0; i < 210; i++) { const k = 5 + r() * 7, e = (r() - 0.5) * 5; c.strokeStyle = r() < 0.6 ? "rgba(15,70,15,0.24)" : "rgba(255,255,190,0.75)"; c.lineWidth = 2.4; sar(r() * B, r() * B, 14, (x, y) => { c.beginPath(); for (const s of [-1, 0, 1]) { c.moveTo(x, y); c.lineTo(x + s * 4 + e * 0.4, y - k * (s ? 0.75 : 1)); } c.stroke(); }); }
    for (let i = 0; i < 9; i++) { const s = r() < 0.5 ? "#fff" : "#ffd9ec"; sar(r() * B, r() * B, 12, (x, y) => { c.fillStyle = "rgba(20,60,10,0.18)"; c.beginPath(); c.arc(x + 2, y + 3, 7, 0, 7); c.fill(); c.fillStyle = s; for (let a = 0; a < 5; a++) { c.beginPath(); c.arc(x + Math.cos(a * 1.257) * 4.4, y + Math.sin(a * 1.257) * 4.4, 3.5, 0, 7); c.fill(); } c.fillStyle = "#ffbf2e"; c.beginPath(); c.arc(x, y, 3, 0, 7); c.fill(); }); }
  }),
  ahsap: yap(7.5, (c, r) => {
    for (let i = 0; i < 4; i++) { const y0 = i * 128, t = r(); c.fillStyle = `rgba(90,40,10,${0.03 + t * 0.11})`; c.fillRect(0, y0, B, 128); c.lineWidth = 2; for (let k = 0; k < 9; k++) { const y = y0 + 8 + k * 14, a = 2 + r() * 5, f = r() * 6; c.strokeStyle = `rgba(90,40,10,${0.07 + r() * 0.09})`; c.beginPath(); for (let x = 0; x <= B; x += 16) c.lineTo(x, y + Math.sin(x / B * 6.2832 * (1 + (k % 2)) + f) * a); c.stroke(); } const bx = r() * 400 + 50; c.strokeStyle = "rgba(90,40,10,0.2)"; for (const q of [5, 10, 16]) { c.beginPath(); c.ellipse(bx, y0 + 64, q * 1.9, q * 0.8, 0, 0, 7); c.stroke(); } c.fillStyle = "rgba(60,20,5,0.32)"; c.fillRect(0, y0, B, 4); c.fillStyle = "rgba(255,255,255,0.45)"; c.fillRect(0, y0 + 4, B, 3); c.fillStyle = "rgba(60,20,5,0.3)"; c.fillRect(((i * 0.37 + 0.2) % 1) * B, y0, 4, 128); }
  }),
  pote: yap(4.4, (c) => {
    c.fillStyle = "rgba(255,255,255,0)"; const k = B / 4; for (let i = 0; i < 4; i += 2) { c.fillStyle = "rgba(90,20,40,0.13)"; c.fillRect(i * k, 0, k, B); c.fillRect(0, i * k, B, k); } c.strokeStyle = "rgba(255,255,255,0.28)"; c.lineWidth = 2; for (let i = 0; i < B; i += 8) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, B); c.moveTo(0, i); c.lineTo(B, i); c.stroke(); }
  }),
  kilim: yap(6, (c) => {
    const e = (x, y, w, h, r) => { c.fillStyle = r; c.beginPath(); c.moveTo(x, y - h); c.lineTo(x + w, y); c.lineTo(x, y + h); c.lineTo(x - w, y); c.fill(); }, k = "rgba(60,10,60,0.16)", a = "rgba(255,255,255,0.55)";
    for (const [x, y] of [[0, 0], [B, 0], [0, B], [B, B], [B / 2, B / 2]]) { e(x, y, 150, 150, k); e(x, y, 112, 112, a); e(x, y, 78, 78, k); e(x, y, 34, 34, a); } for (const [x, y] of [[B / 2, 0], [0, B / 2], [B, B / 2], [B / 2, B]]) { e(x, y, 46, 46, k); e(x, y, 22, 22, a); }
  }),
  nokta: yap(4.6, (c) => { for (const [x, y] of [[128, 128], [384, 128], [256, 384], [0, 384], [512, 384]]) { c.fillStyle = "rgba(60,10,60,0.17)"; c.beginPath(); c.arc(x, y, 46, 0, 7); c.fill(); c.fillStyle = "rgba(255,255,255,0.5)"; c.beginPath(); c.arc(x - 4, y - 5, 40, 0, 7); c.fill(); } }),
  asfalt: yap(4, (c, r) => { for (let i = 0; i < 1500; i++) { const q = 1.5 + r() * 2.5; c.fillStyle = i % 3 ? "rgba(10,10,40,0.16)" : "rgba(255,255,255,0.55)"; c.fillRect(r() * B, r() * B, q, q); } benek(c, r, 6, 90, "rgba(10,10,40,0.08)"); }),
  su: yap(8, (c, r) => { c.lineCap = "round"; benek(c, r, 9, 110, "rgba(0,40,110,0.13)"); for (let i = 0; i < 26; i++) { const g = 26 + r() * 44, k = 0.5 + r() * 0.5; sar(r() * B, r() * B, g + 8, (x, y) => { c.strokeStyle = `rgba(0,50,130,${0.16 * k})`; c.lineWidth = 6; c.beginPath(); c.moveTo(x - g, y + 5); c.quadraticCurveTo(x - g / 2, y - 9, x, y + 5); c.quadraticCurveTo(x + g / 2, y + 19, x + g, y + 5); c.stroke(); }); } }),
  defter: yap(3.3, (c) => { c.lineWidth = 3; c.strokeStyle = "rgba(20,60,120,0.16)"; for (let i = 32; i < B; i += 64) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, B); c.moveTo(0, i); c.lineTo(B, i); c.stroke(); } }),
  hali: yap(5, (c, r) => { for (let i = 0; i < 2600; i++) { c.fillStyle = i % 2 ? "rgba(255,255,255,0.22)" : "rgba(30,0,40,0.1)"; c.fillRect(r() * B, r() * B, 3, 3); } })
};
