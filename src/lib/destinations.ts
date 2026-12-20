import { MORE_DESTINATIONS } from './moreDestinations'

export type Season = 'winter' | 'spring' | 'summer' | 'fall'
export type BudgetTier = 'value' | 'balanced' | 'elevated'
export type ActivityCategory =
  | 'Landmark'
  | 'Food'
  | 'Outdoors'
  | 'Neighborhood'
  | 'Day trip'
  | 'Nightlife'
  | 'Indoor'
  | 'Culture'
  | 'Ski'
  | 'Winter'
  | 'Beach'
  | 'Wellness'
  | 'Scenic'
  | 'Evening'

export interface DayTemplate {
  title: string
  morning: string
  afternoon: string
  evening: string
}

export interface Neighborhood {
  name: string
  vibe: string
}

export interface Activity {
  category: ActivityCategory
  text: string
}

export interface DestinationProfile {
  name: string
  aliases: string[]
  arrival: DayTemplate
  days: DayTemplate[]
  dayTrips: DayTemplate[]
  neighborhoods: Neighborhood[]
  lodging: Record<BudgetTier, string>
  activities: Activity[]
  gettingAround: string
  seasonal: Record<Season, string>
  bookingTip: string
  signatureBite: string
}

const BASE_DESTINATIONS: DestinationProfile[] = [
  {
    name: 'Kraków',
    aliases: ['krakow', 'cracow'],
    arrival: {
      title: 'Arrival & the Main Square',
      morning:
        'Land at Kraków Airport (KRK) and take the train to Kraków Główny (~20 min), then check in around the Old Town or Kazimierz.',
      afternoon:
        'Loop the Planty park ring into Rynek Główny—peek inside St. Mary’s Basilica and browse the Cloth Hall (Sukiennice).',
      evening:
        'Pierogi and żurek (sour rye soup) at a traditional spot, then catch the hourly hejnał trumpet call from St. Mary’s tower.',
    },
    days: [
      {
        title: 'Wawel Hill & the Royal Road',
        morning:
          'Wawel Royal Castle and Cathedral—book timed State Rooms tickets and climb the tower to the Sigismund Bell.',
        afternoon:
          'Walk the Royal Road down Grodzka and Floriańska Streets to the Barbican; grab an obwarzanek from a street cart.',
        evening: 'Dinner off Kanonicza Street, then drinks in one of the Old Town’s brick cellar bars.',
      },
      {
        title: 'Kazimierz & Podgórze',
        morning: 'Explore Kazimierz’s synagogues (Old Synagogue, Remuh) and the cafés along Szeroka Street.',
        afternoon:
          'Cross the Father Bernatek Footbridge to Oskar Schindler’s Enamel Factory museum (book ahead) and Ghetto Heroes Square.',
        evening: 'Zapiekanka from the round market hall at Plac Nowy, then bar-hop Kazimierz’s candlelit pubs.',
      },
      {
        title: 'Underground Kraków & River Views',
        morning: 'Rynek Underground museum beneath the Main Square—medieval Kraków, excavated.',
        afternoon: 'Stroll the Vistula boulevards and climb Kościuszko Mound for a panorama over the city.',
        evening: 'Modern Polish tasting menu, or a vodka tasting paired with zakąski (small bites).',
      },
      {
        title: 'Nowa Huta & Zabłocie',
        morning: 'Tram to Nowa Huta to see the planned socialist-realist district and its grand central square.',
        afternoon: 'MOCAK contemporary art museum and the converted-factory cafés of Zabłocie.',
        evening: 'Riverside bar barge on the Vistula (warmer months) or live jazz in an Old Town club.',
      },
    ],
    dayTrips: [
      {
        title: 'Day Trip: Wieliczka Salt Mine',
        morning:
          'Train or bus (~30 min) to Wieliczka for the guided Tourist Route through carved salt chambers and St. Kinga’s Chapel.',
        afternoon: 'Back to Kraków for a late lunch and a slow afternoon.',
        evening: 'Easy dinner near your stay.',
      },
      {
        title: 'Day Trip: Auschwitz-Birkenau Memorial',
        morning:
          'Guided visit to the Auschwitz-Birkenau Memorial in Oświęcim (~1.5 hrs each way). Entry passes must be reserved in advance.',
        afternoon: 'Continue to Birkenau with your guide. It’s a heavy day, so leave room for reflection.',
        evening: 'Quiet, low-key dinner back in Kraków.',
      },
    ],
    neighborhoods: [
      { name: 'Stare Miasto (Old Town)', vibe: 'Walk to everything from the Main Square; lively and can be loud on weekends.' },
      { name: 'Kazimierz', vibe: 'The former Jewish quarter—cafés, bars, and the city’s best food scene.' },
      { name: 'Podgórze', vibe: 'Quieter, across the river near Schindler’s Factory and Zabłocie.' },
    ],
    lodging: {
      value: 'Modern apartment or a well-reviewed boutique hostel in Kazimierz, steps from Plac Nowy.',
      balanced: 'Boutique hotel in a restored townhouse just off the Main Square.',
      elevated: 'Historic luxury hotel in the Old Town with a courtyard or views toward Wawel.',
    },
    activities: [
      { category: 'Landmark', text: 'Wawel Royal Castle & Cathedral' },
      { category: 'Landmark', text: 'St. Mary’s Basilica and the Main Square' },
      { category: 'Day trip', text: 'Wieliczka Salt Mine underground tour' },
      { category: 'Food', text: 'Pierogi, żurek, oscypek (smoked highland cheese), and obwarzanek' },
      { category: 'Neighborhood', text: 'Kazimierz cafés and zapiekanki at Plac Nowy' },
      { category: 'Outdoors', text: 'Kościuszko Mound and the Vistula boulevards' },
    ],
    gettingAround:
      'The Old Town and Kazimierz are very walkable. Trams cover the rest—buy tickets in the Jakdojade app or from machines on board. Uber and Bolt are inexpensive for late nights.',
    seasonal: {
      winter: 'Cold (often below freezing) but magical—the Main Square Christmas market runs late Nov–Dec. Pack layers and waterproof boots.',
      spring: 'Mild and less crowded, perfect for walking. Easter brings markets and local traditions.',
      summer: 'Warm and busy. Book Wawel and Schindler’s Factory ahead and expect lively evenings in Kazimierz.',
      fall: 'Crisp, golden, and quieter—ideal for day trips and café hopping.',
    },
    bookingTip: 'Reserve Auschwitz-Birkenau, Schindler’s Factory, and Wawel State Rooms 2–4 weeks ahead; they sell out.',
    signatureBite: 'a warm obwarzanek from a street cart',
  },
  {
    name: 'Rome',
    aliases: ['rome', 'roma'],
    arrival: {
      title: 'Arrival & the Historic Center',
      morning:
        'Leonardo Express from Fiumicino (FCO) to Termini (~32 min), then check in near the Pantheon, in Monti, or in Trastevere.',
      afternoon: 'Easy loop: Trevi Fountain, the Pantheon, and Piazza Navona—all within a 15-minute walk.',
      evening: 'Cacio e pepe or carbonara at a classic Roman trattoria, followed by gelato.',
    },
    days: [
      {
        title: 'Ancient Rome',
        morning: 'Colosseum, Roman Forum, and Palatine Hill on one timed ticket—go at opening.',
        afternoon: 'Long lunch in Monti, then up to Capitoline Hill for the view over the Forum.',
        evening: 'Aperitivo at Piazza della Madonna dei Monti and dinner nearby.',
      },
      {
        title: 'Vatican City',
        morning: 'Vatican Museums and the Sistine Chapel at opening (pre-booked), then St. Peter’s Basilica.',
        afternoon: 'Climb St. Peter’s dome, then walk the Tiber to Castel Sant’Angelo.',
        evening: 'Cross into Trastevere for supplì, pizza, and a buzzing piazza scene.',
      },
      {
        title: 'Markets & Villa Borghese',
        morning: 'Campo de’ Fiori market, then an espresso standing at the bar like a local.',
        afternoon: 'Borghese Gallery (reservations required), then a stroll—or rowboat—in Villa Borghese.',
        evening: 'Sunset from the Pincio Terrace over Piazza del Popolo, then dinner near Via Margutta.',
      },
      {
        title: 'Appian Way & Testaccio',
        morning: 'Bike or e-bike the Appia Antica past ancient tombs and catacombs.',
        afternoon: 'Testaccio Market for Roman street food—try a trapizzino.',
        evening: 'Dinner in Testaccio, home of classic cucina romana.',
      },
    ],
    dayTrips: [
      {
        title: 'Day Trip: Tivoli',
        morning: 'Train or bus (~1 hr) to Tivoli for the terraced fountains of Villa d’Este.',
        afternoon: 'Explore the sprawling ruins of Hadrian’s Villa nearby.',
        evening: 'Back to Rome for a relaxed dinner.',
      },
      {
        title: 'Day Trip: Orvieto',
        morning: 'Train (~75 min) to hilltop Orvieto and its striped Gothic cathedral.',
        afternoon: 'Underground cave tour and a glass of Orvieto Classico.',
        evening: 'Evening train back to Rome.',
      },
    ],
    neighborhoods: [
      { name: 'Centro Storico', vibe: 'Pantheon and Piazza Navona on your doorstep; walk to most major sights.' },
      { name: 'Trastevere', vibe: 'Cobbled lanes, ivy-covered trattorias, and lively nights.' },
      { name: 'Monti', vibe: 'Boutique shops and wine bars a short walk from the Colosseum.' },
    ],
    lodging: {
      value: 'Family-run guesthouse in Monti or near Termini with quick metro access.',
      balanced: 'Boutique hotel in a historic palazzo near the Pantheon or Campo de’ Fiori.',
      elevated: 'Luxury hotel by the Spanish Steps with a rooftop terrace over the domes.',
    },
    activities: [
      { category: 'Landmark', text: 'Colosseum, Roman Forum & Palatine Hill' },
      { category: 'Landmark', text: 'Vatican Museums & Sistine Chapel' },
      { category: 'Food', text: 'Cacio e pepe, carbonara, supplì, and carciofi alla romana' },
      { category: 'Neighborhood', text: 'Evening wander through Trastevere' },
      { category: 'Outdoors', text: 'Bike ride along the Appia Antica' },
      { category: 'Day trip', text: 'Villa d’Este and Hadrian’s Villa in Tivoli' },
    ],
    gettingAround:
      'The historic center is best on foot. Metro lines A and B reach Termini, the Vatican (Ottaviano), and the Colosseum—tap a contactless card at the gates. Don’t drive: ZTL zones fine non-residents.',
    seasonal: {
      winter: 'Mild and quieter, with low-season pricing outside the holidays; some sights keep shorter hours.',
      spring: 'Ideal weather but peak crowds around Easter—book the Vatican and Colosseum early.',
      summer: 'Hot (often 30°C+/86°F+). Sightsee early, rest midday, and dine late like Romans.',
      fall: 'Warm, golden, and great for food—September and October are prime but still busy.',
    },
    bookingTip: 'Pre-book the Colosseum and Vatican Museums; the Borghese Gallery requires reservations.',
    signatureBite: 'a cornetto and cappuccino at the bar',
  },
  {
    name: 'Amalfi Coast',
    aliases: ['amalfi', 'positano', 'ravello', 'praiano', 'sorrento'],
    arrival: {
      title: 'Arrival on the Coast',
      morning:
        'Fly into Naples (NAP), then a private transfer (~1.5–2 hrs) or the bus/ferry via Sorrento or Salerno.',
      afternoon: 'Check in and settle—coast roads are slow, so keep the first afternoon light.',
      evening: 'Sunset spritz over the water, then scialatielli ai frutti di mare (local seafood pasta).',
    },
    days: [
      {
        title: 'Positano & Beach Club',
        morning: 'Wander Positano’s lanes down to Spiaggia Grande and claim loungers at a beach club.',
        afternoon: 'Swim, lunch on the sand, then shop for linen and handmade sandals.',
        evening: 'Terrace dinner looking back at the lit-up hillside.',
      },
      {
        title: 'Boat Day Along the Coast',
        morning: 'Private or small-group boat from Positano or Amalfi—swim at hidden coves near the Emerald Grotto.',
        afternoon: 'Stop in Amalfi town for the Duomo and a lemon granita.',
        evening: 'Limoncello tasting and dinner in Amalfi or tiny Atrani.',
      },
      {
        title: 'Path of the Gods',
        morning: 'Hike the Sentiero degli Dei from Bomerano to Nocelle (~3 hrs) for sweeping cliff views—start early.',
        afternoon: 'Descend to Positano for a late lunch and a well-earned swim.',
        evening: 'Easy pizza night and gelato.',
      },
      {
        title: 'Ravello Gardens',
        morning: 'Bus or taxi up to Ravello for Villa Rufolo and Villa Cimbrone’s Terrace of Infinity.',
        afternoon: 'Long lunch in Ravello, then visit a lemon grove or a ceramics workshop.',
        evening: 'A Ravello Festival concert in summer, or a quiet dinner high above the coast.',
      },
    ],
    dayTrips: [
      {
        title: 'Day Trip: Capri',
        morning: 'Ferry (~40–50 min) from Positano or Amalfi; chairlift up Monte Solaro.',
        afternoon: 'The Piazzetta, Gardens of Augustus, and Via Krupp viewpoint.',
        evening: 'Catch a return ferry before the last departure, then dinner back on the coast.',
      },
      {
        title: 'Day Trip: Pompeii',
        morning: 'Via Sorrento and the Circumvesuviana train (~1 hr) to the ruins of Pompeii—hire a guide.',
        afternoon: 'Add Herculaneum’s well-preserved ruins, or lunch and shopping in Sorrento.',
        evening: 'Return to the coast for a relaxed dinner.',
      },
    ],
    neighborhoods: [
      { name: 'Positano', vibe: 'The iconic pastel cliffside—beaches, boutiques, and stairs. Pricey but unforgettable.' },
      { name: 'Amalfi town', vibe: 'Central ferry and bus hub; the most practical base.' },
      { name: 'Ravello', vibe: 'Quiet and elegant, perched above the coast with famous gardens.' },
    ],
    lodging: {
      value: 'Simple B&B in Amalfi town or Sorrento near ferry and bus connections.',
      balanced: 'Cliffside boutique hotel with a sea-view balcony in Positano or Praiano.',
      elevated: 'Iconic luxury hotel in Positano or Ravello with an infinity pool and private beach access.',
    },
    activities: [
      { category: 'Outdoors', text: 'Hike the Path of the Gods' },
      { category: 'Outdoors', text: 'Private boat day with cove swims' },
      { category: 'Day trip', text: 'Capri by ferry' },
      { category: 'Day trip', text: 'Pompeii ruins with a guide' },
      { category: 'Food', text: 'Scialatielli, delizia al limone, limoncello, and fresh mozzarella' },
      { category: 'Landmark', text: 'Villa Cimbrone’s Terrace of Infinity in Ravello' },
    ],
    gettingAround:
      'The coastal road is narrow and congested—skip the rental car. Use ferries (roughly Apr–Oct), SITA buses, and private drivers on luggage days.',
    seasonal: {
      winter: 'Many hotels, restaurants, and ferries close Nov–Mar. Peaceful but limited—base in Amalfi or Sorrento.',
      spring: 'April–May is the sweet spot: blooming lemons, running ferries, and manageable crowds.',
      summer: 'Peak season—hot, crowded, and expensive. Book beach clubs, boats, and dinner tables early.',
      fall: 'Warm seas and thinner crowds in September–October; services wind down by November.',
    },
    bookingTip: 'In high season, reserve boats, beach clubs, and Positano dinners in advance. Hotels with porter service save a lot of stairs.',
    signatureBite: 'a lemon granita or a fresh sfogliatella',
  },
  {
    name: 'Paris',
    aliases: ['paris'],
    arrival: {
      title: 'Arrival & Île de la Cité',
      morning: 'RER B from CDG (~35–45 min) or a fixed-fare taxi; check in in Le Marais or Saint-Germain.',
      afternoon: 'Walk the Île de la Cité: Notre-Dame Cathedral and the stained glass of Sainte-Chapelle.',
      evening: 'Classic bistro dinner—steak frites or duck confit—then a stroll along the Seine.',
    },
    days: [
      {
        title: 'Louvre & the Right Bank',
        morning: 'The Louvre at opening (timed ticket)—focus on a few wings instead of everything.',
        afternoon: 'Tuileries Garden, the Palais-Royal courtyard, and the covered Galerie Vivienne.',
        evening: 'Seine cruise at dusk, then a wine bar in the Marais.',
      },
      {
        title: 'Left Bank & Musée d’Orsay',
        morning: 'Musée d’Orsay’s Impressionists, then the Luxembourg Gardens.',
        afternoon: 'Saint-Germain café culture and the Shakespeare and Company bookshop.',
        evening: 'Picnic on the Champ de Mars and watch the Eiffel Tower sparkle on the hour.',
      },
      {
        title: 'Montmartre & Rue des Martyrs',
        morning: 'Climb to Sacré-Cœur early, then the quieter backstreets beyond Place du Tertre.',
        afternoon: 'Food shopping along Rue des Martyrs: cheese, pastries, and a fresh baguette.',
        evening: 'Dinner and natural wine in South Pigalle (SoPi).',
      },
      {
        title: 'Le Marais & Canal Saint-Martin',
        morning: 'Place des Vosges, Musée Carnavalet (free), and falafel on Rue des Rosiers.',
        afternoon: 'Stroll Canal Saint-Martin and browse its independent shops.',
        evening: 'Cocktails in the Marais or a jazz club in Saint-Germain.',
      },
    ],
    dayTrips: [
      {
        title: 'Day Trip: Versailles',
        morning: 'RER C (~40 min) to the Palace of Versailles and the Hall of Mirrors (timed ticket).',
        afternoon: 'Rent bikes or a rowboat for the gardens, then visit the Trianon estate.',
        evening: 'Back to Paris for a laid-back dinner.',
      },
      {
        title: 'Day Trip: Giverny',
        morning: 'Train to Vernon (~45 min) plus shuttle to Monet’s house and water-lily garden (open roughly Apr–Oct).',
        afternoon: 'Musée des Impressionnismes and a countryside lunch.',
        evening: 'Return to Paris for an evening on a café terrace.',
      },
    ],
    neighborhoods: [
      { name: 'Le Marais', vibe: 'Historic, central, and full of boutiques, galleries, and falafel.' },
      { name: 'Saint-Germain-des-Prés', vibe: 'Classic Left Bank cafés and quiet elegance.' },
      { name: 'Canal Saint-Martin', vibe: 'Trendy and local, with canal-side bars and indie shops.' },
    ],
    lodging: {
      value: 'Small, well-reviewed hotel near a Métro hub in the 10th or 11th arrondissement.',
      balanced: 'Boutique hotel in Le Marais or Saint-Germain with a classic Parisian balcony.',
      elevated: 'Palace hotel near the Tuileries with Eiffel Tower views.',
    },
    activities: [
      { category: 'Landmark', text: 'Louvre and Musée d’Orsay' },
      { category: 'Landmark', text: 'The Eiffel Tower sparkling at night' },
      { category: 'Day trip', text: 'Palace & Gardens of Versailles' },
      { category: 'Food', text: 'Boulangerie crawl, steak frites, cheese shops, and falafel on Rue des Rosiers' },
      { category: 'Neighborhood', text: 'Montmartre backstreets' },
      { category: 'Outdoors', text: 'Picnic in the Luxembourg Gardens' },
    ],
    gettingAround:
      'The Métro is fast and covers everything—tap a contactless card or load a Navigo Easy pass. Central Paris is compact enough to walk between neighborhoods, and Vélib’ bikes are great along the Seine.',
    seasonal: {
      winter: 'Short, cold days but fewer crowds, cozy cafés, and Christmas lights in December.',
      spring: 'Blossoms and terrace season arrive—pack a light rain jacket.',
      summer: 'Long, warm evenings. Many locals leave in August and some small shops close; book museums ahead.',
      fall: 'Crisp and stylish—a great season for museums, food, and wine.',
    },
    bookingTip: 'Book the Louvre, Eiffel Tower summit, and Versailles in advance. The Louvre closes Tuesdays and Orsay closes Mondays.',
    signatureBite: 'croissants from a neighborhood boulangerie',
  },
  {
    name: 'London',
    aliases: ['london'],
    arrival: {
      title: 'Arrival & Westminster',
      morning: 'Heathrow Express (15 min to Paddington) or the Elizabeth line; check in in Covent Garden, South Bank, or Kensington.',
      afternoon: 'Walk Westminster—Big Ben and Westminster Abbey—then cross the bridge to the South Bank.',
      evening: 'Proper pub dinner: fish and chips, or a Sunday roast if it’s Sunday.',
    },
    days: [
      {
        title: 'Royal London & the West End',
        morning: 'Buckingham Palace and the Changing of the Guard (check the schedule), then St James’s Park.',
        afternoon: 'The National Gallery (free) and Trafalgar Square, then browse Covent Garden.',
        evening: 'A West End show—book ahead or try the TKTS booth in Leicester Square.',
      },
      {
        title: 'Tower & the South Bank',
        morning: 'Tower of London and the Crown Jewels at opening, then Tower Bridge.',
        afternoon: 'Lunch at Borough Market and Tate Modern (free) along the Thames Path.',
        evening: 'Drinks with a skyline view near the Shard or on the South Bank.',
      },
      {
        title: 'Museums & Notting Hill',
        morning: 'South Kensington’s Natural History Museum and V&A (both free).',
        afternoon: 'Hyde Park, then Notting Hill’s colorful streets (Portobello Market is busiest on Saturdays).',
        evening: 'Dinner in Notting Hill or Marylebone.',
      },
      {
        title: 'East London',
        morning: 'Columbia Road Flower Market (Sundays) or Old Spitalfields Market.',
        afternoon: 'Shoreditch and Brick Lane street art, plus bagels or curry on Brick Lane.',
        evening: 'Cocktails and live music in Shoreditch.',
      },
    ],
    dayTrips: [
      {
        title: 'Day Trip: Windsor',
        morning: 'Train (~35–55 min) to Windsor Castle and St George’s Chapel.',
        afternoon: 'Walk the Long Walk or cross the river to Eton.',
        evening: 'Back to London for dinner.',
      },
      {
        title: 'Day Trip: Oxford or Bath',
        morning: 'Train to Oxford (~1 hr) for the colleges and Bodleian, or Bath (~1.5 hrs) for the Roman Baths.',
        afternoon: 'Afternoon tea and a wander through honey-colored streets.',
        evening: 'Evening train back to London.',
      },
    ],
    neighborhoods: [
      { name: 'Covent Garden & Soho', vibe: 'Theatres, restaurants, and nightlife in the heart of the West End.' },
      { name: 'South Bank', vibe: 'Thames views, Borough Market, and easy walks to the Tower.' },
      { name: 'Kensington', vibe: 'Leafy and polished, near the big free museums and Hyde Park.' },
    ],
    lodging: {
      value: 'Modern budget-boutique hotel near a Zone 1–2 Tube station.',
      balanced: 'Boutique hotel in Covent Garden, Soho, or Bloomsbury.',
      elevated: 'Landmark luxury hotel in Mayfair or on the South Bank with Thames views.',
    },
    activities: [
      { category: 'Landmark', text: 'Tower of London & the Crown Jewels' },
      { category: 'Landmark', text: 'Westminster Abbey and Big Ben' },
      { category: 'Food', text: 'Borough Market, a Sunday roast, and curry on Brick Lane' },
      { category: 'Nightlife', text: 'A West End show' },
      { category: 'Outdoors', text: 'Skyline views from Primrose Hill or Hampstead Heath' },
      { category: 'Day trip', text: 'Windsor Castle' },
    ],
    gettingAround:
      'Tap a contactless card or phone on the Tube, buses, and Elizabeth line—daily fare caps apply automatically. Avoid peak hours with luggage; ride the top deck of a bus for free sightseeing.',
    seasonal: {
      winter: 'Dark by ~4 p.m. and damp, but festive—Christmas markets, Hyde Park Winter Wonderland, and cozy pubs.',
      spring: 'Parks bloom, but the weather swings—pack layers and an umbrella.',
      summer: 'Long days, outdoor events, and park picnics. It’s the busiest season, so book attractions and theatre ahead.',
      fall: 'Mild and atmospheric—great for museums, theatre, and long pub lunches.',
    },
    bookingTip: 'Many major museums are free. Book the Tower of London, Westminster Abbey, and West End shows in advance.',
    signatureBite: 'a full English breakfast',
  },
  {
    name: 'Barcelona',
    aliases: ['barcelona'],
    arrival: {
      title: 'Arrival & the Gothic Quarter',
      morning: 'Aerobús from El Prat (~35 min) to Plaça de Catalunya; check in in El Born, the Gothic Quarter, or Eixample.',
      afternoon: 'Wander the Gothic Quarter—Barcelona Cathedral, Plaça Reial, and hidden squares.',
      evening: 'Tapas crawl in El Born: patatas bravas, pan con tomate, and vermut. Dinner starts around 9 p.m.',
    },
    days: [
      {
        title: 'Gaudí Day',
        morning: 'Sagrada Família at opening (timed ticket—add a tower climb).',
        afternoon: 'Casa Batlló and Casa Milà (La Pedrera) along Passeig de Gràcia.',
        evening: 'Plaza-hopping and dinner in Gràcia.',
      },
      {
        title: 'Park Güell & Sunset Views',
        morning: 'Park Güell early (timed entry) for mosaic terraces and city views.',
        afternoon: 'Gràcia’s boutiques and cafés, then a siesta-style rest.',
        evening: 'Sunset from the Bunkers del Carmel, then dinner nearby.',
      },
      {
        title: 'Markets, Picasso & the Beach',
        morning: 'Breakfast at La Boqueria market (go early).',
        afternoon: 'The Picasso Museum in El Born, then the beach at Barceloneta.',
        evening: 'Seafood paella by the water, then cocktails in El Born.',
      },
      {
        title: 'Montjuïc & Poble-sec',
        morning: 'Cable car up Montjuïc for the castle and the Fundació Joan Miró.',
        afternoon: 'MNAC art museum and its terrace with sweeping city views.',
        evening: 'Pintxos crawl on Carrer de Blai in Poble-sec.',
      },
    ],
    dayTrips: [
      {
        title: 'Day Trip: Montserrat',
        morning: 'Train plus rack railway (~1.5 hrs) to the Montserrat monastery and the Black Madonna.',
        afternoon: 'Hike the trails among the serrated peaks.',
        evening: 'Back to Barcelona for a late dinner.',
      },
      {
        title: 'Day Trip: Girona or Sitges',
        morning: 'High-speed train (~40 min) to Girona’s medieval old town—or the beach town of Sitges (~40 min).',
        afternoon: 'Girona’s city walls and Jewish quarter, or Sitges beaches and seafront lunch.',
        evening: 'Return to Barcelona.',
      },
    ],
    neighborhoods: [
      { name: 'El Born & Gothic Quarter', vibe: 'Medieval lanes, tapas bars, and everything walkable.' },
      { name: 'Eixample', vibe: 'Grand Modernista boulevards—upscale and a bit quieter.' },
      { name: 'Gràcia', vibe: 'Village feel with lively plazas and local life.' },
    ],
    lodging: {
      value: 'Stylish boutique hostel or apartment in Gràcia or Poble-sec.',
      balanced: 'Boutique hotel in El Born or the Gothic Quarter with a rooftop pool.',
      elevated: 'Design hotel on Passeig de Gràcia with a rooftop bar overlooking Gaudí architecture.',
    },
    activities: [
      { category: 'Landmark', text: 'Sagrada Família with a tower climb' },
      { category: 'Landmark', text: 'Park Güell’s mosaic terraces' },
      { category: 'Food', text: 'Tapas, vermut, and seafood paella' },
      { category: 'Neighborhood', text: 'Plaza-hopping in Gràcia' },
      { category: 'Outdoors', text: 'Sunset at the Bunkers del Carmel' },
      { category: 'Day trip', text: 'Montserrat monastery and hikes' },
    ],
    gettingAround:
      'The metro is efficient, and a T-casual 10-ride card is good value. The center is walkable—watch for pickpockets on Las Ramblas and the metro.',
    seasonal: {
      winter: 'Mild (10–15°C / 50–59°F) and uncrowded—great for Gaudí sites and food.',
      spring: 'Pleasant and sunny; on Sant Jordi (Apr 23) the streets fill with books and roses.',
      summer: 'Hot and packed, with the busiest beaches. Book Sagrada Família well ahead.',
      fall: 'Warm sea, fewer crowds, and La Mercè festival in late September.',
    },
    bookingTip: 'Sagrada Família and Park Güell require timed tickets—book 1–2 weeks ahead in busy months.',
    signatureBite: 'churros con chocolate',
  },
  {
    name: 'Lisbon',
    aliases: ['lisbon', 'lisboa'],
    arrival: {
      title: 'Arrival & Baixa',
      morning: 'Metro red line from the airport (~20 min) or a cheap Uber; check in in Chiado, Baixa, or Príncipe Real.',
      afternoon: 'Walk Praça do Comércio and Rua Augusta, then climb to a miradouro (viewpoint).',
      evening: 'Petiscos (Portuguese small plates) and vinho verde in Chiado.',
    },
    days: [
      {
        title: 'Alfama & the Castle',
        morning: 'Ride Tram 28 early (before the crowds) toward Alfama and visit Castelo de São Jorge.',
        afternoon: 'Get lost in Alfama’s alleys and pause at Miradouro de Santa Luzia.',
        evening: 'Fado dinner in Alfama—book a small, authentic casa de fado.',
      },
      {
        title: 'Belém',
        morning: 'Jerónimos Monastery and Belém Tower, plus pastéis de Belém warm from the oven.',
        afternoon: 'MAAT and the riverside walk to the Padrão dos Descobrimentos.',
        evening: 'Sunset at LX Factory with dinner and rooftop drinks.',
      },
      {
        title: 'Príncipe Real & Bairro Alto',
        morning: 'Concept stores and garden cafés in Príncipe Real.',
        afternoon: 'Lunch at Time Out Market, then ride the Elevador da Bica.',
        evening: 'Sunset at Miradouro de São Pedro de Alcântara, then Bairro Alto’s street bars.',
      },
      {
        title: 'Tiles, Markets & the River',
        morning: 'The National Tile Museum (Museu Nacional do Azulejo).',
        afternoon: 'Feira da Ladra flea market (Tue & Sat) or a ferry to Cacilhas for river views.',
        evening: 'Seafood feast—clams, grilled sardines, or seafood rice—at a classic cervejaria.',
      },
    ],
    dayTrips: [
      {
        title: 'Day Trip: Sintra',
        morning: 'Train from Rossio (~40 min) to Sintra’s Pena Palace (timed tickets).',
        afternoon: 'Quinta da Regaleira’s initiation well and gardens, plus a travesseiro pastry.',
        evening: 'Back to Lisbon for dinner.',
      },
      {
        title: 'Day Trip: Cascais',
        morning: 'Train from Cais do Sodré (~40 min) along the coast to Cascais.',
        afternoon: 'Beaches, the Boca do Inferno cliffs, and a seafood lunch.',
        evening: 'Sunset train ride back to Lisbon.',
      },
    ],
    neighborhoods: [
      { name: 'Chiado & Baixa', vibe: 'Central and elegant, with the flattest walking in town.' },
      { name: 'Alfama', vibe: 'The oldest quarter—winding, hilly, and full of fado.' },
      { name: 'Príncipe Real', vibe: 'Leafy, stylish, and close to Bairro Alto nightlife.' },
    ],
    lodging: {
      value: 'Guesthouse in Graça or Intendente close to a miradouro.',
      balanced: 'Boutique hotel in Chiado or Príncipe Real with a rooftop terrace.',
      elevated: 'Palace-style luxury hotel on Avenida da Liberdade or overlooking the Tagus.',
    },
    activities: [
      { category: 'Landmark', text: 'Jerónimos Monastery & Belém Tower' },
      { category: 'Day trip', text: 'Pena Palace and Quinta da Regaleira in Sintra' },
      { category: 'Food', text: 'Pastéis de nata, bifanas, grilled sardines, and ginjinha' },
      { category: 'Nightlife', text: 'An intimate fado night in Alfama' },
      { category: 'Outdoors', text: 'Sunset at a miradouro' },
      { category: 'Neighborhood', text: 'LX Factory shops and rooftops' },
    ],
    gettingAround:
      'Lisbon is very hilly—wear grippy shoes. Use the metro, trams, and funiculars with a Viva Viagem card; Uber and Bolt are inexpensive.',
    seasonal: {
      winter: 'Mild with some rain but frequent sunny breaks—and low-season prices.',
      spring: 'Excellent weather, with purple jacarandas blooming by late May.',
      summer: 'Hot and busy. June’s Santo António festival fills Alfama with sardine grills and street parties.',
      fall: 'Warm and golden with thinner crowds—beach days into October.',
    },
    bookingTip: 'Book Sintra palace tickets and fado dinners ahead; hit Tram 28 and Belém early to beat lines.',
    signatureBite: 'a warm pastel de nata',
  },
  {
    name: 'Tokyo',
    aliases: ['tokyo'],
    arrival: {
      title: 'Arrival & Shinjuku',
      morning: 'Narita Express or Skyliner from NRT, or the Monorail/Keikyu from HND; add a Suica or PASMO card to your phone and check in.',
      afternoon: 'Shake off jet lag with a walk through Shinjuku Gyoen garden.',
      evening: 'Yakitori in Omoide Yokocho, then tiny bars in Golden Gai.',
    },
    days: [
      {
        title: 'Harajuku & Shibuya',
        morning: 'Meiji Jingu shrine via its forested approach.',
        afternoon: 'Takeshita Street and Omotesandō, then Shibuya Crossing and Shibuya Sky (book a sunset slot).',
        evening: 'Izakaya dinner in Shibuya, then karaoke.',
      },
      {
        title: 'Old Tokyo',
        morning: 'Sensō-ji temple in Asakusa early, then snacks along Nakamise-dōri.',
        afternoon: 'Ueno Park and the Ameyoko market (or the Tokyo National Museum).',
        evening: 'Sumida River views of Tokyo Skytree, then monjayaki in Tsukishima.',
      },
      {
        title: 'Food, Art & Ginza',
        morning: 'Tsukiji Outer Market breakfast—tamagoyaki and fresh sushi.',
        afternoon: 'teamLab immersive art (timed tickets), then Ginza’s depachika food halls.',
        evening: 'Ramen, or a sushi counter omakase (book ahead).',
      },
      {
        title: 'Neighborhood Wandering',
        morning: 'Old-Tokyo streets and temples of Yanaka.',
        afternoon: 'Vintage shops and coffee in Shimokitazawa or Kōenji.',
        evening: 'Neon arcades in Akihabara or late-night eats in Shinjuku.',
      },
    ],
    dayTrips: [
      {
        title: 'Day Trip: Hakone',
        morning: 'Odakyu Romancecar (~85 min) to Hakone for the ropeway and Owakudani’s volcanic valley.',
        afternoon: 'Lake Ashi cruise with Mt. Fuji views on clear days.',
        evening: 'Soak in an onsen before heading back—or stay overnight at a ryokan.',
      },
      {
        title: 'Day Trip: Kamakura or Nikkō',
        morning: 'Kamakura (~1 hr) for the Great Buddha, or Nikkō (~2 hrs) for the ornate Tōshō-gū shrine.',
        afternoon: 'Kamakura’s bamboo grove and beaches, or Nikkō’s waterfalls.',
        evening: 'Back to Tokyo for dinner.',
      },
    ],
    neighborhoods: [
      { name: 'Shinjuku', vibe: 'Huge transit hub with endless food and nightlife.' },
      { name: 'Shibuya', vibe: 'Youthful energy, shopping, and the famous crossing.' },
      { name: 'Asakusa', vibe: 'Traditional and quieter, near Sensō-ji, and good value.' },
    ],
    lodging: {
      value: 'Business hotel or stylish capsule-style stay near a JR station in Asakusa or Ueno.',
      balanced: 'Modern hotel in Shinjuku or Shibuya with easy Yamanote Line access.',
      elevated: 'Luxury high-rise hotel in Marunouchi or Ginza with skyline (and sometimes Fuji) views.',
    },
    activities: [
      { category: 'Landmark', text: 'Sensō-ji and Meiji Jingu shrines' },
      { category: 'Food', text: 'Tsukiji Outer Market, ramen, and depachika food halls' },
      { category: 'Nightlife', text: 'Golden Gai’s tiny bars' },
      { category: 'Neighborhood', text: 'Vintage shopping in Shimokitazawa' },
      { category: 'Day trip', text: 'Hakone onsen and Mt. Fuji views' },
      { category: 'Outdoors', text: 'Shinjuku Gyoen and Yoyogi Park' },
    ],
    gettingAround:
      'Trains and subways are fast and punctual—use a Suica or PASMO card for everything, including convenience stores. Avoid rush hour (8–9 a.m.) with luggage, and use luggage forwarding between cities.',
    seasonal: {
      winter: 'Cold, dry, and clear—the best odds for Mt. Fuji views, plus winter illuminations.',
      spring: 'Cherry blossom season (late Mar–early Apr) is magical and extremely busy—book far ahead.',
      summer: 'Hot and humid, with festivals and fireworks; typhoon risk late Aug–Sep.',
      fall: 'Comfortable temperatures and November foliage make it one of the best times to visit.',
    },
    bookingTip: 'Book teamLab, Shibuya Sky sunset slots, and omakase sushi ahead; carry some cash for smaller restaurants.',
    signatureBite: 'onigiri and coffee from a konbini—or one last bowl of ramen',
  },
  {
    name: 'New York City',
    aliases: ['new york', 'nyc', 'manhattan', 'brooklyn'],
    arrival: {
      title: 'Arrival & the High Line',
      morning: 'From JFK take the AirTrain plus subway or LIRR, or a flat-fare taxi to Manhattan; check in in Midtown, the West Village, or Williamsburg.',
      afternoon: 'Walk the High Line from Hudson Yards down to Chelsea Market.',
      evening: 'West Village dinner, then a set at a classic Greenwich Village jazz club.',
    },
    days: [
      {
        title: 'Midtown Icons',
        morning: 'Top of the Rock or Summit One Vanderbilt, then Grand Central Terminal.',
        afternoon: 'Fifth Avenue, St. Patrick’s Cathedral, and Bryant Park by the Public Library.',
        evening: 'A Broadway show (book ahead or try TKTS), then late bites in Hell’s Kitchen.',
      },
      {
        title: 'Downtown & the Brooklyn Bridge',
        morning: 'The 9/11 Memorial & Museum and the Oculus.',
        afternoon: 'Walk the Brooklyn Bridge to DUMBO for skyline photos and pizza.',
        evening: 'Dinner in Williamsburg, then rooftop drinks with Manhattan views.',
      },
      {
        title: 'Central Park & Museum Mile',
        morning: 'Central Park loop: Bethesda Terrace, Bow Bridge, and the Ramble.',
        afternoon: 'The Met, or the American Museum of Natural History across the park.',
        evening: 'Dinner on the Upper West Side or cocktails on the Upper East Side.',
      },
      {
        title: 'Downtown Food Crawl',
        morning: 'Lower East Side bagels and lox at a classic appetizing shop.',
        afternoon: 'Chinatown dumplings, Little Italy cannoli, and SoHo boutiques.',
        evening: 'East Village izakayas and speakeasy-style cocktail bars.',
      },
    ],
    dayTrips: [
      {
        title: 'Statue of Liberty & Ellis Island',
        morning: 'Early ferry from Battery Park to Liberty Island (book pedestal or crown tickets ahead).',
        afternoon: 'Ellis Island’s immigration museum, then the Financial District.',
        evening: 'Dinner in Tribeca.',
      },
      {
        title: 'Day Trip: Hudson Valley',
        morning: 'Metro-North (~1–1.5 hrs) along the Hudson River to Beacon or Cold Spring.',
        afternoon: 'Dia Beacon’s modern art, or a hike up Breakneck Ridge for river views.',
        evening: 'Train back to the city for a late dinner.',
      },
    ],
    neighborhoods: [
      { name: 'Midtown', vibe: 'Central for Broadway and the big sights, with transit everywhere.' },
      { name: 'West Village & SoHo', vibe: 'Charming streets, great dining, and boutique shopping.' },
      { name: 'Williamsburg', vibe: 'Brooklyn’s creative hub with skyline views and rooftop bars.' },
    ],
    lodging: {
      value: 'Compact, well-designed hotel in Midtown West or Long Island City with fast subway access.',
      balanced: 'Boutique hotel in the West Village, SoHo, or Williamsburg.',
      elevated: 'Luxury hotel near Central Park or a sleek Tribeca tower with skyline views.',
    },
    activities: [
      { category: 'Landmark', text: 'Statue of Liberty & Ellis Island' },
      { category: 'Landmark', text: 'The Met on Museum Mile' },
      { category: 'Food', text: 'Pizza slices, bagels, dumplings, and Chelsea Market' },
      { category: 'Outdoors', text: 'Central Park and the High Line' },
      { category: 'Nightlife', text: 'Broadway and Village jazz clubs' },
      { category: 'Neighborhood', text: 'DUMBO and Williamsburg' },
    ],
    gettingAround:
      'The subway runs 24/7—tap a contactless card or phone with OMNY (rides are free after 12 in 7 days). Walk Manhattan’s grid and use Citi Bike for parks and waterfronts; cabs crawl in Midtown traffic.',
    seasonal: {
      winter: 'Cold and festive—holiday windows, the Rockefeller Center tree, and skating. January–February bring the best hotel deals.',
      spring: 'Blooming parks and comfortable walking weather—ideal for neighborhood exploring.',
      summer: 'Hot and humid, with free outdoor concerts, rooftop season, and beach days at Rockaway or Coney Island.',
      fall: 'Arguably the best season: crisp air, foliage in Central Park, and a full arts calendar.',
    },
    bookingTip: 'Book Broadway, observation decks, and popular restaurants ahead—many reservations open 2–4 weeks out.',
    signatureBite: 'a classic bagel with schmear',
  },
  {
    name: 'Mexico City',
    aliases: ['mexico city', 'cdmx', 'ciudad de mexico'],
    arrival: {
      title: 'Arrival & Roma Norte',
      morning: 'From MEX, take an authorized airport taxi or Uber (~30–45 min) to Roma Norte or Condesa.',
      afternoon: 'Stroll Parque México and the tree-lined loop of Avenida Amsterdam.',
      evening: 'Tacos al pastor at a classic taquería, then mezcal in Roma.',
    },
    days: [
      {
        title: 'Centro Histórico',
        morning: 'The Zócalo, Metropolitan Cathedral, and the Templo Mayor ruins.',
        afternoon: 'Palacio de Bellas Artes and the murals of the Centro.',
        evening: 'Rooftop dinner overlooking the Zócalo, or a historic cantina.',
      },
      {
        title: 'Chapultepec & Polanco',
        morning: 'National Museum of Anthropology (allow 3+ hours).',
        afternoon: 'Chapultepec Castle and park, then Museo Soumaya in Polanco.',
        evening: 'Tasting menu in Polanco—reserve well ahead.',
      },
      {
        title: 'Coyoacán',
        morning: 'Frida Kahlo Museum (Casa Azul)—timed tickets sell out.',
        afternoon: 'Tostadas at the Coyoacán market, then churros in the colonial plaza.',
        evening: 'Lucha libre at Arena México (Tue/Fri) or a mezcalería in Coyoacán.',
      },
      {
        title: 'Xochimilco & Markets',
        morning: 'Colorful trajinera boats along Xochimilco’s canals—bring snacks and hire a mariachi.',
        afternoon: 'Mercado de San Juan or Mercado Medellín for produce and food stalls.',
        evening: 'Dinner and cocktails in Condesa.',
      },
    ],
    dayTrips: [
      {
        title: 'Day Trip: Teotihuacán',
        morning: 'Early start (~1 hr) to climb the Pyramids of the Sun and Moon—or a sunrise hot-air balloon.',
        afternoon: 'Avenue of the Dead, then a lunch of local barbacoa.',
        evening: 'Back to the city for a relaxed evening.',
      },
      {
        title: 'Day Trip: Puebla or Tepoztlán',
        morning: 'Puebla (~2 hrs) for Talavera pottery and baroque churches—or Tepoztlán (~1.5 hrs) for the hike to El Tepozteco.',
        afternoon: 'Mole poblano in Puebla, or Tepoztlán’s weekend market.',
        evening: 'Return to Mexico City.',
      },
    ],
    neighborhoods: [
      { name: 'Roma Norte', vibe: 'Leafy streets, great cafés and restaurants, and very walkable.' },
      { name: 'Condesa', vibe: 'Art Deco buildings, parks, and lively nightlife.' },
      { name: 'Polanco', vibe: 'Upscale, close to Chapultepec and top-tier dining.' },
    ],
    lodging: {
      value: 'Stylish guesthouse or apartment in Roma Norte or Juárez.',
      balanced: 'Boutique hotel in a restored mansion in Roma or Condesa.',
      elevated: 'Luxury hotel in Polanco near Chapultepec Park with a top spa.',
    },
    activities: [
      { category: 'Day trip', text: 'The pyramids of Teotihuacán' },
      { category: 'Landmark', text: 'National Museum of Anthropology' },
      { category: 'Food', text: 'Tacos al pastor, tlacoyos, churros, and mezcal' },
      { category: 'Neighborhood', text: 'Café-hopping in Roma and Condesa' },
      { category: 'Outdoors', text: 'Trajinera boats in Xochimilco' },
      { category: 'Landmark', text: 'Frida Kahlo Museum (Casa Azul)' },
    ],
    gettingAround:
      'Uber and DiDi are cheap and convenient, and Roma and Condesa are very walkable. The Metro is extremely cheap but packed at rush hour. The city sits at ~2,240 m (7,350 ft), so hydrate and pace day one.',
    seasonal: {
      winter: 'Dry and sunny with chilly mornings and evenings—pack layers.',
      spring: 'Warm and dry, with jacarandas blooming purple across the city in March.',
      summer: 'Rainy season brings afternoon downpours—plan museums for afternoons and carry an umbrella.',
      fall: 'Rains taper off, and Día de Muertos (Oct 31–Nov 2) is spectacular—book early.',
    },
    bookingTip: 'Reserve Casa Azul and top restaurants in advance, and carry small pesos for markets and street food.',
    signatureBite: 'tamales or chilaquiles from a street stand',
  },
]

