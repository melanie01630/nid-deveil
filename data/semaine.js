/* Nouveau cette semaine : affiché en haut de l'accueil.
   À remplacer chaque lundi par les nouveautés de la semaine.
   date : date de mise à jour (JJ/MM/AAAA)
   items : { k: type, t: titre exact, x: phrase courte (facultatif) }
   k possibles : 'Activité', 'Recette', 'Blague', 'Devinette', 'Énigme', 'Astuce', 'Film' (FILMS), 'Nouveauté' (NOUV),
                 'Adulte' (ADULTES, visible seulement dans l'espace adultes), 'Vidéos', 'Bon plan', 'Info' (texte libre dans x) */
window.SEMAINE = {
  date: '14/12/2026',
  items: [
    { k: 'Recette', t: "Galette des rois à la frangipane", x: "La vraie galette maison, à préparer avec les enfants pour l'Épiphanie" },
    { k: 'Activité', t: "Les ballons du compte à rebours", x: "Un ballon à éclater à chaque heure jusqu'à minuit, avec une mission cachée dedans" },
    { k: 'Activité', t: "Le sapin feuilleté au chocolat", x: "La recette star des fêtes : des branches qu'on tortille, un vrai effet waouh" },
    { k: 'Recette', t: "Roulés feuilletés jambon-fromage", x: "L'apéritif du réveillon que les enfants roulent eux-mêmes" },
    { k: 'Activité', t: "La capsule temporelle de l'année", x: "Une boîte de souvenirs à ouvrir dans un an : fous rires garantis" },
    { k: 'Activité', t: "La couronne des rois à décorer", x: "Une couronne pour chaque enfant, comme ça tout le monde est roi ou reine" },
    { k: 'Nouveauté', t: "Arco", x: "Un très beau film d'animation français, sur Netflix le 22 janvier" },
    { k: 'Nouveauté', t: "Gabby et la maison magique – Le film", x: "Le film de Gabby pour les petits, sur Netflix le 8 janvier" },
    { k: 'Devinette', t: "Je suis cachée dans un gâteau en janvier, et celui qui me trouve devient roi ou reine. Qui suis-je ?", x: "La devinette de la semaine" },
    { k: 'Info', t: "Nouveaux exercices, histoires et coloriages", x: "Cette semaine : 36 nouveaux exercices d'école, 60 nouvelles questions de culture G, 2 coloriages (« La galette des rois » et « Le feu d'artifice du Nouvel An »), 2 nouvelles histoires (« La fève qui jouait à cache-cache » et « Le Nouvel An du matin ») et 5 nouvelles blagues pour les adultes." },
    { k: 'Adulte', t: "La Part du mal", x: "Cécile de France sur la piste d'un tueur, sur Netflix le 6 janvier" },
    { k: 'Adulte', t: "L'Homme qui s'envola", x: "Un homme décide de tout quitter, au cinéma le 30 décembre" }
  ]
};
