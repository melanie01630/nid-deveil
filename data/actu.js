/* Page Actu : à mettre à jour souvent.
   ARTICLES : d = date, s = source, t = titre court, x = résumé en une phrase (avec tes mots), u = lien
   RECHERCHES : boutons qui ouvrent une recherche (YouTube ou TikTok). Ajoute les tiennes. */
window.ACTU_DATE = '07/12/2026';
window.ARTICLES = [
  { d: '2026-12', s: 'Service-public.fr', t: "Vacances de Noël : du 19 décembre au 4 janvier", x: "Les trois zones partent en même temps : les cours s'arrêtent le samedi 19 décembre 2026 et reprennent le lundi 4 janvier 2027 au matin. C'est le moment de prévoir la garde, les sorties et les visites en famille.", u: 'https://www.service-public.gouv.fr/particuliers/actualites/A15340' },
  { d: '2026-12', s: 'Service-public.fr', t: "Bronchiolite : un nouvel anticorps pour protéger les bébés", x: "Pendant la saison de la bronchiolite, jusqu'à fin février, un traitement préventif par anticorps peut être proposé aux nourrissons. Parles-en au médecin, à la sage-femme ou à la PMI, surtout si ton bébé est né cet automne ou cet hiver.", u: 'https://www.service-public.gouv.fr/particuliers/actualites/A17692' },
  { d: '2026-11', s: 'Économie.gouv (DGCCRF)', t: "Jouets de Noël : comment les choisir sans danger", x: "Avant d'acheter, cherche le marquage CE, respecte l'âge indiqué sur la boîte (surtout la mention « pas pour les moins de 3 ans ») et méfie-toi des petits aimants et des piles mal fermées. Tu peux vérifier les jouets rappelés sur le site RappelConso.", u: 'https://www.economie.gouv.fr/particuliers/choix-conseil-achat-jouets-securite-enfants' },
  { d: '2026-11', s: 'CAF', t: "Les enfants ont leur place à la CAF", x: "La CAF lance « Place des enfants » pour mieux accueillir les enfants qui accompagnent leurs parents à l'accueil. Et un assistant en ligne répond maintenant aux questions 24 heures sur 24.", u: 'https://caf.fr/allocataires/actualites/actualites-nationales/la-caf-aussi-les-enfants-ont-toute-leur-place' },
  { d: '2026-11', s: 'Santé publique France', t: "Grippe, bronchiolite, Covid : les virus de l'hiver repartent", x: "Le bulletin du 18 novembre montre une hausse de la grippe, de la bronchiolite et du Covid, encore à un niveau modéré mais en progression. Pour protéger les bébés : se laver les mains, aérer, éviter les lieux très fréquentés et demander conseil au médecin ou à la PMI en cas de gêne pour respirer ou de difficulté à boire.", u: 'https://www.santepubliquefrance.fr/infections-respiratoires-aigues/grippe/bulletin-national/infections-respiratoires-aigues-grippe-bronchiolite-covid-19-bulletin-du-18-novembre-2026' },
  { d: '2026-11', s: 'Pathé', t: "Les films de décembre à voir au cinéma", x: "Astérix, Wildwood, Le Chat chapeauté, Angry Birds 3 ou Jumanji : le programme des fêtes est riche pour les familles. De quoi prévoir les sorties des vacances.", u: 'https://www.pathe.fr/actualites/les-films-de-decembre-2026-a-voir-au-cinema' },
  { d: '2026-11', s: 'CAF', t: "Attention : pas d'aide surprise de 1 366 € en novembre", x: "La CAF dément une rumeur qui tourne sur les réseaux : aucune aide exceptionnelle n'existe. Ne donne jamais tes coordonnées bancaires sur un lien reçu par message, et vérifie tes droits sur le site officiel.", u: 'https://caf.fr/allocataires/actualites/actualites-nationales/attention-aucune-nouvelle-aide-de-1-366-euros-n-est-versee-par-la-caf-en-novembre-2026' },
  { d: '2026-11', s: 'MoneyVox', t: "Prime de Noël 2026 : versée le 15 décembre", x: "Les familles qui touchent le RSA, l'ASS ou l'AER la recevront sans démarche, avec les mêmes montants que l'an dernier. Le virement peut mettre quelques jours à arriver selon la banque.", u: 'https://www.moneyvox.fr/votre-argent/actualites/111154/prime-de-noel-2026-c-est-officiel-le-virement-aura-lieu-le-15-decembre' },
  { d: '2026-07', s: 'CAF', t: "Santé mentale et parentalité : comment se préserver ?", x: "Un article sur la fatigue des parents et les moyens de souffler, dans une société où tout va vite.", u: 'https://caf.fr/allocataires/vies-de-famille/articles/sante-mentale-et-parentalite-comment-se-preserver' },
  { d: '2026-04', s: 'CAF', t: "3018 : un numéro contre le cyberharcèlement", x: "Le numéro gratuit d'e-Enfance aide les enfants et les parents face au harcèlement et aux violences en ligne.", u: 'https://www.caf.fr/allocataires/vies-de-famille/articles?page=1' },
  { d: '2026-05', s: 'RTBF Les Grenades', t: "Nouveau congé naissance en France : un petit pas vers plus d'égalité ?", x: "Un article sur ce que change le nouveau congé naissance pour les parents.", u: 'https://www.rtbf.be/mot-cle/mere' },
  { d: '2026-11', s: 'CAF', t: "Les rendez-vous des parents près de chez toi", x: "Des rencontres gratuites entre parents et professionnels de l'enfance, avec ateliers et jeux. Regarde ce que propose ta CAF.", u: 'https://www.caf.fr/allocataires/vies-de-famille/articles?page=0' },
  { d: '2026-11', s: 'Sortiraparis', t: "Films familiaux à voir au cinéma en ce moment", x: "Une sélection mise à jour régulièrement pour les sorties du mercredi et les vacances.", u: 'https://www.sortiraparis.com/loisirs/cinema/guides/285926-cinema-decouvrez-les-films-familiaux-a-voir-pres-de-chez-vous-en-ce-moment' }
];
window.RECHERCHES = [
  ['Mamans drôles', 'youtube', 'maman humour sketch drôle'],
  ['Fous rires d\'enfants', 'youtube', 'enfants fou rire drôle'],
  ['Défis en famille', 'youtube', 'défi en famille drôle'],
  ['Astuces de mamans', 'tiktok', 'astuces maman'],
  ['Humour de mamans', 'tiktok', 'humour maman'],
  ['Recettes rapides enfants', 'tiktok', 'recette rapide enfants'],
  ['Idées d\'activités', 'tiktok', 'activité enfants à la maison'],
  ['Moments de vie de maman', 'youtube', 'vie de maman drôle']
];
