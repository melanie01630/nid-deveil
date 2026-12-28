/* Vidéos de mams : des thèmes précis, chacun avec ses mots-clés.
   Chaque bouton ouvre la recherche dans l'appli (TikTok, Instagram) ou YouTube.
   c = catégorie, t = titre, d = description, q = recherche TikTok/YouTube, h = hashtag (sans #), y = recherche YouTube (facultatif)
   Pour ajouter une idée : copie une ligne et change les mots. */
window.VIDEOS_DATE = '28 décembre 2026';
window.VIDEOS_CATS = { buzz: 'Ça cartonne', quotidien: 'Vie de quartier', humour: 'Fous rires', astuces: 'Astuces', recettes: 'Recettes', activites: 'Activités enfants', fetes: 'Fêtes de saison' };
window.VIDEOS = [
  /* Ça cartonne en ce moment */
  { c: 'buzz', t: 'Le grand reset de janvier', d: 'Juste après les fêtes, les mamans filment leur « reset » : on range le sapin, on trie les jouets reçus, on fait de la place dans les placards et on donne ce qui ne sert plus. Des vidéos motivantes pour repartir sur une maison plus légère, avec les enfants qui choisissent eux-mêmes quoi donner.', q: 'reset de janvier rangement maison après noël', h: 'januaryreset' },
  { c: 'buzz', t: 'Le mois sans achat', d: 'Le défi qui revient chaque mois de janvier : ne rien acheter d’autre que le nécessaire pendant un mois. Les familles montrent leurs listes, leurs repas avec ce qu’il y a dans les placards et l’argent mis de côté. Parfait pour souffler après les dépenses de Noël.', q: 'défi mois sans achat janvier famille', h: 'nobuyjanuary' },
  { c: 'buzz', t: 'Les boissons de fête sans alcool', d: 'Pour le Dry January, les cocktails sans alcool font un carton : jus pétillants, fruits, sirops maison et jolis verres. Les enfants adorent préparer leur « cocktail » à eux pour trinquer au Nouvel An.', q: 'cocktail sans alcool facile mocktail famille', h: 'mocktail' },
  { c: 'buzz', t: 'Le cocooning d’hiver', d: 'Plaid, chocolat chaud, bougies et film en pyjama : après les fêtes, les familles montrent leurs soirées douces d’hiver. Des idées pour créer un coin cosy à la maison et ralentir un peu en janvier.', q: 'soirée cocooning hiver famille film plaid', h: 'cozywinter' },
  { c: 'buzz', t: 'Le panier cadeau d’hiver', d: 'La tendance du moment : un panier rempli pièce par pièce avec un plaid, des chaussons, un chocolat chaud, une bougie. Une idée de cadeau douce pour une maîtresse, une mamie ou une copine.', q: 'panier cadeau hiver idée burr basket', h: 'burrbasket' },
  { c: 'buzz', t: 'Défis du moment à faire en famille', d: 'Les défis et trends qui tournent en ce moment, à regarder avec les enfants et à refaire à la maison.', q: 'défi famille enfants trend', h: 'defifamille' },
  { c: 'buzz', t: 'Les vidéos de mams qui font le plus rire', d: 'Les extraits de vie de famille les plus partagés du moment.', q: 'maman drôle enfants compilation', h: 'mamandrole' },
  { c: 'buzz', t: 'Une journée dans la vie d’une maman', d: 'Le format « une journée avec moi » : matin, école, goûter, soirée.', q: 'une journée dans la vie de maman', h: 'journeedemaman' },
  { c: 'buzz', t: 'Mon année en 12 petites vidéos', d: 'La tendance de fin d’année : on commence par « j’ai l’impression de n’avoir rien fait cette année », puis on montre un petit souvenir de chaque mois, de janvier à décembre. On se rend compte qu’il s’est passé plein de belles choses. À faire avec les photos du téléphone, et les enfants adorent revoir l’année.', q: 'récap de l année mois par mois vidéo souvenirs', h: 'recapannee' },
  { c: 'buzz', t: '2027 sera mon année', d: 'Juste avant le Nouvel An, les mamans partagent leurs envies pour l’année qui arrive : tableau d’envies, carnet, petits objectifs faciles. Une idée douce à faire aussi avec les enfants, chacun avec ses rêves dessinés ou découpés dans des magazines.', q: 'tableau de vision 2027 idées bonnes résolutions', h: 'visionboard' },
  { c: 'buzz', t: 'Les squishies en papier faits maison', d: 'Le jouet tout doux qu’on écrase et qui reprend sa forme est une des grandes modes de l’année chez les enfants. Les vidéos montrent comment le fabriquer avec une feuille dessinée, du ruban adhésif large et un peu de rembourrage. Évite les versions avec des ballons pour les moins de 8 ans.', q: 'squishy en papier facile tuto enfant', h: 'papersquishy' },
  /* Vie de quartier */
  { c: 'quotidien', t: 'Une maman de quartier et ses enfants', d: 'Des mams comme toi qui filment leur quotidien : le matin pressé, le trajet de l’école, le goûter.', q: 'maman de quartier avec ses enfants', h: 'mamandequartier' },
  { c: 'quotidien', t: 'Routine du matin avec les enfants', d: 'Habillage, petit-déjeuner, cartable : comment elles s’organisent pour partir à l’heure.', q: 'routine du matin maman enfants école', h: 'routinematin' },
  { c: 'quotidien', t: 'Sortie d’école et goûters', d: 'Les petits moments de la sortie d’école, ce qui se passe vraiment à 16h30.', q: 'sortie école maman goûter', h: 'sortiedecole' },
  { c: 'quotidien', t: 'Le quotidien avec 3 enfants ou plus', d: 'Familles nombreuses : organisation, repas, linge, bonne humeur.', q: 'maman famille nombreuse quotidien', h: 'famillenombreuse' },
  { c: 'quotidien', t: 'Maman solo : organisation et courage', d: 'Des mamans seules qui partagent leurs trucs et leur force.', q: 'maman solo quotidien', h: 'mamansolo' },
  { c: 'quotidien', t: 'Maman au foyer, maman qui travaille', d: 'Deux vies, deux rythmes, mêmes fous rires.', q: 'maman qui travaille quotidien enfants', h: 'viedemaman' },
  { c: 'quotidien', t: 'Premiers mois avec bébé', d: 'Sommeil, biberons, fatigue : le vrai quotidien des jeunes mams.', q: 'maman bébé premiers mois quotidien', h: 'mamanbebe' },
  { c: 'quotidien', t: 'Courses et repas de la semaine', d: 'Le chariot de la semaine, le budget, le menu pour toute la famille.', q: 'courses famille semaine menu budget', h: 'courses' },
  /* Fous rires */
  { c: 'humour', t: 'Les phrases d’enfants qui font rire', d: 'Ce que les enfants disent sans filtre.', q: 'enfant dit phrases drôles maman', h: 'enfantdrole' },
  { c: 'humour', t: 'Sketchs de mams', d: 'Des mams qui se moquent d’elles-mêmes avec tendresse.', q: 'sketch maman humour', h: 'humourmaman' },
  { c: 'humour', t: 'Ce que dit une maman dans la journée', d: '« Mets tes chaussures ! » : les phrases qu’on répète tous les jours.', q: 'phrases que dit une maman', h: 'momlife' },
  { c: 'humour', t: 'Maman vs enfants : les bêtises', d: 'Quand les enfants font des bêtises et que la maman n’en revient pas.', q: 'enfants bêtises maman réaction', h: 'betisesdenfants' },
  { c: 'humour', t: 'Les papas et les enfants', d: 'Les papas qui gardent seuls, avec le sourire (ou pas).', q: 'papa garde les enfants drôle', h: 'papaetenfants' },
  { c: 'humour', t: 'Attends, j’essuie l’objectif', d: 'Le format avant/après qui fait sourire : l’image est floue, on fait semblant d’essuyer la caméra, et hop, la chambre est rangée ou le sapin est décoré.', q: 'attends j essuie l objectif avant après', h: 'wipethelens' },
  /* Astuces */
  { c: 'astuces', t: 'Astuces de mamans pour gagner du temps', d: 'Des trucs simples pour la maison et les enfants.', q: 'astuces maman gagner du temps', h: 'astucemaman' },
  { c: 'astuces', t: 'Ménage rapide avec des enfants', d: 'Un ménage efficace en 15 minutes, sans se fâcher.', q: 'ménage rapide avec enfants astuce', h: 'menagerapide' },
  { c: 'astuces', t: 'Ranger la chambre des enfants', d: 'Des systèmes de rangement faciles pour que les enfants participent.', q: 'ranger chambre enfants astuce', h: 'rangement' },
  { c: 'astuces', t: 'Lessive et taches : les astuces qui marchent', d: 'Taches de chocolat, d’herbe, de feutre : les gestes qui sauvent les vêtements.', q: 'enlever tache vêtement enfant astuce', h: 'astucemenage' },
  { c: 'astuces', t: 'Économiser sur les courses', d: 'Les mams qui font de grosses économies, avec leurs méthodes.', q: 'économiser courses famille astuces', h: 'economies' },
  { c: 'astuces', t: 'Valise et voyage avec enfants', d: 'Préparer une valise ou un trajet en voiture sans stress.', q: 'voyage avec enfants astuces valise', h: 'voyageenfants' },
  /* Recettes */
  { c: 'recettes', t: 'Repas rapide du soir en 20 minutes', d: 'Des recettes simples quand on rentre tard.', q: 'recette rapide soir famille 20 minutes', h: 'recetterapide' },
  { c: 'recettes', t: 'Idées de goûters maison', d: 'Cakes, muffins, compotes : le goûter fait maison.', q: 'goûter maison enfants recette facile', h: 'gouter' },
  { c: 'recettes', t: 'Gâteaux simples avec les enfants', d: 'Des gâteaux faciles à faire à plusieurs, avec peu d’ingrédients.', q: 'gâteau facile avec enfants recette', h: 'gateaufacile' },
  { c: 'recettes', t: 'Plats à mijoter pour toute la famille', d: 'Les plats du dimanche, peu chers, qui cuisent tout seuls.', q: 'plat mijoté famille recette pas cher', h: 'platmijote' },
  { c: 'recettes', t: 'Légumes que les enfants acceptent', d: 'Des façons de cuisiner les légumes pour les faire aimer.', q: 'faire manger légumes enfants recette', h: 'legumesenfants' },
  { c: 'recettes', t: 'Pique-nique et lunchbox', d: 'Des idées pour les boîtes repas et les sorties.', q: 'lunch box enfants idées', h: 'lunchbox' },
  /* Activités */
  { c: 'activites', t: 'Activités manuelles avec presque rien', d: 'Papier, carton, peinture : des idées sans achat.', q: 'activité manuelle enfants avec du carton', h: 'activitemanuelle' },
  { c: 'activites', t: 'Que faire un jour de pluie à la maison ?', d: 'Cabanes, jeux, expériences : pour ne pas tourner en rond.', q: 'que faire à la maison avec enfants jour de pluie', h: 'activiteenfants' },
  { c: 'activites', t: 'Jeux de société et jeux sans matériel', d: 'Des jeux à lancer en 1 minute, à plusieurs.', q: 'jeux en famille sans matériel', h: 'jeuxenfamille' },
  { c: 'activites', t: 'Expériences scientifiques faciles', d: 'Volcan, arc-en-ciel, slime : des expériences à faire à la cuisine.', q: 'expérience scientifique facile enfants maison', h: 'experienceenfants' },
  { c: 'activites', t: 'Sorties gratuites avec les enfants', d: 'Parcs, balades, musées gratuits : des idées près de chez toi.', q: 'sortie gratuite avec enfants idées', h: 'sortieenfants' },
  { c: 'activites', t: 'Danse et chansons pour les petits', d: 'Comptines, danses et jeux pour bouger ensemble.', q: 'comptines danse enfants bouger', h: 'comptines', y: 'comptines et chansons à gestes' },
  { c: 'activites', t: 'Programme des vacances de Noël', d: 'Une idée par jour pour les deux semaines de vacances : bricolage, balade, cuisine, film, jeux. Les mamans partagent leur planning pour éviter « je m’ennuie ».', q: 'idées activités vacances de noël enfants', h: 'vacancesdenoel' },
  /* Fêtes */
  { c: 'fetes', t: 'La galette des rois maison', d: 'Le 6 janvier approche : les vidéos montrent comment faire sa galette frangipane avec deux pâtes feuilletées toutes prêtes, et comment dessiner de jolis motifs au couteau sur le dessus. Les enfants cachent la fève et étalent la crème.', q: 'galette des rois maison facile frangipane', h: 'galettedesrois' },
  { c: 'fetes', t: 'Fabriquer sa couronne des rois', d: 'Une couronne en carton doré, en papier ou décorée de gommettes et de paillettes : des modèles simples pour que chaque enfant ait la sienne le jour de la galette.', q: 'couronne des rois bricolage enfant carton', h: 'couronnedesrois' },
  { c: 'fetes', t: 'Que faire du sapin après Noël ?', d: 'Le recycler au point de collecte de la mairie, garder des branches pour bricoler, ou récupérer les décos pour l’an prochain : des idées pour ranger Noël sans tout jeter.', q: 'que faire du sapin après noël recyclage', h: 'sapinrecycle' },
  { c: 'fetes', t: 'Cartes de vœux faites par les enfants', d: 'Dessins, empreintes de mains, collages : des cartes de bonne année à envoyer aux grands-parents, faciles à faire pendant les vacances.', q: 'carte de voeux bonne année fait main enfant', h: 'cartedevoeux' },
  { c: 'fetes', t: 'Décorations en oranges séchées', d: 'Des rondelles d’orange séchées au four pour faire des guirlandes et des suspensions qui sentent bon Noël.', q: 'oranges séchées décoration noël guirlande', h: 'orangesechee' },
  { c: 'fetes', t: 'Idées de thème d’anniversaire', d: 'Décoration, gâteau et jeux pour un anniversaire réussi.', q: 'anniversaire enfant idées thème déco', h: 'anniversaireenfant' },
  { c: 'fetes', t: 'Soirée pyjama réussie', d: 'Programme, jeux, repas et coucher d’une soirée pyjama.', q: 'soirée pyjama enfants idées', h: 'soireepyjama' },
  { c: 'fetes', t: 'Nouvel An avec les enfants', d: 'Le faux minuit à 21 h, le compte à rebours avec des ballons, la boîte à souvenirs de l’année : des idées pour fêter le 31 décembre avec les petits sans les coucher trop tard.', q: 'nouvel an avec les enfants idées réveillon', h: 'nouvelanenfants' },
];
