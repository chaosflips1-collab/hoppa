/* Oyunların paylaştığı küçük yardımcılar: zemin, süs, kahraman, etiket */
import { T } from "./motor.js";
import { M, ag, hayvan, agac, cali, cicek, dokuYap, YAZI } from "./kit.js";

export function zemin(s, renk, y = 0, boy = 90) { const m = ag(new T.PlaneGeometry(boy, boy), M(renk, { roughness: 0.95 }), 0, y, 0); m.rotation.x = -Math.PI / 2; m.castShadow = false; s.add(m); return m; }
/* [x, y, z, tür, ölçek]; tür 0-2 ağaç, 3 çalı, 4 pembe çiçek, 5 beyaz çiçek */
export function susle(s, l) { for (const [x, y, z, k, b = 1] of l) { const o = k < 3 ? agac(k) : k === 3 ? cali() : cicek(k === 4 ? 0xff6b8b : 0xffffff); o.position.set(x, y, z); o.scale.multiplyScalar(b); s.add(o); } }
export function kahraman(s, secim, tur, x = 0, y = 0, z = 0, b = 1, ry = 0) { const h = hayvan(secim.karakter || tur); h.g.position.set(x, y, z); h.g.scale.setScalar(b); h.g.rotation.y = ry; s.add(h.g); return h; }
const et = new Map();
/* Üstünde yazı olan saydam plaka malzemesi */
export function etiket(metin, renk = "#fff", px = 150, zemin = null) {
  const k = metin + renk + px + zemin; if (et.has(k)) return et.get(k);
  const m = M(0xffffff, { transparent: !zemin, roughness: 0.6, map: dokuYap(256, 256, (x) => { if (zemin) { x.fillStyle = zemin; x.fillRect(0, 0, 256, 256); } x.fillStyle = renk; x.font = YAZI(px); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(metin, 128, 128 + px * 0.08); }) }); if (!zemin) m.depthWrite = false; et.set(k, m); return m;
}
export function levha(metin, b = 1, renk, px, zemin) { const m = ag(new T.PlaneGeometry(b, b), etiket(metin, renk, px, zemin), 0, 0, 0, false); return m; }
/* Dünyadaki nokta ekranda kaç pikselde: p girdisine uzaklık */
const v = new T.Vector3();
export function uzak(m, p, x, y, z) { v.set(x, y, z).project(m.cam); return Math.hypot((v.x - p.x) * m.W, (v.y - p.y) * m.H) / 2; }
export const karistir = (l) => { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
