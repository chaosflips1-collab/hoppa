/* Ses: efektler ve oyun başına üretilen hafif müzik (dosya yok, hepsi WebAudio) */
const zar = Math.random; // çevrim içi maçta tohumlu zarı tüketmesin
let ac = null, efektG, muzikG, zaman = 0, adimNo = 0, calan = null, zamanlayici = 0;
export const ayar = { efekt: true, muzik: true, titresim: true };

function hazir() {
  if (!ac) {
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return false;
    ac = new A();
    const sik = ac.createDynamicsCompressor(); sik.threshold.value = -16; sik.connect(ac.destination);
    efektG = ac.createGain(); efektG.connect(sik);
    muzikG = ac.createGain(); muzikG.gain.value = 0.32; muzikG.connect(sik);
  }
  if (ac.state === "suspended") ac.resume().catch(() => {});
  return true;
}
function calNota(hedef, f, t, sure, tip, guc, kay) {
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = tip; o.frequency.setValueAtTime(f, t);
  if (kay) o.frequency.exponentialRampToValueAtTime(kay, t + sure);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(guc, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + sure);
  o.connect(g); g.connect(hedef); o.start(t); o.stop(t + sure + 0.03);
}
let gurultuB = null;
function gurultu(hedef, t, sure, guc, f, q) {
  if (!gurultuB) { gurultuB = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = gurultuB.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = zar() * 2 - 1; }
  const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = gurultuB; b.type = "bandpass"; b.frequency.value = f; b.Q.value = q || 0.8;
  g.gain.setValueAtTime(guc, t); g.gain.exponentialRampToValueAtTime(0.0001, t + sure);
  s.connect(b); b.connect(g); g.connect(hedef); s.start(t, zar() * 0.5, sure + 0.02);
}
export function ses(f, sure = 0.15, tip = "triangle", guc = 0.16, kay = 0) {
  if (!ayar.efekt || !hazir()) return; calNota(efektG, f, ac.currentTime, sure, tip, guc, kay);
}
export function hisirti(sure = 0.2, guc = 0.2, f = 1200, q = 0.8) { if (ayar.efekt && hazir()) gurultu(efektG, ac.currentTime, sure, guc, f, q); }
const DIZI = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
/* Seri uzadıkça tırmanan nota */
export function tirman(n, guc = 0.17) { const f = 523.25 * Math.pow(2, DIZI[Math.min(DIZI.length - 1, Math.max(0, Math.round(n) || 0))] / 12); ses(f, 0.28, "triangle", guc); ses(f * 2, 0.18, "sine", guc * 0.4); }
export const E = {
  tik() { ses(660, 0.07, "triangle", 0.1, 880); },
  zip() { ses(300, 0.18, "sine", 0.2, 720); },
  pof() { hisirti(0.16, 0.25, 900); ses(180, 0.14, "sine", 0.2, 80); },
  carp() { hisirti(0.4, 0.4, 420, 0.5); ses(150, 0.45, "sawtooth", 0.13, 45); },
  altin() { ses(988, 0.09, "square", 0.05); setTimeout(() => ses(1319, 0.3, "square", 0.05), 70); },
  basari() { [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => ses(f, 0.3, "triangle", 0.15), i * 85)); },
  uzgun() { [440, 370, 294].forEach((f, i) => setTimeout(() => ses(f, 0.32, "triangle", 0.14), i * 150)); },
  vur() { ses(420, 0.09, "square", 0.08, 160); hisirti(0.07, 0.3, 2400); },
  islik() { ses(2300, 0.28, "square", 0.035, 2450); }
};
export function titre(p) { if (ayar.titresim && navigator.vibrate) try { navigator.vibrate(p); } catch (e) {} }

/* Müzik: 4 akorluk döngü, marimba arpeji, bas ve vurmalı. Ezgi her oyunda tohumdan türer. */
const AKOR = [[[0, 4, 7], [9, 12, 16], [5, 9, 12], [7, 11, 14]], [[0, 4, 7], [7, 11, 14], [9, 12, 16], [5, 9, 12]], [[0, 3, 7], [8, 12, 15], [3, 7, 10], [10, 14, 17]]];
export function muzik(p) {
  muzikDur(); calan = p || null; if (!p || !ayar.muzik || !hazir()) return;
  let r = p.tohum || 1; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  const ak = AKOR[p.akor || 0], kok = 220 * Math.pow(2, (p.kok || 0) / 12), onalti = 60 / (p.tempo || 112) / 4;
  const ezgi = Array.from({ length: 64 }, (_, i) => (i % 4 === 0 ? rnd() < 0.85 : i % 2 === 0 ? rnd() < 0.55 : rnd() < 0.14) ? Math.floor(rnd() * 5) : -1);
  zaman = ac.currentTime + 0.12; adimNo = 0;
  zamanlayici = setInterval(() => {
    if (ac.state !== "running") { zaman = ac.currentTime + 0.1; return; }
    if (zaman < ac.currentTime - 0.3) zaman = ac.currentTime + 0.05;
    while (zaman < ac.currentTime + 0.22) {
      const i = adimNo % 64, a = ak[Math.floor(i / 16)], b = i % 16, st = (n) => kok * Math.pow(2, n / 12);
      if (b === 0 || b === 6 || b === 10) calNota(muzikG, st(a[0]) / 2, zaman, 0.26, "triangle", 0.42);
      if (b % 8 === 0) calNota(muzikG, 130, zaman, 0.13, "sine", 0.55, 42);
      if (b % 8 === 4) gurultu(muzikG, zaman, 0.09, 0.16, 1900);
      if (b % 2 === 0) gurultu(muzikG, zaman, 0.03, 0.06, 7500);
      if (b % 4 === 2) for (const n of a) calNota(muzikG, st(n), zaman, 0.13, "triangle", 0.09);
      const e = ezgi[adimNo % 128 < 96 ? i : 63 - i];
      if (e >= 0) { const f = st(e < 3 ? a[e] + 12 : a[e - 3] + 24); calNota(muzikG, f, zaman, 0.24, "sine", 0.26); calNota(muzikG, f * 4, zaman, 0.05, "sine", 0.05); }
      zaman += onalti; adimNo++;
    }
  }, 60);
}
export function muzikDur() { clearInterval(zamanlayici); zamanlayici = 0; }
export function muzikSur() { if (calan && !zamanlayici) muzik(calan); }
export function sesUyandir() { hazir(); }
