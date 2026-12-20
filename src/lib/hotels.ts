import type { Archetype, BudgetTier, Neighborhood } from './destinations'

export interface HotelRecommendation {
  name: string
  neighborhood: string
  tier: BudgetTier
  why: string
}

const DESTINATION_HOTELS: Record<string, HotelRecommendation[]> = {
  Kraków: [
    {
      name: 'PURO Kraków Kazimierz',
      neighborhood: 'Kazimierz',
      tier: 'balanced',
      why: 'Stylish modern hotel right in the heart of the Jewish Quarter, steps from cafes and restaurants.',
    },
    {
      name: 'Hotel Stary',
      neighborhood: 'Old Town (Stare Miasto)',
      tier: 'elevated',
      why: 'Historic townhouse luxury with a vaulted cellar spa and rooftop views over the Main Square.',
    },
    {
      name: 'Vienna House by Wyndham Andel’s',
      neighborhood: 'Old Town / Central Station',
      tier: 'value',
      why: 'Reliable, comfortable rooms right next to the train from the airport and a quick walk to the Old Town.',
    },
  ],
  Warsaw: [
    {
      name: 'PURO Warszawa Centrum',
      neighborhood: 'Śródmieście',
      tier: 'balanced',
      why: 'Design-forward rooms with a lively rooftop bar and easy tram/metro access everywhere.',
    },
    {
      name: 'Raffles Europejski Warsaw',
      neighborhood: 'Royal Route / Old Town',
      tier: 'elevated',
      why: 'Grand 19th-century landmark overlooking Piłsudski Square with a serene spa and patisserie.',
    },
    {
      name: 'Motel One Warsaw-Chopin',
      neighborhood: 'Powiśle',
      tier: 'value',
      why: 'Clean, smartly priced rooms steps from Nowy Świat and the Vistula riverfront.',
    },
  ],
  Rome: [
    {
      name: 'Hotel Artemide',
      neighborhood: 'Via Nazionale / Monti',
      tier: 'balanced',
      why: 'Warm Italian hospitality, a rooftop terrace, and easy walking distance to the Colosseum and Trevi.',
    },
    {
      name: 'Hotel de Russie',
      neighborhood: 'Piazza del Popolo',
      tier: 'elevated',
      why: 'Iconic five-star retreat with a tiered secret garden right between the Spanish Steps and Villa Borghese.',
    },
    {
      name: 'UNAHOTELS Trastevere Roma',
      neighborhood: 'Trastevere',
      tier: 'value',
      why: 'Bright, modern base in Rome’s most atmospheric dining neighborhood.',
    },
  ],
  Florence: [
    {
      name: 'Hotel Davanzati',
      neighborhood: 'Centro Storico',
      tier: 'balanced',
      why: 'Beloved family-run boutique hotel with nightly aperitivo, five minutes from the Ponte Vecchio.',
    },
    {
      name: 'Portrait Firenze',
      neighborhood: 'Arno Riverfront',
      tier: 'elevated',
      why: 'Ferragamo-owned all-suite luxury with front-row views of the Ponte Vecchio.',
    },
    {
      name: '25hours Hotel Piazza San Paolino',
      neighborhood: 'Santa Maria Novella',
      tier: 'value',
      why: 'Playful Dante-themed boutique stay an easy walk from the train station and Duomo.',
    },
  ],
  'Amalfi Coast': [
    {
      name: 'Hotel Poseidon',
      neighborhood: 'Positano',
      tier: 'balanced',
      why: 'Classic family-run cliffside hotel with a terrace pool and sweeping views down to the beach.',
    },
    {
      name: 'Belmond Hotel Caruso',
      neighborhood: 'Ravello',
      tier: 'elevated',
      why: '11th-century palazzo perched high above the sea with one of Italy’s most famous infinity pools.',
    },
    {
      name: 'Hotel Marina Riviera',
      neighborhood: 'Amalfi Town',
      tier: 'value',
      why: 'Sea-view rooms steps from the ferry pier—making day trips to Positano and Capri effortless.',
    },
  ],
  Paris: [
    {
      name: 'Hôtel Jeanne d’Arc Le Marais',
      neighborhood: 'Le Marais',
      tier: 'value',
      why: 'Charming, well-priced boutique stay on a quiet square near Place des Vosges.',
    },
    {
      name: 'Hôtel des Grands Boulevards',
      neighborhood: '2nd Arrondissement',
      tier: 'balanced',
      why: 'Chic courtyard restaurant, rooftop cocktail bar, and a central spot for walking both banks.',
    },
    {
      name: 'Hôtel Lutetia',
      neighborhood: 'Saint-Germain-des-Prés',
      tier: 'elevated',
      why: 'Historic Left Bank grand hotel with Art Deco details, a tranquil spa, and Le Bon Marché next door.',
    },
  ],
  London: [
    {
      name: 'The Hoxton, Shoreditch',
      neighborhood: 'Shoreditch',
      tier: 'value',
      why: 'Buzzy lobby, great coffee and dining, and smartly designed rooms in East London.',
    },
    {
      name: 'The Henrietta Hotel',
      neighborhood: 'Covent Garden',
      tier: 'balanced',
      why: 'Intimate 40-room boutique hotel right in the West End for theater, dining, and Soho walks.',
    },
    {
      name: 'Claridge’s',
      neighborhood: 'Mayfair',
      tier: 'elevated',
      why: 'Timeless Art Deco glamour, legendary afternoon tea, and unmatched Mayfair polish.',
    },
  ],
  Barcelona: [
    {
      name: 'Hotel Praktik Bakery',
      neighborhood: 'Eixample',
      tier: 'value',
      why: 'Minimalist boutique rooms built around an artisan bakery, right near Passeig de Gràcia.',
    },
    {
      name: 'Hotel Jazz',
      neighborhood: 'Eixample / Plaça Catalunya',
      tier: 'balanced',
      why: 'Rooftop plunge pool and a super-central location linking the Gothic Quarter and Eixample.',
    },
    {
      name: 'Almanac Barcelona',
      neighborhood: 'Eixample',
      tier: 'elevated',
      why: 'Sleek five-star stay with a panoramic rooftop terrace and standout Mediterranean dining.',
    },
  ],
  Lisbon: [
    {
      name: 'The Independente Suites & Terrace',
      neighborhood: 'Bairro Alto / Príncipe Real',
      tier: 'value',
      why: 'Characterful rooms overlooking the Miradouro de São Pedro de Alcântara with a lively rooftop.',
    },
    {
      name: 'AlmaLusa Baixa/Chiado',
      neighborhood: 'Baixa / Chiado',
      tier: 'balanced',
      why: 'Intimate 28-room boutique hotel on a quiet square steps from the Tagus River and tram lines.',
    },
    {
      name: 'Bairro Alto Hotel',
      neighborhood: 'Chiado',
      tier: 'elevated',
      why: 'Refined five-star classic straddling Chiado and Bairro Alto with one of the best rooftop terraces in town.',
    },
  ],
  Amsterdam: [
    {
      name: 'The Hoxton, Amsterdam',
      neighborhood: 'Nine Streets (Canal Ring)',
      tier: 'balanced',
      why: 'Five joined canal houses right in the Nine Streets, with cozy rooms and a great all-day brasserie.',
    },
    {
      name: 'Pulitzer Amsterdam',
      neighborhood: 'Jordaan / Canal Ring',
      tier: 'elevated',
      why: '25 restored 17th- and 18th-century canal houses with a private courtyard garden and classic salon boat.',
    },
    {
      name: 'Hotel V Nesplein',
      neighborhood: 'Centrum',
      tier: 'value',
      why: 'Warm, character-filled boutique hotel tucked on a quiet theater square a short walk from Dam Square.',
    },
  ],
  Prague: [
    {
      name: 'Mosaic House Design Hotel',
      neighborhood: 'New Town (Nové Město)',
      tier: 'value',
      why: 'Eco-friendly design hotel with a lively café-bar and an easy walk to the river and Old Town.',
    },
    {
      name: 'BoHo Prague Hotel',
      neighborhood: 'Old Town / New Town edge',
      tier: 'balanced',
      why: 'Calm, contemporary boutique stay with a wellness area just minutes from Old Town Square.',
    },
    {
      name: 'Augustine, a Luxury Collection Hotel',
      neighborhood: 'Malá Strana',
      tier: 'elevated',
      why: 'Converted 13th-century monastery below Prague Castle with quiet cloister gardens.',
    },
  ],
  Budapest: [
    {
      name: 'Brody House',
      neighborhood: 'Palace District (Pest)',
      tier: 'value',
      why: 'Artsy, character-rich boutique rooms in a restored 19th-century townhouse near the Jewish Quarter.',
    },
    {
      name: 'Aria Hotel Budapest',
      neighborhood: 'Belváros (near St. Stephen’s Basilica)',
      tier: 'balanced',
      why: 'Music-themed boutique hotel with a famous rooftop bar overlooking the Basilica dome.',
    },
    {
      name: 'Four Seasons Hotel Gresham Palace',
      neighborhood: 'Danube Riverfront (Pest)',
      tier: 'elevated',
      why: 'Art Nouveau masterpiece directly facing the Chain Bridge and Buda Castle.',
    },
  ],
  Athens: [
    {
      name: 'AthensWas Design Hotel',
      neighborhood: 'Makrygianni / Acropolis',
      tier: 'balanced',
      why: 'Right on the pedestrian walkway to the Acropolis, with a rooftop restaurant facing the Parthenon.',
    },
    {
      name: 'Hotel Grande Bretagne',
      neighborhood: 'Syntagma Square',
      tier: 'elevated',
      why: 'Athens’ grand dame with classic elegance, a spa, and iconic rooftop Acropolis views.',
    },
    {
      name: 'The Foundry Suites',
      neighborhood: 'Psyrri',
      tier: 'value',
      why: 'Industrial-chic apartments with a lush rooftop picnic garden in a vibrant dining district.',
    },
  ],
  Istanbul: [
    {
      name: 'Witt Istanbul Suites',
      neighborhood: 'Cihangir / Karaköy',
      tier: 'balanced',
      why: 'Spacious retro-modern suites with Bosphorus views in a leafy, cafe-filled neighborhood.',
    },
    {
      name: 'Four Seasons Hotel at Sultanahmet',
      neighborhood: 'Sultanahmet',
      tier: 'elevated',
      why: 'Restored neoclassical landmark steps from Hagia Sophia and the Blue Mosque, with a serene courtyard.',
    },
    {
      name: 'Sirkeci Mansion',
      neighborhood: 'Old City / Gülhane Park',
      tier: 'value',
      why: 'Warm Ottoman-style hospitality right by Gülhane Park and the tram to the Grand Bazaar.',
    },
  ],
  Dubai: [
    {
      name: 'Rove Downtown',
      neighborhood: 'Downtown Dubai',
      tier: 'value',
      why: 'Smart, upbeat rooms with Burj Khalifa views and a short walk to Dubai Mall at a fraction of typical prices.',
    },
    {
      name: 'Address Downtown',
      neighborhood: 'Downtown Dubai',
      tier: 'balanced',
      why: 'Sleek luxury with a tiered infinity pool looking straight at the Burj Khalifa and Dubai Fountain.',
    },
    {
      name: 'One&Only Royal Mirage',
      neighborhood: 'Jumeirah Beach',
      tier: 'elevated',
      why: 'Lush Arabian gardens, a private stretch of beach, and a calm resort feel away from the high-rises.',
    },
  ],
  Tokyo: [
    {
      name: 'Hotel Gracery Shinjuku',
      neighborhood: 'Shinjuku',
      tier: 'value',
      why: 'Crisp, modern rooms right in the middle of Shinjuku’s dining, transit, and nightlife.',
    },
    {
      name: 'TRUNK(HOTEL) Yoyogi Park',
      neighborhood: 'Tomigaya / Shibuya',
      tier: 'balanced',
      why: 'Design-forward boutique stay overlooking Yoyogi Park with a heated rooftop infinity pool.',
    },
    {
      name: 'Aman Tokyo',
      neighborhood: 'Otemachi / Marunouchi',
      tier: 'elevated',
      why: 'Serene sky-high sanctuary inspired by traditional ryokan design with panoramic city views.',
    },
  ],
  Kyoto: [
    {
      name: 'Piece Hostel Sanjo',
      neighborhood: 'Downtown / Nakagyo',
      tier: 'value',
      why: 'Design-forward private rooms with a friendly social vibe, steps from Nishiki Market.',
    },
    {
      name: 'Ace Hotel Kyoto',
      neighborhood: 'Karasuma Oike',
      tier: 'balanced',
      why: 'Kengo Kuma–designed courtyard hotel connected directly to the subway, with great coffee and dining.',
    },
    {
      name: 'HOSHINOYA Kyoto',
      neighborhood: 'Arashiyama',
      tier: 'elevated',
      why: 'Boat-access riverside ryokan tucked into the forested hills of Arashiyama.',
    },
  ],
  Bali: [
    {
      name: 'Komaneka at Bisma',
      neighborhood: 'Ubud',
      tier: 'balanced',
      why: 'Peaceful jungle-valley infinity pool just a short walk from Ubud’s restaurants and cafes.',
    },
    {
      name: 'Alila Villas Uluwatu',
      neighborhood: 'Uluwatu',
      tier: 'elevated',
      why: 'Dramatic clifftop private-pool villas with one of Bali’s most iconic sunset cabanas.',
    },
    {
      name: 'The Slow',
      neighborhood: 'Canggu',
      tier: 'value',
      why: 'Design-driven boutique suites steps from Batu Bolong’s surf breaks and beach cafes.',
    },
  ],
  Bangkok: [
    {
      name: 'Riva Surya Bangkok',
      neighborhood: 'Riverside / Phra Athit',
      tier: 'value',
      why: 'Relaxed riverfront pool and easy ferry access to the Grand Palace and Wat Arun.',
    },
    {
      name: 'The Standard, Bangkok Mahanakhon',
      neighborhood: 'Silom / Sathorn',
      tier: 'balanced',
      why: 'Playful design hotel inside Bangkok’s landmark skyscraper with a lively pool and rooftop skybar.',
    },
    {
      name: 'Mandarin Oriental, Bangkok',
      neighborhood: 'Chao Phraya Riverside',
      tier: 'elevated',
      why: 'Legendary riverside service, lush gardens, and private teak shuttle boats across the river.',
    },
  ],
  'New York City': [
    {
      name: 'Arlo SoHo',
      neighborhood: 'SoHo / Hudson Square',
      tier: 'value',
      why: 'Compact, smartly designed rooms with a courtyard and rooftop bar in a prime downtown spot.',
    },
    {
      name: 'The Bowery Hotel',
      neighborhood: 'East Village / NoHo',
      tier: 'balanced',
      why: 'Old-New-York charm, velvet-draped lobby bar, and effortless access to downtown dining.',
    },
    {
      name: 'The Carlyle, A Rosewood Hotel',
      neighborhood: 'Upper East Side',
      tier: 'elevated',
      why: 'Classic Manhattan glamour steps from Central Park, home to Bemelmans Bar.',
    },
  ],
  Chicago: [
    {
      name: 'Freehand Chicago',
      neighborhood: 'River North',
      tier: 'value',
      why: 'Great private rooms in a historic 1927 building, plus the acclaimed Broken Shaker cocktail bar downstairs.',
    },
    {
      name: 'Chicago Athletic Association',
      neighborhood: 'The Loop / Millennium Park',
      tier: 'balanced',
      why: 'Restored 1890s Venetian Gothic landmark with Cindy’s rooftop overlooking Millennium Park.',
    },
    {
      name: 'The Langham, Chicago',
      neighborhood: 'River North / Riverfront',
      tier: 'elevated',
      why: 'Mies van der Rohe tower with floor-to-ceiling river views and a serene Chuan Spa.',
    },
  ],
  'San Francisco': [
    {
      name: 'Hotel Kabuki',
      neighborhood: 'Japantown',
      tier: 'value',
      why: 'Warm, modern Japanese-inspired rooms in a central, walkable neighborhood away from the crowds.',
    },
    {
      name: '1 Hotel San Francisco',
      neighborhood: 'Embarcadero',
      tier: 'balanced',
      why: 'Bay-view rooms directly across from the Ferry Building, ideal for waterfront walks and ferries.',
    },
    {
      name: 'Fairmont San Francisco',
      neighborhood: 'Nob Hill',
      tier: 'elevated',
      why: 'Historic hilltop icon with sweeping city and bay views and cable cars right outside the door.',
    },
  ],
  'Mexico City': [
    {
      name: 'Hotel Carlota',
      neighborhood: 'Cuauhtémoc',
      tier: 'value',
      why: 'Design-centric boutique hotel with a glass-walled courtyard pool, a quick walk to Reforma and Roma.',
    },
    {
      name: 'La Valise Mexico City',
      neighborhood: 'Roma Norte',
      tier: 'balanced',
      why: 'Intimate, art-filled townhouse suites in the heart of Roma Norte’s best cafes and restaurants.',
    },
    {
      name: 'Four Seasons Hotel Mexico City',
      neighborhood: 'Paseo de la Reforma',
      tier: 'elevated',
      why: 'Lush hacienda-style courtyard oasis with Fifty Mils bar, right between Polanco and Condesa.',
    },
  ],
  'Cancún & Tulum': [
    {
      name: 'Hotel Bardo',
      neighborhood: 'Tulum Town (Jungle edge)',
      tier: 'value',
      why: 'Serene adult-only private plunge-pool villas tucked in the jungle without beachfront pricing.',
    },
    {
      name: 'La Valise Tulum',
      neighborhood: 'Tulum Beach',
      tier: 'balanced',
      why: 'Boutique beachfront palapas famous for rolling beds out onto the terrace under the stars.',
    },
    {
      name: 'Hotel Esencia',
      neighborhood: 'Xpu-Ha (Riviera Maya)',
      tier: 'elevated',
      why: 'Ultra-private white-sand estate between Playa del Carmen and Tulum with world-class dining.',
    },
  ],
}

