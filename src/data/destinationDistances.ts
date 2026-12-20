import { haversineKm, resolveCity, type ResolvedCity } from './cityIndex'

// Curated great-circle distances (km) for popular corridors, keyed by sorted city keys.
export const KNOWN_DISTANCES_KM: Record<string, number> = {
  // Europe
  'london|paris': 344,
  'amsterdam|paris': 430,
  'amsterdam|london': 358,
  'brussels|paris': 264,
  'brussels|london': 320,
  'barcelona|madrid': 505,
  'lisbon|madrid': 503,
  'barcelona|lisbon': 1005,
  'barcelona|paris': 831,
  'lyon|paris': 392,
  'nice|paris': 686,
  'madrid|seville': 391,
  'lisbon|porto': 274,
  'paris|rome': 1105,
  'london|rome': 1435,
  'florence|rome': 231,
  'amalfi coast|rome': 225,
  'amalfi coast|florence': 444,
  'amalfi coast|naples': 45,
  'naples|rome': 189,
  'florence|venice': 205,
  'milan|rome': 477,
  'milan|venice': 245,
  'bologna|florence': 81,
  'geneva|zurich': 224,
  'milan|zurich': 217,
  'paris|zurich': 489,
  'zermatt|zurich': 166,
  'geneva|zermatt': 137,
  'krakow|warsaw': 252,
  'krakow|prague': 394,
  'krakow|vienna': 330,
  'budapest|vienna': 214,
  'prague|vienna': 251,
  'budapest|prague': 443,
  'berlin|munich': 504,
  'berlin|prague': 280,
  'frankfurt|munich': 304,
  'athens|istanbul': 560,
  'athens|rome': 1052,
  'athens|santorini': 228,
  'dublin|london': 464,
  'edinburgh|london': 534,
  'copenhagen|stockholm': 522,
  'dubrovnik|split': 165,

  // Japan & Asia
  'kyoto|tokyo': 360,
  'osaka|tokyo': 397,
  'kyoto|osaka': 43,
  'seoul|tokyo': 1155,
  'busan|seoul': 325,
  'hong kong|tokyo': 2885,
  'singapore|tokyo': 5312,
  'bangkok|singapore': 1435,
  'bali|singapore': 1670,
  'bali|bangkok': 2975,
  'bali|tokyo': 5570,
  'bangkok|tokyo': 4605,
  'bangkok|phuket': 690,
  'hanoi|ho chi minh city': 1140,
  'beijing|shanghai': 1068,
  'hong kong|macau': 61,
  'hong kong|taipei': 810,
  'bali|sydney': 4620,
  'melbourne|sydney': 714,
  'auckland|sydney': 2158,
  'abu dhabi|dubai': 118,
  'doha|dubai': 379,

  // North America
  'boston|new york': 306,
  'new york|washington dc': 328,
  'new york|philadelphia': 130,
  'philadelphia|washington dc': 199,
  'chicago|new york': 1145,
  'chicago|detroit': 381,
  'chicago|toronto': 705,
  'miami|new york': 1755,
  'los angeles|new york': 3935,
  'new york|san francisco': 4130,
  'los angeles|san francisco': 559,
  'las vegas|los angeles': 368,
  'cancun|mexico city': 1295,
  'cancun|tulum': 118,
  'cancun|miami': 855,

  // Transatlantic & long-haul
  'london|new york': 5570,
  'new york|paris': 5835,
  'new york|rome': 6885,
  'chicago|london': 6350,
  'chicago|paris': 6655,
  'chicago|rome': 7740,
  'chicago|krakow': 7610,
  'london|philadelphia': 5700,
  'philadelphia|rome': 6950,
  'philadelphia|zurich': 6560,
  'bali|philadelphia': 16360,
  'bali|new york': 16340,
  'bali|chicago': 15980,
  'los angeles|tokyo': 8815,
  'san francisco|tokyo': 8275,
  'new york|tokyo': 10850,
  'dubai|london': 5475,
  'dubai|new york': 11020,
  'bali|dubai': 7490,
  'bali|london': 12490,
  'bangkok|london': 9535,
  'london|singapore': 10860,
  'new york|singapore': 15345,
  'los angeles|sydney': 12050,
}

function pairKey(a: string, b: string): string {
  return [a, b].sort().join('|')
}

/** Distance between two already-resolved places, preferring the curated table. */
export function distanceBetweenCities(a: ResolvedCity, b: ResolvedCity): number {
  if (a.key === b.key) return 0
  if (!a.approximate && !b.approximate) {
    const known = KNOWN_DISTANCES_KM[pairKey(a.key, b.key)]
    if (known !== undefined) return known
  }
  return Math.round(haversineKm(a, b))
}

/**
 * Returns an approximate great-circle distance in kilometers between two places.
 * Uses the curated table first, then city coordinates, then state/country locations
 * for towns that aren't in the index. Returns null only when a place can't be located.
 */
export function getApproximateDistanceKm(from: string, to: string): number | null {
  const a = resolveCity(from)
  const b = resolveCity(to)
  if (!a || !b) return null
  return distanceBetweenCities(a, b)
}
