// Généré par _source/jeu-build.js à partir de _source/jeu-contenu.js : ne pas modifier à la main
window.CONTENU = {
 "episodes": [
  {
   "ep": 1,
   "titre": "La fumée",
   "image": "fumee.jpg",
   "lignes": [
    "Mardi, 10 h 30.",
    "La pause, sur le parking.",
    "Côté Le Val, une fumée qui grossit."
   ],
   "notes": "« Mardi, 10 h 30. C’est la pause. Vous êtes sortis sur le parking, ici, à Brignoles. Il fait déjà chaud, le vent souffle. Côté Le Val, derrière la colline, une colonne de fumée monte. Grise d’abord, puis plus sombre. Elle grossit. Autour de vous, personne ne bouge. »"
  },
  {
   "ep": 2,
   "titre": "Tous les téléphones sonnent.",
   "image": "telephone.jpg",
   "lignes": [],
   "alerte": true,
   "notes": "« 11 h 15. Vous êtes rentrés en salle. D’un coup, tous les téléphones sonnent en même temps, avec un son que vous n’avez jamais entendu. Un message s’affiche. » (bip, puis diapo 7 : le message à l’écran)"
  },
  {
   "ep": 3,
   "titre": "Vers le point de rassemblement",
   "image": "route-rassemblement.jpg",
   "lignes": [
    "Vous rejoignez le point de rassemblement des sinistrés.",
    "La fumée est loin derrière vous.",
    "Une voiture dans le fossé. Le conducteur saigne."
   ],
   "notes": "« Midi. On vous oriente vers le point de rassemblement des sinistrés. Vous y allez en voiture. La fumée est loin derrière vous, le ciel est dégagé. Dans un virage, une voiture a quitté la route : elle est dans le fossé. Le conducteur est assis à côté, il saigne du front. »"
  }
 ],
 "histoire": [
  {
   "ep": 1,
   "q": "La fumée grossit. Autour de vous, personne ne bouge. Que faites-vous ?",
   "r": [
    "J’appelle le 18 ou le 112",
    "J’attends : quelqu’un a sûrement appelé",
    "Je filme pour prévenir sur les réseaux",
    "Je vais voir de plus près"
   ],
   "c": 1,
   "expl": "On appelle quand même : on ne suppose jamais que c’est fait. 18 sapeurs-pompiers, 112 urgences dans toute l’UE, 15 s’il y a des victimes, 114 pour une personne sourde ou malentendante.",
   "x": 0,
   "notes": "Question de l’exposé : « Qui appelez-vous ? »\nRéponse attendue : Le 18 (les sapeurs-pompiers, en charge des incendies) ou le 112 (urgences, valable dans toute l’Union européenne). Le 15 s’il y a des victimes à soigner. Le 114 pour une personne sourde ou malentendante (SMS, tchat, visio).\nRelance : « Personne ne bouge : quelqu’un a peut-être déjà appelé ? » → On appelle quand même : on ne suppose jamais que c’est fait. « Et si vous ne pouvez pas parler ? » → le 114."
  },
  {
   "ep": 1,
   "q": "Le pompier décroche. Que lui dites-vous ?",
   "r": [
    "« Il y a le feu, venez vite ! », puis je raccroche",
    "Mon numéro, ce que je vois, les victimes, le lieu précis",
    "Mon nom, et j’attends qu’il me rappelle",
    "Le lieu, puis je raccroche pour libérer la ligne"
   ],
   "c": 2,
   "expl": "Numéro de téléphone, nature du problème, nombre de victimes, localisation la plus précise possible. Puis je réponds aux questions et je raccroche quand l’opérateur me le dit.",
   "x": 1,
   "notes": "Question de l’exposé : « Que lui dites-vous ? »\nRéponse attendue : Le numéro de téléphone d’où j’appelle · la nature du problème (une fumée, un feu de forêt, il grossit) · le nombre de victimes s’il y en a · la localisation la plus précise possible (d’où je vois la fumée, dans quelle direction). Puis je réponds aux questions, j’applique les consignes, je raccroche quand l’opérateur me le dit.\nRelance : Formateur B note au tableau en 4 lignes. S’il manque un élément : « Le pompier ne vous voit pas : qu’est-ce qui lui manque pour vous trouver ? » · « Vous raccrochez quand ? »"
  },
  {
   "ep": 2,
   "q": "Tous les téléphones sonnent en même temps. C’est quoi, ce message ?",
   "r": [
    "Une publicité de l’opérateur",
    "Un SMS de la mairie, pour les inscrits",
    "FR-Alert : les autorités alertent tous les téléphones de la zone",
    "Un test, on peut l’ignorer"
   ],
   "c": 3,
   "expl": "FR-Alert : sans inscription, sans application, depuis juin 2022. Il faut un téléphone allumé, dans la zone, avec du réseau.",
   "x": 2,
   "notes": "Question de l’exposé : « C’est quoi, ce message ? »\nRéponse attendue : FR-Alert : une alerte envoyée par les autorités sur tous les téléphones présents dans la zone. Sans inscription, sans application, active depuis juin 2022. Pour la recevoir, le téléphone doit être allumé, dans la zone et avoir du réseau.\nRelance : « Il a fallu vous inscrire ? » → non. « Le téléphone de votre voisin, éteint, il l’a reçu ? » → non : allumé, zone, réseau."
  },
  {
   "ep": 2,
   "q": "Dehors, une sirène : 3 cycles montants et descendants. Ça veut dire ?",
   "r": [
    "Début d’alerte : je me mets en sécurité et je m’informe",
    "Fin d’alerte : tout va bien",
    "L’essai du mercredi midi",
    "Rien : c’est une ambulance"
   ],
   "c": 1,
   "expl": "Début d’alerte : 3 cycles de 1 min 41 s espacés de 5 s. Fin d’alerte : son continu de 30 s. Autres moyens d’alerte : radio, télé, réseaux sociaux officiels, panneaux à messages, corne de brume près des barrages.",
   "x": 3,
   "notes": "Question de l’exposé : « Comment d’autre pourriez-vous être prévenus ? »\nRéponse attendue : La sirène (signal national d’alerte) : on écoute le début d’alerte (3 cycles de 1 min 41 s, espacés de 5 s), la fin d’alerte (son continu de 30 s), l’essai du 1er mercredi du mois à midi (un seul cycle). La corne de brume près des barrages (évacuer). Les médias (radio, télé), les réseaux sociaux officiels (@Beauvau_alerte), les panneaux à messages.\nRelance : « Le mercredi midi, vous entendez quoi ? » → l’essai. « Comment savoir que c’est fini ? » → le son continu de 30 s."
  },
  {
   "ep": 2,
   "x": 3,
   "q": "Vous habitez en aval d’un barrage. Une sirène corne de brume retentit. Que faites-vous ?",
   "r": [
    "Je me confine chez moi et je calfeutre",
    "J’attends : c’est l’essai du 1er mercredi du mois",
    "J’évacue immédiatement",
    "J’attends les 3 cycles pour être sûr"
   ],
   "c": 3,
   "expl": "Près des barrages, la corne de brume est un signal propre à l’ouvrage : elle demande d’évacuer. Le SNA (3 cycles de 1 min 41 s) incite à se confiner ou à évacuer, selon le message.",
   "notes": "Question de l’exposé : « Comment d’autre pourriez-vous être prévenus ? »\nRéponse attendue : La sirène (signal national d’alerte) : on écoute le début d’alerte (3 cycles de 1 min 41 s, espacés de 5 s), la fin d’alerte (son continu de 30 s), l’essai du 1er mercredi du mois à midi (un seul cycle). La corne de brume près des barrages (évacuer). Les médias (radio, télé), les réseaux sociaux officiels (@Beauvau_alerte), les panneaux à messages.\nRelance : « Le mercredi midi, vous entendez quoi ? » → l’essai. « Comment savoir que c’est fini ? » → le son continu de 30 s."
  },
  {
   "ep": 2,
   "q": "Vos enfants sont à l’école, à côté. Que faites-vous ?",
   "r": [
    "Je fonce les chercher en voiture",
    "J’appelle l’école en boucle",
    "Je demande à un voisin d’y aller",
    "Je les laisse : leurs enseignants les protègent"
   ],
   "c": 4,
   "expl": "À l’école, ils sont protégés par leurs enseignants. En y allant, je me mets en danger et j’encombre les routes des secours.",
   "x": 4,
   "notes": "Question de l’exposé : « Vos enfants sont à l’école à côté : vous allez les chercher ? »\nRéponse attendue : Non : ils y sont protégés par leurs enseignants (RTN). En y allant, je me mets en danger et j’encombre les routes des secours.\nRelance : C’est la question qui fait réagir : j’accueille (« c’est le premier réflexe de tout parent »), puis : « Qui s’occupe d’eux à l’école ? »"
  },
  {
   "ep": 2,
   "q": "Vous appelez votre famille pour la rassurer ?",
   "r": [
    "Oui, tout de suite",
    "Non, sauf urgence vitale : le réseau est pour les secours",
    "Oui, mais en moins de 2 minutes",
    "Oui, si j’ai du réseau"
   ],
   "c": 2,
   "expl": "On laisse les réseaux disponibles pour les secours. Si 6 000 personnes appellent en même temps, le réseau sature.",
   "x": 5,
   "notes": "Question de l’exposé : « Vous appelez votre famille pour la rassurer ? »\nRéponse attendue : Non, sauf urgence vitale : on laisse les réseaux disponibles pour les secours (RTN).\nRelance : « Si 6 000 personnes appellent en même temps, que devient le réseau ? »"
  },
  {
   "ep": 2,
   "q": "Il faut partir. Vous emportez quoi ?",
   "r": [
    "Rien : on part le plus vite possible",
    "Je prépare un sac maintenant, tranquillement",
    "Le kit d’urgence préparé à l’avance",
    "L’ordinateur et les objets de valeur"
   ],
   "c": 3,
   "expl": "Le kit d’urgence se prépare avant : eau, nourriture, radio et lampe à piles, trousse de secours, médicaments, papiers, double des clés, vêtements, argent, chargeur. Les risques près de chez soi : Géorisques.",
   "x": 6,
   "notes": "Question de l’exposé : « Vous partez : vous emportez quoi ? »\nRéponse attendue : Le kit d’urgence préparé à l’avance (RTN) : eau, nourriture, radio et lampe à piles, piles, trousse de secours, médicaments, papiers, double des clés, vêtements chauds, argent, chargeur. On le prépare avant, en s’informant des risques près de chez soi (Géorisques).\nRelance : « Vous avez 5 minutes pour faire ce sac : vous y pensez à tout ? » → d’où l’intérêt de le préparer avant."
  },
  {
   "ep": 2,
   "q": "Et si le message disait « Confinez-vous » ?",
   "r": [
    "Je sors voir ce qui se passe",
    "J’ouvre les fenêtres pour aérer",
    "Je prends la voiture",
    "J’entre, je ferme, je calfeutre, je coupe la ventilation"
   ],
   "c": 4,
   "expl": "Bâtiment le plus proche, portes et fenêtres fermées, calfeutrées, ventilation et climatisation coupées. Je m’informe et j’attends la fin d’alerte.",
   "x": 7,
   "notes": "Question de l’exposé : « Et si le message disait « Confinez-vous » ? »\nRéponse attendue : Entrer dans le bâtiment le plus proche, fermer portes et fenêtres, calfeutrer portes, fenêtres et bouches d’aération, couper ventilation et climatisation, s’informer, attendre la fin d’alerte.\nRelance : Rappel court : 1 min. « Qu’est-ce qu’on bloque, et pourquoi ? » → la fumée, les produits toxiques."
  },
  {
   "ep": 3,
   "q": "Une voiture dans le fossé. Votre premier geste ?",
   "r": [
    "Je protège : je me gare après, feux de détresse, je balise",
    "Je cours vers le conducteur",
    "J’appelle sa famille",
    "Je klaxonne pour prévenir"
   ],
   "c": 1,
   "expl": "Protéger : sans me mettre en danger, je supprime ou j’écarte le danger et je délimite la zone largement et visiblement, pour éviter le suraccident.",
   "x": 8,
   "notes": "Question de l’exposé : « Vous faites quoi en premier ? »\nRéponse attendue : Protéger : sans me mettre en danger, je supprime ou j’écarte le danger de façon permanente, et je délimite la zone largement et visiblement pour éviter le suraccident (RTN). Concrètement : je me gare après l’accident, feux de détresse, gilet, je fais signaler de chaque côté.\nRelance : « La voiture suivante arrive dans le virage et ne vous voit pas : qu’est-ce qui se passe ? » → le suraccident."
  },
  {
   "ep": 3,
   "q": "Le moteur prend feu, ça sent l’essence. Le conducteur, sonné, n’arrive pas à s’éloigner seul. Que faites-vous ?",
   "r": [
    "Je le laisse et je pars",
    "J’attends les secours à côté de lui",
    "Je le dégage : danger réel, immédiat, non contrôlable",
    "J’éteins le moteur avec ma bouteille d’eau"
   ],
   "c": 3,
   "expl": "Le dégagement d’urgence est exceptionnel : danger réel, immédiat et non contrôlable, victime qui ne peut pas s’y soustraire, visible et facile à atteindre. Sans me mettre en danger, assez loin.",
   "x": 9,
   "notes": "Question de l’exposé : « Le moteur prend feu : vous le laissez là ? »\nRéponse attendue : Dégagement d’urgence, mais exceptionnel : seulement si le danger est réel, immédiat et non contrôlable, que la victime ne peut pas s’y soustraire elle-même, qu’elle est visible, facile à atteindre et que rien ne gêne. Par le chemin le plus sûr, selon mes capacités, assez loin du danger (RTN).\nRelance : « Et s’il marche ? » → il s’éloigne avec vous, pas besoin de le porter. « Et s’il est coincé dans la voiture en feu ? » → je ne me mets pas en danger, j’alerte."
  },
  {
   "ep": 3,
   "q": "Il est à l’abri. Et ensuite ?",
   "r": [
    "Je reprends la route",
    "J’alerte (18 ou 112) et je le secours",
    "Je prends une photo pour l’assurance",
    "J’attends qu’il aille mieux"
   ],
   "c": 2,
   "expl": "Protéger, alerter, secourir. À deux : l’un alerte pendant que l’autre secourt. Je donne le lieu le plus précis possible : la route, la direction, un repère.",
   "x": 10,
   "notes": "Question de l’exposé : « Et ensuite ? »\nRéponse attendue : Alerter (18 ou 112, le message de l’épisode 1, avec le lieu le plus précis possible) et secourir (il saigne : on le verra dans le thème des hémorragies). À deux, l’un alerte pendant que l’autre secourt. Si possible, quelqu’un accueille les secours.\nRelance : « Vous êtes deux dans la voiture : qui fait quoi ? »"
  }
 ],
 "boss": {
  "nom": "Le Gros Bessillon",
  "questions": [
   {
    "q": "Vous voyez un départ de feu. Quel numéro appelez-vous ?",
    "r": [
     "17",
     "18",
     "115",
     "3624"
    ],
    "c": 2,
    "t": 20,
    "rtn": "Alerte : le 18, sapeurs-pompiers, incendies"
   },
   {
    "q": "Le 112, c’est…",
    "r": [
     "Réservé aux touristes",
     "Payant depuis un portable",
     "Le numéro d’urgence de toute l’UE",
     "Seulement pour la police"
    ],
    "c": 3,
    "t": 20,
    "rtn": "Alerte : 112, valide dans toute l’Union européenne"
   },
   {
    "q": "Une personne sourde veut alerter les secours. Quel numéro ?",
    "r": [
     "114",
     "115",
     "119",
     "116 117"
    ],
    "c": 1,
    "t": 20,
    "rtn": "Alerte : 114, SMS, tchat, visio"
   },
   {
    "q": "Pendant l’appel aux secours, quand raccrochez-vous ?",
    "r": [
     "Dès que j’ai donné l’adresse",
     "Après une minute",
     "Quand les secours arrivent",
     "Quand l’opérateur me le dit"
    ],
    "c": 4,
    "t": 20,
    "rtn": "Alerte : raccrocher sur instruction de l’opérateur"
   },
   {
    "q": "Pour recevoir une alerte FR-Alert, il faut…",
    "r": [
     "Un téléphone allumé, dans la zone",
     "S’inscrire à la mairie",
     "Télécharger une application",
     "Un forfait spécial"
    ],
    "c": 1,
    "t": 20,
    "rtn": "Alerte aux populations : allumé, dans la zone, du réseau, sans inscription ni appli"
   },
   {
    "q": "La sirène de début d’alerte, c’est…",
    "r": [
     "Un son continu de 30 secondes",
     "3 cycles de 1 min 41, espacés de 5 s",
     "5 bips courts",
     "Un seul cycle de 1 min 41"
    ],
    "c": 2,
    "t": 30,
    "rtn": "Alerte aux populations : SNA, début d’alerte"
   },
   {
    "q": "La fin d’alerte, c’est…",
    "r": [
     "3 cycles montants et descendants",
     "Un message à la radio seulement",
     "Un son continu de 30 secondes",
     "Une corne de brume"
    ],
    "c": 3,
    "t": 20,
    "rtn": "Alerte aux populations : SNA, fin d’alerte"
   },
   {
    "q": "Quand la sirène est-elle testée ?",
    "r": [
     "Chaque lundi à 8 h",
     "Le 1er vendredi du mois à 18 h",
     "Jamais",
     "Le 1er mercredi du mois à midi"
    ],
    "c": 4,
    "t": 20,
    "rtn": "Alerte aux populations : essai mensuel, un seul cycle"
   },
   {
    "q": "Alerte en cours, vos enfants sont à l’école. Que faites-vous ?",
    "r": [
     "Je les laisse : l’école les protège",
     "Je vais les chercher en voiture",
     "J’appelle l’école",
     "J’envoie un voisin les chercher"
    ],
    "c": 1,
    "t": 20,
    "rtn": "Alerte aux populations : ne pas aller chercher les enfants"
   },
   {
    "q": "Pendant l’alerte, vous téléphonez à votre famille ?",
    "r": [
     "Oui, pour la rassurer",
     "Oui, mais pas plus de 2 minutes",
     "Non, sauf urgence vitale",
     "Oui, si j’ai du réseau"
    ],
    "c": 3,
    "t": 20,
    "rtn": "Alerte aux populations : laisser les réseaux aux secours"
   },
   {
    "q": "Le kit d’urgence, on le prépare…",
    "r": [
     "Au moment de l’alerte",
     "C’est la mairie qui le donne",
     "Ce n’est pas utile",
     "À l’avance, à la maison"
    ],
    "c": 4,
    "t": 20,
    "rtn": "Alerte aux populations : kit préparé à l’avance (Géorisques)"
   },
   {
    "q": "On vous demande de vous confiner. Que faites-vous ?",
    "r": [
     "Fermer, calfeutrer, couper la ventilation",
     "Ouvrir les fenêtres pour aérer",
     "Sortir voir ce qui se passe",
     "Prendre la voiture"
    ],
    "c": 1,
    "t": 20,
    "rtn": "Alerte aux populations : confinement"
   },
   {
    "q": "Une voiture dans le fossé. Votre premier geste ?",
    "r": [
     "Sortir le conducteur",
     "Protéger pour éviter le suraccident",
     "Appeler sa famille",
     "Lui donner à boire"
    ],
    "c": 2,
    "t": 20,
    "rtn": "Protection : supprimer le danger, délimiter la zone"
   },
   {
    "q": "Un dégagement d’urgence, c’est seulement si le danger est…",
    "r": [
     "Possible, même lointain",
     "Signalé par la radio",
     "Réel, immédiat et non contrôlable",
     "Demandé par la victime"
    ],
    "c": 3,
    "t": 30,
    "rtn": "Protection : dégagement d’urgence, exceptionnel"
   },
   {
    "q": "Épidémie : vous devez tousser. Où ?",
    "r": [
     "Dans votre main",
     "Dans votre coude ou un mouchoir",
     "Vers le sol",
     "Peu importe, avec un masque"
    ],
    "c": 2,
    "t": 20,
    "rtn": "Alerte aux populations : mesures barrières"
   }
  ]
 },
 "bilan": {
  "titre": "Ce n’était pas une fiction.",
  "sous": "Feu du Gros Bessillon · 21 juillet → 7 août 2026",
  "image": "bilan.jpg",
  "chiffres": [
   [
    "18",
    "jours"
   ],
   [
    "6 300",
    "hectares"
   ],
   [
    "41",
    "maisons détruites"
   ],
   [
    "6 000",
    "personnes évacuées"
   ]
  ],
  "fralert": "2 500 personnes évacuées grâce à FR-Alert : Le Val, Correns, Montfort-sur-Argens, Châteauvert.",
  "notes": "« Cette histoire, des milliers de Varois l’ont vécue cet été. Le 21 juillet, un feu part du Gros Bessillon, à côté d’ici. Il ne sera fixé que le 7 août, après 18 jours. 6 300 hectares brûlés, 41 maisons détruites, environ 6 000 personnes évacuées. Lors d’une reprise du feu, FR-Alert a fait évacuer environ 2 500 personnes au Val, à Correns, à Montfort-sur-Argens et à Châteauvert. »\nPas de question : on laisse le silence agir 5 secondes. « Ce que vous venez de répondre, ce sont leurs gestes. »"
 },
 "final": "Le Gros Bessillon est éteint. La prochaine fois que le téléphone sonne, vous saurez quoi faire."
};