export function getHotelRecommendations(
  profileName: string,
  matched: boolean,
  destination: string,
  neighborhoods: Neighborhood[],
  tier: BudgetTier,
  archetype?: Archetype,
): HotelRecommendation[] {
  const picks = matched ? DESTINATION_HOTELS[profileName] : undefined
  if (picks) {
    // Put the best match for the user's budget tier first, keeping all 3 realistic options.
    return [...picks].sort((a, b) => (a.tier === tier ? -1 : b.tier === tier ? 1 : 0))
  }

  const [first, second, third] = neighborhoods
  if (archetype === 'beach') {
    return [
      {
        name: `Boutique Beachfront Hotel in ${destination}`,
        neighborhood: first?.name ?? 'Main Beachfront',
        tier: 'balanced',
        why: 'Direct sand access and sunset views so you can skip daily transfers to the water.',
      },
      {
        name: 'Small Guesthouse or Condo Near Town',
        neighborhood: second?.name ?? 'Harbor / Town Center',
        tier: 'value',
        why: 'Walkable to local restaurants, boat piers, and cafes while keeping nightly rates reasonable.',
      },
      {
        name: 'Quiet Hillside or Cove Resort',
        neighborhood: third?.name ?? 'Quiet Cove',
        tier: 'elevated',
        why: 'More space, calmer pools, and ocean panoramas away from the busiest beach strip.',
      },
    ]
  }

  if (archetype === 'mountain') {
    return [
      {
        name: `Alpine Lodge in ${destination}`,
        neighborhood: first?.name ?? 'Main Village',
        tier: 'balanced',
        why: 'Cozy fireplace lounge and easy walking distance to restaurants and gear shops.',
      },
      {
        name: 'Self-Catering Chalet or Cabin',
        neighborhood: second?.name ?? 'Valley Floor',
        tier: 'value',
        why: 'Great for families or groups—extra room for gear plus a kitchen for early breakfast starts.',
      },
      {
        name: 'Mountain View Resort & Spa',
        neighborhood: third?.name ?? 'Ridge / Slopeside',
        tier: 'elevated',
        why: 'Hot tubs and a spa for recovery after a big day in the mountains, with direct views of the peaks.',
      },
    ]
  }

  return [
    {
      name: `Central Boutique Hotel in ${destination}`,
      neighborhood: first?.name ?? 'Historic Center',
      tier: 'balanced',
      why: 'Walkable to major sights and morning coffee spots without relying on taxis.',
    },
    {
      name: 'Design Hotel or Serviced Apartment',
      neighborhood: second?.name ?? 'Dining District',
      tier: 'value',
      why: 'Good value in a lively local neighborhood packed with restaurants and bars.',
    },
    {
      name: 'Full-Service Luxury Hotel',
      neighborhood: third?.name ?? 'Waterfront / Parkside',
      tier: 'elevated',
      why: 'Quieter rooms, concierge support for hard-to-get reservations, and a relaxing bar or spa.',
    },
  ]
}
