/* Oda: iki telefonu kodla bağlar, dokunuşları sırayla taşır, oyunu iki yanda aynı adımla yürütür */
import { esitle, ozet } from "./esit.js";

/* Oda sunucusu yayına girince true olur; o zamana dek ayrı telefon seçeneği yalnız yerelde görünür */
const YAYINDA = false;
export const SUNUCU = window.__ODA || (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? "ws://localhost:8090" : "wss://hoppa-oda.onrender.com");
export const UZAK = YAYINDA || !!window.__ODA || SUNUCU.startsWith("ws://localhost");
const DOGRUDAN = [{ urls: "stun:stun.l.google.com:19302" }], rasgele = () => Math.random().toString(36).slice(2, 10);

/* ---- hat: kopsa da kaldığı yerden süren, sırası bozulmayan mesaj yolu ---- */
export class Hat {
  constructor(on) { this.on = on; this.ben = rasgele(); this.kod = null; this.no = 0; this.anahtar = null; this.ws = null; this.dc = null; this.bitti = false; this.dene = 0; this.esVar = false; this.git = []; this.sayac = 0; this.taban = 0; this.sonra = new Map(); this.bek = 0; this.es = null; this.gec = [80]; }
  uyandir() { fetch(SUNUCU.replace(/^ws/, "http"), { mode: "no-cors", cache: "no-store" }).catch(() => {}); }
  kur() { this._istek = { t: "kur" }; this._bagla(); }
  gir(kod, anahtar) { this.kod = kod; this.anahtar = anahtar || null; this._istek = { t: "gir", kod, anahtar }; this._bagla(); }
  _bagla() {
    clearTimeout(this._z); if (this.bitti || (this.ws && this.ws.readyState < 2)) return; let w; try { w = this.ws = new WebSocket(SUNUCU); } catch (e) { return this._yine(); }
    const sure = setTimeout(() => w.close(), 20000);
    w.onopen = () => { clearTimeout(sure); w.send(JSON.stringify(this.anahtar ? { t: "gir", kod: this.kod, anahtar: this.anahtar } : this._istek)); };
    w.onmessage = (e) => { let q; try { q = JSON.parse(e.data); } catch (h) { return; } if (this.ws === w) this._gelen(q, 0); };
    w.onclose = (e) => { clearTimeout(sure); if (this.ws !== w || this.bitti) return; this.ws = null; if (e.code === 4000) { this.kapat(); return this.on.hata("baska"); } this._yine(); };
  }
  _yine() { if (this.bitti) return; this.dene++; this.on.durum && this.on.durum("bagla", this.dene); clearTimeout(this._z); this._z = setTimeout(() => this._bagla(), Math.min(4000, 400 * this.dene)); }
  uyan() { if (!this.bitti && !this.ws) { this.dene = 0; this._bagla(); } }
  _ham(o) { if (this.ws && this.ws.readyState === 1) this.ws.send(JSON.stringify(o)); }
  _selam(c) { this._ham({ k: "s", s: this.ben, es: this.es, n: this.bek, c }); }
  _gelen(q, yol) {
    if (q.t === "oda") { this.dene = 0; this.kod = q.kod; this.no = q.no; this.anahtar = q.anahtar; return this.on.oda(q); }
    if (q.t === "hata") { this.kapat(); return this.on.hata(q.n); }
    if (q.t === "var") { this.esVar = !!q.v; if (q.v) this._selam(1); else { this._rtcKapat(); if (q.son) { this.es = null; } this.on.es(false, !!q.son); } return; }
    if (q.k === "s") {
      if (q.s !== this.es) { this.es = q.s; this.bek = 0; this.sonra.clear(); if (q.es !== this.ben) { this.git = []; this.sayac = this.taban = 0; } this.esVar = true; if (q.c) this._selam(0); if (this.no === 0) this._rtc(); this.on.es(true, true); return; }
      this.esVar = true; if (q.c) this._selam(0); if (q.es === this.ben) for (const g of this.git) if (g.n >= q.n) this._ham(g); if (this.no === 0 && !this.dc) this._rtc(); return this.on.es(true, false);
    }
    if (q.k === "p") { const y = { k: "q", a: q.a }; return yol ? this._dc(y) : this._ham(y); }
    if (q.k === "q") { this.gec.push(performance.now() - q.a); if (this.gec.length > 12) this.gec.shift(); return; }
    if (q.k === "r") return this._rtcGelen(q);
    if (q.k !== "m" || q.s !== this.es) return;
    while (this.git.length && this.git[0].n < q.al) this.git.shift();
    if (q.n < this.bek || this.sonra.has(q.n)) return; this.sonra.set(q.n, q.v); while (this.sonra.has(this.bek)) { const v = this.sonra.get(this.bek); this.sonra.delete(this.bek++); this.on.mesaj(v); }
  }
  yolla(v) { const o = { k: "m", s: this.ben, n: this.sayac++, al: this.bek, v }; this.git.push(o); if (this.git.length > 6000) this.git.shift(); this._ham(o); this._dc(o); }
  olc() { const o = { k: "p", a: performance.now() }; if (!this._dc(o)) this._ham(o); }
  /* tek yön gecikme ve oynaması, ms */
  get gecikme() { const l = [...this.gec].sort((a, b) => a - b), o = l[l.length >> 1]; return [o / 2, (l[Math.floor(l.length * 0.85)] - o) / 2]; }
  /* Doğrudan hat: aynı evde ya da uygun ağda sunucuya uğramadan gider; kurulamazsa sunucu yolu zaten açık */
  _dc(o) { if (!this.dc || this.dc.readyState !== "open") return false; try { this.dc.send(JSON.stringify(o)); return true; } catch (e) { return false; } }
  _rtcKapat() { if (this.pc) { try { this.pc.close(); } catch (e) {} } this.pc = this.dc = null; }
  _pc() {
    this._rtcKapat(); const P = window.RTCPeerConnection; if (!P) return null; const pc = this.pc = new P({ iceServers: DOGRUDAN }), al = (d) => { d.onopen = () => { if (this.pc === pc) { this.dc = d; this.gec = this.gec.slice(-1); this.olc(); } }; d.onclose = () => { if (this.dc === d) this.dc = null; }; d.onmessage = (e) => { try { this._gelen(JSON.parse(e.data), 1); } catch (h) { console.error(h); } }; };
    pc.onicecandidate = (e) => { if (e.candidate) this._ham({ k: "r", c: e.candidate }); }; pc.ondatachannel = (e) => al(e.channel); pc._al = al; return pc;
  }
  async _rtc() { try { const pc = this._pc(); if (!pc) return; pc._al(pc.createDataChannel("hoppa")); await pc.setLocalDescription(await pc.createOffer()); this._ham({ k: "r", d: pc.localDescription }); } catch (e) {} }
  async _rtcGelen(q) { try { if (q.d && q.d.type === "offer") { const pc = this._pc(); if (!pc) return; pc._ad = []; await pc.setRemoteDescription(q.d); await pc.setLocalDescription(await pc.createAnswer()); this._ham({ k: "r", d: pc.localDescription }); } else if (q.d) await this.pc.setRemoteDescription(q.d); else if (q.c && this.pc) { const pc = this.pc, b = (pc._bek = pc._bek || []); b.push(q.c); if (pc.remoteDescription) while (b.length) await pc.addIceCandidate(b.shift()); } if (this.pc && this.pc.remoteDescription && this.pc._bek) while (this.pc._bek.length) await this.pc.addIceCandidate(this.pc._bek.shift()); } catch (e) {} }
  kapat() { this.bitti = true; clearTimeout(this._z); this._rtcKapat(); if (this.ws) { const w = this.ws; this.ws = null; try { w.close(4100, "cik"); } catch (e) {} } }
}

