export const categories = [
  {
    id: 'family',
    name: 'Family Tours',
    tagline: 'Memories for every generation',
    image:
      'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800&q=80',
    heroImage:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=80',
  },
  {
    id: 'honeymoon',
    name: 'Honeymoon Packages',
    tagline: 'Romance in picture-perfect places',
    image:
      'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800&q=80',
    heroImage:
      'https://images.unsplash.com/photo-1506921126664-9b3ef9c8b6b0?w=1600&q=80',
  },
  {
    id: 'group',
    name: 'Group Tours',
    tagline: 'Travel together, explore more',
    image:
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80',
    heroImage:
      'https://images.unsplash.com/photo-1527631687110-6bca808298c5?w=1600&q=80',
  },
  {
    id: 'cruise',
    name: 'Cruise Holidays',
    tagline: 'Ocean views & endless horizons',
    image:
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80',
    heroImage:
      'https://images.unsplash.com/photo-1559592413-7cec4b0f6b48?w=1600&q=80',
  },
  {
    id: 'adventure',
    name: 'Adventure Trips',
    tagline: 'Thrills beyond the ordinary',
    image:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
    heroImage:
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80',
  },
  {
    id: 'local',
    name: 'Local Adventure Tours',
    tagline: 'Discover India, one trail at a time',
    image:
      'https://images.unsplash.com/photo-1593692898710-623bcb0b0ad4?w=800&q=80',
    heroImage:
      'https://images.unsplash.com/photo-1524492412937-b28074a5d7ea?w=1600&q=80',
  },
];

