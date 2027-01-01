/* ==========================================================
   CSP HALISSA — Toutes les informations modifiables du site
   ========================================================== */
export const school = {
  founded: 2009,
  founderName: 'Mme Amadou Mamou',
  founderQuote:
    "Notre ambition est simple : offrir à chaque enfant les clés pour réussir, dans un cadre où il se sent aimé, respecté et encouragé à donner le meilleur de lui-même.",
  address: 'Bobiel, non loin de la FENIFOOT, Niamey, Niger',
  // Lien Google Maps : pour un repère EXACT, ouvrir l'école sur Google Maps > Partager > Copier le lien, et le coller ici
  mapsUrl: 'https://www.google.com/maps/place/Complexe+Scolaire+Priv%C3%A9+Halissa/@13.563811,2.0942511,17z/data=!4m6!3m5!1s0x11da9f916265d7b1:0x9bf0172e4c75bc5e!8m2!3d13.563811!4d2.096826!16s%2Fg%2F11h4tbmpsb?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D' + encodeURIComponent('Complexe Scolaire Privé Halissa, Bobiel, Niamey, Niger'),
  phone: '+227 97 71 20 60 / 96 27 64 86 / 96 86 38 10 / 96 05 15 97',
  email: 'contact@csphalissa.com',
  hours: 'Lundi – Vendredi : 8h00 – 17h30',
  whatsapp: '22797712060'
}

export const navLinks = [
  { href: '#ecole', label: "L'école" },
  { href: '#cycles', label: 'Cycles' },
  { href: '#hymne', label: 'Hymne' },
  { href: '#galerie', label: 'Galerie' },     
  { href: '#actualites', label: 'Actualités' },
  { href: '#admission', label: 'Admission' },
  { href: '#contact', label: 'Contact' }
]

export const cycles = [
  {
    id: 'maternelle', name: "Jardin d'enfants", color: '#9a6324', age: '3 – 5 ans',
    title: 'Éveiller la curiosité, cultiver la confiance',
    text: "Un premier contact avec l'école dans un cadre chaleureux et sécurisant, où l'apprentissage passe par le jeu, la découverte et la parole.",
    points: ['Apprentissages par le jeu et les ateliers', 'Éveil du langage, des chiffres et des arts', 'Socialisation et autonomie', 'Encadrement attentif et bienveillant'],
    img: '/assets/img/photo-2.jpg'
  },
  {
    id: 'primaire', name: 'Primaire', color: '#f8c808', age: 'CI – CM2',
    title: 'Des fondations solides pour toute la scolarité',
    text: "Lecture, écriture, calcul et méthode : nous construisons les bases essentielles avec rigueur, dans une ambiance qui donne envie d'apprendre.",
    points: ['Maîtrise du français et des mathématiques', "Initiation aux sciences et à l'informatique", 'Suivi individualisé de chaque élève', "Préparation sereine à l'entrée au collège"],
    img: '/assets/img/photo-3.jpg'
  },
  {
    id: 'college', name: 'Collège', color: '#1aa7e8', age: '6e – 3e',
    title: "Grandir, s'affirmer, se préparer",
    text: 'Un cycle clé pour acquérir méthode, autonomie et esprit critique, avec un encadrement pédagogique et éducatif structuré.',
    points: ['Programme complet et soutien scolaire', 'Discipline et valeurs citoyennes', 'Activités culturelles et sportives', 'Préparation aux examens de fin de cycle'],
    img: '/assets/img/photo-4.jpg'
  },
  {
    id: 'lycee', name: 'Lycée', color: '#111111', age: '2nde – Terminale',
    title: "Viser le baccalauréat et l'après-bac",
    text: "Un accompagnement exigeant pour atteindre la réussite au baccalauréat et construire un projet d'études ambitieux.",
    points: ['Enseignants qualifiés et expérimentés', 'Évaluations régulières et suivi des résultats', 'Orientation et projet post-bac', "Culture de l'effort et du dépassement de soi"],
    img: '/assets/img/photo-5.jpg'
  }
]

export const values = [
  { icon: 'book',   title: 'Excellence académique', text: 'Des programmes rigoureux et un suivi régulier pour tirer chaque élève vers le haut.' },
  { icon: 'shield', title: 'Cadre sécurisant',       text: 'Un environnement protégé et discipliné où les enfants apprennent en toute sérénité.' },
  { icon: 'heart',  title: 'Bienveillance',          text: "Une équipe à l'écoute, qui accompagne chaque enfant avec attention et respect." },
  { icon: 'users',  title: 'Esprit de famille',      text: "Une relation étroite et transparente entre l'école, les élèves et les parents." },
  { icon: 'spark',  title: 'Créativité & ouverture', text: 'Activités, projets et initiatives pour révéler les talents et élargir les horizons.' },
  { icon: 'globe',  title: 'Citoyens de demain',     text: "Des valeurs de respect, de responsabilité et d'engagement pour servir le Niger et l'Afrique." }
]