/* ---- maç: aynı tohum, aynı adım. Her dokunuş birkaç adım sonrasına yazılır ki iki yanda aynı anda işlensin ---- */
const ADIM = 1 / 60, CEVIR = new Set(["hokey", "guresi", "halat"]), yuvar = (x) => Math.round(x * 1e4) / 1e4;
export class Mac {
  constructor(motor, hat, id, kod, ui, secim, tohum, mno, on) {
    Object.assign(this, { m: motor, hat, on, ben: secim.ben, t: 0, birik: 0, onay: -1, gon: -1, esOnay: -1, benim: new Map(), onun: new Map(), sira: [], bekT: 0, ek: 0, ekT: 0, ileri: 0, olcT: 0, mno, mola: false, son: false, oz: new Map(), tut: new Set(), D: 6 });
    this.zar = esitle(tohum); motor.dur(); motor.oynuyor = false; motor.cevir = secim.ben === 1 && CEVIR.has(id); motor.gW = 390; motor.gH = 844;
    this.zar.icinde(() => motor.yukle(kod, ui, secim)); motor.oynuyor = true; motor.surucu = (dt) => this.kare(dt); motor.girdiYolu = (ad, a) => this.girdi(ad, a); this._ayar(); this._yaz();
  }
  _ayar() { const [g, o] = this.hat.gecikme; this.D = Math.max(3, Math.min(16, Math.ceil(g / 16.7 + o / 16.7 + 1.5 + this.ek))); }
  girdi(ad, a) {
    if (this.son || this.mola) return; const o = this.ben;
    if (ad === "tus") { if (a[0] === "Space") this.sira.push(["tus", o ? "Enter" : "Space"]); return; } if (ad !== "bas" && ad !== "surukle" && ad !== "birak") return;
    const p = a[0], m = this.m, k = 390 / Math.min(m.W, m.H), c = m.cam.position, y = m.yon(p), q = { id: p.id * 2 + o, o, px: Math.round(p.px * k * 10) / 10, py: Math.round(p.py * k * 10) / 10, x: yuvar(p.x), y: yuvar(p.y), r: [c.x, c.y, c.z, y.x, y.y, y.z].map(yuvar) };
    if (ad === "surukle") { const s = this.sira[this.sira.length - 1]; if (s && s[0] === "surukle" && s[1].id === q.id) { s[1] = q; return; } } if (ad === "birak") this.sira.push([ad, q, { iptal: !!(a[1] && a[1].iptal) }]); else this.sira.push([ad, q]);
  }
  /* Bu adıma ait yeni dokunuşları ileri bir adıma yazar, oraya kadar "başka yok" der */
  _yaz(zorla) {
    const h = this.t + this.D; let e = null; if (this.sira.length) { const n = Math.max(h, this.onay + 1), l = JSON.parse(JSON.stringify(this.sira)); this.sira = []; this.benim.set(n, l); e = [n, l]; this.onay = n; } else if (h > this.onay) this.onay = h;
    if (e || zorla || (this.onay > this.gon && this.t % 2 === 0)) { this.gon = this.onay; this.hat.yolla(e ? { m: this.mno, g: this.onay, t: this.t, e } : { m: this.mno, g: this.onay, t: this.t }); }
  }
  gelen(v) {
    if (v.g !== undefined) { this.esOnay = Math.max(this.esOnay, v.g); if (v.e) this.onun.set(v.e[0], v.e[1]); const f = this.t - (v.t + this.hat.gecikme[0] / 16.7); this.ileri += (f - this.ileri) * 0.1; }
    if (v.h !== undefined) { const b = this.oz.get(v.h); if (b === undefined) this.oz.set(v.h, v.o); else { this.oz.delete(v.h); if (b !== v.o) this.on.kaydi(); } }
  }
  _isle(o, l) {
    const y = this.m.oyun; for (const [ad, p, q] of l) {
      if (y.sirasi && y.sirasi() !== o && (ad === "bas" || ad === "tus")) continue; if (ad === "bas") this.tut.add(p.id); else if (ad !== "tus" && !this.tut.has(p.id)) continue; if (ad === "birak") this.tut.delete(p.id);
      if (y[ad]) y[ad](p, q);
    }
  }
  tik() {
    const n = this.t, a = [this.ben ? this.onun : this.benim, this.ben ? this.benim : this.onun];
    this.zar.icinde(() => { for (const o of n % 2 ? [1, 0] : [0, 1]) { const l = a[o].get(n); if (l) { this._isle(o, l); a[o].delete(n); } } this.m.adim(ADIM); }); this.t++;
    if (this.son) return this._yaz(true); if (n % 60 === 0 && this.m.oyun && this.m.oyun.d) { const o = ozet(JSON.stringify(this.m.oyun.d()) + this.zar.zar), b = this.oz.get(n); this.hat.yolla({ m: this.mno, h: n, o }); if (b === undefined) this.oz.set(n, o); else { this.oz.delete(n); if (b !== o) return this.on.kaydi(); } } this._yaz();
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
