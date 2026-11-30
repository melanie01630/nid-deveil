/* Nouveau cette semaine : affiché en haut de l'accueil.
   À remplacer chaque lundi par les nouveautés de la semaine.
   date : date de mise à jour (JJ/MM/AAAA)
   items : { k: type, t: titre exact, x: phrase courte (facultatif) }
   k possibles : 'Activité', 'Recette', 'Blague', 'Devinette', 'Énigme', 'Astuce', 'Film' (FILMS), 'Nouveauté' (NOUV),
                 'Adulte' (ADULTES, visible seulement dans l'espace adultes), 'Vidéos', 'Bon plan', 'Info' (texte libre dans x) */
window.SEMAINE = {
  date: '30/11/2026',
  items: [
    { k: 'Activité', t: "Le sapin de fruits", x: "Un sapin de Noël à croquer, en kiwis et clémentines" },
    { k: 'Recette', t: "Bonshommes en pain d'épices", x: "Les biscuits de Noël à découper et à décorer en famille" },
    { k: 'Activité', t: "Le paquet cadeau en tissu noué", x: "Un joli paquet sans scotch ni papier jeté" },
    { k: 'Nouveauté', t: "Jumanji : Bienvenue dans notre monde", x: "Le jeu magique déborde dans le vrai monde, au cinéma le 23 décembre" },
    { k: 'Activité', t: "La carte de Noël pop-up", x: "Un sapin qui surgit quand on ouvre la carte" },
    { k: 'Recette', t: "Endives au jambon", x: "Le gratin d'hiver, avec l'astuce pour enlever l'amertume" },
    { k: 'Activité', t: "Le photophore étoilé", x: "Un pot de confiture qui brille doucement le soir" },
    { k: 'Nouveauté', t: "Fraggle Rock : Un cadeau pour les fêtes", x: "Un spectacle de Noël en chansons sur Apple TV, le 4 décembre" },
    { k: 'Blague', t: "Que dit le chocolat chaud à la guimauve ?", x: "La blague de la semaine" },
    { k: 'Info', t: "Nouveaux exercices, histoires et coloriages", x: "Cette semaine : 34 nouveaux exercices d'école, 58 nouvelles questions de culture G (nouveaux thèmes Mots pour les 4-6 ans et Célébrités pour les 13-17 ans), 2 coloriages (« Le sapin décoré » et « Le manchot sur la banquise »), 2 nouvelles histoires à lire (« La lettre envolée de Kofi » et « La coupure de courant »), de nouvelles blagues, devinettes et énigmes, et 5 nouvelles blagues pour adultes." },
    { k: 'Adulte', t: "Les Nouvelles Mésaventures de Cliff Booth", x: "Brad Pitt, Fincher et Tarantino, sur Netflix le 23 décembre" },
    { k: 'Adulte', t: "Materialists", x: "La comédie romantique avec Dakota Johnson, sur Netflix le 2 décembre" }
  ]
};
