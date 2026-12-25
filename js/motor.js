/* Motor: tek WebGL sahnesi. Işık, kamera, girdi, parçacık, uçan yazı, döngü. Bütün oyunlar bunu paylaşır. */
import * as T from "../vendor/three.module.min.js";
export { T };

export const kis = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const ara = (a, b, t) => a + (b - a) * t;
export const rast = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
export const sec = (l) => l[Math.floor(Math.random() * l.length)];
export const yak = (hiz, dt) => 1 - Math.exp(-hiz * dt); // kareden bağımsız yaklaşma
export const EGRI = {
  duz: (x) => x, giris: (x) => x * x * x, cikis: (x) => 1 - Math.pow(1 - x, 3),
  yumus: (x) => x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2,
  geri: (x) => 1 + 2.7 * Math.pow(x - 1, 3) + 1.7 * Math.pow(x - 1, 2),
  seker: (x) => { const n = 7.5625, d = 2.75; return x < 1 / d ? n * x * x : x < 2 / d ? n * (x -= 1.5 / d) * x + 0.75 : x < 2.5 / d ? n * (x -= 2.25 / d) * x + 0.9375 : n * (x -= 2.625 / d) * x + 0.984375; }
};
/* Uzaktaki yol yalnızca çizimde bükülür; oyun hesabı düz kalır */
export const bukum = { egim: { value: new T.Vector2() }, uzak: { value: 14 } };

/* Yalnız çizimde kullanılan sarsıntı: oyunun zarına dokunmaz */
const sal = (s) => Math.sin(performance.now() * 0.09) * s;
const _v = new T.Vector3(), _w = new T.Vector3(), _o = new T.Object3D(), _c = new T.Color();

