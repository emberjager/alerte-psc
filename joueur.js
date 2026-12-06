// Le téléphone d'un joueur : il rejoint la partie avec son prénom, puis répond aux questions affichées au tableau.
(async () => {
  const app = document.getElementById('app');
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const FORMES = ['▲', '◆', '●', '■'];

  const url = new URLSearchParams(location.search);
  let code = (url.get('p') || localStorage.getItem('alerte-code') || '').toUpperCase().replace(/[^A-Z]/g, '');
  let pid = localStorage.getItem('alerte-pid');
  if (!pid) { pid = 'j' + Math.random().toString(36).slice(2, 10); localStorage.setItem('alerte-pid', pid); }
  let nom = localStorage.getItem('alerte-nom') || '';

  const afficher = (html, classe = '') => { app.innerHTML = `<div class="bandeau"><span>${esc(nom || 'Alerte et protection')}</span><span>${code ? 'Partie ' + esc(code) : ''}</span></div><div class="ecran ${classe}">${html}</div>`; };

  try { await Net.init(); } catch (e) { afficher(`<div class="gros">📡</div><h2>Connexion impossible</h2><p>${esc(e.message)}</p>`); return; }

  // ─────────── entrée : prénom (et code si le QR code ne l'a pas donné)
  let stopEtat = null;
  function entree(message) {
    afficher(`<div class="gros">📢</div><h1>Alerte et protection</h1>
      <p>Tapez votre prénom pour rejoindre la partie.</p>
      ${message ? `<p class="petit" style="color:#FF8A65">${esc(message)}</p>` : ''}
      <form id="f">
        <label>Prénom ou pseudo<input id="nom" maxlength="16" autocomplete="given-name" value="${esc(nom)}" required></label>
        ${url.get('p') ? '' : `<label>Code de la partie (au tableau)<input id="code" maxlength="4" value="${esc(code)}" required></label>`}
        <button>Rejoindre</button>
      </form>`, 'entree');
    document.getElementById('f').onsubmit = (e) => {
      e.preventDefault();
      nom = document.getElementById('nom').value.trim().slice(0, 16);
      const c = document.getElementById('code'); if (c) code = c.value.toUpperCase().replace(/[^A-Z]/g, '');
      if (!nom || code.length !== 4) return;
      localStorage.setItem('alerte-nom', nom); localStorage.setItem('alerte-code', code);
      rejoindre();
    };
  }

  let stopPresence = null, aEuEtat = false;
  function rejoindre() {
    // présence : si le téléphone se déconnecte, il disparaît du compte des joueurs (sinon la salle attend un fantôme)
    if (stopPresence) stopPresence();
    stopPresence = Net.presence(`rooms/${code}/players/${pid}`, { nom, t: Date.now() });
    if (stopEtat) stopEtat();
    stopEtat = Net.watch(`rooms/${code}/state`, (s) => etat(s));
  }
  // partie terminée (le formateur a lancé une nouvelle partie) : on repart d'un code tout neuf
  function autrePartie() {
    if (stopEtat) stopEtat(); if (stopPresence) stopPresence();
    Net.set(`rooms/${code}/players/${pid}`, null);
    localStorage.removeItem('alerte-code'); location.href = 'joueur.html';
  }

  // ─────────── les écrans, selon la phase du tableau
  let courant = null, decompte = null;
  // mémoire de l'onglet, propre à chaque partie (sinon une nouvelle partie croit qu'on a déjà répondu)
  const repondu = (id) => sessionStorage.getItem(`rep-${code}-${id}`);

  function etat(s) {
    clearInterval(decompte);
    if (!s && aEuEtat) {
      afficher(`<div class="gros">🔁</div><h2>Cette partie est terminée</h2><p>Scannez le nouveau QR code au tableau,<br>ou tapez le nouveau code.</p><button id="autre" class="bouton">Entrer un nouveau code</button>`);
      document.getElementById('autre').onclick = autrePartie; return;
    }
    if (!s) { afficher(`<div class="gros">⏳</div><h2>Vous êtes inscrit·e, ${esc(nom)} !</h2><p>La partie va commencer. Regardez le tableau.</p>`); return; }
    courant = s; aEuEtat = true;
    const p = s.phase;
    if (p === 'accueil') afficher(`<div class="gros">✅</div><h2>C’est bon, ${esc(nom)} !</h2><p>Vous êtes dans la partie.<br>Regardez le tableau.</p><p class="petit">Les questions apparaîtront ici.</p>`);
    else if (p === 'menu') afficher(`<div class="gros">🗺️</div><h2>Le formateur choisit une situation…</h2><p>Regardez le tableau.</p>`);
    else if (p === 'episode' && s.alerte) afficher(`<div class="gros">⚠</div><h1>ALERTE</h1><p><b>${{ fralert: 'Votre téléphone sonne.', sna: 'La sirène retentit.', corne: 'La corne de brume retentit.' }[s.alerte] || ''}</b></p><p>Regardez le tableau.</p>`, 'alerte');
    else if (p === 'episode') afficher(`<div class="petit">${esc((s.sit || '').toUpperCase())}</div><h2>${esc(s.titre)}</h2><p>Écoutez…</p>`);
    else if (p === 'question') question(s);
    else if (p === 'reveal') correction(s);
    else if (p === 'bascule') afficher(`<div class="gros">🔥</div><h1>Le feu reprend !</h1><p>Toute la salle le combat ensemble.<br>Répondez juste, et vite.</p>`, 'feu');
    else if (p === 'victoire') afficher(`<div class="gros">💧</div><h1>Le feu est éteint !</h1><p>Bravo à toute la salle.</p>`, 'bon');
    else if (p === 'bilan') afficher(`<div class="gros">📋</div><h2>La vraie histoire</h2><p>Regardez le tableau.</p>`);
    else if (p === 'fin') afficher(`<div class="petit">${esc((s.sit || '').toUpperCase())} · TERMINÉ</div><h2>${esc(s.pct)} % de bonnes réponses</h2><p><b>À retenir :</b><br>${esc(s.retenir)}</p>`);
    else if (p === 'cle') afficher(`<div class="gros">⭐</div><div class="petit">POINTS CLÉS · ${esc(s.n)} / ${esc(s.total)}</div><h2>${esc(s.titre)}</h2><p>Regardez le tableau.</p>`);
    else if (p === 'final') afficher(`<div class="gros">📱</div><p style="font-size:22px"><b>${esc(s.texte)}</b></p><p class="petit">Merci d’avoir joué, ${esc(nom)} !</p>`);
  }

  function question(s) {
    const deja = repondu(s.id);
    if (deja) return attente(s, Number(deja));
    app.innerHTML = `<div class="bandeau"><span>${esc(nom)}</span><span id="reste"></span></div>
      <div class="choix">
        <div class="q"><small>${s.boss ? '🔥 CONTRE LE FEU' : 'QUESTION'}</small>${esc(s.q)}</div>
        <div class="boutons">${s.r.map((r, k) => `<button class="b${k + 1}" data-k="${k + 1}"><span class="forme">${FORMES[k]}</span><span>${esc(r)}</span></button>`).join('')}</div>
      </div>`;
    // l'heure d'arrivée de la question est gardée : recharger la page ne relance pas le compte à rebours
    const cleDebut = `debut-${code}-${s.id}`;
    const debut = Number(sessionStorage.getItem(cleDebut)) || Date.now();
    sessionStorage.setItem(cleDebut, debut);
    app.querySelectorAll('.boutons button').forEach((b) => b.onclick = () => {
      const c = Number(b.dataset.k);
      sessionStorage.setItem(`rep-${code}-${s.id}`, c);
      Net.set(`rooms/${code}/answers/${s.key}/${pid}`, { c, ms: Date.now() - debut, id: s.id });
      attente(s, c);
    });
    // compte à rebours indicatif (le tableau fait foi)
    const fin = debut + s.duree * 1000;
    const tic = () => { const el = document.getElementById('reste'); if (el) el.textContent = `⏱ ${Math.max(0, Math.ceil((fin - Date.now()) / 1000))} s`; };
    tic(); decompte = setInterval(tic, 250);
  }

  function attente(s, c) {
    afficher(`<div class="gros">👍</div><h2>Réponse envoyée</h2>
      <div class="rappel b${c}"><span class="forme">${FORMES[c - 1]}</span><span>${esc(s.r[c - 1])}</span></div>
      <p>Regardez le tableau…</p>`, 'neutre');
  }

  function correction(s) {
    const mien = Number(repondu(s.id) || 0);
    const bonne = `<div class="rappel b${s.c}"><span class="forme">${FORMES[s.c - 1]}</span><span>${esc(s.r[s.c - 1])}</span></div>`;
    if (mien === s.c) afficher(`<div class="gros">✔</div><h1>Bonne réponse !</h1>${s.boss ? '<p>💥 Coup porté au feu !</p>' : '<p>La barre de la salle avance.</p>'}`, 'bon');
    else if (mien) afficher(`<div class="gros">✘</div><h2>Raté…</h2><p>La bonne réponse :</p>${bonne}`, 'faux');
    else afficher(`<div class="gros">⏱</div><h2>Temps écoulé</h2><p>La bonne réponse :</p>${bonne}`, 'neutre');
  }

  if (nom && code.length === 4) rejoindre(); else entree();
})();
