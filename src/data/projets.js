// Les 5 projets montrés dans le portfolio (le premier est la carte du dessus).
// Une carte par projet : nom, genre de projet, l'état, une image, sa teinte (1 à 4).
// La fiche complète (bouton fléché) : une phrase, puis le problème, pour qui, ce que ça change,
// mon rôle et où on en est.
// Un projet en ligne a un « lien » : son bouton fléché ouvre directement le site (pas de fiche).
//
// RÈGLE DE SAMUEL : ne pas exposer les projets. On reste général sur le projet (pas de
// fonctions détaillées, pas de noms internes, pas d'outils techniques, pas de stratégie) ;
// on peut détailler MON RÔLE. Les détails restent confidentiels.
// Pas de code ni de documents : les dépôts restent privés.
// Pour ajouter la démo de Sangona plus tard : écrire son lien dans « demo ».

export const projets = [
  {
    nom: 'Surprises Numériques',
    type: 'Application web',
    phrase:
      'Un lien unique pour offrir une surprise à quelqu’un, puis un échange anonyme avec lui.',
    probleme: '',
    pourQui: 'Tout le monde, depuis un téléphone.',
    points: [],
    role: 'Conception et développement, de l’idée à la mise en ligne.',
    avancement: 'En ligne.',
    etat: 'En ligne',
    image: '/images/surprises-numeriques.jpg',
    alt: 'Visuel de Surprises Numériques : un cadeau et la phrase « Certaines vérités se disent mieux dans l’ombre »',
    lien: 'https://surprisesnumeriques.com',
    teinte: 4,
    demo: null,
    bientot: null,
  },
  {
    nom: 'Sangona',
    type: 'Plateforme d’exposition',
    phrase:
      'Une plateforme où vendeurs et créateurs exposent leur travail en grand, et où le public vient le découvrir.',
    probleme:
      'Sur les réseaux, une publication passe et s’oublie vite. Et un site tout seul, personne ne le trouve.',
    pourQui: 'Les vendeurs, les marques, les créateurs, et le public qui aime découvrir.',
    points: [
      'Montrer ses produits et ses créations en grand, avec de belles images.',
      'Réunir au même endroit ceux qui exposent et ceux qui découvrent.',
      'Facile à utiliser, sur téléphone comme sur ordinateur.',
    ],
    role:
      "Idée, vision et conception : j'ai défini le concept, les parcours des utilisateurs, les écrans et les règles. Je le développe grâce à l'IA et je valide chaque étape.",
    teinte: 1,
    avancement: 'La première version fonctionne. Elle est en test avant l’ouverture au public.',
    etat: 'En test',
    image: '/images/sangona.jpg',
    alt: 'La galerie de Sangona : des portraits de mode, des poteries, des baskets et des vêtements exposés en grand',
    demo: null,
    bientot: 'Ouverture bientôt',
  },
  {
    nom: 'Agence digitale',
    type: 'Services aux commerces',
    phrase:
      'Une agence de Kolwezi qui aide les commerces du Congo à être vus en ligne et à échanger directement avec leurs clients.',
    probleme:
      'Beaucoup de commerces vendent de bons produits, mais leurs pages sont vides ou irrégulières. Le client ne les voit pas, ou ne sait pas comment les joindre.',
    pourQui: 'Les boutiques, les petits commerces et les professionnels du Congo.',
    points: [
      'Des réseaux sociaux tenus régulièrement, avec les vraies photos du commerce.',
      'Une image soignée : logo, flyers, affiches.',
      'De la publicité en ligne et un site web, pour ceux qui en ont besoin.',
      'Le client écrit directement au vendeur, qui garde ses comptes et ses ventes.',
    ],
    role:
      "Fondateur : je définis les services, j'organise le travail et je conçois le site grâce à l'IA. D'autres talents s'ajouteront selon les projets.",
    teinte: 3,
    avancement: 'En cours : les services sont définis et le site est en préparation. Le nom de l’agence sera annoncé à l’ouverture.',
    etat: 'En cours',
    image: '/images/agence.jpg',
    alt: 'La page d’accueil du site de l’agence : « Votre commerce mérite d’être vu », avec deux personnes devant un ordinateur',
    demo: null,
    bientot: 'Ouverture bientôt',
  },
  {
    nom: 'DOP Idara',
    type: 'Gestion pour les PME',
    phrase:
      'Une plateforme pour aider les petites et moyennes entreprises de la RDC à gérer leur activité et à mieux décider.',
    probleme:
      'Beaucoup de petites et moyennes entreprises de la RDC manquent d’outils simples pour suivre leur activité et décider avec des chiffres clairs.',
    pourQui: 'Les patrons et les gérants de petites et moyennes entreprises en RDC.',
    points: [
      'Suivre son activité au même endroit.',
      'Des chiffres clairs pour mieux décider.',
      'Des écrans simples, même pour qui n’aime pas les chiffres.',
    ],
    role: 'Chef de projet : la vision, les parcours des utilisateurs et la conception des écrans.',
    avancement: 'Les écrans sont dessinés et les premières bases sont construites.',
    etat: 'En développement',
    image: '/images/dop-idara.jpg',
    alt: "L'écran d'accueil de DOP Idara : trésorerie, ventes du jour et graphique, avec des chiffres d'exemple",
    teinte: 2,
    demo: null,
    bientot: null,
  },
  {
    nom: 'DeVrs',
    type: 'Jeu pour apprendre Python',
    phrase:
      'Un jeu pour apprendre Python : on écrit du vrai code pour automatiser le travail de la ville de Min, guidé par Kai.',
    probleme:
      'Apprendre à coder, c’est souvent apprendre une syntaxe sans voir à quoi elle sert dans la vraie vie.',
    pourQui: 'D’abord les débutants qui veulent apprendre Python.',
    points: [
      'On apprend en jouant, sur des situations concrètes.',
      'On écrit du vrai code Python et on voit tout de suite son effet.',
      'Un guide accompagne le joueur pas à pas.',
    ],
    role:
      "Idée et direction du projet : je fixe la vision et je valide chaque étape. Je le développe grâce à l'IA et je teste chaque étape.",
    teinte: 3,
    avancement: 'En développement : les premières briques sont en test.',
    etat: 'En développement',
    image: '/images/devrs.svg',
    alt: 'Une fenêtre de code Python au-dessus des toits d’une petite ville',
    demo: null,
    bientot: null,
  },
];