export class Motor {
  constructor(kap) {
    this.kap = kap; this.test = /[?&]test(&|$)/.test(location.search) || !!window.__HOPPA_TEST;
    const r = this.r = new T.WebGLRenderer({ antialias: true, alpha: !!window.__ALFA, powerPreference: "high-performance", preserveDrawingBuffer: this.test });
    this.oran = Math.min(2, window.devicePixelRatio || 1);
    r.setPixelRatio(this.oran);
    r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap;
    r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = 0.9;
    r.domElement.className = "tuval"; kap.prepend(r.domElement);
    this.yaziKat = document.createElement("div"); this.yaziKat.className = "yazi-kat"; this.yaziKat.setAttribute("aria-hidden", "true"); r.domElement.after(this.yaziKat);
    this.cam = new T.PerspectiveCamera(45, 1, 0.1, 260);
    this.kamPos = new T.Vector3(); this.kamBak = new T.Vector3();
    this.cevre = this._studyo();
    this.donus = 0; this.oyun = null; this.oynuyor = false; this.acik = false; this._son = 0;
    this._ro = new ResizeObserver(() => this.boyut()); this._ro.observe(kap);
    this._girdi(); this.sifirla(); this.boyut();
    this._kare = this._kare.bind(this);
  }
  /* Yumuşak kutulu küçük stüdyo: parlak yüzeylerin yansıması buradan gelir */
  _studyo() {
    const s = new T.Scene(), kutu = new T.Mesh(new T.BoxGeometry(20, 12, 20), new T.MeshBasicMaterial({ color: 0xa9b4c4, side: T.BackSide })); s.add(kutu);
    for (const p of [[0, 5.8, 0, 10, 10, Math.PI / 2, 0, 3.2], [-9.8, 2, 0, 9, 6, 0, Math.PI / 2, 1.8], [6, 3, 9.8, 6, 5, 0, Math.PI, 1.8], [0, -5.9, 0, 20, 20, -Math.PI / 2, 0, 0.55]]) {
      const m = new T.Mesh(new T.PlaneGeometry(p[3], p[4]), new T.MeshBasicMaterial({ color: new T.Color(p[7], p[7] * 0.98, p[7] * 0.93), side: T.DoubleSide }));
      m.position.set(p[0], p[1], p[2]); m.rotation.set(p[5], p[6], 0); s.add(m);
    }
    const pm = new T.PMREMGenerator(this.r), t = pm.fromScene(s, 0.05).texture; pm.dispose(); return t;
  }
  sifirla() {
    if (this.sahne) {
      this.sahne.traverse((m) => { if (m.geometry) m.geometry.dispose(); if (m.material) (Array.isArray(m.material) ? m.material : [m.material]).forEach((q) => { if (q.map) q.map.dispose(); q.dispose(); }); if (m.isInstancedMesh) m.dispose(); });
      if (this.gunes) this.gunes.dispose();
      if (this.sahne.background && this.sahne.background.dispose) this.sahne.background.dispose();
    }
    this.yaziKat.textContent = ""; this.gozler = null; this.kenar = [];
    const s = this.sahne = new T.Scene(); s.environment = this.cevre; s.environmentIntensity = 0.5;
    this.gokIsik = new T.HemisphereLight(0xffffff, 0xcbb7a0, 1.12); s.add(this.gokIsik);
    const g = this.gunes = new T.DirectionalLight(0xfff0d6, 2.3); g.castShadow = true; g.shadow.mapSize.set(1024, 1024); g.shadow.bias = -0.0004; g.shadow.normalBias = 0.035; g.shadow.radius = 4;
    this.gunesYon = new T.Vector3(5, 13, 6); s.add(g, g.target); this.golge(9);
    bukum.egim.value.set(0, 0); bukum.uzak.value = 14;
    this.isler = []; this.z = 0; this.sarsinti = 0; this.yavasT = 0; this.yavasO = 1; this.yazilar = []; this.halkalar = [];
    this.kamera([0, 6, 10], [0, 0, 0]);
    this._parcaKur();
  }
  golge(a, on = a, arka = a) { const c = this.gunes.shadow.camera; c.left = -a; c.right = a; c.top = arka; c.bottom = -on; c.near = 1; c.far = 60; c.updateProjectionMatrix(); this.gunesYer(0, 0, 0); }
  gunesYer(x, y, z) { this.gunes.target.position.set(x, y, z); this.gunes.position.set(x, y, z).addScaledVector(this.gunesYon, 2); }
  /* en, boy: hedefte görünmesi gereken yarı genişlik ve yarı yükseklik. boy verilirse ekrana tam oturur, verilmezse fov en dar açıdır */
  kamera(p, b, fov = 45, en = 0, boy = 0) { this.kamPos.set(...p); this.kamBak.set(...b); this.kFov = fov; this.kEn = en; this.kBoy = boy; this.kUz = this.kamPos.distanceTo(this.kamBak); this._kam(); }
  _kam() {
    const c = this.cam; c.aspect = (this.W || 9) / (this.H || 16);
    let y = Math.tan(this.kFov * Math.PI / 360); if (this.kEn) y = Math.max(this.kBoy ? this.kBoy / this.kUz : y, this.kEn / (this.kUz * c.aspect));
    c.fov = Math.min(100, Math.atan(y) * 360 / Math.PI); c.updateProjectionMatrix(); this._kamYer(); this._kenarYer();
  }
  /* Süsler ekranın kenarına göre durur: her boyda ekranda masanın boş yerinde kalır. x, y: -1..1 ekran, h: yükseklik */
  kenarKoy(o, x, y, h = 0, e = "y") { this.sahne.add(o); this.kenar.push({ o, x, y, h, e }); this._kenarYer(); return o; }
  _kenarYer() { for (const k of this.kenar || []) { k.o.position.copy(this.isin({ x: k.x, y: k.y }, k.e, k.h)); } }
  _kamYer() {
    const c = this.cam, k = this.cevir ? -1 : 1; c.position.set(this.kamPos.x * k, this.kamPos.y, this.kamPos.z * k);
    if (this.sarsinti > 0.001) { const s = this.sarsinti; c.position.x += rast(-s, s); c.position.y += rast(-s, s); }
    c.lookAt(this.kamBak.x * k, this.kamBak.y, this.kamBak.z * k); c.updateMatrixWorld();
  }
  gok(ust, alt, sis) {
    const c = document.createElement("canvas"); c.width = 4; c.height = 256; const x = c.getContext("2d"), q = x.createLinearGradient(0, 0, 0, 256);
    q.addColorStop(0, ust); q.addColorStop(1, alt); x.fillStyle = q; x.fillRect(0, 0, 4, 256);
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; if (this.sahne.background && this.sahne.background.dispose) this.sahne.background.dispose(); this.sahne.background = t;
    if (sis) this.sahne.fog = new T.Fog(new T.Color(sis[0]), sis[1], sis[2]);
  }
  boyut() {
    const W = this.kap.clientWidth, H = this.kap.clientHeight; if (!W || !H) return;
    this.W = W; this.H = H; this.r.setSize(W, H, false); this._kam();
    if (this.oyun && this.oyun.boyut) this.oyun.boyut();
    if (!this.acik || !this.oynuyor) this.ciz();
  }

