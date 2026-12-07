/* Nouveau cette semaine : affiché en haut de l'accueil.
   À remplacer chaque lundi par les nouveautés de la semaine.
   date : date de mise à jour (JJ/MM/AAAA)
   items : { k: type, t: titre exact, x: phrase courte (facultatif) }
   k possibles : 'Activité', 'Recette', 'Blague', 'Devinette', 'Énigme', 'Astuce', 'Film' (FILMS), 'Nouveauté' (NOUV),
                 'Adulte' (ADULTES, visible seulement dans l'espace adultes), 'Vidéos', 'Bon plan', 'Info' (texte libre dans x) */
window.SEMAINE = {
  date: '07/12/2026',
  items: [
    { k: 'Activité', t: "Les bâtonnets de chocolat chaud", x: "On les plonge dans le lait chaud et on remue : un joli cadeau fait maison" },
    { k: 'Recette', t: "Bûche de Noël aux biscuits sans cuisson", x: "La bûche de fête sans allumer le four, faite avec les enfants" },
    { k: 'Activité', t: "Le panier douceur d'hiver", x: "La tendance cadeau du moment, préparée par les enfants pour mamie ou la maîtresse" },
    { k: 'Activité', t: "Le sapin en carton à décorer", x: "Un sapin incassable que même les tout-petits peuvent décorer" },
    { k: 'Recette', t: "Pommes de terre farcies jambon-fromage", x: "Le plat d'hiver gratiné que les enfants adorent remplir" },
    { k: 'Activité', t: "La chorégraphie de Noël en famille", x: "Une petite danse de Noël à inventer et à filmer pour les grands-parents" },
    { k: 'Nouveauté', t: "Schooled!", x: "Des défis de science pour jeunes inventeurs, sur Netflix le 1er janvier" },
    { k: 'Nouveauté', t: "Avis de tempête", x: "Christian Clavier en ministre qui doit retrouver la Joconde, au cinéma le 30 décembre" },
    { k: 'Blague', t: "Qu'est-ce qui est vert, qui brille et qui fait « atchoum » ?", x: "La blague de la semaine" },
    { k: 'Info', t: "Nouveaux exercices, histoires et coloriages", x: "Cette semaine : 36 nouveaux exercices d'école, 58 nouvelles questions de culture G, 2 coloriages (« Les moufles d'hiver » et « Le chocolat chaud ») et un coloriage magique (« Le bonnet de laine »), 2 nouvelles histoires à lire (« Le petit flocon de Nour » et « La chorale de l'escalier B »), de nouvelles blagues, devinettes et énigmes, et 5 nouvelles blagues pour adultes." },
    { k: 'Adulte', t: "I Play Rocky", x: "L'histoire vraie du jeune Stallone, au cinéma le 23 décembre" },
    { k: 'Adulte', t: "Les Caméras cachées de François Damiens", x: "Fous rires garantis, sur Netflix le 18 décembre" }
  ]
};
