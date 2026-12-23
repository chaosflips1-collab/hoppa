/* Oda: iki, üç ya da dört telefonu kodla bağlar, dokunuşları sırayla taşır, oyunu her yanda aynı adımla yürütür */
import { esitle, ozet } from "./esit.js";

/* Oda sunucusu yayına girince true olur; o zamana dek ayrı telefon seçeneği yalnız yerelde görünür */
const YAYINDA = false;
export const SUNUCU = window.__ODA || (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? "ws://localhost:8090" : "wss://hoppa-oda.onrender.com");
export const UZAK = YAYINDA || !!window.__ODA || SUNUCU.startsWith("ws://localhost");
const DOGRUDAN = [{ urls: "stun:stun.l.google.com:19302" }], rasgele = () => Math.random().toString(36).slice(2, 10);

/* ---- bağ: karşıdaki tek bir telefona giden, kopsa da kaldığı yerden süren, sırası bozulmayan yol ---- */
class Bag {
  constructor(hat, no) { this.hat = hat; this.no = no; this.es = null; this.esVar = false; this.git = []; this.sayac = 0; this.sonra = new Map(); this.bek = 0; this.pc = this.dc = null; this.gec = [80]; }
  _ham(o) { this.hat._ham(this.no + JSON.stringify(o)); }
  selam(c) { this._ham({ k: "s", s: this.hat.ben, es: this.es, n: this.bek, c }); }
  gelen(q, yol) {
    const hat = this.hat, kurar = hat.no < this.no;
    if (q.k === "s") {
      if (q.s !== this.es) { this.es = q.s; this.bek = 0; this.sonra.clear(); if (q.es !== hat.ben) { this.git = []; this.sayac = 0; } this.esVar = true; if (q.c) this.selam(0); if (kurar) this.rtc(); return hat.on.es(this.no, true, true); }
      this.esVar = true; if (q.c) this.selam(0); if (q.es === hat.ben) for (const g of this.git) if (g.n >= q.n) this._ham(g); if (kurar && !this.dc) this.rtc(); return hat.on.es(this.no, true, false);
    }
    if (q.k === "p") { const y = { k: "q", a: q.a }; return yol ? this._dc(y) : this._ham(y); }
    if (q.k === "q") { this.gec.push(performance.now() - q.a); if (this.gec.length > 12) this.gec.shift(); return; }
    if (q.k === "r") return this.rtcGelen(q);
    if (q.k !== "m" || q.s !== this.es) return;
    while (this.git.length && this.git[0].n < q.al) this.git.shift();
    if (q.n < this.bek || this.sonra.has(q.n)) return; this.sonra.set(q.n, q.v); while (this.sonra.has(this.bek)) { const v = this.sonra.get(this.bek); this.sonra.delete(this.bek++); hat.on.mesaj(v, this.no); }
  }
  yolla(v) { const o = { k: "m", s: this.hat.ben, n: this.sayac++, al: this.bek, v }; this.git.push(o); if (this.git.length > 6000) this.git.shift(); this._ham(o); this._dc(o); }
  olc() { const o = { k: "p", a: performance.now() }; if (!this._dc(o)) this._ham(o); }
  /* tek yön gecikme ve oynaması, ms */
  get gecikme() { const l = [...this.gec].sort((a, b) => a - b), o = l[l.length >> 1]; return [o / 2, (l[Math.floor(l.length * 0.85)] - o) / 2]; }
  /* Doğrudan hat: aynı evde ya da uygun ağda sunucuya uğramadan gider; kurulamazsa sunucu yolu zaten açık */
  _dc(o) { if (!this.dc || this.dc.readyState !== "open") return false; try { this.dc.send(JSON.stringify(o)); return true; } catch (e) { return false; } }
  rtcKapat() { if (this.pc) { try { this.pc.close(); } catch (e) {} } this.pc = this.dc = null; }
  _pc() {
    this.rtcKapat(); const P = window.RTCPeerConnection; if (!P) return null; const pc = this.pc = new P({ iceServers: DOGRUDAN }), al = (d) => { d.onopen = () => { if (this.pc === pc) { this.dc = d; this.gec = this.gec.slice(-1); this.olc(); } }; d.onclose = () => { if (this.dc === d) this.dc = null; }; d.onmessage = (e) => { let q; try { q = JSON.parse(e.data); } catch (h) { return; } if (!this.hat.bitti && this.pc === pc) this.gelen(q, 1); }; };
    pc.onicecandidate = (e) => { if (e.candidate && this.pc === pc) this._ham({ k: "r", c: e.candidate }); }; pc.ondatachannel = (e) => al(e.channel); pc._al = al; return pc;
  }
  async rtc() { try { const pc = this._pc(); if (!pc) return; pc._al(pc.createDataChannel("hoppa")); await pc.setLocalDescription(await pc.createOffer()); this._ham({ k: "r", d: pc.localDescription }); } catch (e) {} }
  async rtcGelen(q) { try { if (q.d && q.d.type === "offer") { const pc = this._pc(); if (!pc) return; await pc.setRemoteDescription(q.d); await pc.setLocalDescription(await pc.createAnswer()); this._ham({ k: "r", d: pc.localDescription }); } else if (q.d) await this.pc.setRemoteDescription(q.d); else if (q.c && this.pc) (this.pc._bek = this.pc._bek || []).push(q.c); const pc = this.pc; if (pc && pc.remoteDescription && pc._bek) while (pc._bek.length) await pc.addIceCandidate(pc._bek.shift()); } catch (e) {} }
}