export const packages = [
  {
    id: 'family-malaysia-singapore',
    categoryId: 'family',
    title: 'Goa · Malaysia · Singapore Family Escape',
    subtitle: 'Premium family circuit with theme parks & city wonders',
    duration: '7 Days · 6 Nights',
    dates: '12 Aug – 19 Aug 2026',
    route: 'Goa → Kuala Lumpur → Singapore → Goa',
    price: 560000,
    packageValue: 385000,
    priceLabel: 'Total trip budget',
    packageLabel: 'SOTC Direct Value Package',
    rating: 4.9,
    reviews: 128,
    image:
      'https://images.unsplash.com/photo-1525625175400-9202e5f57e9?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1528183429752-a97d0bf99b5a?w=800&q=80',
      'https://images.unsplash.com/photo-1565967511843-21a71064eeb5?w=800&q=80',
      'https://images.unsplash.com/photo-1525625175400-9202e5f57e9?w=800&q=80',
    ],
    highlights: [
      'Universal Studios Singapore full day',
      'Genting Skyworlds & Batu Caves',
      'Gardens by the Bay & Jewel Changi',
      '4★ family hotels with breakfast',
    ],
    overview:
      'Singapore offers world-class infrastructure, safety, and child-friendly attractions. Malaysia delivers exceptional value with cultural familiarity and diverse experiences—ideal for families.',
    weather: 'Tropical · Humid · 23°C – 33°C',
    peak: 'August – October',
    flights: {
      outbound: { from: 'Goa', to: 'Kuala Lumpur', depart: '07:55 AM', arrive: '09:00 PM' },
      return: { from: 'Singapore', to: 'Goa', depart: '05:40 AM', arrive: '01:50 PM' },
    },
    accommodation: [
      {
        city: 'Kuala Lumpur',
        nights: 3,
        hotel: 'Grand Continental / Trigo',
        stars: 4,
        note: 'Twin/double, breakfast, central location',
      },
      {
        city: 'Singapore',
        nights: 3,
        hotel: 'Ibis Bencoolen / Hilton Garden',
        stars: 4,
        note: 'Premium, family-friendly, breakfast included',
      },
    ],
    budget: [
      { label: 'Flights', amount: 125000 },
      { label: 'Accommodation', amount: 'Included' },
      { label: 'Food', amount: '₹15,000 – 20,000' },
      { label: 'Transport', amount: 'Included' },
      { label: 'Tickets / Entry', amount: 30000 },
      { label: 'Misc / Souvenirs', amount: 10000 },
      { label: 'SOTC Package', amount: 385000, highlight: true },
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Kuala Lumpur',
        items: [
          'Immigration & private transfer to hotel',
          'Putrajaya orientation tour',
          'KL city sightseeing — Merdeka Square, Petronas Towers',
        ],
      },
      {
        day: 2,
        title: 'Highlands & Caves',
        items: [
          'Batu Caves & Golden Murugan Statue',
          'Genting Cable Car & Genting Skyworlds full day',
          'Return to KL by evening',
        ],
      },
      {
        day: 3,
        title: 'Relax in Kuala Lumpur',
        items: [
          'Aquaria KLCC & Pavilion shopping',
          'Petronas Twin Towers night views',
        ],
      },
      {
        day: 4,
        title: 'Kuala Lumpur → Singapore',
        items: [
          'Road transfer with border immigration',
          'Chinatown, Orchard Road, Merlion Park',
          'Gardens by the Bay & Garden Rhapsody show',
        ],
      },
      {
        day: 5,
        title: 'Mandai & Sentosa',
        items: [
          'Mandai Bird Paradise',
          'Sentosa Cable Car, Madame Tussauds',
          'Wings of Time evening show',
        ],
      },
      {
        day: 6,
        title: 'Universal Studios',
        items: [
          'Full day at Universal Studios Singapore',
          'Transformers, Mummy, Jurassic Park, Minion Land',
        ],
      },
      {
        day: 7,
        title: 'Jewel Changi & Return',
        items: [
          'Rain Vortex, Canopy Park, Pokémon Center',
          'Flight back to Goa',
        ],
      },
    ],
    inclusions: [
      'Return flights Goa ↔ Malaysia/Singapore',
      '6 nights 4★ accommodation with breakfast',
      'Private coach & airport transfers',
      'Major attraction tickets as per itinerary',
    ],
  },
  {
    id: 'honeymoon-maldives',
    categoryId: 'honeymoon',
    title: 'Maldives Overwater Romance',
    subtitle: 'Private villa, candlelit dinners & turquoise lagoons',
    duration: '5 Days · 4 Nights',
    dates: 'Flexible departures 2026',
    route: 'Mumbai → Malé → Resort Island',
    price: 285000,
    packageValue: 245000,
    priceLabel: 'Couple package',
    packageLabel: 'All-inclusive resort stay',
    rating: 4.95,
    reviews: 94,
    image:
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&q=80',
      'https://images.unsplash.com/photo-1506921126664-9b3ef9c8b6b0?w=800&q=80',
    ],
    highlights: [
      'Overwater villa with glass floor',
      'Sunset dolphin cruise',
      'Couples spa & private beach dinner',
      'Snorkelling & water sports',
    ],
    overview:
      'Crystal-clear waters, powder-soft sand, and uninterrupted privacy—crafted for newlyweds seeking a dreamy island escape.',
    itinerary: [
      { day: 1, title: 'Arrival & Welcome', items: ['Speedboat to resort', 'Champagne welcome', 'Sunset stroll'] },
      { day: 2, title: 'Island Bliss', items: ['Breakfast in villa', 'Snorkelling', 'Couples massage'] },
      { day: 3, title: 'Ocean Day', items: ['Dolphin cruise', 'Private sandbank picnic'] },
      { day: 4, title: 'Romance', items: ['Underwater dining option', 'Stargazing dinner'] },
      { day: 5, title: 'Departure', items: ['Leisure breakfast', 'Transfer to Malé'] },
    ],
    inclusions: ['Flights', 'Speedboat transfers', 'All meals', 'Spa session', 'Water activities'],
  },
  {
    id: 'group-rajasthan',
    categoryId: 'group',
    title: 'Rajasthan Royal Heritage Group Tour',
    subtitle: 'Forts, palaces & desert camps with fellow travellers',
    duration: '8 Days · 7 Nights',
    dates: 'Monthly departures · Min. 12 guests',
    route: 'Delhi → Jaipur → Jodhpur → Jaisalmer → Udaipur',
    price: 42000,
    packageValue: 38500,
    priceLabel: 'Per person (twin share)',
    packageLabel: 'Group departure price',
    rating: 4.7,
    reviews: 256,
    image:
      'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1524492412937-b28074a5d7ea?w=800&q=80',
      'https://images.unsplash.com/photo-1609137144813-7d992133a583?w=800&q=80',
    ],
    highlights: [
      'Amber Fort & Hawa Mahal',
      'Jaisalmer desert safari & folk night',
      'Lake Pichola sunset cruise',
      'Dedicated group tour manager',
    ],
    overview:
      'Experience the grandeur of Rajasthan with a like-minded group—heritage stays, cultural performances, and iconic landmarks.',
    itinerary: [
      { day: 1, title: 'Delhi → Jaipur', items: ['City palace', 'Local bazaar walk'] },
      { day: 2, title: 'Jaipur', items: ['Amber Fort elephant ride', 'Jantar Mantar'] },
      { day: 3, title: 'Jodhpur', items: ['Mehrangarh Fort', 'Blue city tour'] },
      { day: 4, title: 'Jaisalmer', items: ['Golden fort', 'Desert camp'] },
      { day: 5, title: 'Desert Day', items: ['Camel safari', 'Folk music under stars'] },
      { day: 6, title: 'Udaipur', items: ['City palace', 'Boat ride'] },
      { day: 7, title: 'Udaipur leisure', items: ['Shopping', 'Optional cooking class'] },
      { day: 8, title: 'Return', items: ['Flight/train to Delhi'] },
    ],
    inclusions: ['AC coach', '7 nights hotels', 'Breakfast & dinner', 'Monument entries', 'Tour manager'],
  },
  {
    id: 'cruise-mumbai-goa',
    categoryId: 'cruise',
    title: 'Mumbai–Goa Luxury Cruise',
    subtitle: 'Sail the Arabian Sea in style',
    duration: '3 Days · 2 Nights',
    dates: 'Weekend sailings · Mar–Nov 2026',
    route: 'Mumbai Port → At Sea → Goa Port',
    price: 68000,
    packageValue: 54999,
    priceLabel: 'Per cabin (2 guests)',
    packageLabel: 'Cruise fare',
    rating: 4.6,
    reviews: 89,
    image:
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1559592413-7cec4b0f6b48?w=800&q=80',
    ],
    highlights: [
      'Premium cabin with sea view',
      'Live entertainment & casino',
      'Multi-cuisine buffet dining',
      'Goa shore excursion included',
    ],
    overview:
      'A floating resort experience—wake up to ocean horizons, dine under the stars, and dock in Goa refreshed.',
    itinerary: [
      { day: 1, title: 'Embark Mumbai', items: ['Check-in 4 PM', 'Welcome dinner', 'Deck party'] },
      { day: 2, title: 'At Sea', items: ['Pool & spa', 'Evening show', 'Fine dining'] },
      { day: 3, title: 'Goa & Disembark', items: ['Morning in Goa', 'Port transfer'] },
    ],
    inclusions: ['Cabin stay', 'All onboard meals', 'Entertainment', 'Goa excursion', 'Port taxes'],
  },
  {
    id: 'adventure-ladakh',
    categoryId: 'adventure',
    title: 'Ladakh High-Altitude Expedition',
    subtitle: 'Monasteries, passes & mountain roads',
    duration: '8 Days · 7 Nights',
    dates: 'May – Sep 2026',
    route: 'Leh → Nubra → Pangong → Leh',
    price: 52000,
    packageValue: 47500,
    priceLabel: 'Per person',
    packageLabel: 'Adventure package',
    rating: 4.85,
    reviews: 167,
    image:
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
    ],
    highlights: [
      'Khardung La & Chang La passes',
      'Pangong Lake overnight camp',
      'Nubra Valley sand dunes',
      'Monastery visits & star gazing',
    ],
    overview:
      'Raw Himalayan beauty for thrill-seekers—high passes, azure lakes, and Buddhist culture in the land of high passes.',
    itinerary: [
      { day: 1, title: 'Arrive Leh', items: ['Acclimatisation', 'Shanti Stupa sunset'] },
      { day: 2, title: 'Leh local', items: ['Hall of Fame', 'Leh palace'] },
      { day: 3, title: 'Nubra Valley', items: ['Khardung La', 'Diskit monastery', 'Camel ride'] },
      { day: 4, title: 'Nubra → Pangong', items: ['Scenic drive', 'Lakeside camp'] },
      { day: 5, title: 'Pangong', items: ['Sunrise at lake', 'Photography'] },
      { day: 6, title: 'Return Leh', items: ['Chang La', 'Thiksey monastery'] },
      { day: 7, title: 'Optional rafting', items: ['Zanskar river (seasonal)'] },
      { day: 8, title: 'Departure', items: ['Airport transfer'] },
    ],
    inclusions: ['SUV transport', '7 nights stay', 'Permits', 'Breakfast & dinner', 'Oxygen support kit'],
  },
  {
    id: 'local-goa-adventure',
    categoryId: 'local',
    title: 'Goa Coastal Adventure Weekend',
    subtitle: 'Water sports, spice trails & sunset cruises',
    duration: '3 Days · 2 Nights',
    dates: 'Every weekend · Year-round',
    route: 'Panaji · North & South Goa',
    price: 12500,
    packageValue: 9999,
    priceLabel: 'Per person',
    packageLabel: 'Weekend special',
    rating: 4.5,
    reviews: 312,
    image:
      'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1593692898710-623bcb0b0ad4?w=800&q=80',
    ],
    highlights: [
      'Parasailing & jet ski',
      'Spice plantation tour',
      'Sunset river cruise',
      'Beach shack dinner',
    ],
    overview:
      'Quick escape from routine—perfect for friends, couples, or solo explorers wanting Goan vibes without flying far.',
    itinerary: [
      { day: 1, title: 'Arrival & North Goa', items: ['Check-in', 'Calangute water sports'] },
      { day: 2, title: 'South & Culture', items: ['Spice farm', 'Old Goa churches', 'Sunset cruise'] },
      { day: 3, title: 'Beach morning & depart', items: ['Leisure beach time', 'Checkout'] },
    ],
    inclusions: ['Homestay/resort', 'Breakfast', 'Activities as listed', 'Local transport'],
  },
];

export function getCategory(id) {
  return categories.find((c) => c.id === id);
}

export function getPackage(id) {
  return packages.find((p) => p.id === id);
}

export function getPackagesByCategory(categoryId) {
  return packages.filter((p) => p.categoryId === categoryId);
}

export function formatPrice(amount) {
  if (typeof amount === 'string') return amount;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
