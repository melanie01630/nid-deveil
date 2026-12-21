/* Nouveau cette semaine : affiché en haut de l'accueil.
   À remplacer chaque lundi par les nouveautés de la semaine.
   date : date de mise à jour (JJ/MM/AAAA)
   items : { k: type, t: titre exact, x: phrase courte (facultatif) }
   k possibles : 'Activité', 'Recette', 'Blague', 'Devinette', 'Énigme', 'Astuce', 'Film' (FILMS), 'Nouveauté' (NOUV),
                 'Adulte' (ADULTES, visible seulement dans l'espace adultes), 'Vidéos', 'Bon plan', 'Info' (texte libre dans x) */
window.SEMAINE = {
  date: '21/12/2026',
  items: [
    { k: 'Activité', t: "Le tableau des envies pour 2027", x: "La tendance du Nouvel An en version enfants : on colle ses rêves pour l'année qui arrive" },
    { k: 'Recette', t: "Mini-quiches lorraines", x: "Parfaites pour l'apéritif du 31, et les enfants les garnissent eux-mêmes" },
    { k: 'Activité', t: "Le squishy en papier", x: "Le jouet tout doux à la mode, fabriqué avec une feuille et du scotch" },
    { k: 'Activité', t: "Les brochettes bonhomme de neige", x: "Un goûter tout en fruits qui fait rire, après les gros repas de fêtes" },
    { k: 'Activité', t: "Les cartes de remerciement de Noël", x: "Un moment calme pendant les vacances pour dire merci aux mamies et aux tontons" },
    { k: 'Recette', t: "Crumble pommes-poires", x: "Le dessert doudou de l'hiver, les enfants sablent la pâte avec les doigts" },
    { k: 'Blague', t: "Pourquoi les pingouins ne partent jamais en vacances au soleil ?", x: "La blague de la semaine" },
    { k: 'Nouveauté', t: "Soul", x: "Le très beau film Pixar arrive sur Netflix le 1er janvier" },
    { k: 'Nouveauté', t: "Lovebirds", x: "Deux oiseaux en route pour New York, au cinéma le 27 janvier" },
    { k: 'Vidéos', t: "Mon année en 12 petites vidéos", x: "La tendance de fin d'année : un souvenir par mois, à faire avec les photos du téléphone" },
    { k: 'Info', t: "Nouveaux exercices, histoires et coloriages", x: "Cette semaine : 36 nouveaux exercices d'école, 60 nouvelles questions de culture G, 2 coloriages (« L'ours polaire » et « La luge et le cadeau ») et un coloriage magique (« Le flocon de neige »), 2 nouvelles histoires (« Minou cherche un coin chaud » et « Le bouton vert de Mamie Odile ») et 5 nouvelles blagues pour les adultes." },
    { k: 'Adulte', t: "Beaux-parents", x: "Josiane Balasko et Didier Bourdon en beaux-parents inséparables, sur Netflix le 1er janvier" },
    { k: 'Adulte', t: "Chien 51", x: "Le polar futuriste de Cédric Jimenez, sur Netflix le 21 janvier" }
  ]
};