  /* ---- parçacık havuzu ---- */
  _parcaKur() {
    const N = 260; this.par = [];
    const kur = (g, m) => { const i = new T.InstancedMesh(g, m, N); i.frustumCulled = false; i.count = 0; i.castShadow = false; i.setColorAt(0, _c.set(0xffffff)); this.sahne.add(i); return { i, l: [] }; };
    this.pKon = kur(new T.PlaneGeometry(0.2, 0.12), new T.MeshBasicMaterial({ side: T.DoubleSide }));
    this.pTop = kur(new T.IcosahedronGeometry(0.1, 1), new T.MeshStandardMaterial({ roughness: 0.35 }));
    this.pToz = kur(new T.IcosahedronGeometry(0.16, 1), new T.MeshBasicMaterial({ transparent: true, opacity: 0.55, depthWrite: false }));
    this.parca = [this.pKon, this.pTop, this.pToz]; this.pMax = N;
  }
  _at(h, o) { if (h.l.length >= this.pMax) h.l.shift(); h.l.push(o); }
  konfeti(p, n = 40, guc = 1) {
    const R = [0xff4d6d, 0xffc928, 0x2ec4b6, 0x3a86ff, 0xff8fab, 0x9bde5a, 0xffffff];
    for (let i = 0; i < n; i++) { const a = rast(6.28), s = rast(1, 4.5) * guc; this._at(this.pKon, { x: p.x, y: p.y, z: p.z, vx: Math.cos(a) * s, vy: rast(4, 9) * guc, vz: Math.sin(a) * s, r: rast(6), dr: rast(-14, 14), t: rast(1.3, 2.2), g: 9, s: rast(0.7, 1.4), sr: 0.985, c: sec(R) }); }
  }
  patla(p, renk, n = 12, guc = 1, boy = 1) { for (let i = 0; i < n; i++) { const a = rast(6.28), s = rast(0.8, 3.6) * guc; this._at(this.pTop, { x: p.x, y: p.y, z: p.z, vx: Math.cos(a) * s, vy: rast(1.5, 6) * guc, vz: Math.sin(a) * s, r: 0, dr: 0, t: rast(0.5, 0.95), g: 15, s: rast(0.6, 1.5) * boy, sr: 1, c: Array.isArray(renk) ? sec(renk) : renk }); } }
  toz(p, renk = 0xffffff, n = 6, guc = 1) { for (let i = 0; i < n; i++) { const a = rast(6.28), s = rast(0.4, 1.8) * guc; this._at(this.pToz, { x: p.x, y: p.y + 0.1, z: p.z, vx: Math.cos(a) * s, vy: rast(0.3, 1.4), vz: Math.sin(a) * s, r: 0, dr: 0, t: rast(0.3, 0.65), g: -0.5, s: rast(0.8, 2), sr: 0.94, c: renk }); } }
  _parcaAdim(dt) {
    for (const h of this.parca) {
      let k = 0; h.l = h.l.filter((q) => (q.t -= dt) > 0);
      for (const q of h.l) {
        q.vy -= q.g * dt; q.vx *= q.sr; q.vz *= q.sr; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; q.r += q.dr * dt;
        _o.position.set(q.x, q.y, q.z); _o.rotation.set(q.r, q.r * 0.7, q.r * 0.3); _o.scale.setScalar(q.s * Math.min(1, q.t * 4)); _o.updateMatrix();
        h.i.setMatrixAt(k, _o.matrix); h.i.setColorAt(k++, _c.set(q.c));
      }
      h.i.count = k; h.i.visible = k > 0; h.i.instanceMatrix.needsUpdate = true; if (h.i.instanceColor) h.i.instanceColor.needsUpdate = true;
    }
  }
  halka(p, renk = 0xffffff, boy = 1.6, dik = false) {
    const m = new T.Mesh(new T.RingGeometry(0.82, 1, 48), new T.MeshBasicMaterial({ color: renk, transparent: true, side: T.DoubleSide, depthWrite: false }));
    if (!dik) m.rotation.x = -Math.PI / 2; m.position.copy(p); this.sahne.add(m);
    this.gecis(0.5, (k) => { m.scale.setScalar(0.3 + EGRI.cikis(k) * boy); m.material.opacity = 1 - k; }, EGRI.duz, () => { this.sahne.remove(m); m.geometry.dispose(); m.material.dispose(); });
  }
  /* Dünyadaki noktadan yükselen puan yazısı */
  yazi(p, metin, renk = "#fff", buyuk = false) {
    if (this.yazilar.length > 14) { this.yazilar.shift().e.remove(); }
    const e = document.createElement("span"); e.textContent = metin; e.style.color = renk; if (buyuk) e.className = "buyuk"; this.yaziKat.append(e);
    this.yazilar.push({ e, p: new T.Vector3().copy(p), t: 0 });
  }
  _yaziAdim(dt) {
    this.yazilar = this.yazilar.filter((y) => {
      y.t += dt; if (y.t > 0.95) { y.e.remove(); return false; }
      _v.copy(y.p).project(this.cam); const s = y.t < 0.15 ? 0.4 + y.t / 0.15 * 0.75 : 1.15 - Math.min(0.15, y.t - 0.15);
      y.e.style.transform = `translate(${((_v.x + 1) / 2 * this.W).toFixed(1)}px,${((1 - _v.y) / 2 * this.H - EGRI.cikis(Math.min(1, y.t)) * 54).toFixed(1)}px) translate(-50%,-50%) scale(${s.toFixed(3)})`;
      y.e.style.opacity = y.t > 0.65 ? (0.95 - y.t) / 0.3 : 1; return true;
    });
  }