export const icons = {
  book:   '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  heart:  '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
  users:  '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  spark:  '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 3v4M21 5h-4"/>',
  globe:  '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>'
}

export const journey = [
  { age: '3 ans',  step: 'Les premiers pas',    text: "Entrée au jardin d'enfants : jeux, découvertes et premières amitiés.", color: '#9a6324' },
  { age: '6 ans',  step: 'Les bases du savoir', text: "Au primaire, l'enfant apprend à lire, écrire, compter et réfléchir.",   color: '#f8c808' },
  { age: '11 ans', step: "L'affirmation",       text: 'Au collège, il gagne en autonomie, en méthode et en confiance.',        color: '#1aa7e8' },
  { age: '15 ans', step: 'Le cap vers le bac',  text: "Au lycée, il se spécialise et prépare son avenir avec ambition.",       color: '#111111' },
  { age: '18 ans', step: "L'envol",             text: 'Bachelier, il poursuit ses études ou entre dans la vie active, prêt à réussir.', color: '#f8c808' }
]

export const gallery = [
  { src: '/assets/img/photo-2.jpg', caption: "Jardin d'enfants",      cls: '' },
  { src: '/assets/img/photo-3.jpg', caption: 'En classe',             cls: '' },
  { src: '/assets/img/photo-4.jpg', caption: 'Activités sportives',   cls: 'h2' },
  { src: '/assets/img/photo-5.jpg', caption: 'Moments de partage',    cls: 'w2' },
  { src: '/assets/img/photo-6.jpg', caption: 'Cérémonies',            cls: '' },
  { src: '/assets/img/photo-7.jpg', caption: 'Nos réussites',         cls: '' }
]

/* Hymne de l'école — pour ajouter l'audio : mettre hymne.mp3 dans public/assets/audio/ */
export const anthem = {
  title: 'Hymne Halissa',
  author: 'Fati Mariko',
  audio: '/assets/audio/hymne.mp3',
  stanzas: [
    [
      'Rana na takos wala ta bakoye alif doubou biyou da tara',
      'An kala complexe Halissa mai yi yaki da jahilichi',
      'Mai yin yaki da falautchi mai jan hankali malassan mu',
      'Bissa Ichoutoulouka na zamani da chayé chaye da saou-ran su'
    ],
    [
      'Complexe Halissa makaranta tché mai koya illimi',
      'Mun san tun fil azal ilimi an tché a tahi bidata',
      'Dan illimi arziki ne daba kamatey kowa ya sani',
      'Komi na dounia ga say da illimi za a yin shi'
    ],
    [
      'Moushennin mu Halissa amana yara nag are ku',
      'Alkawall kun ka dauka na tarbiyar da yaran halissa',
      'Kishin kassa zamou koya',
      'Mu koyi addinin mu',
      'Diya mata sou sa hijabi',
      'Tashin hankall ba mu sonshi',
      'Mun zama ouwa day ouba gouda ne',
      'Mutsaya tare mu je ga aiki do tarbiya da korkartawa'
    ],
    [
      'Gaissouwar yan Halissa zouwa ga fondatrice.',
      'ina mu Hadjia Mariama mme Amadou Zaruma Iche',
      'In matemelle suna godiya',
      'In primaire na gaida ki',
      'In college na kirari.',
      'In lycée na ta guda'
    ],
    [
      'Mu in complexe Halissa mun daw niya nayi karatu',
      'Alkawall na maida niya wajen karalu mun ka dawka',
      'Ilimi la kowalche fanni za mu nema hal mu samu (bis)'
    ]
  ]
}

