// Généré par _source/jeu-build.js à partir de _source/jeu-contenu.js : ne pas modifier à la main
window.CONTENU = {
 "situations": [
  {
   "id": "feu",
   "titre": "Feu de forêt",
   "consigne": "Alerter · Évacuer",
   "icone": "🔥",
   "theme": "feu",
   "image": "fumee.jpg",
   "retenir": "Je vois un feu : j’appelle le 18 ou le 112. FR-Alert « Évacuez » : je laisse les enfants à l’école, je pars avec mon kit.",
   "etapes": [
    {
     "ecran": {
      "titre": "La fumée",
      "image": "fumee.jpg",
      "lignes": [
       "Mardi, 10 h 30.",
       "La pause, sur le parking.",
       "Côté Le Val, une fumée qui grossit."
      ],
      "notes": "« Mardi, 10 h 30. C’est la pause. Vous êtes sortis sur le parking, ici, à Brignoles. Il fait déjà chaud, le vent souffle. Côté Le Val, derrière la colline, une colonne de fumée monte. Grise d’abord, puis plus sombre. Elle grossit. Autour de vous, personne ne bouge. »"
     }
    },
    {
     "q": "La fumée grossit. Autour de vous, personne ne bouge. Que faites-vous ?",
     "r": [
      "J’appelle le 18 ou le 112",
      "J’attends : quelqu’un a sûrement appelé",
      "Je filme pour prévenir sur les réseaux",
      "Je vais voir de plus près"
     ],
     "c": 1,
     "expl": "On appelle quand même : on ne suppose jamais que c’est fait. 18 sapeurs-pompiers, 112 urgences dans toute l’UE, 15 s’il y a des victimes, 114 pour une personne sourde ou malentendante.",
     "notes": "Question de l’exposé : « Qui appelez-vous ? »\nRéponse attendue : Le 18 (les sapeurs-pompiers, en charge des incendies) ou le 112 (urgences, valable dans toute l’Union européenne). Le 15 s’il y a des victimes à soigner. Le 114 pour une personne sourde ou malentendante (SMS, tchat, visio).\nRelance : « Personne ne bouge : quelqu’un a peut-être déjà appelé ? » → On appelle quand même : on ne suppose jamais que c’est fait. « Et si vous ne pouvez pas parler ? » → le 114."
    },
    {
     "q": "Le pompier décroche. Que lui dites-vous ?",
     "r": [
      "« Il y a le feu, venez vite ! », puis je raccroche",
      "Mon numéro, ce que je vois, les victimes, le lieu précis",
      "Mon nom, et j’attends qu’il me rappelle",
      "Le lieu, puis je raccroche pour libérer la ligne"
     ],
     "c": 2,
     "expl": "Numéro de téléphone, nature du problème, nombre de victimes, localisation la plus précise possible. Puis je réponds aux questions et je raccroche quand l’opérateur me le dit.",
     "notes": "Question de l’exposé : « Que lui dites-vous ? »\nRéponse attendue : Le numéro de téléphone d’où j’appelle · la nature du problème (une fumée, un feu de forêt, il grossit) · le nombre de victimes s’il y en a · la localisation la plus précise possible (d’où je vois la fumée, dans quelle direction). Puis je réponds aux questions, j’applique les consignes, je raccroche quand l’opérateur me le dit.\nRelance : Formateur B note au tableau en 4 lignes. S’il manque un élément : « Le pompier ne vous voit pas : qu’est-ce qui lui manque pour vous trouver ? » · « Vous raccrochez quand ? »"
    },
    {
     "ecran": {
      "titre": "Tous les téléphones sonnent.",
      "image": "telephone.jpg",
      "lignes": [],
      "alerte": "fralert",
      "notes": "« 11 h 15. Vous êtes rentrés en salle. D’un coup, tous les téléphones sonnent en même temps, avec un son que vous n’avez jamais entendu. Un message s’affiche. » (bip, puis diapo 7 : le message à l’écran)"
     }
    },
    {
     "q": "Tous les téléphones sonnent en même temps. C’est quoi, ce message ?",
     "r": [
      "Une publicité de l’opérateur",
      "Un SMS de la mairie, pour les inscrits",
      "FR-Alert : les autorités alertent tous les téléphones de la zone",
      "Un test, on peut l’ignorer"
     ],
     "c": 3,
     "expl": "FR-Alert : sans inscription, sans application, depuis juin 2022. Il faut un téléphone allumé, dans la zone, avec du réseau.",
     "notes": "Question de l’exposé : « C’est quoi, ce message ? »\nRéponse attendue : FR-Alert : une alerte envoyée par les autorités sur tous les téléphones présents dans la zone. Sans inscription, sans application, active depuis juin 2022. Pour la recevoir, le téléphone doit être allumé, dans la zone et avoir du réseau.\nRelance : « Il a fallu vous inscrire ? » → non. « Le téléphone de votre voisin, éteint, il l’a reçu ? » → non : allumé, zone, réseau."
    },
    {
     "q": "Le message dit « Évacuez ». Vos enfants sont à l’école, à côté. Que faites-vous ?",
     "r": [
      "Je fonce les chercher en voiture",
      "J’appelle l’école en boucle",
      "Je demande à un voisin d’y aller",
      "Je les laisse : leurs enseignants les protègent"
     ],
     "c": 4,
     "expl": "À l’école, ils sont protégés par leurs enseignants. En y allant, je me mets en danger et j’encombre les routes des secours. Je pars avec mon kit d’urgence, préparé à l’avance.",
     "notes": "Question de l’exposé : « Vos enfants sont à l’école à côté : vous allez les chercher ? »\nRéponse attendue : Non : ils y sont protégés par leurs enseignants (RTN). En y allant, je me mets en danger et j’encombre les routes des secours.\nRelance : C’est la question qui fait réagir : j’accueille (« c’est le premier réflexe de tout parent »), puis : « Qui s’occupe d’eux à l’école ? »"
    }
   ],
   "boss": {
    "nom": "Le Gros Bessillon",
    "questions": [
     {
      "q": "Le 112, c’est…",
      "r": [
       "Réservé aux touristes",
       "Payant depuis un portable",
       "Le numéro d’urgence de toute l’UE",
       "Seulement pour la police"
      ],
      "c": 3,
      "expl": "Alerte : 112, valide dans toute l’Union européenne"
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
      "expl": "Alerte : 114, SMS, tchat, visio"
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
      "expl": "Alerte : raccrocher sur instruction de l’opérateur"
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
      "expl": "Alerte aux populations : laisser les réseaux aux secours"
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
      "expl": "Alerte aux populations : kit préparé à l’avance (Géorisques)"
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
   }
  },
  {
   "id": "barrage",
   "titre": "Rupture de barrage",
   "consigne": "Évacuer vers les hauteurs",
   "icone": "🌊",
   "theme": "barrage",
   "image": null,
   "retenir": "Corne de brume : j’évacue tout de suite, à pied, vers les hauteurs, sans revenir sur mes pas.",
   "etapes": [
    {
     "ecran": {
      "titre": "Au bord de la rivière",
      "image": null,
      "alerte": "corne",
      "lignes": [
       "Dimanche, 15 h. Pique-nique au bord de la rivière.",
       "En amont, à quelques kilomètres : un grand barrage.",
       "Soudain, un son grave et puissant, qui ne s’arrête pas."
      ],
      "notes": "« Dimanche, 15 h. Vous pique-niquez en famille au bord de la rivière. En amont, à quelques kilomètres, il y a un grand barrage. Soudain, un son grave et puissant, comme une corne de brume, qui ne s’arrête pas. »\n(Le son part tout seul en arrivant sur cet écran : c’est une évocation, pas le vrai signal.)"
     }
    },
    {
     "q": "Ce son grave, comme une corne de brume, qui ne s’arrête pas. Ça veut dire ?",
     "r": [
      "L’essai mensuel de la sirène",
      "Un bateau sur le lac",
      "Le signal du barrage : il faut évacuer",
      "La fin d’une alerte"
     ],
     "c": 3,
     "expl": "Près des barrages, un signal de type corne de brume incite à l’évacuation (RTN). Le signal national d’alerte (3 cycles de 1 min 41 s), lui, incite à se confiner ou à évacuer, selon le message.",
     "notes": "Réponse attendue : la corne de brume est le signal propre aux aménagements hydrauliques, il incite à l’évacuation (RTN, Alerte et protection des populations).\nRelance : « Et la sirène du 1er mercredi du mois, elle ressemble à quoi ? » → un seul cycle de 1 min 41 s, à midi."
    },
    {
     "q": "Vous partez. Par où ?",
     "r": [
      "En voiture, le long de la rivière",
      "À pied, vers les hauteurs les plus proches",
      "Chez moi, au rez-de-chaussée, volets fermés",
      "Je reste : je surveille le niveau de l’eau"
     ],
     "c": 2,
     "expl": "J’évacue immédiatement vers les points hauts les plus proches (à défaut, les étages d’un immeuble élevé et solide). La vague arrive très vite : on ne longe pas la vallée. (Consignes officielles, rupture de barrage.)",
     "notes": "Réponse attendue : gagner immédiatement les hauteurs les plus proches, ou à défaut les étages supérieurs d’un immeuble élevé et solide (consignes officielles Géorisques / ministère de l’Intérieur). Ici, on ne se confine pas : on évacue.\nRelance : « Pourquoi pas la voiture ? » → la route longe la rivière, les bouchons, la vague va plus vite."
    },
    {
     "q": "Vos clés et votre sac sont restés dans la voiture, au bord de l’eau. Que faites-vous ?",
     "r": [
      "J’y retourne vite, c’est à 2 minutes",
      "J’envoie le plus rapide du groupe",
      "Je n’y retourne pas : je reste en hauteur",
      "J’attends 10 minutes, puis j’y vais"
     ],
     "c": 3,
     "expl": "On ne revient jamais sur ses pas. On reste en hauteur, on s’informe, on attend la fin de l’alerte et les consignes des autorités.",
     "notes": "Réponse attendue : ne pas revenir sur ses pas (consignes officielles). Rester en hauteur, s’informer (radio), respecter les consignes des autorités (RTN).\nRelance : « Et vos enfants, s’ils étaient à l’école en bas ? » → on ne va pas les chercher : ils sont protégés par leurs enseignants (RTN)."
    }
   ],
   "boss": null,
   "bilan": null
  },
  {
   "id": "crue",
   "titre": "Inondation",
   "consigne": "Se mettre en hauteur",
   "icone": "🌧️",
   "theme": "crue",
   "image": null,
   "retenir": "Route inondée : demi-tour. L’eau monte : je me mets en hauteur, jamais au sous-sol. Quelqu’un est en danger : j’alerte sans me mettre en danger.",
   "etapes": [
    {
     "ecran": {
      "titre": "Le Caramy déborde",
      "image": null,
      "lignes": [
       "Jeudi, 17 h. Vigilance rouge pluie-inondation.",
       "Il pleut depuis la nuit.",
       "Le Caramy sort de son lit, ici, à Brignoles."
      ],
      "notes": "« Jeudi, 17 h. Météo-France a placé le Var en vigilance rouge pluie-inondation. Il pleut depuis la nuit. Le Caramy sort de son lit, ici, à Brignoles. Vous quittez la formation pour rentrer chez vous. »"
     }
    },
    {
     "q": "Sur le trajet, la route est couverte d’eau. « Ça passe, il n’y a que 30 cm. » Que faites-vous ?",
     "r": [
      "Je passe doucement, en première",
      "Je passe à pied, c’est plus sûr",
      "Je fais demi-tour : je ne m’engage jamais sur une route inondée",
      "Je suis la voiture de devant"
     ],
     "c": 3,
     "expl": "30 cm d’eau suffisent à emporter une voiture. À pied non plus : le courant fait tomber, et l’eau cache les trous et les plaques d’égout soulevées. Je fais demi-tour. (Consignes officielles, inondation.)",
     "notes": "Réponse attendue : ne jamais s’engager sur une route inondée, ni en voiture ni à pied : 30 cm d’eau suffisent à emporter une voiture (consignes officielles, ministère de l’Intérieur).\nRelance : « Et le 4×4 ? » → il flotte aussi."
    },
    {
     "q": "Vous êtes rentré. L’eau monte dans la rue. Que faites-vous ?",
     "r": [
      "Je descends au garage sortir la voiture",
      "Je monte à l’étage avec mon kit d’urgence",
      "Je sors voir jusqu’où ça monte",
      "J’ouvre la porte pour laisser passer l’eau"
     ],
     "c": 2,
     "expl": "Je me mets en sécurité en hauteur, avec mon kit. Jamais au sous-sol ni au parking souterrain : ils se remplissent en quelques minutes. Je m’informe et je suis les consignes des autorités.",
     "notes": "Réponse attendue : se mettre en sécurité en hauteur (étage), avec le kit d’urgence préparé à l’avance (RTN) ; ne pas descendre dans les sous-sols ni aller chercher sa voiture (consignes officielles). S’informer (radio, vigilance météo).\nRelance : « Vous n’avez pas d’étage ? » → on le prévoit avant : où irais-je ? (s’informer des risques, Géorisques)."
    },
    {
     "q": "Par la fenêtre : une voiture est bloquée dans l’eau, le conducteur appelle à l’aide. Que faites-vous ?",
     "r": [
      "Je descends dans l’eau pour l’aider",
      "J’alerte le 18 ou le 112 et je lui parle de loin",
      "Je le filme pour les secours",
      "J’attends que l’eau baisse"
     ],
     "c": 2,
     "expl": "Je n’agis que sans risque pour ma propre sécurité (RTN) : je ne vais pas dans l’eau. J’alerte : le lieu précis, une personne bloquée dans sa voiture, l’eau qui monte. Je garde le contact avec lui.",
     "notes": "Réponse attendue : protéger sans se mettre en danger (RTN, Protection) : on ne rentre pas dans l’eau. Alerter le 18 ou le 112 avec le lieu le plus précis possible et la nature du problème (RTN, Alerte), et rester en contact avec la victime.\nRelance : « Vous êtes bon nageur ? » → le courant, l’eau froide, les objets : on ajoute une victime."
    }
   ],
   "boss": null,
   "bilan": null
  },
  {
   "id": "nuage",
   "titre": "Nuage toxique",
   "consigne": "Se confiner",
   "icone": "☣️",
   "theme": "nuage",
   "image": null,
   "retenir": "Sirène 3 cycles : j’entre dans le bâtiment le plus proche, je ferme, je calfeutre, je coupe la ventilation, je m’informe. Fin d’alerte : son continu de 30 s.",
   "etapes": [
    {
     "ecran": {
      "titre": "Le nuage",
      "image": null,
      "alerte": "sna",
      "lignes": [
       "Jeudi, 15 h. Sur l’autoroute, un camion-citerne s’est renversé.",
       "Un nuage jaunâtre dérive vers la ville.",
       "Une sirène se met à sonner."
      ],
      "notes": "« Jeudi, 15 h. Sur l’autoroute, un camion-citerne de produits chimiques s’est renversé. Un nuage jaunâtre dérive vers la ville. Vous êtes dehors, sur le trottoir. Une sirène se met à sonner. »\n(Le son part tout seul en arrivant sur cet écran : c’est une évocation raccourcie de la sirène.)"
     }
    },
    {
     "q": "La sirène : un son qui monte et descend, sur 3 longs cycles. Ça veut dire ?",
     "r": [
      "Début d’alerte : je me mets en sécurité et je m’informe",
      "Fin d’alerte : tout va bien",
      "L’essai du 1er mercredi du mois",
      "Rien : c’est une ambulance"
     ],
     "c": 1,
     "expl": "Début d’alerte : 3 cycles de 1 min 41 s espacés de 5 s. Fin d’alerte : son continu de 30 s. Essai : un seul cycle, le 1er mercredi du mois à midi (RTN).",
     "notes": "Réponse attendue : le signal national d’alerte, début d’alerte : variation du signal sur 3 cycles de 1 min 41 s espacés de 5 s (RTN).\nRelance : « On est jeudi, 15 h : ça peut être l’essai ? » → non : l’essai, c’est le 1er mercredi du mois à midi, un seul cycle."
    },
    {
     "q": "Vous êtes dehors. Votre voiture est garée à 300 m. Que faites-vous ?",
     "r": [
      "Je cours à ma voiture et je rentre chez moi",
      "J’entre dans le bâtiment le plus proche",
      "Je reste dehors pour voir d’où vient le nuage",
      "Je vais chercher mes enfants à l’école"
     ],
     "c": 2,
     "expl": "Je me mets en sécurité dans le bâtiment le plus proche (RTN). Une voiture ne protège pas d’un nuage toxique, et sur la route je risque de le traverser et de gêner les secours.",
     "notes": "Réponse attendue : se mettre en sécurité dans le bâtiment le plus proche (RTN). Les enfants restent à l’école, protégés par leurs enseignants (RTN).\nRelance : « Le bâtiment le plus proche, c’est une boulangerie : on peut y entrer ? » → oui, on entre là où on est."
    },
    {
     "q": "Le message dit « Confinez-vous ». Que faites-vous ?",
     "r": [
      "Je sors voir ce qui se passe",
      "J’ouvre les fenêtres pour aérer",
      "Je reprends la voiture",
      "Je ferme, je calfeutre, je coupe la ventilation"
     ],
     "c": 4,
     "expl": "Fermer portes et fenêtres, calfeutrer portes, fenêtres et bouches d’aération, couper ventilation et climatisation (RTN). Je m’informe et je ne téléphone pas, sauf urgence vitale.",
     "notes": "Question de l’exposé : « Et si le message disait « Confinez-vous » ? »\nRéponse attendue : Entrer dans le bâtiment le plus proche, fermer portes et fenêtres, calfeutrer portes, fenêtres et bouches d’aération, couper ventilation et climatisation, s’informer, attendre la fin d’alerte.\nRelance : Rappel court : 1 min. « Qu’est-ce qu’on bloque, et pourquoi ? » → la fumée, les produits toxiques."
    },
    {
     "q": "Comment saurez-vous que c’est fini ?",
     "r": [
      "Quand je ne sens plus rien",
      "Un son continu de 30 secondes, et les autorités l’annoncent",
      "Après une heure",
      "Quand les voisins sortent"
     ],
     "c": 2,
     "expl": "Fin d’alerte : signal continu de 30 secondes (RTN). On ne sort qu’à la fin de l’alerte et selon les consignes des autorités.",
     "notes": "Réponse attendue : fin d’alerte = signal continu de 30 secondes (RTN), et les consignes des autorités (radio, FR-Alert, réseaux officiels).\nRelance : « Et l’odeur ? » → certains produits ne se sentent pas : on attend la fin d’alerte."
    }
   ],
   "boss": null,
   "bilan": null
  }
 ],
 "cles": [
  {
   "titre": "Alerter",
   "icone": "📞",
   "blocs": [
    {
     "t": "Les numéros",
     "l": [
      "18 · Sapeurs-pompiers",
      "15 · SAMU",
      "17 · Police, gendarmerie",
      "112 · Urgences, toute l’Union européenne",
      "114 · Par SMS, tchat, visio (sourds, malentendants)"
     ]
    },
    {
     "t": "Ce que je dis",
     "l": [
      "Mon numéro de téléphone",
      "Ce qui se passe",
      "Le nombre de victimes",
      "Où, le plus précisément possible",
      "Je réponds aux questions, je raccroche quand on me le dit"
     ]
    }
   ],
   "notes": "Points clés 1/3. Faire lire par la salle, ou demander : « Qui appelle-t-on pour un feu ? Pour une personne sourde ? » 17 : police, gendarmerie (le RTN cite le 18, le 15, le 112 et le 114)."
  },
  {
   "titre": "Être alerté",
   "icone": "📢",
   "blocs": [
    {
     "t": "FR-Alert",
     "l": [
      "Sur tous les téléphones de la zone",
      "Allumé, dans la zone, avec du réseau",
      "Sans inscription, sans application"
     ]
    },
    {
     "t": "Les sirènes",
     "l": [
      "Début : 3 cycles de 1 min 41 s",
      "Fin : son continu de 30 s",
      "Essai : 1er mercredi du mois, midi, 1 cycle",
      "Corne de brume (barrage) : j’évacue"
     ]
    }
   ],
   "notes": "Points clés 2/3. Les autres moyens : radio, télé, réseaux sociaux officiels (@Beauvau_alerte), panneaux à messages."
  },
  {
   "titre": "Réagir",
   "icone": "🛡️",
   "blocs": [
    {
     "t": "Les 5 réflexes",
     "l": [
      "Je me mets en sécurité",
      "Je laisse les enfants à l’école",
      "Je m’informe",
      "Je ne téléphone pas, sauf urgence vitale",
      "Je suis les consignes des autorités"
     ]
    },
    {
     "t": "Se confiner · Évacuer",
     "l": [
      "Confiner : fermer, calfeutrer, couper la ventilation",
      "Évacuer : partir avec son kit d’urgence",
      "Le kit se prépare avant (Géorisques)"
     ]
    }
   ],
   "notes": "Points clés 3/3. « Si vous ne retenez qu’une chose : je me mets en sécurité, je m’informe, je suis les consignes. »"
  }
 ],
 "victoireFeu": "Le Gros Bessillon est éteint.",
 "final": "La prochaine fois qu’une alerte sonne, vous saurez quoi faire."
};