  /* ---- zamanlama ---- */
  gecis(sure, f, egri = EGRI.duz, son) { const i = { t: 0, sure, f, egri, son }; this.isler.push(i); f(egri(0)); return i; }
  sonra(sure, f) { this.isler.push({ t: 0, sure, f: null, son: f }); }
  sars(g) { this.sarsinti = Math.max(this.sarsinti, g); }
  yavas(sure, oran) { this.yavasT = sure; this.yavasO = oran; }
  _isAdim(dt) {
    const l = this.isler; this.isler = [];
    for (const i of l) { i.t += dt; const k = Math.min(1, i.t / i.sure); if (i.f) i.f(i.egri(k)); if (k >= 1) i.son && i.son(); else this.isler.push(i); }
  }

  /* ---- döngü ---- */
  yukle(kur, ui, secim) { this.sifirla(); this.oyun = kur(this, ui, secim || {}); this._kam(); this.adim(0.016); this.ciz(); return this.oyun; }
  bosalt() { this.dur(); if (this.oyun && this.oyun.dur) this.oyun.dur(); this.oyun = null; this.sifirla(); this.ciz(); }
  bas() { if (this.acik || this.test) return; this.acik = true; this._son = performance.now(); this._raf = requestAnimationFrame(this._kare); }
  dur() { this.acik = false; cancelAnimationFrame(this._raf); }
  _kare(t) {
    if (!this.acik) return; this._raf = requestAnimationFrame(this._kare);
    const dt = Math.min(0.05, Math.max(0, (t - this._son) / 1000)); this._son = t; this._hiz(dt); if (this.surucu) this.surucu(dt); else this.adim(dt); this.ciz();
  }
  /* Yavaş telefonda önce çözünürlük, sonra gölge düşer */
  _hiz(dt) {
    this._ht = (this._ht || 0) + dt; this._hn = (this._hn || 0) + 1; if (this._hn < 50) return; const o = this._ht / this._hn; this._ht = this._hn = 0;
    if (o < 0.0245) return;
    if (this.oran > 1) { this.oran = Math.max(1, this.oran * 0.78); this.r.setPixelRatio(this.oran); this.r.setSize(this.W, this.H, false); }
    else if (o > 0.031 && this.r.shadowMap.enabled) { this.r.shadowMap.enabled = false; this.gunes.castShadow = false; this.sahne.traverse((m) => { if (m.material) (Array.isArray(m.material) ? m.material : [m.material]).forEach((q) => q.needsUpdate = true); }); }
  }
  adim(dt) {
    if (this.yavasT > 0) { this.yavasT -= dt; dt *= this.yavasO; }
    this.z += dt; this.sarsinti *= Math.exp(-6 * dt);
    this._isAdim(dt);
    if (this.oyun) { if (this.oynuyor) this.oyun.adim(dt); else if (this.oyun.bosta) this.oyun.bosta(dt); }
    this._parcaAdim(dt); this._kamYer(); this._yaziAdim(dt);
  }
  /* Bölünmüş ekran: herkese kendi görüşü. Üsttekiler ters durur, karşında oturan düz görür. n=1 tam ekran.
     Dönen listede her görüşün p (kamera), b (baktığı yer), g (gölgenin ortası) alanını oyun günceller; e: üstüne yazı konan kutu */
  bol(n, fov = 58) {
    const Y = n === 1 ? [[0, 0, 1, 1]] : n === 2 ? [[0, 0, 1, 0.5], [0, 0.5, 1, 0.5, 1]] : n === 3 ? [[0, 0, 0.5, 0.5], [0.5, 0, 0.5, 0.5], [0, 0.5, 1, 0.5, 1]] : [[0, 0, 0.5, 0.5], [0.5, 0, 0.5, 0.5], [0, 0.5, 0.5, 0.5, 1], [0.5, 0.5, 0.5, 0.5, 1]];
    if (this.gozler) for (const g of this.gozler) g.e.remove();
    this.gozler = Y.map(([x, y, w, h, ters]) => { const e = document.createElement("div"); e.className = "goz" + (ters ? " ters" : "") + (n > 1 ? " bolunmus" : "") + (w < 1 ? " dar" : ""); e.style.cssText = `left:${x * 100}%;bottom:${y * 100}%;width:${w * 100}%;height:${h * 100}%`; this.yaziKat.append(e); const c = new T.PerspectiveCamera(fov, 1, 0.1, 260); if (ters) c.up.set(0, -1, 0); return { c, e, x, y, w, h, ters: !!ters, fov, p: new T.Vector3(0, 4, 8), b: new T.Vector3(), g: new T.Vector3() }; }); return this.gozler;
  }
  ciz() {
    if (!this.gozler) return this.r.render(this.sahne, this.cam); const r = this.r, W = this.W, H = this.H; r.setScissorTest(true);
    for (const g of this.gozler) { const c = g.c, a = g.w * W / (g.h * H), t = Math.tan(g.fov * Math.PI / 360); c.aspect = a; c.fov = Math.min(96, Math.atan(Math.max(t, t * 0.72 / a)) * 360 / Math.PI); c.updateProjectionMatrix(); c.position.copy(g.p); if (this.sarsinti > 0.001) c.position.y += sal(this.sarsinti); c.lookAt(g.b); this.gunesYer(g.g.x, g.g.y, g.g.z); r.setViewport(g.x * W, g.y * H, g.w * W, g.h * H); r.setScissor(g.x * W, g.y * H, g.w * W, g.h * H); r.render(this.sahne, c); }
    r.setScissorTest(false); r.setViewport(0, 0, W, H);
  }
  /* Test: gerçek zamandan bağımsız ilerlet */
  ilerle(sn, f) { const d = 1 / 60; for (let t = 0; t < sn; t += d) { f && f(d); this.adim(d); } this.ciz(); }

