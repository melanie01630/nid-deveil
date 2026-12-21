/* Vidéos de mams : des thèmes précis, chacun avec ses mots-clés.
   Chaque bouton ouvre la recherche dans l'appli (TikTok, Instagram) ou YouTube.
   c = catégorie, t = titre, d = description, q = recherche TikTok/YouTube, h = hashtag (sans #), y = recherche YouTube (facultatif)
   Pour ajouter une idée : copie une ligne et change les mots. */
window.VIDEOS_DATE = '21 décembre 2026';
window.VIDEOS_CATS = { buzz: 'Ça cartonne', quotidien: 'Vie de quartier', humour: 'Fous rires', astuces: 'Astuces', recettes: 'Recettes', activites: 'Activités enfants', fetes: 'Fêtes et Noël' };
window.VIDEOS = [
  /* Ça cartonne en ce moment */
  { c: 'buzz', t: 'Le Noël fantaisie fait main', d: 'La grande mode de ce Noël : une déco colorée, un peu farfelue et faite à la main. Guirlandes en papier, sapins en carton, boules peintes par les enfants : plus c’est joyeux, mieux c’est.', q: 'déco noël fait main colorée diy enfants', h: 'diychristmas' },
  { c: 'buzz', t: 'Le Noël cocooning', d: 'Plaid, chocolat chaud, guirlandes lumineuses et film de Noël en pyjama : les familles montrent leurs soirées douces d’hiver. Des idées pour créer un coin cosy à la maison.', q: 'soirée cocooning noël famille film plaid', h: 'cozychristmas' },
  { c: 'buzz', t: 'La danse Jingle Bell Rock à trois', d: 'Une petite chorégraphie de Noël à trois sur une version très rythmée de Jingle Bell Rock. Facile à apprendre avec les enfants pour une vidéo de famille.', q: 'jingle bell rock danse à trois tuto', h: 'jinglebellrock' },
  { c: 'buzz', t: 'Les petits cadeaux pour la chaussette', d: 'Les idées de mini-cadeaux à glisser dans la chaussette de Noël : crayons, savon rigolo, petite lampe, chaussettes douces, jeu de cartes. Pas cher et plein de surprises.', q: 'idées petits cadeaux chaussette de noël enfants', h: 'stockingstufferideas' },
  { c: 'buzz', t: 'Le lutin farceur : les idées de bêtises', d: 'Une bêtise différente chaque matin, des idées faciles avec ce qu’on a à la maison.', q: 'lutin farceur idées bêtises', h: 'lutinfarceur' },
  { c: 'buzz', t: 'Le panier cadeau d’hiver', d: 'La tendance du moment : un panier rempli pièce par pièce avec un plaid, des chaussons, un chocolat chaud, une bougie. Une idée de cadeau douce pour une maîtresse, une mamie ou une copine.', q: 'panier cadeau hiver idée burr basket', h: 'burrbasket' },
  { c: 'buzz', t: 'Le compte à rebours avant Noël', d: 'Chaque semaine, les familles filment où elles en sont : sapin, décos, lettre au Père Noël, biscuits. À regarder pour piocher des idées de rituels.', q: 'compte à rebours noël famille idées', h: 'christmascountdown' },
  { c: 'buzz', t: 'Cadeaux de Noël malins et pas chers', d: 'Des idées par âge et par budget, vues par d’autres parents.', q: 'idées cadeaux noël enfants pas cher', h: 'ideecadeau' },
  { c: 'buzz', t: 'Défis du moment à faire en famille', d: 'Les défis et trends qui tournent en ce moment, à regarder avec les enfants et à refaire à la maison.', q: 'défi famille enfants trend', h: 'defifamille' },
  { c: 'buzz', t: 'Les vidéos de mams qui font le plus rire', d: 'Les extraits de vie de famille les plus partagés du moment.', q: 'maman drôle enfants compilation', h: 'mamandrole' },
  { c: 'buzz', t: 'Une journée dans la vie d’une maman', d: 'Le format « une journée avec moi » : matin, école, goûter, soirée.', q: 'une journée dans la vie de maman', h: 'journeedemaman' },
  { c: 'buzz', t: 'Les pyjamas de Noël assortis', d: 'Toute la famille en pyjama pareil, même le chien : la photo que tout le monde partage en décembre. Des idées pour en trouver à petit prix ou les personnaliser soi-même.', q: 'pyjama noël assorti famille', h: 'pyjamadenoel' },
  { c: 'buzz', t: 'Le Noël rétro des années 90', d: 'La mode qui revient : guirlandes brillantes, grosses ampoules colorées, vieux films de Noël en famille et décos comme chez nos parents. Les vidéos montrent comment recréer cette ambiance douce et nostalgique avec ce qu’on a déjà.', q: 'noël rétro années 90 déco', h: 'noelretro' },
  { c: 'buzz', t: 'Le Noël tout en rose', d: 'Sapin, boules, nappe et même bûche en rose pâle ou rose bonbon : le « pinksmas » fait partie des grandes tendances de ce Noël. Des idées pour ajouter une touche de rose à sa déco, sans tout racheter.', q: 'décoration noël rose idées', h: 'pinkchristmas' },
  { c: 'buzz', t: 'Les ongles de Noël faciles', d: 'Petits sapins, flocons ou paillettes : le nail art de Noël fait un carton. Des modèles simples à faire soi-même, et des versions sans danger pour les filles avec du vernis à l’eau qui part au lavage.', q: 'ongles de noël facile tuto', h: 'christmasnails' },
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
  { c: 'humour', t: 'Les parodies de films de Noël', d: 'Les créateurs rejouent les clichés des comédies romantiques de Noël : la ville sous la neige, le chocolat chaud, le coup de foudre en 90 minutes. Ça fait beaucoup rire en ce moment.', q: 'parodie film de noël comédie romantique', h: 'parodienoel' },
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
  { c: 'recettes', t: 'Desserts de fête sans cuisson', d: 'Bûches, truffes et verrines prêtes sans allumer le four : la tendance pour recevoir sans stress, et les enfants peuvent aider.', q: 'dessert de noël sans cuisson facile', h: 'nobakedessert' },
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
  { c: 'fetes', t: 'Décorations de Noël faites maison', d: 'Guirlandes, boules, couronnes : à faire avec les enfants.', q: 'décoration noël maison enfants diy', h: 'noeldiy' },
  { c: 'fetes', t: 'Décorations en oranges séchées', d: 'Des rondelles d’orange séchées au four pour faire des guirlandes et des suspensions qui sentent bon Noël.', q: 'oranges séchées décoration noël guirlande', h: 'orangesechee' },
  { c: 'fetes', t: 'Recettes de Noël faciles', d: 'Bûches, biscuits, plats de fête sans se ruiner.', q: 'recette noël facile famille', h: 'recettenoel' },
  { c: 'fetes', t: 'Biscuits de Noël à décorer', d: 'Sablés en forme d’étoile ou de sapin, glaçage et vermicelles : les enfants adorent décorer, et les vidéos montrent des techniques simples pour un joli résultat.', q: 'biscuits de noël décorer glaçage enfants', h: 'biscuitsdenoel' },
  { c: 'fetes', t: 'Cadeaux faits maison par les enfants', d: 'Bougie décorée, pot de biscuits, cadre photo, marque-page : des cadeaux simples que les enfants fabriquent eux-mêmes pour les grands-parents, la maîtresse ou la nounou.', q: 'cadeau fait maison enfant noël', h: 'cadeaufaitmaison' },
  { c: 'fetes', t: 'Emballer ses cadeaux sans papier jetable', d: 'Un foulard noué (le furoshiki japonais), du papier kraft tamponné par les enfants ou un vieux journal : des paquets jolis et moins de déchets.', q: 'furoshiki emballage cadeau tissu', h: 'furoshiki' },
  { c: 'fetes', t: 'Idées de thème d’anniversaire', d: 'Décoration, gâteau et jeux pour un anniversaire réussi.', q: 'anniversaire enfant idées thème déco', h: 'anniversaireenfant' },
  { c: 'fetes', t: 'Soirée pyjama réussie', d: 'Programme, jeux, repas et coucher d’une soirée pyjama.', q: 'soirée pyjama enfants idées', h: 'soireepyjama' },
  { c: 'fetes', t: 'Nouvel An avec les enfants', d: 'Le faux minuit à 21 h, le compte à rebours avec des ballons, la boîte à souvenirs de l’année : des idées pour fêter le 31 décembre avec les petits sans les coucher trop tard.', q: 'nouvel an avec les enfants idées réveillon', h: 'nouvelanenfants' },
];
