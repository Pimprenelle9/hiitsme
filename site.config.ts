// ============================================================
//  CONFIGURE TON SITE ICI — un seul fichier à modifier
// ============================================================

export const config = {
  // Ton prénom (affiché en grand dans le Hero)
  name: 'Antoine',

  // Accroche sous ton prénom
  tagline: 'Awkward when texting, delightful in person.',

  spotify: {
    // ID de playlist visible dans l'URL Spotify : open.spotify.com/playlist/XXXXXXX
    playlistId: 'https://open.spotify.com/playlist/6mddLXCcjk9tgjDyaX87J0', 
  },

  letterboxd: {
    // Ton username Letterboxd (letterboxd.com/TON_USERNAME)
    username: 'Pimprenelle9',
  },

  artists: ['MF DOOM', 'Sleep Token', 'Paleface Swiss', 'Men I Trust', 'Morcheeba'],

  sports: ['Gym', 'Volleyball'],

  dates: [
    {
      id: 'picnic',
      emoji: '🧺',
      title: 'Pique-nique à la Citadelle',
      description:
        'Un après-midi sans agenda. On fait un menu, je cuisine, on trouve un coin d\'herbe, et on voit où ça nous emmène.',
      image: '/images/dates/citadelle.jpg',
    },
    {
      id: 'cinema',
      emoji: '🎬',
      title: 'Ciné + Discussion',
      description:
        'Un film, puis un verre pour en parler — ou pour parler d\'autre chose. Histoire d\'être en désaccord dès le générique',
      image: '/images/dates/cinema.jpg',
    },
    {
      id: 'balade',
      emoji: '🥤',
      title: 'Boisson & Balade',
      description:
        'Pas de plan précis. Un point de départ, deux boissons à emporter, la ville pour vadrouiller.',
      image: '/images/dates/balade.jpg',
    },
    {
      id: 'wilderie',
      emoji: '🥐',
      title: 'Pâtisserie & Boisson — La Wilderie',
      description:
        'L\'endroit idéal pour se retrouver sans pression. Bonne pâtisserie, bonne boisson, et voir si le courant passe.',
      image: '/images/dates/wilderie.jpg',
    },
  ],

  cuisine: {
    // Place tes photos dans public/images/cuisine/ puis liste-les ici
    images: [
      '/images/cuisine/tacoNight.jpg',
      '/images/cuisine/pistachioCheesecake.jpg',
      '/images/cuisine/pecanPie.jpg',
      '/images/cuisine/katsuCurry.jpg',
    ],
  },

  booking: {
    // Crée un form sur formspree.io et colle ton ID ici
    formspreeId: 'XXXXXXXX',
  },
} as const;