  /* ---- girdi ---- */
  _girdi() {
    const P = new Map(), k = this.kap;
    /* Oyun ekranı dönük durabilir (ekran.js): dokunuşu ortadan geri çevir */
    const yap = (e) => { const r = k.getBoundingClientRect(), a = this.donus * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2, W = k.clientWidth, H = k.clientHeight, px = dx * c + dy * s + W / 2, py = dy * c - dx * s + H / 2; return { px, py, x: px / W * 2 - 1, y: 1 - py / H * 2, id: e.pointerId }; };
    const ver = (ad, ...a) => { if (this.girdiYolu) return this.girdiYolu(ad, a); if (this.oynuyor && this.oyun && this.oyun[ad]) this.oyun[ad](...a); };
    k.addEventListener("pointerdown", (e) => {
      if (e.target !== this.r.domElement) return; e.preventDefault();
      const p = yap(e); p.t = performance.now(); p.yol = [[p.px, p.py, p.t]]; P.set(e.pointerId, p); ver("bas", p);
    });
    window.addEventListener("pointermove", (e) => {
      const b = P.get(e.pointerId); if (!b) return; const p = yap(e), dx = p.px - (b.sx ?? b.px), dy = p.py - (b.sy ?? b.py); b.sx = p.px; b.sy = p.py;
      b.yol.push([p.px, p.py, performance.now()]); if (b.yol.length > 60) b.yol.splice(1, 1);
      ver("surukle", p, dx, dy, b);
      const kx = p.px - (b.kx ?? b.px), ky = p.py - (b.ky ?? b.py);
      if (Math.max(Math.abs(kx), Math.abs(ky)) > 26) { b.kx = p.px; b.ky = p.py; const y = Math.abs(kx) > Math.abs(ky) ? (kx > 0 ? "sag" : "sol") : (ky > 0 ? "asagi" : "yukari"); if (y !== b.sonY) { b.sonY = y; ver("kaydir", y, b); } }
    }, { passive: true });
    const birak = (e) => { const b = P.get(e.pointerId); if (!b) return; P.delete(e.pointerId); const p = yap(e); ver("birak", p, { dx: p.px - b.px, dy: p.py - b.py, sure: (performance.now() - b.t) / 1000, yol: b.yol, bas: b, iptal: e.type === "pointercancel" }); };
    window.addEventListener("pointerup", birak); window.addEventListener("pointercancel", birak);
    const Y = { ArrowLeft: "sol", ArrowRight: "sag", ArrowUp: "yukari", ArrowDown: "asagi", KeyA: "sol", KeyD: "sag", KeyW: "yukari", KeyS: "asagi" };
    this.tuslar = new Set();
    window.addEventListener("keydown", (e) => { if (!this.oynuyor || !this.oyun) return; const y = Y[e.code]; if (y || e.code === "Space") e.preventDefault(); if (y) this.tuslar.add(y); if (e.repeat) return; if (y) ver("kaydir", y, null); ver("tus", e.code); });
    window.addEventListener("keyup", (e) => { this.tuslar.delete(Y[e.code]); ver("tusBirak", e.code); });
    window.addEventListener("blur", () => this.tuslar.clear());
  }
  yon(p) { return _v.set(p.x, p.y, 0.5).unproject(this.cam).sub(this.cam.position).normalize(); }
  /* İki kişilikte dokunan kim: ayrı telefonda belli, aynı telefonda ekranın yarısından */
  kim(p, yer) { return p.o === undefined ? (yer ? 1 : 0) : p.o; }
  /* Ekran noktasını düzleme indir: eksen "y" → yatay zemin, "z" → dik duvar */
  isin(p, eksen, deger) {
    const o = p.r ? _w.fromArray(p.r) : this.cam.position, d = p.r ? _v.fromArray(p.r, 3) : this.yon(p), t = (deger - o[eksen]) / d[eksen];
    return new T.Vector3(o.x + d.x * t, o.y + d.y * t, o.z + d.z * t);
  }
}