/* Admission : tarifs et pièces à fournir (d'après la grille tarifaire officielle de l'école) */
export const admission = {
  year: '2026-2027', // ← année scolaire
  stepLabels: ["À l'inscription", 'Fin novembre', 'Fin décembre'],
  commonDocs: [
    'Deux (2) copies légalisées de l’acte de naissance',
    'Deux (2) copies légalisées du certificat de nationalité',
    '4 photos d’identité'
  ],
  cycles: {
    maternelle: {
      docs: [],
      levels: [
        { name: "Jardin d'enfants", fee: 150000, full: true }
      ]
    },
    primaire: {
      docs: [
        'Un (1) certificat de scolarité dûment signé et cacheté par l’école de provenance',
        'Les bulletins de la dernière classe fréquentée'
      ],
      levels: [
        { name: 'Primaire', fee: 120000, steps: [60000, 30000, 30000] }
      ]
    },
    college: {
      docs: [
        'Un (1) certificat de scolarité dûment signé et cacheté par l’école de provenance',
        'Les bulletins de la dernière classe fréquentée',
        'Une (1) attestation d’admission au CFEPD pour les élèves de la 6ème'
      ],
      levels: [
        { name: '6ème', fee: 150000, steps: [75000, 37500, 37500] },
        { name: '5ème', fee: 150000, steps: [75000, 37500, 37500] },
        { name: '4ème', fee: 150000, steps: [75000, 37500, 37500] },
        { name: '3ème', fee: 180000, steps: [90000, 45000, 45000] }
      ]
    },
    lycee: {
      docs: [
        'Un (1) certificat de scolarité dûment signé et cacheté par l’école de provenance',
        'Les bulletins de la dernière classe fréquentée'
      ],
      levels: [
        { name: '2nde A et C', fee: 180000, steps: [90000, 45000, 45000] },
        { name: '1ère A et D', fee: 180000, steps: [90000, 45000, 45000] },
        { name: 'Tle A et D', fee: 250000, steps: [125000, 62500, 62500] }
      ]
    }
  },
  canteen: {
    title: 'Cantine scolaire',
    text: "Composée d'un goûter et d'un déjeuner.",
    prices: [
      { label: "Jardin d'enfants et Primaire", amount: '10 000 FCFA' },
      { label: 'Collège et Lycée', amount: '15 000 FCFA' }
    ]
  },
  pdf: '/assets/docs/grille-tarifaire.pdf',
  payment: [
    { icon: "fa-solid fa-money-bill-wave", title: "50 % à l'inscription", text: "Paiement de 50 % des frais de scolarité à l'inscription." },
    { icon: "fa-solid fa-calendar-days", title: 'Reliquat avant décembre', text: 'Le reliquat est à payer avant décembre.' },
    { icon: "fa-solid fa-triangle-exclamation", title: 'Aucun remboursement', text: 'Toute somme versée reste définitivement acquise (pas de remboursement).' }
  ],
  note: "Pour toute précision, contactez le secrétariat de l'école."
}

/* Témoignages : remplacer par de vrais avis (avec l'accord des personnes).
   Liste vide [] = la section n'apparaît pas. */
export const testimonials = [
  { name: 'Oumarou Abdoul Razak', role: "Parent d'élève · Primaire", text: "Ce qui m’a convaincu, c’est la discipline et l’attention portée à chaque enfant. Mon fils est content d’aller à l’école." },
  { name: "Sabo Hassan Soukraz", role: 'Ancien élève · Promotion 20XX', text: "Le lycée m'a bien préparé au bac, et je garde de bons souvenirs de l'école." },
  { name: 'Mme ismael Naïma', role: "Parent d'élève · Jardin d'enfants", text: "Mon fils est au jardin d'enfants depuis la rentrée. Il a pris confiance en lui et il me raconte chaque soir ce qu'il a appris. Les maîtresses sont patientes et attentives." }
]

export const agrements = [
  {
    cycle: 'Collège',
    color: '#1aa7e8',
    items: [
      { label: 'Création', ref: '00084/MESS/R/T/SG/DGE/DL/DEBII/M/DEPRI', date: '08 juillet 2009' },
      { label: 'Ouverture', ref: '00173/MESS/R/T/SG/DGE/DL/DEBII/M/DEPRI', date: '23 septembre 2009' }
    ]
  },
  {
    cycle: 'Primaire',
    color: '#f8c808',
    items: [
      { label: 'Création', ref: '00112/MEN/SG/DGEB/DECBI', date: '27 août 2010' },
      { label: 'Ouverture', ref: '00118/MEN/SG/DGEB/DECBI', date: '30 novembre 2010' }
    ]
  }
]
export const recognitions = [
  {
    src: '/assets/img/attestation-ucmas.jpg',
    caption: 'Attestation de remerciement - UCMAS Niger, 4 mai 2019',
    from: 'UCMAS Niger',
    title: 'Attestation de remerciement',
    date: '4 mai 2019',
    quote: "UCMAS Niger tient à vous témoigner toute sa gratitude et sa reconnaissance pour votre soutien moral et matériel dans l'exercice de ses activités dans votre prestigieux établissement.",
    signed: ''
  },
  {
    src: '/assets/img/temoignage-prix-excellence.jpg',
    caption: "Témoignage de satisfaction - Prix de l'Excellence et du Mérite 2019",
    from: 'Ministère des Enseignements Secondaires · Fondation Guri Vie Meilleure',
    title: 'Témoignage de satisfaction',
    date: '2019',
    quote: "Un élève de l'école a été sélectionné comme lauréat de la 9ème édition du Prix de l'Excellence et du Mérite 2019.",
    signed: ''
  }
]