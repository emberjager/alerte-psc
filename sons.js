// Les sons du jeu, fabriqués dans le navigateur (aucun fichier audio).
// Le navigateur n'autorise le son qu'après une première touche ou un premier clic : Sons.debloquer().
const Sons = (() => {
  let ctx = null, muet = false, maitre = null, tonFR = null, enCours = null;

  function debloquer() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)(); maitre = ctx.createGain(); maitre.gain.value = 0.6; maitre.connect(ctx.destination);
      // le vrai signal d'alerte (853 + 960 Hz), chargé une fois ; s'il manque, on garde le son fabriqué
      fetch('sons/fr-alert.mp3').then((r) => r.arrayBuffer()).then((b) => ctx.decodeAudioData(b)).then((buf) => { tonFR = buf; }).catch(() => {});
    }
    if (ctx.state === 'suspended') ctx.resume();
  }
  const pret = () => ctx && !muet;

  // une note : forme d'onde, fréquence, début (s), durée (s), volume
  function note(type, f, t0, d, vol = 0.3, fFin) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, ctx.currentTime + t0);
    if (fFin) o.frequency.exponentialRampToValueAtTime(fFin, ctx.currentTime + t0 + d);
    g.gain.setValueAtTime(0, ctx.currentTime + t0);
    g.gain.linearRampToValueAtTime(vol, ctx.currentTime + t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t0 + d);
    o.connect(g); g.connect(maitre); o.start(ctx.currentTime + t0); o.stop(ctx.currentTime + t0 + d + 0.05);
  }
  // un souffle (bruit filtré)
  function bruit(t0, d, vol, filtre, fA, fB) {
    const n = Math.floor(ctx.sampleRate * d), buf = ctx.createBuffer(1, n, ctx.sampleRate), x = buf.getChannelData(0);
    for (let i = 0; i < n; i++) x[i] = Math.random() * 2 - 1;
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = buf; f.type = filtre; f.frequency.setValueAtTime(fA, ctx.currentTime + t0);
    if (fB) f.frequency.exponentialRampToValueAtTime(fB, ctx.currentTime + t0 + d);
    g.gain.setValueAtTime(0, ctx.currentTime + t0);
    g.gain.linearRampToValueAtTime(vol, ctx.currentTime + t0 + d * 0.2);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t0 + d);
    s.connect(f); f.connect(g); g.connect(maitre); s.start(ctx.currentTime + t0);
  }

  // coupe le signal FR-Alert s'il sonne encore (fondu de 0,3 s pour éviter un clac)
  function couperAlerte() {
    if (!enCours) return;
    const { s, g } = enCours, t = ctx.currentTime; enCours = null;
    g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t + 0.3);
    try { s.stop(t + 0.35); } catch (e) {}
  }

  return {
    debloquer, couperAlerte,
    basculerMuet() { muet = !muet; return muet; },
    get muet() { return muet; },
    // l'alerte sur les téléphones : le vrai signal si le fichier est chargé, sinon deux tons mêlés par impulsions
    alerte() {
      if (!pret()) return;
      couperAlerte();
      if (tonFR) { const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = tonFR; s.connect(g); g.connect(maitre); s.start(); enCours = { s, g }; s.onended = () => { if (enCours && enCours.s === s) enCours = null; }; return; }
      for (let i = 0; i < 8; i++) { const t = i * 0.5; note('square', 853, t, 0.4, 0.12); note('square', 960, t, 0.4, 0.12); }
    },
    tic() { if (pret()) note('square', 1200, 0, 0.05, 0.08); },
    revele() { if (pret()) { note('triangle', 660, 0, 0.25, 0.25); note('triangle', 880, 0.12, 0.35, 0.25); } },
    monte() { if (pret()) [523, 659, 784, 1047].forEach((f, i) => note('triangle', f, i * 0.08, 0.3, 0.22)); },
    coup() { if (pret()) { bruit(0, 0.35, 0.6, 'lowpass', 1800, 200); note('sine', 160, 0, 0.4, 0.5, 45); } },
    grondement() { if (pret()) { bruit(0, 2.4, 0.5, 'lowpass', 300, 900); note('sawtooth', 55, 0, 2.2, 0.2, 40); note('sawtooth', 58, 0.1, 2.2, 0.15, 42); } },
    gong() { if (pret()) { note('sine', 98, 0, 3, 0.5); note('sine', 196, 0, 2, 0.2); note('sine', 293, 0, 1.5, 0.1); } },
    extinction() { if (pret()) bruit(0, 3, 0.35, 'highpass', 3000, 800); },
    victoire() {
      if (!pret()) return;
      [[392, 0], [523, 0.15], [659, 0.3], [784, 0.45]].forEach(([f, t]) => note('triangle', f, t, 0.3, 0.25));
      [523, 659, 784, 1047].forEach((f) => note('triangle', f, 0.7, 1.6, 0.18));
    },
  };
})();
