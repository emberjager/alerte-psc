// Le tableau : l'écran projeté, piloté par le formateur au clavier (ou à la télécommande).
// Parcours : accueil → menu des situations (au choix, dans l'ordre voulu) → points clés → phrase finale.
(async () => {
  const C = window.CONTENU;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const FORMES = ['▲', '◆', '●', '■'];
  const DUREE = 30;   // secondes par question
  const PV_MIN = 4;   // le feu garde au moins 4 % de vie jusqu'à la dernière question
  const SITS = C.situations;
  const NB_CARTES = SITS.length + 1; // les situations + la carte « Points clés »
  const sitDe = (id) => SITS.find((s) => s.id === id);

  // ─────────── les étapes d'un parcours : accueil, menu, une situation, ou les points clés
  function etapes(liste) {
    if (liste === 'accueil') return [{ t: 'accueil' }];
    if (liste === 'menu') return [{ t: 'menu' }];
    if (liste === 'cles') return [...C.cles.map((c, n) => ({ t: 'cle', n, c })), { t: 'final' }];
    const s = sitDe(liste); if (!s) return [{ t: 'menu' }];
    const out = []; let image = s.image, n = 0;
    const nbQ = s.etapes.filter((e) => !e.ecran).length;
    s.etapes.forEach((e) => {
      if (e.ecran) { image = e.ecran.image || image; out.push({ t: 'episode', e: e.ecran, s }); }
      else { out.push({ t: 'question', boss: false, key: `${s.id}-q${n}`, n, total: nbQ, ...e, image, s }); n++; }
    });
    if (s.boss) {
      out.push({ t: 'bascule', s });
      s.boss.questions.forEach((q, i) => out.push({ t: 'question', boss: true, key: `${s.id}-b${i}`, n: i, total: s.boss.questions.length, ...q, s }));
      out.push({ t: 'victoire', s });
    }
    if (s.bilan) out.push({ t: 'bilan', s });
    out.push({ t: 'fin', s });
    return out;
  }

  // ─────────── l'état de la partie, gardé dans le navigateur (survit à un rechargement)
  const SAVE = 'alerte-tableau-v2';
  const nouvelle = () => ({ code: Array.from({ length: 4 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random() * 24)]).join(''), liste: 'accueil', idx: 0, sub: null, res: {}, ouv: 0, faits: [], sel: 0 });
  let S = null;
  try { S = JSON.parse(localStorage.getItem(SAVE) || 'null'); } catch (e) { S = null; }
  if (!S || !S.code || !S.liste) S = nouvelle();
  let STEPS = etapes(S.liste);
  if (S.idx >= STEPS.length) { S.liste = 'menu'; S.idx = 0; STEPS = etapes('menu'); }
  const save = () => localStorage.setItem(SAVE, JSON.stringify(S));
  const room = (p = '') => `rooms/${S.code}${p}`;
  const cur = () => STEPS[S.idx];

  // barre de la situation en cours (moyenne des bonnes réponses) et vie du feu
  const somme = (prefixe, champ) => Object.keys(S.res).filter((k) => k.startsWith(prefixe)).reduce((a, k) => a + S.res[k][champ], 0);
  const barre = (st) => Math.min(100, somme(`${st.s.id}-q`, 'pct') / st.total * 100);
  const pv = (s) => Math.max(0, 100 - somme(`${s.id}-b`, 'dmg'));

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
  const suivreJoueurs = () => Net.watch(room('/players'), (v) => { joueurs = v || {}; majJoueurs(); });
  let stopJoueurs = suivreJoueurs();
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
  function jauge(mode, val, sansAnim, nom) {
    hud.hidden = false;
    hud.classList.toggle('boss', mode === 'boss');
    jLabel.textContent = mode === 'boss' ? `🔥 ${nom}` : 'Progression de la salle';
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
      const noms = Object.values(joueurs).filter((j) => j && j.nom).sort((a, b) => a.t - b.t).map((j) => `<span class="puce">${esc(j.nom)}</span>`).join('');
      liste.innerHTML = (noms + (demo ? '<span class="puce demo">+ 10 joueurs de démo</span>' : '')) || '<span class="attente">En attente des joueurs…</span>';
      $('#nb-accueil').textContent = n ? `${n} joueur${n > 1 ? 's' : ''} connecté${n > 1 ? 's' : ''}` : '';
    }
    const st = cur();
    if (st.t === 'question' && S.sub === 'open') majCompte(st);
  }

  // ─────────── le boss
  const bossZone = $('#boss-zone'), boss = $('#boss');
  function bossTaille(hp) { boss.style.setProperty('--taille', (0.55 + 0.45 * hp / 100).toFixed(3)); }
  function bossEtat(etat) { boss.className = etat || ''; }
  function frapper(dmg) {
    bossEtat('touche'); later(() => bossEtat(''), 600);
    const d = $('#degats'); d.textContent = dmg > 0 ? `−${Math.round(dmg)}` : 'Raté !'; d.classList.remove('vu'); void d.offsetWidth; d.classList.add('vu');
  }
  $('#braises').innerHTML = Array.from({ length: 18 }, (_, i) => `<span style="left:${(i * 53) % 100}%;animation-delay:${(i * 0.37) % 4}s;animation-duration:${3 + (i % 5) * 0.6}s"></span>`).join('');

  // ─────────── le fond : une image, ou à défaut la couleur et l'icône de la situation
  const contenu = $('#contenu'), fondEl = $('#fond');
  function fond(image, voile, s) {
    fondEl.style.backgroundImage = image ? `url(images/${image})` : '';
    fondEl.className = image ? '' : `sans-image theme-${s ? s.theme : 'neutre'}`;
    fondEl.dataset.icone = !image && s ? s.icone : '';
    $('#voile-fond').className = voile || '';
  }

  // ─────────── affichage d'une étape
  function render(avance) {
    stopAnimations(); clearInterval(chrono);
    if (stopRep) { stopRep(); stopRep = null; }
    Sons.couperAlerte(); // le signal d'alerte s'arrête dès qu'on change d'écran
    document.body.classList.remove('flash'); hud.classList.remove('tremble');
    const st = cur();
    document.body.dataset.etape = st.t;
    bossZone.hidden = true; bossEtat(''); $('#fumees').innerHTML = '';
    majNotes(); majAide();

    if (st.t === 'accueil') {
      fond('crete.jpg', 'voile-gauche'); hud.hidden = true;
      const url = urlJoueur();
      const qr = qrcode(0, 'M'); qr.addData(url); qr.make();
      contenu.innerHTML = `<div class="accueil">
        <div class="titres">
          <div class="surtitre">PREMIERS SECOURS CITOYEN · PSC</div>
          <h1>Alerte et protection<br>des populations</h1>
          <p class="sous">Des situations. Vos réflexes. Ici, dans le Var.</p>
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

    else if (st.t === 'menu') {
      fond('crete.jpg', 'voile-total'); hud.hidden = true;
      const cartes = SITS.map((s, i) => {
        const nbQ = s.etapes.filter((e) => !e.ecran).length;
        const fait = S.faits.includes(s.id);
        return `<button class="carte theme-${s.theme} ${i === S.sel ? 'choisie' : ''} ${fait ? 'faite' : ''}" data-i="${i}">
          <span class="c-num">${i + 1}</span>${fait ? '<span class="c-fait">✔ jouée</span>' : ''}
          <span class="c-icone">${s.icone}</span><span class="c-titre">${esc(s.titre)}</span>
          <span class="c-consigne">${esc(s.consigne)}</span>
          <span class="c-info">${nbQ} questions${s.boss ? ' + le boss' : ''}</span></button>`;
      }).join('');
      const iC = SITS.length;
      contenu.innerHTML = `<div class="menu">
        <div class="surtitre">ALERTE ET PROTECTION DES POPULATIONS</div>
        <h2>Choisissez une situation</h2>
        <div class="cartes">${cartes}</div>
        <button class="carte cles ${S.sel === iC ? 'choisie' : ''}" data-i="${iC}"><span class="c-num">${iC + 1}</span><span class="c-icone">⭐</span><span class="c-titre">Points clés à retenir</span><span class="c-consigne">Numéros d’urgence, signaux d’alerte, réflexes</span></button>
      </div>`;
      contenu.querySelectorAll('.carte').forEach((b) => b.addEventListener('click', () => { Sons.debloquer(); S.sel = Number(b.dataset.i); lancer(S.sel); }));
      publier({ phase: 'menu' });
    }

    else if (st.t === 'episode') {
      const e = st.e, s = st.s;
      const q0 = STEPS.slice(S.idx).find((x) => x.t === 'question');
      fond(e.image, 'voile-gauche', s); jauge('salle', q0 ? barre(q0) : 0, true);
      contenu.innerHTML = `<div class="episode ${e.alerte ? 'alerte' : ''}">
        <div class="surtitre">${s.icone} ${esc(s.titre.toUpperCase())}</div>
        <h2>${esc(e.titre)}</h2>
        ${e.lignes.map((l) => `<p>${esc(l)}</p>`).join('')}
      </div>`;
      if (e.alerte && avance) {
        Sons.alerte(e.alerte);
        if (e.alerte === 'fralert') { document.body.classList.add('flash'); later(() => document.body.classList.remove('flash'), 4000); }
      }
      publier({ phase: 'episode', sit: s.titre, titre: e.titre, alerte: e.alerte || '' });
    }

    else if (st.t === 'question') {
      const s = st.s;
      if (st.boss) { fond('crete.jpg', 'voile-boss'); bossZone.hidden = false; bossTaille(pv(s)); jauge('boss', pv(s), true, s.boss.nom); }
      else { fond(st.image, 'voile-fort', s); jauge('salle', barre(st), true); }
      const num = st.boss ? `Contre le feu · ${st.n + 1} / ${st.total}` : `${esc(s.titre)} · question ${st.n + 1} / ${st.total}`;
      contenu.innerHTML = `<div class="question ${st.boss ? 'boss' : ''}">
        <div class="q-tete"><span class="q-num">${num}</span><span id="compte"></span></div>
        <h2 class="q-texte">${esc(st.q)}</h2>
        <div class="q-chrono"><div id="chrono">${DUREE}</div></div>
        <div class="reponses">${st.r.map((r, k) => `<div class="rep r${k + 1}" data-k="${k + 1}">
          <span class="forme">${FORMES[k]}</span><span class="txt">${esc(r)}</span><span class="nb"></span><div class="dist"></div></div>`).join('')}</div>
        <div class="explication" hidden></div>
      </div>`;
      if (S.sub === 'reveal' && S.res[st.key]) afficherCorrection(st, false);
      else ouvrir(st);
    }

    else if (st.t === 'bascule') {
      const s = st.s;
      fond('crete.jpg', 'voile-boss');
      const q0 = STEPS.find((x) => x.t === 'question' && !x.boss);
      jauge('salle', q0 ? barre(q0) : 0, true);
      contenu.innerHTML = `<div class="bascule"><h2 id="b-titre">La salle a tout donné…</h2><p id="b-sous"></p></div>`;
      publier({ phase: 'bascule' });
      later(() => { jauge('salle', 100); Sons.monte(); }, 400);
      later(() => { hud.classList.add('tremble'); Sons.grondement(); $('#b-titre').textContent = 'Mais le feu reprend !'; }, 2200);
      later(() => {
        hud.classList.remove('tremble'); jauge('boss', 100, false, s.boss.nom);
        bossZone.hidden = false; bossTaille(100); bossEtat('apparait'); Sons.gong();
        $('#b-sous').textContent = 'Répondez juste, et vite, pour l’éteindre.';
      }, 4200);
    }

    else if (st.t === 'victoire') {
      const s = st.s;
      fond('crete.jpg', 'voile-boss'); jauge('boss', 0, true, s.boss.nom);
      bossZone.hidden = false; bossTaille(30);
      contenu.innerHTML = `<div class="victoire"><h2>${esc(C.victoireFeu)}</h2><p>Bonnes réponses de la salle sur ce feu : <b>${pctSituation(s)} %</b></p></div>`;
      publier({ phase: 'victoire' });
      bossEtat('eteint'); Sons.extinction();
      later(() => {
        $('#fumees').innerHTML = Array.from({ length: 9 }, (_, i) => `<span style="left:${30 + (i * 37) % 40}%;animation-delay:${i * 0.25}s"></span>`).join('');
      }, 800);
      later(() => { Sons.victoire(); const v = contenu.querySelector('.victoire'); if (v) v.classList.add('vu'); }, 2200);
    }

    else if (st.t === 'bilan') {
      const b = st.s.bilan;
      fond(null); fondEl.className = 'sans-image theme-neutre'; hud.hidden = true;
      contenu.innerHTML = `<div class="bilan">
        <div class="b-texte">
          <div class="surtitre">LA VRAIE HISTOIRE</div>
          <h2>${esc(b.titre)}</h2>
          <p class="b-sous">${esc(b.sous)}</p>
          <div class="chiffres">${b.chiffres.map(([n, l], i) => `<div class="chiffre" style="animation-delay:${0.3 + i * 0.5}s"><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join('')}</div>
          <p class="fralert" style="animation-delay:2.6s">${esc(b.fralert)}</p>
        </div>
        ${b.image ? `<div class="b-image" style="background-image:url(images/${b.image})"></div>` : ''}
      </div>`;
      publier({ phase: 'bilan' });
    }

    else if (st.t === 'fin') {
      const s = st.s, pct = pctSituation(s);
      fond(s.image, 'voile-total', s); hud.hidden = true;
      contenu.innerHTML = `<div class="fin-sit">
        <div class="surtitre">${s.icone} ${esc(s.titre.toUpperCase())} · TERMINÉ</div>
        <h2>${pct} % de bonnes réponses</h2>
        <div class="retenir"><b>À retenir</b><p>${esc(s.retenir)}</p></div>
        <p class="suite">Espace : retour au menu</p>
      </div>`;
      publier({ phase: 'fin', sit: s.titre, pct, retenir: s.retenir });
    }

    else if (st.t === 'cle') {
      const c = st.c;
      fond('crete.jpg', 'voile-total'); hud.hidden = true;
      contenu.innerHTML = `<div class="cle">
        <div class="surtitre">POINTS CLÉS · ${st.n + 1} / ${C.cles.length}</div>
        <h2>${c.icone} ${esc(c.titre)}</h2>
        <div class="blocs">${c.blocs.map((b) => `<div class="bloc"><h3>${esc(b.t)}</h3><ul>${b.l.map((l) => `<li>${esc(l)}</li>`).join('')}</ul></div>`).join('')}</div>
      </div>`;
      publier({ phase: 'cle', titre: c.titre, n: st.n + 1, total: C.cles.length });
    }

    else if (st.t === 'final') {
      fond('crete.jpg', 'voile-total'); hud.hidden = true;
      contenu.innerHTML = `<div class="final"><p class="f1">Alerter. Se mettre en sécurité. Suivre les consignes.</p><p class="f2">${esc(C.final)}</p></div>`;
      publier({ phase: 'final', texte: C.final });
    }
    save();
  }

  // pourcentage de bonnes réponses de la salle sur toute une situation (questions + boss)
  function pctSituation(s) {
    const r = Object.keys(S.res).filter((k) => k.startsWith(s.id + '-')).map((k) => S.res[k]);
    return r.length ? Math.round(r.reduce((a, x) => a + x.pct, 0) / r.length * 100) : 0;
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
    publier({ phase: 'question', key: st.key, id: idOuverture(st), q: st.q, r: st.r, duree: DUREE, debut: S.debut, boss: st.boss });
    dernierTic = null;
    chrono = setInterval(() => {
      const reste = Math.max(0, DUREE - (Date.now() - S.debut) / 1000);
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
      const ms = 1500 + Math.random() * DUREE * 700;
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
    const vitesse = bons.length ? bons.reduce((a, r) => a + Math.max(0, 1 - r.ms / (DUREE * 1000)), 0) / bons.length : 0;
    const dist = [0, 0, 0, 0]; reps.forEach((r) => dist[r.c - 1]++);
    const res = { pct, dist, n: reps.length };
    if (st.boss) {
      const avant = pv(st.s);
      let dmg = (100 / st.total) * pct * (0.8 + 0.4 * vitesse);
      if (st.n === st.total - 1) dmg = avant; // la dernière question achève le feu
      else dmg = Math.max(0, Math.min(dmg, avant - PV_MIN));
      Object.assign(res, { dmg, avant });
    } else res.avant = barre(st);
    S.res[st.key] = res; S.sub = 'reveal'; save();
    publier({ phase: 'reveal', key: st.key, id: idOuverture(st), c: st.c, r: st.r, boss: st.boss, pct: Math.round(pct * 100) });
    afficherCorrection(st, true);
  }

  function afficherCorrection(st, anime) {
    const res = S.res[st.key];
    const q = contenu.querySelector('.question'); if (!q) return;
    q.classList.add('revele');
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
        later(() => { frapper(res.dmg); if (res.dmg > 0) Sons.coup(); jauge('boss', apres, false, st.s.boss.nom); bossTaille(apres); }, 700);
      } else { jauge('boss', apres, true, st.s.boss.nom); bossTaille(apres); }
    } else {
      const apres = Math.min(100, res.avant + res.pct * 100 / st.total);
      if (anime) {
        Sons.revele();
        later(() => { jauge('salle', apres); if (res.pct > 0) { Sons.monte(); gainFlottant(`+${Math.round(res.pct * 100 / st.total)} %`); } }, 700);
      } else jauge('salle', apres, true);
    }
  }

  // ─────────── notes du formateur (touche N) et aide en bas de l'écran
  function majNotes() {
    const st = cur(), el = $('#notes');
    let t = '';
    if (st.t === 'accueil') t = 'Accueil. « On va vivre plusieurs situations. Le personnage principal, c’est vous. » Faire scanner le QR code et taper son prénom.';
    if (st.t === 'menu') t = 'Menu. Choisir une situation (← → puis Espace, ou touches 1 à 5, ou clic). Chaque situation dure environ 5 minutes. Finir par les points clés (5).';
    if (st.t === 'episode') t = st.e.notes + (st.e.alerte === 'fralert' ? '\n(Le son FR-Alert part tout seul en arrivant sur cet écran.)' : '');
    if (st.t === 'question') t = st.boss ? `RTN : ${st.expl}` : st.notes;
    if (st.t === 'bascule') t = 'La barre est pleine… mais le feu reprend. Toute la salle le combat ensemble : chaque bonne réponse le frappe.';
    if (st.t === 'victoire') t = 'Le feu est éteint. Féliciter la salle, puis : « Et maintenant, la vraie histoire. »';
    if (st.t === 'bilan') t = st.s.bilan.notes;
    if (st.t === 'fin') t = `Fin de la situation. Faire reformuler « à retenir » par la salle : ${st.s.retenir}`;
    if (st.t === 'cle') t = st.c.notes;
    if (st.t === 'final') t = 'Phrase finale. Laisser le silence, puis clôture.';
    const ou = S.liste === 'accueil' || S.liste === 'menu' ? '' : ` · étape ${S.idx + 1} / ${STEPS.length}`;
    el.innerHTML = `<div class="n-titre">Notes du formateur${ou}</div>` + esc(t).replace(/\n/g, '<br>');
    el.hidden = !notesVisibles;
  }
  const AIDE = 'Espace : suite · ← : retour · Échap : menu · N : notes · M : son · F : plein écran · D : démo';
  const AIDE_MENU = '← → : choisir · Espace : lancer · 1 à 5 : accès direct · Retour arrière : accueil · N : notes · D : démo';
  function majAide() { const a = $('#aide'); a.dataset.txt = cur().t === 'menu' ? AIDE_MENU : AIDE; if (!a.classList.contains('vu')) a.textContent = a.dataset.txt; }

  // ─────────── navigation
  function allerListe(liste, idx = 0) {
    S.liste = liste; STEPS = etapes(liste); S.idx = idx; S.sub = null;
    render(true);
  }
  function aller(i, avance) {
    i = Math.max(0, Math.min(STEPS.length - 1, i));
    // revenir en arrière efface les résultats des questions qu'on rejouera
    STEPS.forEach((s, j) => { if (j >= i && s.key) delete S.res[s.key]; });
    S.idx = i; S.sub = null; render(avance);
  }
  function lancer(i) {
    if (i >= SITS.length) return allerListe('cles');
    const s = SITS[i];
    Object.keys(S.res).forEach((k) => { if (k.startsWith(s.id + '-')) delete S.res[k]; }); // une situation rejouée repart de zéro
    allerListe(s.id);
  }
  function versMenu(finie) {
    if (finie && !S.faits.includes(finie)) S.faits.push(finie);
    // sélection : la prochaine situation pas encore jouée, sinon les points clés
    const reste = SITS.findIndex((s) => !S.faits.includes(s.id));
    S.sel = reste === -1 ? SITS.length : reste;
    allerListe('menu');
  }
  function suivant() {
    const st = cur();
    if (st.t === 'question' && S.sub === 'open') return fermer(st);
    if (st.t === 'menu') return lancer(S.sel);
    if (S.idx < STEPS.length - 1) return aller(S.idx + 1, true);
    if (st.t === 'accueil') return versMenu();
    if (st.t === 'fin') return versMenu(st.s.id);
  }
  function precedent() {
    const st = cur();
    if (st.t === 'accueil') return;
    if (st.t === 'menu') return allerListe('accueil');
    if (S.idx === 0) return versMenu();
    aller(S.idx - 1, false);
  }
  function choisir(d) { S.sel = (S.sel + d + NB_CARTES) % NB_CARTES; save(); render(false); }

  addEventListener('keydown', (e) => {
    Sons.debloquer();
    if (e.repeat || e.ctrlKey || e.altKey || e.metaKey) return;
    const k = e.key, menu = cur().t === 'menu';
    if (menu && ['ArrowRight', 'ArrowDown', 'PageDown'].includes(k)) { e.preventDefault(); choisir(1); }
    else if (menu && ['ArrowLeft', 'ArrowUp', 'PageUp'].includes(k)) { e.preventDefault(); choisir(-1); }
    else if (menu && /^[1-9]$/.test(k) && Number(k) <= NB_CARTES) { e.preventDefault(); S.sel = Number(k) - 1; lancer(S.sel); }
    else if ([' ', 'ArrowRight', 'PageDown', 'Enter'].includes(k)) { e.preventDefault(); suivant(); }
    else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); precedent(); }
    else if (k === 'Escape') { if (!['accueil', 'menu'].includes(cur().t) && !document.fullscreenElement) versMenu(); }
    else if (k === 'n' || k === 'N') { notesVisibles = !notesVisibles; majNotes(); }
    else if (k === 'm' || k === 'M') { const m = Sons.basculerMuet(); if (m) Sons.couperAlerte(); flashAide(m ? 'Son coupé' : 'Son activé'); }
    else if (k === 'f' || k === 'F') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); }
    else if (k === 'd' || k === 'D') { demo = !demo; flashAide(demo ? 'Démo : 10 joueurs fictifs' : 'Démo arrêtée'); majJoueurs(); const st = cur(); if (demo && st.t === 'question' && S.sub === 'open') lancerDemo(st); }
    else if (k === 'Home') {
      if (confirm('Recommencer une nouvelle partie ? (nouveau QR code)')) {
        stopJoueurs(); Net.set(room(), null); S = nouvelle(); STEPS = etapes('accueil'); save(); joueurs = {}; stopJoueurs = suivreJoueurs(); render(false);
      }
    }
  });
  addEventListener('click', () => Sons.debloquer());
  function flashAide(t) { const a = $('#aide'); a.textContent = t; a.classList.add('vu'); clearTimeout(a._t); a._t = setTimeout(() => { a.textContent = a.dataset.txt; a.classList.remove('vu'); }, 1500); }

  // reprise après rechargement : une question ouverte est rouverte
  if (S.sub === 'open') S.sub = null;
  render(false);
})();
