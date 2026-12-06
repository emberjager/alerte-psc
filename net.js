// Le relais entre le tableau et les téléphones.
// Net.set(chemin, valeur) écrit (null efface), Net.watch(chemin, cb) suit une valeur,
// Net.presence(chemin, valeur) écrit une valeur qui disparaît quand la page se déconnecte (joueurs fantômes).
// Avec une configuration Firebase (config-firebase.js) : Firebase Realtime Database.
// Sans : le serveur de test local (Jeu/test-local/serveur.js), sur le même wifi.
const Net = (() => {
  let impl = null;

  const charger = (src) => new Promise((ok, ko) => {
    const s = document.createElement('script');
    s.src = src; s.onload = ok; s.onerror = () => ko(new Error('Chargement impossible : ' + src));
    document.head.appendChild(s);
  });

  // outils d'arbre (pour le miroir local)
  const cles = (p) => p.split('/').filter(Boolean);
  const lire = (arbre, p) => cles(p).reduce((o, k) => (o && typeof o === 'object' ? o[k] : undefined), arbre) ?? null;
  function ecrire(arbre, p, v) {
    const k = cles(p); let o = arbre;
    for (let i = 0; i < k.length - 1; i++) { if (typeof o[k[i]] !== 'object' || o[k[i]] === null) o[k[i]] = {}; o = o[k[i]]; }
    if (v === null || v === undefined) delete o[k[k.length - 1]]; else o[k[k.length - 1]] = v;
  }
  const touche = (a, b) => { const x = cles(a).join('/'), y = cles(b).join('/'); return x === y || x.startsWith(y + '/') || y.startsWith(x + '/'); };

  async function initFirebase(cfg) {
    const v = '10.12.2';
    await charger(`https://www.gstatic.com/firebasejs/${v}/firebase-app-compat.js`);
    await charger(`https://www.gstatic.com/firebasejs/${v}/firebase-database-compat.js`);
    firebase.initializeApp(cfg);
    const db = firebase.database();
    return {
      mode: 'firebase',
      set: (p, val) => db.ref(p).set(val ?? null),
      watch: (p, cb) => { const r = db.ref(p); const h = (s) => cb(s.val()); r.on('value', h); return () => r.off('value', h); },
      // présence : la valeur est effacée par Firebase dès que le téléphone se déconnecte, et remise à chaque reconnexion
      presence: (p, val) => {
        const r = db.ref(p), c = db.ref('.info/connected');
        const h = (s) => { if (s.val() === true) r.onDisconnect().remove().then(() => r.set(val)); };
        c.on('value', h);
        return () => { c.off('value', h); r.onDisconnect().cancel(); };
      },
    };
  }

  async function initLocal() {
    const ping = await fetch('api/ping').then((r) => (r.ok ? r.json() : null)).catch(() => null);
    if (!ping) throw new Error('Pas de Firebase configuré et pas de serveur de test. Lancez « Tester sur mon PC.bat ».');
    // un seul flux par page : le serveur envoie l'arbre complet puis chaque modification, on tient un miroir
    const miroir = {}; const suivis = new Set();
    await new Promise((pret) => {
      const es = new EventSource('api/events');
      es.onmessage = (e) => {
        const m = JSON.parse(e.data);
        if (m.tout !== undefined) { for (const k of Object.keys(miroir)) delete miroir[k]; Object.assign(miroir, m.tout || {}); suivis.forEach((s) => s.cb(lire(miroir, s.p))); pret(); return; }
        ecrire(miroir, m.p, m.v);
        suivis.forEach((s) => { if (touche(s.p, m.p)) s.cb(lire(miroir, s.p)); });
      };
    });
    return {
      mode: 'local', ip: ping.ip, port: ping.port,
      set: (p, v) => fetch('api/set', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ p, v: v ?? null }) }),
      watch: (p, cb) => { const s = { p, cb }; suivis.add(s); cb(lire(miroir, p)); return () => suivis.delete(s); },
      presence: (p, val) => { fetch('api/set', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ p, v: val }) }); return () => {}; },
    };
  }

  return {
    async init() { impl = window.FIREBASE_CONFIG ? await initFirebase(window.FIREBASE_CONFIG) : await initLocal(); return impl; },
    set: (p, v) => impl.set(p, v),
    watch: (p, cb) => impl.watch(p, cb),
    presence: (p, v) => impl.presence(p, v),
    get info() { return impl; },
  };
})();