/* ---- hat: odaya bağlanır, odadaki her telefon için bir bağ tutar ---- */
export class Hat {
  constructor(on) { this.on = on; this.ben = rasgele(); this.kod = null; this.no = 0; this.anahtar = null; this.ws = null; this.bitti = false; this.dene = 0; this.bag = new Map(); }
  uyandir() { fetch(SUNUCU.replace(/^ws/, "http"), { mode: "no-cors", cache: "no-store" }).catch(() => {}); }
  kur(en = 2) { this._istek = { t: "kur", en }; this._bagla(); }
  gir(kod, anahtar) { this.kod = kod; this.anahtar = anahtar || null; this._istek = { t: "gir", kod, anahtar }; this._bagla(); }
  en(v) { this._en = v; this._ham(JSON.stringify({ t: "en", v })); }
  _bagla() {
    clearTimeout(this._z); if (this.bitti || (this.ws && this.ws.readyState < 2)) return; let w; try { w = this.ws = new WebSocket(SUNUCU); } catch (e) { return this._yine(); }
    const sure = setTimeout(() => w.close(), 20000);
    w.onopen = () => { clearTimeout(sure); w.send(JSON.stringify(this.anahtar ? { t: "gir", kod: this.kod, anahtar: this.anahtar } : this._istek)); };
    w.onmessage = (e) => { if (this.ws !== w) return; const h = e.data, kim = h[0] === "{" ? -1 : h.charCodeAt(0) - 48; let q; try { q = JSON.parse(kim < 0 ? h : h.slice(1)); } catch (x) { return; } if (kim < 0) this._sunucu(q); else this._b(kim).gelen(q, 0); };
    w.onclose = (e) => { clearTimeout(sure); if (this.ws !== w || this.bitti) return; this.ws = null; if (e.code === 4000) { this.kapat(); return this.on.hata("baska"); } this._yine(); };
  }
  _b(no) { let b = this.bag.get(no); if (!b) this.bag.set(no, (b = new Bag(this, no))); return b; }
  _yine() { if (this.bitti) return; this.dene++; this.on.durum && this.on.durum("bagla", this.dene); clearTimeout(this._z); this._z = setTimeout(() => this._bagla(), Math.min(4000, 400 * this.dene)); }
  uyan() { if (!this.bitti && !this.ws) { this.dene = 0; this._bagla(); } }
  _ham(y) { if (this.ws && this.ws.readyState === 1) this.ws.send(y); }
  _sunucu(q) {
    if (q.t === "oda") { this.dene = 0; this.kod = q.kod; this.no = q.no; this.anahtar = q.anahtar; if (this._en) this.en(this._en); return this.on.oda(q); }
    if (q.t === "hata") { this.kapat(); return this.on.hata(q.n); }
    if (q.t === "var") { const b = this._b(q.no); b.esVar = !!q.v; if (q.v) return b.selam(1); b.rtcKapat(); if (q.son) this.bag.delete(q.no); this.on.es(q.no, false, !!q.son); }
  }
  yolla(v, no) { if (no !== undefined) { const b = this.bag.get(no); if (b) b.yolla(v); } else for (const b of this.bag.values()) b.yolla(v); }
  olc() { for (const b of this.bag.values()) b.olc(); }
  get gecikme() { let g = 0, o = 0; for (const b of this.bag.values()) { const [x, y] = b.gecikme; if (x + y > g + o) { g = x; o = y; } } return [g, o]; }
  kapat() { this.bitti = true; clearTimeout(this._z); for (const b of this.bag.values()) b.rtcKapat(); if (this.ws) { const w = this.ws; this.ws = null; try { w.close(4100, "cik"); } catch (e) {} } }
}

