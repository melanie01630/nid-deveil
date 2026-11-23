/* Nouveau cette semaine : affiché en haut de l'accueil.
   À remplacer chaque lundi par les nouveautés de la semaine.
   date : date de mise à jour (JJ/MM/AAAA)
   items : { k: type, t: titre exact, x: phrase courte (facultatif) }
   k possibles : 'Activité', 'Recette', 'Blague', 'Devinette', 'Énigme', 'Astuce', 'Film' (FILMS), 'Nouveauté' (NOUV),
                 'Adulte' (ADULTES, visible seulement dans l'espace adultes), 'Vidéos', 'Bon plan', 'Info' (texte libre dans x) */
window.SEMAINE = {
  date: '23/11/2026',
  items: [
    { k: 'Activité', t: "La couronne de l'Avent en papier", x: "Une bougie en papier de plus chaque dimanche, dès le 29 novembre" },
    { k: 'Recette', t: "Roses des sables", x: "Chocolat et corn flakes, sans four : les petits font tout" },
    { k: 'Activité', t: "La balade des lumières de Noël", x: "Un bingo des décorations à la tombée de la nuit" },
    { k: 'Nouveauté', t: "Harry Potter à l'école des sorciers", x: "La grande série arrive sur HBO Max le 25 décembre" },
    { k: 'Recette', t: "Tartiflette", x: "Le plat chaud et fondant des soirs d'hiver" },
    { k: 'Activité', t: "Les petits bonshommes de la Saint-Nicolas", x: "Des bonshommes en brioche à façonner pour le 6 décembre" },
    { k: 'Nouveauté', t: "Wildwood : La Prophétie de la forêt", x: "Au cinéma le 9 décembre, par le studio de Coraline" },
    { k: 'Activité', t: "Les étiquettes cadeaux tamponnées", x: "Des tampons en pomme de terre pour signer les cadeaux" },
    { k: 'Nouveauté', t: "Ray Gunn", x: "Le film d'animation de Brad Bird, sur Netflix le 18 décembre" },
    { k: 'Devinette', t: "Je suis ronde, je brille accrochée au sapin, mais si je tombe, je peux me casser. Qui suis-je ?", x: "La devinette de la semaine" },
    { k: 'Info', t: "Nouveaux exercices, histoires et coloriages", x: "Cette semaine : 31 nouveaux exercices d'école, 60 nouvelles questions de culture G, 2 coloriages (« Le renne de Noël » et « La maison en pain d'épices »), 2 nouvelles histoires à lire (« Les bottes rouges de Yaya » et « Le calendrier des petits bonheurs »), un gratin dauphinois, de nouvelles blagues et devinettes, et 5 nouvelles blagues pour adultes." },
    { k: 'Adulte', t: "Dune : Troisième partie", x: "Au cinéma le 16 décembre" },
    { k: 'Adulte', t: "Changer l'eau des fleurs", x: "Le roman de Valérie Perrin par Jeunet, le 9 décembre" }
  ]
};
