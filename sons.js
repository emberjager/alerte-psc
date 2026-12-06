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

  // une note : forme d'onde, fréquence, début (s), durée (s), volume ; dest = où brancher (par défaut le volume général)
  function note(type, f, t0, d, vol = 0.3, fFin, dest) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, ctx.currentTime + t0);
    if (fFin) o.frequency.exponentialRampToValueAtTime(fFin, ctx.currentTime + t0 + d);
    g.gain.setValueAtTime(0, ctx.currentTime + t0);
    g.gain.linearRampToValueAtTime(vol, ctx.currentTime + t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t0 + d);
    o.connect(g); g.connect(dest || maitre); o.start(ctx.currentTime + t0); o.stop(ctx.currentTime + t0 + d + 0.05);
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

  // coupe le signal d'alerte s'il sonne encore (fondu de 0,3 s pour éviter un clac)
  // tous les sons d'alerte passent par un « bus » qu'on peut fermer d'un coup, y compris les sons fabriqués
  function couperAlerte() {
    if (!enCours) return;
    const { s, g } = enCours, t = ctx.currentTime; enCours = null;
    g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t + 0.3);
    if (s) try { s.stop(t + 0.35); } catch (e) {}
    setTimeout(() => { try { g.disconnect(); } catch (e) {} }, 500);
  }
  function bus(s, duree) {
    const g = ctx.createGain(); g.connect(maitre); enCours = { s, g };
    setTimeout(() => { if (enCours && enCours.g === g) enCours = null; }, duree * 1000 + 200);
    return g;
  }
  // sirène du réseau national d'alerte (raccourcie) : son montant et descendant, 3 cycles séparés de 1 s
  function sna(g) {
    for (let c = 0; c < 3; c++) {
      const t0 = ctx.currentTime + c * 4.5, o = ctx.createOscillator(), v = ctx.createGain();
      o.type = 'sawtooth'; o.frequency.setValueAtTime(220, t0);
      o.frequency.linearRampToValueAtTime(620, t0 + 1.7); o.frequency.linearRampToValueAtTime(380, t0 + 2.4);
      o.frequency.linearRampToValueAtTime(620, t0 + 3); o.frequency.linearRampToValueAtTime(220, t0 + 3.5);
      v.gain.setValueAtTime(0, t0); v.gain.linearRampToValueAtTime(0.18, t0 + 0.4); v.gain.setValueAtTime(0.18, t0 + 3.1); v.gain.linearRampToValueAtTime(0, t0 + 3.5);
      o.connect(v); v.connect(g); o.start(t0); o.stop(t0 + 3.6);
    }
  }
  // corne de brume des barrages : sons graves de 2 s, coupés de 3 s de silence
  function corne(g) {
    for (let c = 0; c < 4; c++) { const t = c * 5; note('sawtooth', 110, t, 2.2, 0.22, 0, g); note('sawtooth', 165, t, 2.2, 0.12, 0, g); note('square', 82, t, 2.2, 0.1, 0, g); }
  }

  return {
    debloquer, couperAlerte,
    basculerMuet() { muet = !muet; return muet; },
    get muet() { return muet; },
    // un signal d'alerte : 'fralert' (téléphones), 'sna' (sirène), 'corne' (corne de brume des barrages)
    alerte(type = 'fralert') {
      if (!pret()) return;
      couperAlerte();
      if (type === 'sna') return sna(bus(null, 14));
      if (type === 'corne') return corne(bus(null, 18));
      if (tonFR) { const s = ctx.createBufferSource(); s.buffer = tonFR; s.connect(bus(s, tonFR.duration)); s.start(); return; }
      const g = bus(null, 4);
      for (let i = 0; i < 8; i++) { const t = i * 0.5; note('square', 853, t, 0.4, 0.12, 0, g); note('square', 960, t, 0.4, 0.12, 0, g); }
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