/* ---- maç: aynı tohum, aynı adım. Her dokunuş birkaç adım sonrasına yazılır ki bütün telefonlarda aynı anda işlensin ---- */
const ADIM = 1 / 60, CEVIR = new Set(["hokey", "guresi", "halat"]), yuvar = (x) => Math.round(x * 1e4) / 1e4;
export class Mac {
  /* yer: oyuncu sırasına göre odadaki yer numaraları */
  constructor(motor, hat, id, kod, ui, secim, tohum, mno, yer, on) {
    Object.assign(this, { m: motor, hat, on, yer, ben: secim.ben, n: yer.length, t: 0, birik: 0, onay: -1, gon: -1, es: yer.map(() => -1), gir: yer.map(() => new Map()), oz: yer.map(() => new Map()), sira: [], bekT: 0, ek: 0, ekT: 0, ileri: 0, olcT: 0, mno, mola: false, son: false, tut: new Set(), D: 6 });
    this.zar = esitle(tohum); motor.dur(); motor.oynuyor = false; motor.cevir = secim.ben === 1 && this.n === 2 && CEVIR.has(id); motor.gW = 390; motor.gH = 844;
    this.zar.icinde(() => motor.yukle(kod, ui, secim)); motor.oynuyor = true; motor.surucu = (dt) => this.kare(dt); motor.girdiYolu = (ad, a) => this.girdi(ad, a); this._ayar(); this._yaz();
  }
  get esOnay() { let e = Infinity; for (let i = 0; i < this.n; i++) if (i !== this.ben) e = Math.min(e, this.es[i]); return e; }
  _ayar() { const [g, o] = this.hat.gecikme; this.D = Math.max(3, Math.min(16, Math.ceil(g / 16.7 + o / 16.7 + 1.5 + this.ek))); }
  _de(v) { v.m = this.mno; for (let i = 0; i < this.n; i++) if (i !== this.ben) this.hat.yolla(v, this.yer[i]); }
  girdi(ad, a) {
    if (this.son || this.mola) return; const o = this.ben;
    if (ad === "tus") { if (a[0] === "Space") this.sira.push(["tus", o ? "Enter" : "Space", o]); return; } if (ad !== "bas" && ad !== "surukle" && ad !== "birak") return;
    const p = a[0], m = this.m, k = 390 / Math.min(m.W, m.H), c = m.cam.position, y = m.yon(p), q = { id: p.id * 4 + o, o, px: Math.round(p.px * k * 10) / 10, py: Math.round(p.py * k * 10) / 10, x: yuvar(p.x), y: yuvar(p.y), r: [c.x, c.y, c.z, y.x, y.y, y.z].map(yuvar) };
    if (ad === "surukle") { const s = this.sira[this.sira.length - 1]; if (s && s[0] === "surukle" && s[1].id === q.id) { s[1] = q; return; } } if (ad === "birak") this.sira.push([ad, q, { iptal: !!(a[1] && a[1].iptal) }]); else this.sira.push([ad, q]);
  }
  /* Bu adıma ait yeni dokunuşları ileri bir adıma yazar, oraya kadar "başka yok" der */
  _yaz(zorla) {
    const h = this.t + this.D; let e = null; if (this.sira.length) { const n = Math.max(h, this.onay + 1), l = JSON.parse(JSON.stringify(this.sira)); this.sira = []; this.gir[this.ben].set(n, l); e = [n, l]; this.onay = n; } else if (h > this.onay) this.onay = h;
    if (e || zorla || (this.onay > this.gon && this.t % 2 === 0)) { this.gon = this.onay; this._de(e ? { g: this.onay, t: this.t, e } : { g: this.onay, t: this.t }); }
  }
  gelen(v, no) {
    const i = this.yer.indexOf(no); if (i < 0 || i === this.ben) return;
    if (v.g !== undefined) { this.es[i] = Math.max(this.es[i], v.g); if (v.e) this.gir[i].set(v.e[0], v.e[1]); const b = this.hat.bag.get(no), f = this.t - (v.t + (b ? b.gecikme[0] : 80) / 16.7); this.ileri += (f - this.ileri) * 0.1 / (this.n - 1); }
    if (v.h !== undefined) this._ozet(i, v.h, v.o, 1);
  }
  /* Her karşı oyuncuyla ayrı karşılaştırılır; ilk gelen saklanır, ikincisi gelince bakılır */
  _ozet(i, h, o, kim) { const m = this.oz[i], b = m.get(h); if (b === undefined) return m.set(h, [kim, o]); if (b[0] === kim) return; m.delete(h); if (b[1] !== o) this.on.kaydi(); }
  _isle(o, l) {
    const y = this.m.oyun; for (const [ad, p, q] of l) {
      if (y.sirasi && y.sirasi() !== o && (ad === "bas" || ad === "tus")) continue; if (ad === "bas") this.tut.add(p.id); else if (ad !== "tus" && !this.tut.has(p.id)) continue; if (ad === "birak") this.tut.delete(p.id);
      if (y[ad]) y[ad](p, q);
    }
  }
  tik() {
    const n = this.t; this.zar.icinde(() => { for (let k = 0; k < this.n; k++) { const o = (n + k) % this.n, l = this.gir[o].get(n); if (l) { this._isle(o, l); this.gir[o].delete(n); } } this.m.adim(ADIM); }); this.t++;
    if (this.son) return this._yaz(true); if (n % 60 === 0 && this.m.oyun && this.m.oyun.d) { const o = ozet(JSON.stringify(this.m.oyun.d()) + this.zar.zar); this._de({ h: n, o }); for (let i = 0; i < this.n && !this.son; i++) if (i !== this.ben) this._ozet(i, n, o, 0); } this._yaz();
  }
  kare(dt) {
    this.olcT -= dt; if (this.olcT < 0) { this.olcT = 0.7; this.hat.olc(); this._ayar(); } if (this.son) return this.m.adim(dt); if (this.mola) return;
    this.ekT -= dt; if (this.ekT < 0) { this.ekT = 8; this.ek = Math.max(0, this.ek - 1); }
    this.birik = Math.min(0.25, this.birik + dt * (1 - Math.max(0, Math.min(0.06, (this.ileri - 0.7) * 0.02)))); let n = 0;
    while (this.birik >= ADIM && n < 10 && !this.son) { if (this.t > this.esOnay) { if (!this.bekT && this.t > 60 && this.ek < 6) { this.ek++; this.ekT = 8; this._ayar(); } if (this.onay > this.gon) this._yaz(true); this.bekT += dt; this.on.bekle(this.bekT); return; } if (this.bekT) { this.bekT = 0; this.on.bekle(0); } this.birik -= ADIM; this.tik(); n++; }
  }
  bitir() { this.son = true; }
  kapat() { this.son = true; const m = this.m; m.surucu = m.girdiYolu = null; m.cevir = false; m.gW = m.gH = 0; m._bagsiz = false; }
}