export const DESTINATIONS: DestinationProfile[] = [...BASE_DESTINATIONS, ...MORE_DESTINATIONS]

function normalize(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}

export function findDestination(input: string): DestinationProfile | undefined {
  const query = normalize(input)
  return DESTINATIONS.find((profile) => profile.aliases.some((alias) => query.includes(alias)))
}

export type Archetype = 'beach' | 'mountain' | 'city'

const BEACH_KEYWORDS = [
  'beach', 'island', 'coast', 'bay', 'keys', 'cancun', 'tulum', 'hawaii', 'maui', 'oahu', 'bali',
  'caribbean', 'aruba', 'bahamas', 'punta cana', 'cabo', 'santorini', 'mykonos', 'phuket', 'maldives',
  'destin', 'myrtle', 'costa rica', 'puerto rico', 'jamaica', 'fiji', 'algarve', 'riviera',
]
const MOUNTAIN_KEYWORDS = [
  'mountain', 'alps', 'national park', 'colorado', 'aspen', 'vail', 'banff', 'yosemite', 'zion',
  'tahoe', 'switzerland', 'swiss', 'patagonia', 'yellowstone', 'glacier', 'utah', 'montana',
  'zermatt', 'dolomites', 'iceland', 'jackson hole', 'smoky', 'rockies', 'whistler', 'denali',
]

