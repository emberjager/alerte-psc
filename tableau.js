// Le tableau : l'écran projeté, piloté par le formateur au clavier (ou à la télécommande).
(async () => {
  const C = window.CONTENU;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const FORMES = ['▲', '◆', '●', '■'];
  const NB_H = C.histoire.length, NB_B = C.boss.questions.length;
  const PV_MIN = 4; // le feu garde au moins 4 % de vie jusqu'à la dernière question

  // ─────────── les étapes du jeu, dans l'ordre
  const STEPS = [{ t: 'accueil' }];
  C.episodes.forEach((e) => {
    STEPS.push({ t: 'episode', e });
    C.histoire.forEach((q, i) => { if (q.ep === e.ep) STEPS.push({ t: 'question', boss: false, key: 'h' + i, n: i, q: q.q, r: q.r, c: q.c, expl: q.expl, notes: q.notes, duree: 30, image: e.image }); });
  });
  STEPS.push({ t: 'bascule' });
  C.boss.questions.forEach((q, i) => STEPS.push({ t: 'question', boss: true, key: 'b' + i, n: i, q: q.q, r: q.r, c: q.c, expl: q.rtn, duree: 30 }));
  STEPS.push({ t: 'victoire' }, { t: 'bilan' }, { t: 'final' });
  const I_BASCULE = STEPS.findIndex((s) => s.t === 'bascule');

  // ─────────── l'état de la partie, gardé dans le navigateur (survit à un rechargement)
  const SAVE = 'alerte-tableau';
  const nouvelle = () => ({ code: Array.from({ length: 4 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random() * 24)]).join(''), idx: 0, sub: null, res: {}, ouv: 0 });
  let S = JSON.parse(localStorage.getItem(SAVE) || 'null') || nouvelle();
  const save = () => localStorage.setItem(SAVE, JSON.stringify(S));
  const room = (p = '') => `rooms/${S.code}${p}`;

  const barre = () => { let s = 0; for (const k in S.res) if (k[0] === 'h') s += S.res[k].pct; return Math.min(100, (s / NB_H) * 100); };
  const pv = () => { let s = 0; for (const k in S.res) if (k[0] === 'b') s += S.res[k].dmg; return Math.max(0, 100 - s); };

  // ─────────── mise à l'échelle : une scène de 1600 × 900 qui remplit l'écran
  const scene = $('#scene');
  const echelle = () => { const k = Math.min(innerWidth / 1600, innerHeight / 900); scene.style.transform = `translate(-50%, -50%) scale(${k})`; };
  addEventListener('resize', echelle); echelle();

  // ─────────── connexion
  try { await Net.init(); } catch (e) { const er = $('#erreur'); er.hidden = false; er.innerHTML = `<h2>Connexion impossible</h2><p>${esc(e.message)}</p>`; return; }

  let joueurs = {}, reponses = {}, bots = {}, demo = false;
  let stopRep = null, chrono = null, animations = [], notesVisibles = false, dernierTic = null;
  const later = (fn, ms) => animations.push(setTimeout(fn, ms));
  const stopAnimations = () => { animations.forEach(clearTimeout); animations = []; };

  const nbJoueurs = () => Object.keys(joueurs).length + (demo ? 10 : 0);
  let stopJoueurs = Net.watch(room('/players'), (v) => { joueurs = v || {}; majJoueurs(); });
  const publier = (etat) => Net.set(room('/state'), { ...etat, maj: Date.now() });

  // adresse du téléphone (pour le QR code)
  function urlJoueur() {
    const info = Net.info;
    let base = location.href.replace(/[#?].*$/, '').replace(/[^/]*$/, '');
    if (info.mode === 'local' && /^(localhost|127\.)/.test(location.hostname)) base = `http://${info.ip}:${info.port}/`;
    return `${base}joueur.html?p=${S.code}`;
  }

  // ─────────── la barre du haut
  const hud = $('#hud'), jRemplie = $('#jauge-remplie'), jLabel = $('#jauge-label'), jValeur = $('#jauge-valeur'), jGain = $('#jauge-gain');
  function jauge(mode, val, sansAnim) {
    hud.hidden = false;
    hud.classList.toggle('boss', mode === 'boss');
    jLabel.textContent = mode === 'boss' ? `🔥 ${C.boss.nom}` : 'Progression de la salle';
    if (sansAnim) { jRemplie.style.transition = 'none'; void jRemplie.offsetWidth; }
    jRemplie.style.width = val + '%';
    jValeur.textContent = Math.round(val) + ' %';
    if (sansAnim) requestAnimationFrame(() => { jRemplie.style.transition = ''; });
  }
  function gainFlottant(txt) { jGain.textContent = txt; jGain.classList.remove('vu'); void jGain.offsetWidth; jGain.classList.add('vu'); }
  function majJoueurs() {
    const n = nbJoueurs();
    $('#joueurs-compte').textContent = `👥 ${n} joueur${n > 1 ? 's' : ''}`;
    const liste = $('#liste-joueurs');
    if (liste) {
      const noms = Object.values(joueurs).sort((a, b) => a.t - b.t).map((j) => `<span class="puce">${esc(j.nom)}</span>`).join('');
      liste.innerHTML = noms + (demo ? '<span class="puce demo">+ 10 joueurs de démo</span>' : '') || '<span class="attente">En attente des joueurs…</span>';
      $('#nb-accueil').textContent = n ? `${n} joueur${n > 1 ? 's' : ''} connecté${n > 1 ? 's' : ''}` : '';
    }
    if (STEPS[S.idx].t === 'question' && S.sub === 'open') majCompte(STEPS[S.idx]);
  }

  // ─────────── le boss
  const bossZone = $('#boss-zone'), boss = $('#boss');
  function bossTaille(hp) { boss.style.setProperty('--taille', (0.55 + 0.45 * hp / 100).toFixed(3)); }
  function bossEtat(etat) { boss.className = etat || ''; }
  function frapper(dmg) {
    bossEtat('touche'); later(() => bossEtat(''), 600);
    const d = $('#degats'); d.textContent = dmg > 0 ? `−${Math.round(dmg)}` : 'Raté !'; d.classList.remove('vu'); void d.offsetWidth; d.classList.add('vu');
  }
  // braises qui montent
  $('#braises').innerHTML = Array.from({ length: 18 }, (_, i) => `<span style="left:${(i * 53) % 100}%;animation-delay:${(i * 0.37) % 4}s;animation-duration:${3 + (i % 5) * 0.6}s"></span>`).join('');

  // ─────────── affichage d'une étape
  const contenu = $('#contenu');
  function fond(image, voile) {
    $('#fond').style.backgroundImage = image ? `url(images/${image})` : 'none';
    $('#voile-fond').className = voile || '';
  }

  function render(avance) {
    stopAnimations(); clearInterval(chrono);
    if (stopRep) { stopRep(); stopRep = null; }
    const st = STEPS[S.idx];
    Sons.couperAlerte(); // le signal FR-Alert s'arrête dès qu'on change d'écran
    document.body.dataset.etape = st.t;
    bossZone.hidden = true; bossEtat(''); $('#fumees').innerHTML = '';
    majNotes();

    if (st.t === 'accueil') {
      fond('crete.jpg', 'voile-gauche'); hud.hidden = true;
      const url = urlJoueur();
      const qr = qrcode(0, 'M'); qr.addData(url); qr.make();
      contenu.innerHTML = `<div class="accueil">
        <div class="titres">
          <div class="surtitre">PREMIERS SECOURS CITOYEN · PSC</div>
          <h1>Alerte et protection<br>des populations</h1>
          <p class="sous">Une histoire. La vôtre. Ici, à Brignoles.</p>
          <div class="logos"><img src="logos/aqua-sauvetage-varois-web.png" alt="Aqua’ Sauvetage Varois"><img src="logos/fnmns-cdf83-web.png" alt="FNMNS, Centre départemental de formation du Var"></div>
        </div>
        <div class="carte-qr">
          <div class="qr-titre">Scannez pour jouer</div>
          <div id="qr">${qr.createSvgTag(6, 0)}</div>
          <div class="qr-url">${esc(url.replace(/^https?:\/\//, ''))}</div>
          <div id="nb-accueil"></div>
          <div id="liste-joueurs"></div>
        </div>
      </div>`;
      majJoueurs();
      publier({ phase: 'accueil' });
    }

    else if (st.t === 'episode') {
      const e = st.e;
      fond(e.image, 'voile-gauche'); jauge('salle', barre(), true);
      contenu.innerHTML = `<div class="episode ${e.alerte ? 'alerte' : ''}">
        <div class="surtitre">ÉPISODE ${e.ep}</div>
        <h2>${esc(e.titre)}</h2>
        ${e.lignes.map((l) => `<p>${esc(l)}</p>`).join('')}
      </div>`;
      if (e.alerte && avance) { Sons.alerte(); document.body.classList.add('flash'); later(() => document.body.classList.remove('flash'), 4000); }
      publier({ phase: 'episode', ep: e.ep, titre: e.titre, alerte: !!e.alerte });
    }

    else if (st.t === 'question') {
      if (st.boss) { fond('crete.jpg', 'voile-boss'); bossZone.hidden = false; bossTaille(pv()); jauge('boss', pv(), true); }
      else { fond(st.image, 'voile-fort'); jauge('salle', barre(), true); }
      const num = st.boss ? `Contre le feu · ${st.n + 1} / ${NB_B}` : `Question ${st.n + 1} / ${NB_H}`;
      contenu.innerHTML = `<div class="question ${st.boss ? 'boss' : ''}">
        <div class="q-tete"><span class="q-num">${num}</span><span id="compte"></span></div>
        <h2 class="q-texte">${esc(st.q)}</h2>
        <div class="q-chrono"><div id="chrono">${st.duree}</div></div>
        <div class="reponses">${st.r.map((r, k) => `<div class="rep r${k + 1}" data-k="${k + 1}">
          <span class="forme">${FORMES[k]}</span><span class="txt">${esc(r)}</span><span class="nb"></span><div class="dist"></div></div>`).join('')}</div>
        <div class="explication" hidden></div>
      </div>`;
      if (S.sub === 'reveal' && S.res[st.key]) afficherCorrection(st, false);
      else ouvrir(st);
    }

    else if (st.t === 'bascule') {
      fond('crete.jpg', 'voile-boss');
      jauge('salle', barre(), true);
      contenu.innerHTML = `<div class="bascule"><h2 id="b-titre">La salle a tout donné…</h2><p id="b-sous"></p></div>`;
      publier({ phase: 'bascule' });
      later(() => { jauge('salle', 100); Sons.monte(); }, 400);
      later(() => { hud.classList.add('tremble'); Sons.grondement(); $('#b-titre').textContent = 'Mais le feu reprend !'; }, 2200);
      later(() => {
        hud.classList.remove('tremble'); jauge('boss', 100);
        bossZone.hidden = false; bossTaille(100); bossEtat('apparait'); Sons.gong();
        $('#b-sous').textContent = 'Répondez juste, et vite, pour l’éteindre.';
      }, 4200);
    }

    else if (st.t === 'victoire') {
      fond('crete.jpg', 'voile-boss'); jauge('boss', 0, true);
      bossZone.hidden = false; bossTaille(30);
      const tous = Object.values(S.res).filter((r) => r.n !== undefined);
      const bonnes = tous.length ? Math.round(tous.reduce((a, r) => a + r.pct, 0) / tous.length * 100) : 0;
      contenu.innerHTML = `<div class="victoire"><h2>Le feu est éteint !</h2><p>Bonnes réponses de la salle sur toute la partie : <b>${bonnes} %</b></p></div>`;
      publier({ phase: 'victoire' });
      bossEtat('eteint'); Sons.extinction();
      later(() => {
        $('#fumees').innerHTML = Array.from({ length: 9 }, (_, i) => `<span style="left:${30 + (i * 37) % 40}%;animation-delay:${i * 0.25}s"></span>`).join('');
      }, 800);
      later(() => { Sons.victoire(); contenu.querySelector('.victoire').classList.add('vu'); }, 2200);
    }

    else if (st.t === 'bilan') {
      const b = C.bilan;
      fond(null); hud.hidden = true;
      contenu.innerHTML = `<div class="bilan">
        <div class="b-texte">
          <div class="surtitre">ÉPISODE 4</div>
          <h2>${esc(b.titre)}</h2>
          <p class="b-sous">${esc(b.sous)}</p>
          <div class="chiffres">${b.chiffres.map(([n, l], i) => `<div class="chiffre" style="animation-delay:${0.3 + i * 0.5}s"><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join('')}</div>
          <p class="fralert" style="animation-delay:2.6s">${esc(b.fralert)}</p>
        </div>
        <div class="b-image" style="background-image:url(images/${b.image})"></div>
      </div>`;
      publier({ phase: 'bilan' });
    }

    else if (st.t === 'final') {
      fond('crete.jpg', 'voile-total'); hud.hidden = true;
      const [a, ...reste] = C.final.split('. ');
      contenu.innerHTML = `<div class="final"><p class="f1">${esc(a)}.</p><p class="f2">${esc(reste.join('. '))}</p></div>`;
      publier({ phase: 'final', texte: C.final });
    }
    save();
  }

  // ─────────── une question : ouverte, puis corrigée
  function idOuverture(st) { return `${st.key}-${S.ouv}`; }
  function valides(st) {
    const id = idOuverture(st);
    return Object.values({ ...reponses, ...bots }).filter((r) => r && r.id === id && r.c >= 1 && r.c <= 4);
  }
  function majCompte(st) {
    if (S.sub !== 'open') return;
    const n = valides(st).length, tot = nbJoueurs();
    const el = $('#compte'); if (el) el.textContent = `${n} réponse${n > 1 ? 's' : ''}${tot ? ' / ' + tot : ''}`;
    if (tot > 0 && n >= tot) fermer(st);
  }

  function ouvrir(st) {
    S.sub = 'open'; S.ouv++; S.debut = Date.now(); save();
    reponses = {}; bots = {};
    Net.set(room('/answers/' + st.key), null);
    stopRep = Net.watch(room('/answers/' + st.key), (v) => { reponses = v || {}; majCompte(st); });
    publier({ phase: 'question', key: st.key, id: idOuverture(st), q: st.q, r: st.r, duree: st.duree, boss: st.boss });
    dernierTic = null;
    chrono = setInterval(() => {
      const reste = Math.max(0, st.duree - (Date.now() - S.debut) / 1000);
      const s = Math.ceil(reste);
      const el = $('#chrono'); if (el) { el.textContent = s; el.classList.toggle('urgent', s <= 5); }
      if (s <= 5 && s > 0 && s !== dernierTic) { dernierTic = s; Sons.tic(); }
      if (reste <= 0) fermer(st);
    }, 100);
    if (demo) lancerDemo(st);
    majCompte(st);
  }

  // mode démo : 10 joueurs fictifs, pour tester le tableau sans téléphone
  function lancerDemo(st) {
    const id = idOuverture(st);
    for (let i = 0; i < 10; i++) {
      const ms = 1500 + Math.random() * st.duree * 700;
      const c = Math.random() < 0.75 ? st.c : 1 + Math.floor(Math.random() * 4);
      later(() => { if (S.sub === 'open' && idOuverture(st) === id) { bots['bot' + i] = { c, ms, id }; majCompte(st); } }, ms);
    }
  }

  function fermer(st) {
    if (S.sub !== 'open') return;
    clearInterval(chrono); stopAnimations();
    const reps = valides(st);
    const n = Math.max(reps.length, nbJoueurs());
    const bons = reps.filter((r) => r.c === st.c);
    const pct = n ? bons.length / n : 0;
    const vitesse = bons.length ? bons.reduce((a, r) => a + Math.max(0, 1 - r.ms / (st.duree * 1000)), 0) / bons.length : 0;
    const dist = [0, 0, 0, 0]; reps.forEach((r) => dist[r.c - 1]++);
    const res = { pct, dist, n: reps.length };
    if (st.boss) {
      const avant = pv();
      let dmg = (100 / NB_B) * pct * (0.8 + 0.4 * vitesse);
      if (st.n === NB_B - 1) dmg = avant; // la dernière question achève le feu
      else dmg = Math.max(0, Math.min(dmg, avant - PV_MIN));
      Object.assign(res, { dmg, avant });
    } else res.avant = barre();
    S.res[st.key] = res; S.sub = 'reveal'; save();
    publier({ phase: 'reveal', key: st.key, id: idOuverture(st), c: st.c, r: st.r, boss: st.boss, pct: Math.round(pct * 100) });
    afficherCorrection(st, true);
  }

  function afficherCorrection(st, anime) {
    const res = S.res[st.key];
    const q = contenu.querySelector('.question'); q.classList.add('revele');
    $('#chrono').textContent = '✔'; $('#chrono').classList.remove('urgent');
    const max = Math.max(1, ...res.dist);
    q.querySelectorAll('.rep').forEach((el) => {
      const k = Number(el.dataset.k);
      el.classList.toggle('bonne', k === st.c);
      el.querySelector('.nb').textContent = res.dist[k - 1];
      el.querySelector('.dist').style.width = (res.dist[k - 1] / max) * 100 + '%';
    });
    const ex = q.querySelector('.explication'); ex.hidden = false;
    ex.innerHTML = `<b>${Math.round(res.pct * 100)} % de bonnes réponses.</b> ${esc(st.expl)}`;
    $('#compte').textContent = `${res.n} réponse${res.n > 1 ? 's' : ''}`;
    if (st.boss) {
      const apres = Math.max(0, res.avant - res.dmg);
      if (anime) {
        Sons.revele();
        later(() => { frapper(res.dmg); if (res.dmg > 0) Sons.coup(); jauge('boss', apres); bossTaille(apres); }, 700);
      } else { jauge('boss', apres, true); bossTaille(apres); }
    } else {
      const apres = Math.min(100, res.avant + res.pct * 100 / NB_H);
      if (anime) {
        Sons.revele();
        later(() => { jauge('salle', apres); if (res.pct > 0) { Sons.monte(); gainFlottant(`+${Math.round(res.pct * 100 / NB_H)} %`); } }, 700);
      } else jauge('salle', apres, true);
    }
  }

  // ─────────── notes du formateur (touche N)
  function majNotes() {
    const st = STEPS[S.idx], el = $('#notes');
    let t = '';
    if (st.t === 'accueil') t = 'Accueil. « Pendant 45 minutes, on va vous raconter une histoire. Le personnage principal, c’est vous. » Faire scanner le QR code et taper son prénom.';
    if (st.t === 'episode') t = st.e.notes + (st.e.alerte ? '\n(Le son FR-Alert part tout seul en arrivant sur cet écran.)' : '');
    if (st.t === 'question') t = st.boss ? `RTN : ${st.expl}` : st.notes;
    if (st.t === 'bascule') t = 'La barre est pleine… mais le feu reprend. Toute la salle le combat ensemble : chaque bonne réponse le frappe.';
    if (st.t === 'victoire') t = 'Le feu est éteint. Féliciter la salle, puis : « Et maintenant, la vraie histoire. »';
    if (st.t === 'bilan') t = C.bilan.notes;
    if (st.t === 'final') t = 'Phrase finale. Laisser le silence, puis clôture.';
    el.innerHTML = `<div class="n-titre">Notes du formateur · étape ${S.idx + 1} / ${STEPS.length}</div>` + esc(t).replace(/\n/g, '<br>');
    el.hidden = !notesVisibles;
  }

  // ─────────── navigation
  function aller(i, avance) {
    i = Math.max(0, Math.min(STEPS.length - 1, i));
    // revenir en arrière efface les résultats des questions qu'on rejouera
    STEPS.forEach((s, j) => { if (j >= i && s.key) delete S.res[s.key]; });
    S.idx = i; S.sub = null; render(avance);
  }
  function suivant() {
    const st = STEPS[S.idx];
    if (st.t === 'question' && S.sub === 'open') return fermer(st);
    if (S.idx < STEPS.length - 1) aller(S.idx + 1, true);
  }

  addEventListener('keydown', (e) => {
    Sons.debloquer();
    if (e.repeat) return;
    const k = e.key;
    if ([' ', 'ArrowRight', 'PageDown', 'Enter'].includes(k)) { e.preventDefault(); suivant(); }
    else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); aller(S.idx - 1, false); }
    else if (k === 'n' || k === 'N') { notesVisibles = !notesVisibles; majNotes(); }
    else if (k === 'm' || k === 'M') { const m = Sons.basculerMuet(); flashAide(m ? 'Son coupé' : 'Son activé'); }
    else if (k === 'f' || k === 'F') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); }
    else if (k === 'd' || k === 'D') { demo = !demo; flashAide(demo ? 'Démo : 10 joueurs fictifs' : 'Démo arrêtée'); majJoueurs(); if (demo && STEPS[S.idx].t === 'question' && S.sub === 'open') lancerDemo(STEPS[S.idx]); }
    else if (k === 'Home') { if (confirm('Recommencer une nouvelle partie ? (nouveau QR code)')) { stopJoueurs(); Net.set(room(), null); S = nouvelle(); save(); joueurs = {}; stopJoueurs = Net.watch(room('/players'), (v) => { joueurs = v || {}; majJoueurs(); }); render(false); } }
  });
  addEventListener('click', () => Sons.debloquer());
  function flashAide(t) { const a = $('#aide'); const old = a.dataset.txt || a.textContent; a.dataset.txt = old; a.textContent = t; a.classList.add('vu'); clearTimeout(a._t); a._t = setTimeout(() => { a.textContent = old; a.classList.remove('vu'); }, 1500); }

  // reprise après rechargement : une question ouverte est rouverte
  if (S.sub === 'open') S.sub = null;
  render(false);
})();
