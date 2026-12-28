/* Nouveau cette semaine : affiché en haut de l'accueil.
   À remplacer chaque lundi par les nouveautés de la semaine.
   date : date de mise à jour (JJ/MM/AAAA)
   items : { k: type, t: titre exact, x: phrase courte (facultatif) }
   k possibles : 'Activité', 'Recette', 'Blague', 'Devinette', 'Énigme', 'Astuce', 'Film' (FILMS), 'Nouveauté' (NOUV),
                 'Adulte' (ADULTES, visible seulement dans l'espace adultes), 'Vidéos', 'Bon plan', 'Info' (texte libre dans x) */
window.SEMAINE = {
  date: '28/12/2026',
  items: [
    { k: 'Activité', t: "Les mini-galettes des rois", x: "Chaque enfant fait sa petite galette pour l'Épiphanie, et une seule cache la fève" },
    { k: 'Recette', t: "Galette des rois aux pommes", x: "Une galette plus légère que la frangipane, les enfants disposent les pommes en rosace" },
    { k: 'Activité', t: "La chasse à la fève", x: "Un jeu de piste express : celui qui trouve la fève devient roi ou reine du jour" },
    { k: 'Activité', t: "Les médaillons de glace", x: "Des trésors de nature pris dans la glace, à accrocher aux branches les jours de gel" },
    { k: 'Activité', t: "Le tableau du matin pour la rentrée", x: "Pour une reprise du lundi plus douce : les étapes du matin en images" },
    { k: 'Recette', t: "Soupe poireaux-pommes de terre", x: "La soupe douce qui fait du bien après les repas de fêtes" },
    { k: 'Blague', t: "Que dit un flocon de neige quand il atterrit sur ton nez ?", x: "La blague de la semaine" },
    { k: 'Nouveauté', t: "L'Âge de glace : le réveil du volcan", x: "Manny, Sid, Diego et Scrat reviennent au cinéma le 3 février" },
    { k: 'Nouveauté', t: "Happy Feet 1 et 2", x: "Le petit manchot danseur arrive sur HBO Max le 16 janvier" },
    { k: 'Vidéos', t: "Le grand reset de janvier", x: "La tendance d'après les fêtes : on range, on trie et on repart léger" },
    { k: 'Info', t: "Nouveaux exercices, histoires et coloriages", x: "Cette semaine : 39 nouveaux exercices d'école, 60 nouvelles questions de culture G, 2 coloriages (« La couronne des rois » et « Le rouge-gorge sur la branche »), 2 nouvelles histoires (« La moufle rouge d'Ayo » et « Le guide de Jade ») et 5 nouvelles blagues pour les adultes." },
    { k: 'Adulte', t: "The Pitt, saison 3", x: "Le retour de la série d'urgences la plus réaliste, sur HBO Max le 8 janvier" },
    { k: 'Adulte', t: "Papa ou maman", x: "Le duo Laurent Lafitte et Marina Foïs, film et suite sur HBO Max le 21 janvier" }
  ]
};