export function inferArchetype(input: string): Archetype {
  const query = normalize(input)
  if (BEACH_KEYWORDS.some((keyword) => query.includes(keyword))) return 'beach'
  if (MOUNTAIN_KEYWORDS.some((keyword) => query.includes(keyword))) return 'mountain'
  return 'city'
}

export function buildFallbackProfile(destination: string, archetype: Archetype): DestinationProfile {
  const place = destination.split(',')[0].trim() || destination
  if (archetype === 'beach') {
    return {
      name: place,
      aliases: [],
      arrival: {
        title: 'Arrival & First Swim',
        morning: `Arrive, pick up your rental or transfer, and check in close to the best beach stretch in ${place}.`,
        afternoon: 'Unpack, find your nearest beach access, and get in the water to reset after travel.',
        evening: 'Sunset drink at a beach bar, then a casual seafood dinner within walking distance.',
      },
      days: [
        {
          title: 'Main Beach & Local Town',
          morning: `Early swim before the crowds at ${place}'s most popular beach.`,
          afternoon: 'Explore the town center: local market, shops, and a long lunch in the shade.',
          evening: 'Dinner at the most-recommended seafood spot in town.',
        },
        {
          title: 'On the Water',
          morning: 'Snorkel, kayak, or paddleboard tour—mornings usually have the calmest water.',
          afternoon: 'Boat trip or catamaran to a nearby cove, reef, or island.',
          evening: 'Easy dinner and an early night.',
        },
        {
          title: 'Hidden Beaches & Viewpoints',
          morning: 'Drive or take a local ride to a quieter beach farther from the main strip.',
          afternoon: 'Coastal hike or lighthouse viewpoint for the best photos of the trip.',
          evening: 'Sunset at a west-facing spot, then a local-favorite restaurant.',
        },
        {
          title: 'Slow Day & Spa',
          morning: 'Beach-club loungers or a pool morning with nowhere to be.',
          afternoon: 'Massage or spa treatment, then a nap.',
          evening: 'Celebratory dinner with an ocean view.',
        },
      ],
      dayTrips: [
        {
          title: 'Nearby Excursion',
          morning: `Day tour to the top-rated natural attraction near ${place} (waterfall, cenote, reef, or national park).`,
          afternoon: 'Lunch at a roadside or village spot along the way.',
          evening: 'Back for a relaxed dinner.',
        },
      ],
      neighborhoods: [
        { name: 'Beachfront strip', vibe: 'Step out onto the sand—most convenient, usually priciest.' },
        { name: 'Old town / village center', vibe: 'More local character, restaurants, and better value.' },
        { name: 'Quieter end of the coast', vibe: 'Calmer, more space, best for couples and families.' },
      ],
      lodging: {
        value: `Guesthouse or apartment a short walk from the beach in ${place}.`,
        balanced: `Boutique beach hotel in ${place} with a pool and ocean-view rooms.`,
        elevated: `Oceanfront resort or private villa in ${place} with beach service.`,
      },
      activities: [
        { category: 'Outdoors', text: 'Snorkeling or paddleboarding' },
        { category: 'Outdoors', text: 'Sunset catamaran or boat trip' },
        { category: 'Food', text: 'Fresh-catch seafood and local beach-shack classics' },
        { category: 'Neighborhood', text: 'Town market and main street wander' },
        { category: 'Day trip', text: 'Top nearby natural attraction' },
      ],
      gettingAround: `In many beach destinations a rental car, scooter, or local driver is the easiest way to reach quieter beaches—check whether ${place}'s main areas are walkable before booking.`,
      seasonal: {
        winter: 'Check whether this is dry or rainy season locally—tropical climates vary by region.',
        spring: 'Often a sweet spot for weather and prices in many beach regions.',
        summer: 'Peak heat and crowds in many beach towns; book early and watch for storm seasons.',
        fall: 'Shoulder-season deals are common, but check hurricane or monsoon timing.',
      },
      bookingTip: 'Book boat tours and popular dinners a few days ahead, especially on weekends.',
      signatureBite: 'a fresh fruit smoothie by the water',
    }
  }

  if (archetype === 'mountain') {
    return {
      name: place,
      aliases: [],
      arrival: {
        title: 'Arrival & Mountain Town',
        morning: `Arrive and pick up a car (usually essential) for ${place}; stock up on groceries and water.`,
        afternoon: 'Easy walk near your lodging to acclimate, especially at higher elevation.',
        evening: 'Hearty dinner in town and an early night.',
      },
      days: [
        {
          title: 'Signature Hike',
          morning: `Start early on ${place}'s most famous trail to beat crowds and afternoon weather.`,
          afternoon: 'Picnic at the top or a scenic lake, then descend at an easy pace.',
          evening: 'Brewpub or lodge dinner and a soak in a hot tub.',
        },
        {
          title: 'Scenic Drive & Viewpoints',
          morning: 'Scenic drive with stops at the best overlooks and short trails.',
          afternoon: 'Visitor center and a waterfall or lakeside walk.',
          evening: 'Stargazing away from the town lights.',
        },
        {
          title: 'Adventure Day',
          morning: 'Guided activity: rafting, climbing, mountain biking, or skiing in season.',
          afternoon: 'Recovery lunch and some downtime.',
          evening: 'Dinner at the best-reviewed local restaurant.',
        },
        {
          title: 'Slow Mountain Day',
          morning: 'Coffee with a view and a gentle nature walk.',
          afternoon: 'Explore the town’s shops and galleries, or book a spa.',
          evening: 'Fireside drinks and a celebratory dinner.',
        },
      ],
      dayTrips: [
        {
          title: 'Nearby Excursion',
          morning: `Day trip to a neighboring valley, park, or village near ${place}.`,
          afternoon: 'Short hike and lunch at a local spot.',
          evening: 'Drive back before dark.',
        },
      ],
      neighborhoods: [
        { name: 'Town center', vibe: 'Walkable to restaurants and shops; easiest base.' },
        { name: 'Trailhead / park entrance', vibe: 'Best for early starts and quiet nights.' },
        { name: 'Cabins outside town', vibe: 'Most space and privacy—great for groups.' },
      ],
      lodging: {
        value: `Cozy cabin or motel-style lodge near trailheads in ${place}.`,
        balanced: `Mountain lodge in ${place} with a fireplace, hot tub, and views.`,
        elevated: `Luxury mountain resort or private chalet in ${place} with a spa.`,
      },
      activities: [
        { category: 'Outdoors', text: 'Sunrise hike on the signature trail' },
        { category: 'Outdoors', text: 'Scenic drive with overlooks' },
        { category: 'Outdoors', text: 'Guided rafting, climbing, or skiing (seasonal)' },
        { category: 'Food', text: 'Local brewpub and hearty mountain fare' },
        { category: 'Day trip', text: 'Neighboring valley or village' },
      ],
      gettingAround: `A car is usually essential around ${place}. Check road conditions, park reservation systems, and parking at popular trailheads.`,
      seasonal: {
        winter: 'Snow season—great for skiing, but some roads and trails close. Pack traction and layers.',
        spring: 'Snowmelt can keep higher trails closed into early summer; waterfalls are at their best.',
        summer: 'Peak hiking season—start early to avoid afternoon storms and crowds.',
        fall: 'Golden foliage and cooler temps; early snow is possible at elevation.',
      },
      bookingTip: 'Many parks require timed-entry or permit reservations in peak season—check before you go.',
      signatureBite: 'a big breakfast at a local diner before the drive out',
    }
  }

  return {
    name: place,
    aliases: [],
    arrival: {
      title: 'Arrival & First Walk',
      morning: `Arrive and take the airport train or a rideshare into central ${place}; drop bags at your stay.`,
      afternoon: `Orientation walk through ${place}'s historic center and main square or waterfront.`,
      evening: 'Dinner at a well-reviewed spot serving the region’s signature dishes.',
    },
    days: [
      {
        title: 'Top Landmarks',
        morning: `Visit ${place}'s most famous landmark or museum at opening to beat the lines.`,
        afternoon: 'Walk to a second major sight nearby and stop for a long lunch.',
        evening: 'Sunset at the best city viewpoint or rooftop bar.',
      },
      {
        title: 'Markets & Local Food',
        morning: 'Main food market or a guided food tour to learn the local staples.',
        afternoon: 'Explore a creative or historic neighborhood on foot.',
        evening: 'Dinner in the neighborhood locals recommend most.',
      },
      {
        title: 'Culture & Parks',
        morning: 'An art or history museum that tells the city’s story.',
        afternoon: 'The biggest park, river walk, or waterfront for a slower afternoon.',
        evening: 'Live music, theatre, or a classic cocktail bar.',
      },
      {
        title: 'Neighborhood Deep Dive',
        morning: 'Coffee and brunch in a trendy, residential neighborhood.',
        afternoon: 'Independent shops, street art, and design stores.',
        evening: 'Reservation-worthy celebratory dinner.',
      },
    ],
    dayTrips: [
      {
        title: 'Nearby Day Trip',
        morning: `Train or tour to the best-reviewed town, castle, or natural area within ~1–2 hours of ${place}.`,
        afternoon: 'Lunch and a wander, then head back.',
        evening: 'Easy evening near your stay.',
      },
    ],
    neighborhoods: [
      { name: 'Historic center', vibe: 'Walk to the main sights; most convenient for a first visit.' },
      { name: 'Trendy residential district', vibe: 'Best cafés and restaurants with a local feel.' },
      { name: 'Near the main station', vibe: 'Best value and easiest for day trips.' },
    ],
    lodging: {
      value: `Well-reviewed boutique guesthouse near transit in ${place}.`,
      balanced: `Boutique hotel in ${place}'s historic center with a great breakfast.`,
      elevated: `Top-tier luxury hotel in ${place} with a rooftop bar and concierge service.`,
    },
    activities: [
      { category: 'Landmark', text: 'Top museum or landmark at opening time' },
      { category: 'Food', text: 'Guided food tour or main market crawl' },
      { category: 'Neighborhood', text: 'Trendy local neighborhood wander' },
      { category: 'Outdoors', text: 'Main park or waterfront walk' },
      { category: 'Nightlife', text: 'Live music or rooftop bar' },
      { category: 'Day trip', text: 'Nearby town or natural area' },
    ],
    gettingAround: `Check whether ${place} has a transit card or contactless payment, and plan to walk between central neighborhoods. Rideshares fill the gaps late at night.`,
    seasonal: {
      winter: 'Fewer crowds and lower prices; check holiday closures and shorter opening hours.',
      spring: 'Often ideal walking weather—book popular sights ahead around holidays.',
      summer: 'Peak season: book museums and restaurants in advance and plan indoor time during the hottest hours.',
      fall: 'Great shoulder season for food and culture with thinner crowds.',
    },
    bookingTip: 'Book the top landmark and one standout dinner in advance; keep the rest flexible.',
    signatureBite: 'a final coffee and pastry at a local café',
  }
}
