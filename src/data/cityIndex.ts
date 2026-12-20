import { TOP_DESTINATIONS } from './topDestinations'

export type TransportZone =
  | 'europe'
  | 'japan'
  | 'us'
  | 'canada'
  | 'latam'
  | 'asia'
  | 'me'
  | 'africa'
  | 'oceania'

export type HubTier = 'global' | 'regional'

export interface CityRecord {
  key: string
  city: string
  country: string
  lat: number
  lon: number
  zone: TransportZone
  landmass: string
  rank?: number
  hub?: HubTier
  eurostar?: boolean
  neCorridor?: boolean
  gateway?: { key: string; hours: number }
  accessHours?: number
  aliases: string[]
  codes: string[]
}

export interface ResolvedCity extends CityRecord {
  approximate: boolean
  approximateBasis?: string
}

interface CountryInfo {
  name: string
  aliases: string[]
  lat: number
  lon: number
  zone: TransportZone
  landmass: string
}

const COUNTRIES: CountryInfo[] = [
  { name: 'United States', aliases: ['united states', 'usa', 'us', 'u s', 'u s a', 'america', 'united states of america'], lat: 39.83, lon: -98.58, zone: 'us', landmass: 'americas' },
  { name: 'Canada', aliases: ['canada'], lat: 45.42, lon: -75.7, zone: 'canada', landmass: 'americas' },
  { name: 'Mexico', aliases: ['mexico'], lat: 19.43, lon: -99.13, zone: 'latam', landmass: 'americas' },
  { name: 'Brazil', aliases: ['brazil', 'brasil'], lat: -23.55, lon: -46.63, zone: 'latam', landmass: 'americas' },
  { name: 'Argentina', aliases: ['argentina'], lat: -34.6, lon: -58.38, zone: 'latam', landmass: 'americas' },
  { name: 'Chile', aliases: ['chile'], lat: -33.45, lon: -70.67, zone: 'latam', landmass: 'americas' },
  { name: 'Peru', aliases: ['peru'], lat: -12.05, lon: -77.04, zone: 'latam', landmass: 'americas' },
  { name: 'Colombia', aliases: ['colombia'], lat: 4.71, lon: -74.07, zone: 'latam', landmass: 'americas' },
  { name: 'Costa Rica', aliases: ['costa rica'], lat: 9.93, lon: -84.09, zone: 'latam', landmass: 'americas' },
  { name: 'Dominican Republic', aliases: ['dominican republic'], lat: 18.49, lon: -69.93, zone: 'latam', landmass: 'hispaniola' },
  { name: 'Jamaica', aliases: ['jamaica'], lat: 18.02, lon: -76.8, zone: 'latam', landmass: 'jamaica' },
  { name: 'Puerto Rico', aliases: ['puerto rico'], lat: 18.47, lon: -66.11, zone: 'latam', landmass: 'puerto rico' },
  { name: 'Bahamas', aliases: ['bahamas', 'the bahamas'], lat: 25.04, lon: -77.35, zone: 'latam', landmass: 'bahamas' },
  { name: 'Cuba', aliases: ['cuba'], lat: 23.11, lon: -82.37, zone: 'latam', landmass: 'cuba' },
  { name: 'United Kingdom', aliases: ['united kingdom', 'uk', 'u k', 'great britain', 'britain', 'england', 'scotland', 'wales'], lat: 51.51, lon: -0.13, zone: 'europe', landmass: 'great britain' },
  { name: 'Ireland', aliases: ['ireland', 'republic of ireland'], lat: 53.35, lon: -6.26, zone: 'europe', landmass: 'ireland' },
  { name: 'France', aliases: ['france'], lat: 48.86, lon: 2.35, zone: 'europe', landmass: 'eurasia' },
  { name: 'Spain', aliases: ['spain', 'espana'], lat: 40.42, lon: -3.7, zone: 'europe', landmass: 'eurasia' },
  { name: 'Portugal', aliases: ['portugal'], lat: 38.72, lon: -9.14, zone: 'europe', landmass: 'eurasia' },
  { name: 'Italy', aliases: ['italy', 'italia'], lat: 41.9, lon: 12.5, zone: 'europe', landmass: 'eurasia' },
  { name: 'Germany', aliases: ['germany', 'deutschland'], lat: 52.52, lon: 13.41, zone: 'europe', landmass: 'eurasia' },
  { name: 'Netherlands', aliases: ['netherlands', 'the netherlands', 'holland'], lat: 52.37, lon: 4.9, zone: 'europe', landmass: 'eurasia' },
  { name: 'Belgium', aliases: ['belgium'], lat: 50.85, lon: 4.35, zone: 'europe', landmass: 'eurasia' },
  { name: 'Switzerland', aliases: ['switzerland', 'suisse', 'schweiz'], lat: 46.95, lon: 7.45, zone: 'europe', landmass: 'eurasia' },
  { name: 'Austria', aliases: ['austria'], lat: 48.21, lon: 16.37, zone: 'europe', landmass: 'eurasia' },
  { name: 'Czech Republic', aliases: ['czech republic', 'czechia'], lat: 50.08, lon: 14.44, zone: 'europe', landmass: 'eurasia' },
  { name: 'Poland', aliases: ['poland', 'polska'], lat: 52.23, lon: 21.01, zone: 'europe', landmass: 'eurasia' },
  { name: 'Hungary', aliases: ['hungary'], lat: 47.5, lon: 19.04, zone: 'europe', landmass: 'eurasia' },
  { name: 'Croatia', aliases: ['croatia'], lat: 45.81, lon: 15.98, zone: 'europe', landmass: 'eurasia' },
  { name: 'Slovenia', aliases: ['slovenia'], lat: 46.06, lon: 14.51, zone: 'europe', landmass: 'eurasia' },
  { name: 'Greece', aliases: ['greece'], lat: 37.98, lon: 23.73, zone: 'europe', landmass: 'eurasia' },
  { name: 'Turkey', aliases: ['turkey', 'turkiye'], lat: 41.01, lon: 28.98, zone: 'europe', landmass: 'eurasia' },
  { name: 'Denmark', aliases: ['denmark'], lat: 55.68, lon: 12.57, zone: 'europe', landmass: 'eurasia' },
  { name: 'Sweden', aliases: ['sweden'], lat: 59.33, lon: 18.07, zone: 'europe', landmass: 'eurasia' },
  { name: 'Norway', aliases: ['norway'], lat: 59.91, lon: 10.75, zone: 'europe', landmass: 'eurasia' },
  { name: 'Finland', aliases: ['finland'], lat: 60.17, lon: 24.94, zone: 'europe', landmass: 'eurasia' },
  { name: 'Iceland', aliases: ['iceland'], lat: 64.15, lon: -21.94, zone: 'europe', landmass: 'iceland' },
  { name: 'Estonia', aliases: ['estonia'], lat: 59.44, lon: 24.75, zone: 'europe', landmass: 'eurasia' },
  { name: 'Latvia', aliases: ['latvia'], lat: 56.95, lon: 24.11, zone: 'europe', landmass: 'eurasia' },
  { name: 'Lithuania', aliases: ['lithuania'], lat: 54.69, lon: 25.28, zone: 'europe', landmass: 'eurasia' },
  { name: 'Romania', aliases: ['romania'], lat: 44.43, lon: 26.1, zone: 'europe', landmass: 'eurasia' },
  { name: 'Bulgaria', aliases: ['bulgaria'], lat: 42.7, lon: 23.32, zone: 'europe', landmass: 'eurasia' },
  { name: 'Malta', aliases: ['malta'], lat: 35.9, lon: 14.51, zone: 'europe', landmass: 'malta' },
  { name: 'Cyprus', aliases: ['cyprus'], lat: 35.17, lon: 33.36, zone: 'europe', landmass: 'cyprus' },
  { name: 'Morocco', aliases: ['morocco'], lat: 31.63, lon: -7.98, zone: 'africa', landmass: 'africa' },
  { name: 'Egypt', aliases: ['egypt'], lat: 30.04, lon: 31.24, zone: 'africa', landmass: 'africa' },
  { name: 'South Africa', aliases: ['south africa'], lat: -26.2, lon: 28.05, zone: 'africa', landmass: 'africa' },
  { name: 'Kenya', aliases: ['kenya'], lat: -1.29, lon: 36.82, zone: 'africa', landmass: 'africa' },
  { name: 'Tanzania', aliases: ['tanzania'], lat: -6.79, lon: 39.21, zone: 'africa', landmass: 'africa' },
  { name: 'United Arab Emirates', aliases: ['united arab emirates', 'uae', 'u a e', 'emirates'], lat: 25.2, lon: 55.27, zone: 'me', landmass: 'eurasia' },
  { name: 'Qatar', aliases: ['qatar'], lat: 25.29, lon: 51.53, zone: 'me', landmass: 'eurasia' },
  { name: 'Saudi Arabia', aliases: ['saudi arabia', 'ksa'], lat: 24.71, lon: 46.68, zone: 'me', landmass: 'eurasia' },
  { name: 'Israel', aliases: ['israel'], lat: 32.09, lon: 34.78, zone: 'me', landmass: 'eurasia' },
  { name: 'Jordan', aliases: ['jordan'], lat: 31.95, lon: 35.93, zone: 'me', landmass: 'eurasia' },
  { name: 'India', aliases: ['india'], lat: 28.61, lon: 77.21, zone: 'asia', landmass: 'eurasia' },
  { name: 'Sri Lanka', aliases: ['sri lanka'], lat: 6.93, lon: 79.86, zone: 'asia', landmass: 'sri lanka' },
  { name: 'Maldives', aliases: ['maldives'], lat: 4.18, lon: 73.51, zone: 'asia', landmass: 'maldives' },
  { name: 'Nepal', aliases: ['nepal'], lat: 27.72, lon: 85.32, zone: 'asia', landmass: 'eurasia' },
  { name: 'Thailand', aliases: ['thailand'], lat: 13.76, lon: 100.5, zone: 'asia', landmass: 'eurasia' },
  { name: 'Vietnam', aliases: ['vietnam', 'viet nam'], lat: 21.03, lon: 105.85, zone: 'asia', landmass: 'eurasia' },
  { name: 'Cambodia', aliases: ['cambodia'], lat: 11.56, lon: 104.93, zone: 'asia', landmass: 'eurasia' },
  { name: 'Malaysia', aliases: ['malaysia'], lat: 3.14, lon: 101.69, zone: 'asia', landmass: 'eurasia' },
  { name: 'Singapore', aliases: ['singapore'], lat: 1.35, lon: 103.82, zone: 'asia', landmass: 'eurasia' },
  { name: 'Indonesia', aliases: ['indonesia'], lat: -6.21, lon: 106.85, zone: 'asia', landmass: 'java' },
  { name: 'Philippines', aliases: ['philippines'], lat: 14.6, lon: 120.98, zone: 'asia', landmass: 'philippines' },
  { name: 'Japan', aliases: ['japan'], lat: 35.68, lon: 139.65, zone: 'japan', landmass: 'japan' },
  { name: 'South Korea', aliases: ['south korea', 'korea', 'republic of korea'], lat: 37.57, lon: 126.98, zone: 'asia', landmass: 'eurasia' },
  { name: 'China', aliases: ['china', 'prc', 'hong kong sar', 'macao sar'], lat: 39.9, lon: 116.4, zone: 'asia', landmass: 'eurasia' },
  { name: 'Taiwan', aliases: ['taiwan'], lat: 25.03, lon: 121.57, zone: 'asia', landmass: 'taiwan' },
  { name: 'Australia', aliases: ['australia'], lat: -33.87, lon: 151.21, zone: 'oceania', landmass: 'australia' },
  { name: 'New Zealand', aliases: ['new zealand', 'nz', 'aotearoa'], lat: -36.85, lon: 174.76, zone: 'oceania', landmass: 'new zealand' },
  { name: 'Fiji', aliases: ['fiji'], lat: -17.78, lon: 177.44, zone: 'oceania', landmass: 'fiji' },
]

// [abbreviation, name, lat, lon] — representative population center per state.
const US_STATES: Array<[string, string, number, number]> = [
  ['al', 'alabama', 33.52, -86.81],
  ['ak', 'alaska', 61.22, -149.9],
  ['az', 'arizona', 33.45, -112.07],
  ['ar', 'arkansas', 34.75, -92.29],
  ['ca', 'california', 36.78, -119.42],
  ['co', 'colorado', 39.74, -104.99],
  ['ct', 'connecticut', 41.76, -72.68],
  ['de', 'delaware', 39.74, -75.55],
  ['dc', 'district of columbia', 38.91, -77.04],
  ['fl', 'florida', 27.99, -81.76],
  ['ga', 'georgia', 33.75, -84.39],
  ['hi', 'hawaii', 21.31, -157.86],
  ['id', 'idaho', 43.62, -116.2],
  ['il', 'illinois', 41.88, -87.63],
  ['in', 'indiana', 39.77, -86.16],
  ['ia', 'iowa', 41.59, -93.62],
  ['ks', 'kansas', 37.69, -97.34],
  ['ky', 'kentucky', 38.25, -85.76],
  ['la', 'louisiana', 29.95, -90.07],
  ['me', 'maine', 43.66, -70.26],
  ['md', 'maryland', 39.29, -76.61],
  ['ma', 'massachusetts', 42.36, -71.06],
  ['mi', 'michigan', 42.33, -83.05],
  ['mn', 'minnesota', 44.98, -93.27],
  ['ms', 'mississippi', 32.3, -90.18],
  ['mo', 'missouri', 38.63, -90.2],
  ['mt', 'montana', 45.78, -108.5],
  ['ne', 'nebraska', 41.26, -95.93],
  ['nv', 'nevada', 36.17, -115.14],
  ['nh', 'new hampshire', 43.2, -71.54],
  ['nj', 'new jersey', 40.22, -74.76],
  ['nm', 'new mexico', 35.08, -106.65],
  ['ny', 'new york', 40.71, -74.01],
  ['nc', 'north carolina', 35.23, -80.84],
  ['nd', 'north dakota', 46.88, -96.79],
  ['oh', 'ohio', 39.96, -83.0],
  ['ok', 'oklahoma', 35.47, -97.52],
  ['or', 'oregon', 45.52, -122.68],
  ['pa', 'pennsylvania', 39.95, -75.17],
  ['ri', 'rhode island', 41.82, -71.41],
  ['sc', 'south carolina', 32.78, -79.93],
  ['sd', 'south dakota', 43.54, -96.73],
  ['tn', 'tennessee', 36.16, -86.78],
  ['tx', 'texas', 31.0, -97.5],
  ['ut', 'utah', 40.76, -111.89],
  ['vt', 'vermont', 44.48, -73.21],
  ['va', 'virginia', 37.54, -77.44],
  ['wa', 'washington', 47.61, -122.33],
  ['wv', 'west virginia', 38.35, -81.63],
  ['wi', 'wisconsin', 43.04, -87.91],
  ['wy', 'wyoming', 41.14, -104.82],
]

interface CityMeta {
  aliases?: string[]
  codes?: string[]
  hub?: HubTier
  landmass?: string
  eurostar?: boolean
  neCorridor?: boolean
}

// Extra metadata for the top 100, keyed by city key.
const TOP_META: Record<string, CityMeta> = {
  paris: { codes: ['cdg', 'ory'], hub: 'global', eurostar: true },
  madrid: { codes: ['mad'], hub: 'global' },
  tokyo: { aliases: ['shinjuku', 'shibuya'], codes: ['hnd', 'nrt', 'tyo'], hub: 'global' },
  rome: { aliases: ['roma'], codes: ['fco'], hub: 'global' },
  milan: { aliases: ['milano'], codes: ['mxp', 'lin'], hub: 'regional' },
  'new york': { aliases: ['nyc', 'new york city', 'manhattan', 'brooklyn', 'queens', 'newark'], codes: ['jfk', 'lga', 'ewr'], hub: 'global', neCorridor: true },
  amsterdam: { codes: ['ams'], hub: 'global', eurostar: true },
  barcelona: { codes: ['bcn'], hub: 'regional' },
  singapore: { codes: ['sin'], hub: 'global' },
  seoul: { codes: ['icn', 'gmp'], hub: 'global' },
  london: { codes: ['lhr', 'lgw', 'stn', 'ltn', 'lcy'], hub: 'global', eurostar: true },
  dubai: { codes: ['dxb'], hub: 'global' },
  berlin: { codes: ['ber'], hub: 'regional' },
  osaka: { codes: ['kix', 'itm'], hub: 'regional' },
  bangkok: { codes: ['bkk', 'dmk'], hub: 'global' },
  sydney: { codes: ['syd'], hub: 'global' },
  munich: { aliases: ['munchen', 'muenchen'], codes: ['muc'], hub: 'global' },
  lisbon: { aliases: ['lisboa'], codes: ['lis'], hub: 'regional' },
  vienna: { aliases: ['wien'], codes: ['vie'], hub: 'regional' },
  taipei: { codes: ['tpe'], hub: 'global' },
  'hong kong': { codes: ['hkg'], hub: 'global' },
  istanbul: { codes: ['ist', 'saw'], hub: 'global' },
  'los angeles': { aliases: ['la'], codes: ['lax'], hub: 'global' },
  prague: { aliases: ['praha'], codes: ['prg'] },
  dublin: { codes: ['dub'], hub: 'regional' },
  'kuala lumpur': { aliases: ['kl'], codes: ['kul'], hub: 'regional' },
  melbourne: { codes: ['mel'], hub: 'global' },
  frankfurt: { codes: ['fra'], hub: 'global' },
  stockholm: { codes: ['arn'], hub: 'regional' },
  'palma de mallorca': { aliases: ['palma', 'mallorca', 'majorca'], codes: ['pmi'], landmass: 'mallorca' },
  zurich: { aliases: ['zuerich'], codes: ['zrh'], hub: 'regional' },
  florence: { aliases: ['firenze'], codes: ['flr'] },
  athens: { codes: ['ath'], hub: 'regional' },
  orlando: { codes: ['mco'], hub: 'regional' },
  miami: { codes: ['mia'], hub: 'global' },
  'san francisco': { aliases: ['sf', 'bay area'], codes: ['sfo'], hub: 'global' },
  'las vegas': { aliases: ['vegas'], codes: ['las'], hub: 'regional' },
  venice: { aliases: ['venezia'], codes: ['vce'] },
  copenhagen: { aliases: ['kobenhavn'], codes: ['cph'], hub: 'regional' },
  brussels: { aliases: ['bruxelles'], codes: ['bru'], hub: 'regional', eurostar: true },
  budapest: { codes: ['bud'] },
  porto: { aliases: ['oporto'], codes: ['opo'] },
  toronto: { codes: ['yyz'], hub: 'global' },
  krakow: { aliases: ['cracow'], codes: ['krk'] },
  warsaw: { aliases: ['warszawa'], codes: ['waw'], hub: 'regional' },
  edinburgh: { codes: ['edi'] },
  nice: { codes: ['nce'] },
  seville: { aliases: ['sevilla'], codes: ['svq'] },
  valencia: { codes: ['vlc'] },
  chicago: { codes: ['ord', 'mdw'], hub: 'global' },
  'washington dc': { aliases: ['washington', 'dc', 'washington d c'], codes: ['dca', 'iad'], hub: 'global', neCorridor: true },
  boston: { codes: ['bos'], hub: 'regional', neCorridor: true },
  vancouver: { codes: ['yvr'], hub: 'global' },
  montreal: { codes: ['yul'], hub: 'regional' },
  'mexico city': { aliases: ['cdmx', 'ciudad de mexico'], codes: ['mex'], hub: 'global' },
  cancun: { aliases: ['playa del carmen', 'riviera maya'], codes: ['cun'], hub: 'regional' },
  bali: { aliases: ['denpasar', 'ubud', 'canggu', 'seminyak', 'uluwatu', 'nusa dua'], codes: ['dps'], landmass: 'bali' },
  phuket: { codes: ['hkt'] },
  'ho chi minh city': { aliases: ['ho chi minh', 'saigon'], codes: ['sgn'], hub: 'regional' },
  hanoi: { codes: ['han'] },
  shanghai: { codes: ['pvg', 'sha'], hub: 'global' },
  beijing: { aliases: ['peking'], codes: ['pek', 'pkx'], hub: 'global' },
  macau: { aliases: ['macao'], codes: ['mfm'] },
  fukuoka: { codes: ['fuk'] },
  sapporo: { codes: ['cts'] },
  busan: { codes: ['pus'] },
  delhi: { aliases: ['new delhi'], codes: ['del'], hub: 'global' },
  mumbai: { aliases: ['bombay'], codes: ['bom'], hub: 'global' },
  'abu dhabi': { codes: ['auh'], hub: 'global' },
  doha: { codes: ['doh'], hub: 'global' },
  riyadh: { codes: ['ruh'], hub: 'regional' },
  mecca: { aliases: ['makkah'] },
  antalya: { codes: ['ayt'] },
  cairo: { codes: ['cai'], hub: 'regional' },
  marrakech: { aliases: ['marrakesh'], codes: ['rak'] },
  'cape town': { codes: ['cpt'] },
  johannesburg: { aliases: ['joburg'], codes: ['jnb'], hub: 'global' },
  oslo: { codes: ['osl'], hub: 'regional' },
  helsinki: { codes: ['hel'], hub: 'global' },
  reykjavik: { codes: ['kef'], hub: 'regional' },
  geneva: { aliases: ['geneve'], codes: ['gva'] },
  lyon: { codes: ['lys'] },
  naples: { aliases: ['napoli'], codes: ['nap'] },
  bologna: { codes: ['blq'] },
  thessaloniki: { codes: ['skg'] },
  heraklion: { aliases: ['crete'], codes: ['her'], landmass: 'crete' },
  rhodes: { codes: ['rho'], landmass: 'rhodes' },
  dubrovnik: { codes: ['dbv'] },
  split: { codes: ['spu'] },
  tallinn: { codes: ['tll'] },
  vilnius: { codes: ['vno'] },
  'buenos aires': { codes: ['eze'], hub: 'global' },
  'rio de janeiro': { aliases: ['rio'], codes: ['gig'], hub: 'regional' },
  'sao paulo': { codes: ['gru'], hub: 'global' },
  lima: { codes: ['lim'], hub: 'regional' },
  santiago: { codes: ['scl'], hub: 'regional' },
  bogota: { codes: ['bog'], hub: 'regional' },
  'punta cana': { codes: ['puj'] },
  auckland: { codes: ['akl'], hub: 'global' },
}

interface ExtraCity extends CityMeta {
  city: string
  country: string
  lat: number
  lon: number
  gateway?: { key: string; hours: number }
  accessHours?: number
}

// Popular departure cities and destinations outside the top 100.
const EXTRA_CITIES: ExtraCity[] = [
  { city: 'Philadelphia', country: 'United States', lat: 39.9526, lon: -75.1652, aliases: ['philly'], codes: ['phl'], hub: 'regional', neCorridor: true },
  { city: 'Baltimore', country: 'United States', lat: 39.2904, lon: -76.6122, codes: ['bwi'], neCorridor: true },
  { city: 'Atlanta', country: 'United States', lat: 33.749, lon: -84.388, codes: ['atl'], hub: 'global' },
  { city: 'Dallas', country: 'United States', lat: 32.7767, lon: -96.797, aliases: ['dallas fort worth', 'fort worth'], codes: ['dfw'], hub: 'global' },
  { city: 'Houston', country: 'United States', lat: 29.7604, lon: -95.3698, codes: ['iah', 'hou'], hub: 'global' },
  { city: 'Austin', country: 'United States', lat: 30.2672, lon: -97.7431, codes: ['aus'] },
  { city: 'Denver', country: 'United States', lat: 39.7392, lon: -104.9903, codes: ['den'], hub: 'regional' },
  { city: 'Seattle', country: 'United States', lat: 47.6062, lon: -122.3321, codes: ['sea'], hub: 'global' },
  { city: 'Portland', country: 'United States', lat: 45.5152, lon: -122.6784, codes: ['pdx'] },
  { city: 'Phoenix', country: 'United States', lat: 33.4484, lon: -112.074, codes: ['phx'], hub: 'regional' },
  { city: 'San Diego', country: 'United States', lat: 32.7157, lon: -117.1611, codes: ['san'] },
  { city: 'Salt Lake City', country: 'United States', lat: 40.7608, lon: -111.891, codes: ['slc'], hub: 'regional' },
  { city: 'Charlotte', country: 'United States', lat: 35.2271, lon: -80.8431, codes: ['clt'], hub: 'regional' },
  { city: 'Pittsburgh', country: 'United States', lat: 40.4406, lon: -79.9959, codes: ['pit'] },
  { city: 'Nashville', country: 'United States', lat: 36.1627, lon: -86.7816, codes: ['bna'] },
  { city: 'New Orleans', country: 'United States', lat: 29.9511, lon: -90.0715, aliases: ['nola'], codes: ['msy'] },
  { city: 'Detroit', country: 'United States', lat: 42.3314, lon: -83.0458, codes: ['dtw'], hub: 'regional' },
  { city: 'Minneapolis', country: 'United States', lat: 44.9778, lon: -93.265, aliases: ['st paul', 'saint paul'], codes: ['msp'], hub: 'regional' },
  { city: 'St. Louis', country: 'United States', lat: 38.627, lon: -90.1994, aliases: ['st louis', 'saint louis'], codes: ['stl'] },
  { city: 'Honolulu', country: 'United States', lat: 21.3069, lon: -157.8583, aliases: ['oahu', 'hawaii'], codes: ['hnl'], hub: 'regional', landmass: 'oahu' },
  { city: 'Maui', country: 'United States', lat: 20.8893, lon: -156.4729, aliases: ['kahului', 'lahaina'], codes: ['ogg'], landmass: 'maui' },
  { city: 'Anchorage', country: 'United States', lat: 61.2181, lon: -149.9003, codes: ['anc'] },
  { city: 'San Juan', country: 'Puerto Rico', lat: 18.4655, lon: -66.1057, codes: ['sju'], hub: 'regional' },
  { city: 'Calgary', country: 'Canada', lat: 51.0447, lon: -114.0719, codes: ['yyc'], hub: 'regional' },
  { city: 'Banff', country: 'Canada', lat: 51.1784, lon: -115.5708, gateway: { key: 'calgary', hours: 1.75 } },
  { city: 'Quebec City', country: 'Canada', lat: 46.8139, lon: -71.208, aliases: ['quebec'], codes: ['yqb'] },
  { city: 'Ottawa', country: 'Canada', lat: 45.4215, lon: -75.6972, codes: ['yow'] },
  { city: 'Tulum', country: 'Mexico', lat: 20.2114, lon: -87.4654, codes: ['tqo'] },
  { city: 'Cabo San Lucas', country: 'Mexico', lat: 22.8905, lon: -109.9167, aliases: ['los cabos', 'cabo'], codes: ['sjd'] },
  { city: 'Puerto Vallarta', country: 'Mexico', lat: 20.6534, lon: -105.2253, codes: ['pvr'] },
  { city: 'Oaxaca', country: 'Mexico', lat: 17.0732, lon: -96.7266, codes: ['oax'] },
  { city: 'Guadalajara', country: 'Mexico', lat: 20.6597, lon: -103.3496, codes: ['gdl'] },
  { city: 'Cartagena', country: 'Colombia', lat: 10.391, lon: -75.4794, codes: ['ctg'] },
  { city: 'Medellín', country: 'Colombia', lat: 6.2442, lon: -75.5812, codes: ['mde'] },
  { city: 'Cusco', country: 'Peru', lat: -13.5319, lon: -71.9675, aliases: ['cuzco'], codes: ['cuz'] },
  { city: 'Machu Picchu', country: 'Peru', lat: -13.1631, lon: -72.545, gateway: { key: 'cusco', hours: 3.5 }, accessHours: 2 },
  { city: 'San José', country: 'Costa Rica', lat: 9.9281, lon: -84.0907, codes: ['sjo'] },
  { city: 'Havana', country: 'Cuba', lat: 23.1136, lon: -82.3666, aliases: ['la habana'], codes: ['hav'] },
  { city: 'Nassau', country: 'Bahamas', lat: 25.0443, lon: -77.3504, codes: ['nas'] },
  { city: 'Montego Bay', country: 'Jamaica', lat: 18.4762, lon: -77.8939, codes: ['mbj'] },
  { city: 'Zermatt', country: 'Switzerland', lat: 46.0207, lon: 7.7491, aliases: ['matterhorn'], gateway: { key: 'zurich', hours: 3.5 }, accessHours: 1.75 },
  { city: 'St. Moritz', country: 'Switzerland', lat: 46.4908, lon: 9.8355, aliases: ['st moritz', 'saint moritz'], gateway: { key: 'zurich', hours: 3.25 }, accessHours: 1 },
  { city: 'Verbier', country: 'Switzerland', lat: 46.0961, lon: 7.2286, gateway: { key: 'geneva', hours: 2 }, accessHours: 0.75 },
  { city: 'Chamonix', country: 'France', lat: 45.9237, lon: 6.8694, aliases: ['chamonix mont blanc', 'mont blanc'], gateway: { key: 'geneva', hours: 1.25 }, accessHours: 0.5 },
  { city: 'Innsbruck', country: 'Austria', lat: 47.2692, lon: 11.4041, codes: ['inn'] },
  { city: 'St. Anton', country: 'Austria', lat: 47.1296, lon: 10.2681, aliases: ['st anton', 'st anton am arlberg'], gateway: { key: 'innsbruck', hours: 1.25 }, accessHours: 0.5 },
  { city: 'Kitzbühel', country: 'Austria', lat: 47.4492, lon: 12.3925, gateway: { key: 'munich', hours: 1.75 }, accessHours: 0.5 },
  { city: 'Cortina d\'Ampezzo', country: 'Italy', lat: 46.5405, lon: 12.1357, aliases: ['cortina', 'dolomites'], gateway: { key: 'venice', hours: 2.25 }, accessHours: 0.75 },
  { city: 'Aspen', country: 'United States', lat: 39.1911, lon: -106.8175, aliases: ['snowmass'], codes: ['ase'], accessHours: 0.5 },
  { city: 'Vail', country: 'United States', lat: 39.6403, lon: -106.3742, aliases: ['beaver creek'], gateway: { key: 'denver', hours: 2.25 }, accessHours: 0.5 },
  { city: 'Park City', country: 'United States', lat: 40.6461, lon: -111.498, aliases: ['deer valley'], gateway: { key: 'salt lake city', hours: 0.75 } },
  { city: 'Jackson Hole', country: 'United States', lat: 43.4799, lon: -110.7624, aliases: ['jackson'], codes: ['jac'], accessHours: 0.5 },
  { city: 'Lake Tahoe', country: 'United States', lat: 39.0968, lon: -120.0324, aliases: ['tahoe', 'south lake tahoe', 'palisades tahoe'], gateway: { key: 'san francisco', hours: 3.5 }, accessHours: 0.5 },
  { city: 'Whistler', country: 'Canada', lat: 50.1163, lon: -122.9574, aliases: ['whistler blackcomb'], gateway: { key: 'vancouver', hours: 2.25 }, accessHours: 0.5 },
  { city: 'Niseko', country: 'Japan', lat: 42.8048, lon: 140.6874, gateway: { key: 'sapporo', hours: 2.5 }, accessHours: 0.5 },
  { city: 'Interlaken', country: 'Switzerland', lat: 46.6863, lon: 7.8632, aliases: ['jungfrau'], gateway: { key: 'zurich', hours: 2 }, accessHours: 0.5 },
  { city: 'Lucerne', country: 'Switzerland', lat: 47.0502, lon: 8.3093, aliases: ['luzern'], gateway: { key: 'zurich', hours: 1 } },
  { city: 'Amalfi Coast', country: 'Italy', lat: 40.6333, lon: 14.6029, aliases: ['amalfi', 'positano', 'ravello', 'sorrento', 'capri'], gateway: { key: 'naples', hours: 1.5 }, accessHours: 1.25 },
  { city: 'Lake Como', country: 'Italy', lat: 45.9937, lon: 9.2572, aliases: ['como', 'bellagio', 'varenna'], gateway: { key: 'milan', hours: 1 }, accessHours: 0.5 },
  { city: 'Pisa', country: 'Italy', lat: 43.7228, lon: 10.4017, codes: ['psa'] },
  { city: 'Cinque Terre', country: 'Italy', lat: 44.1461, lon: 9.6439, aliases: ['vernazza', 'monterosso', 'riomaggiore'], gateway: { key: 'pisa', hours: 1.5 }, accessHours: 1 },
  { city: 'Salzburg', country: 'Austria', lat: 47.8095, lon: 13.055, codes: ['szg'] },
  { city: 'Manchester', country: 'United Kingdom', lat: 53.4808, lon: -2.2426, codes: ['man'], hub: 'regional' },
  { city: 'Glasgow', country: 'United Kingdom', lat: 55.8642, lon: -4.2518, codes: ['gla'] },
  { city: 'Bristol', country: 'United Kingdom', lat: 51.4545, lon: -2.5879, codes: ['brs'] },
  { city: 'Bruges', country: 'Belgium', lat: 51.2093, lon: 3.2247, aliases: ['brugge'], gateway: { key: 'brussels', hours: 1 } },
  { city: 'Santorini', country: 'Greece', lat: 36.3932, lon: 25.4615, aliases: ['thira', 'oia', 'fira'], codes: ['jtr'], landmass: 'santorini' },
  { city: 'Mykonos', country: 'Greece', lat: 37.4467, lon: 25.3289, codes: ['jmk'], landmass: 'mykonos' },
  { city: 'Valletta', country: 'Malta', lat: 35.8989, lon: 14.5146, aliases: ['malta'], codes: ['mla'] },
  { city: 'Funchal', country: 'Portugal', lat: 32.6669, lon: -16.9241, aliases: ['madeira'], codes: ['fnc'], landmass: 'madeira' },
  { city: 'Tenerife', country: 'Spain', lat: 28.2916, lon: -16.6291, codes: ['tfs', 'tfn'], landmass: 'tenerife' },
  { city: 'Ibiza', country: 'Spain', lat: 38.9067, lon: 1.4206, codes: ['ibz'], landmass: 'ibiza' },
  { city: 'Granada', country: 'Spain', lat: 37.1773, lon: -3.5986, codes: ['grx'] },
  { city: 'Marseille', country: 'France', lat: 43.2965, lon: 5.3698, codes: ['mrs'] },
  { city: 'Bordeaux', country: 'France', lat: 44.8378, lon: -0.5792, codes: ['bod'] },
  { city: 'Hamburg', country: 'Germany', lat: 53.5511, lon: 9.9937, codes: ['ham'] },
  { city: 'Cologne', country: 'Germany', lat: 50.9375, lon: 6.9603, aliases: ['koln'], codes: ['cgn'] },
  { city: 'Gdańsk', country: 'Poland', lat: 54.352, lon: 18.6466, codes: ['gdn'] },
  { city: 'Wrocław', country: 'Poland', lat: 51.1079, lon: 17.0385, codes: ['wro'] },
  { city: 'Riga', country: 'Latvia', lat: 56.9496, lon: 24.1052, codes: ['rix'] },
  { city: 'Ljubljana', country: 'Slovenia', lat: 46.0569, lon: 14.5058, codes: ['lju'] },
  { city: 'Bucharest', country: 'Romania', lat: 44.4268, lon: 26.1025, codes: ['otp'] },
  { city: 'Sofia', country: 'Bulgaria', lat: 42.6977, lon: 23.3219, codes: ['sof'] },
  { city: 'Bergen', country: 'Norway', lat: 60.3913, lon: 5.3221, codes: ['bgo'] },
  { city: 'Tel Aviv', country: 'Israel', lat: 32.0853, lon: 34.7818, codes: ['tlv'], hub: 'regional' },
  { city: 'Nairobi', country: 'Kenya', lat: -1.2921, lon: 36.8219, codes: ['nbo'], hub: 'regional' },
  { city: 'Zanzibar', country: 'Tanzania', lat: -6.1659, lon: 39.2026, codes: ['znz'], landmass: 'zanzibar' },
  { city: 'Chiang Mai', country: 'Thailand', lat: 18.7883, lon: 98.9853, codes: ['cnx'] },
  { city: 'Krabi', country: 'Thailand', lat: 8.0863, lon: 98.9063, codes: ['kbv'] },
  { city: 'Siem Reap', country: 'Cambodia', lat: 13.3671, lon: 103.8448, aliases: ['angkor wat', 'angkor'], codes: ['rep', 'sai'] },
  { city: 'Manila', country: 'Philippines', lat: 14.5995, lon: 120.9842, codes: ['mnl'], hub: 'regional' },
  { city: 'Jaipur', country: 'India', lat: 26.9124, lon: 75.7873, codes: ['jai'] },
  { city: 'Goa', country: 'India', lat: 15.2993, lon: 74.124, codes: ['goi'] },
  { city: 'Kathmandu', country: 'Nepal', lat: 27.7172, lon: 85.324, codes: ['ktm'] },
  { city: 'Malé', country: 'Maldives', lat: 4.1755, lon: 73.5093, aliases: ['maldives'], codes: ['mle'] },
  { city: 'Colombo', country: 'Sri Lanka', lat: 6.9271, lon: 79.8612, codes: ['cmb'] },
  { city: 'Jakarta', country: 'Indonesia', lat: -6.2088, lon: 106.8456, codes: ['cgk'], hub: 'regional' },
  { city: 'Queenstown', country: 'New Zealand', lat: -45.0312, lon: 168.6626, codes: ['zqn'], landmass: 'nz south island' },
  { city: 'Brisbane', country: 'Australia', lat: -27.4698, lon: 153.0251, codes: ['bne'], hub: 'regional' },
  { city: 'Perth', country: 'Australia', lat: -31.9505, lon: 115.8605, codes: ['per'], hub: 'regional' },
  { city: 'Cairns', country: 'Australia', lat: -16.9186, lon: 145.7781, codes: ['cns'] },
  { city: 'Nadi', country: 'Fiji', lat: -17.7765, lon: 177.4356, aliases: ['fiji'], codes: ['nan'] },
]

export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[^a-z0-9,]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function cityKey(city: string): string {
  return normalizeText(city).replace(/,/g, ' ').replace(/\s+/g, ' ').trim()
}

const countryByName = new Map<string, CountryInfo>()
const countryByAlias = new Map<string, CountryInfo>()
for (const country of COUNTRIES) {
  countryByName.set(country.name, country)
  for (const alias of country.aliases) countryByAlias.set(alias, country)
}

const stateByAlias = new Map<string, { name: string; lat: number; lon: number }>()
for (const [abbr, name, lat, lon] of US_STATES) {
  const state = { name: name.replace(/\b\w/g, (c) => c.toUpperCase()), lat, lon }
  stateByAlias.set(abbr, state)
  stateByAlias.set(name, state)
}

function buildRecord(
  city: string,
  country: string,
  lat: number,
  lon: number,
  meta: CityMeta & { rank?: number; gateway?: ExtraCity['gateway']; accessHours?: number },
): CityRecord {
  const info = countryByName.get(country)
  return {
    key: cityKey(city),
    city,
    country,
    lat,
    lon,
    zone: info?.zone ?? 'europe',
    landmass: meta.landmass ?? info?.landmass ?? 'unknown',
    rank: meta.rank,
    hub: meta.hub,
    eurostar: meta.eurostar,
    neCorridor: meta.neCorridor,
    gateway: meta.gateway,
    accessHours: meta.accessHours,
    aliases: meta.aliases ?? [],
    codes: meta.codes ?? [],
  }
}

export const CITY_RECORDS: CityRecord[] = [
  ...TOP_DESTINATIONS.map((d) =>
    buildRecord(d.city, d.country, d.lat, d.lon, { ...TOP_META[cityKey(d.city)], rank: d.rank }),
  ),
  ...EXTRA_CITIES.map((c) => buildRecord(c.city, c.country, c.lat, c.lon, c)),
]

const recordByKey = new Map<string, CityRecord>()
const exactIndex = new Map<string, CityRecord>()
const phraseIndex: Array<{ phrase: string; record: CityRecord }> = []

for (const record of CITY_RECORDS) {
  recordByKey.set(record.key, record)
  const names = [record.key, ...record.aliases.map(cityKey)]
  for (const name of names) {
    if (!exactIndex.has(name)) exactIndex.set(name, record)
    if (name.length >= 3) phraseIndex.push({ phrase: name, record })
  }
  for (const code of record.codes) {
    if (!exactIndex.has(code)) exactIndex.set(code, record)
  }
}
phraseIndex.sort((a, b) => b.phrase.length - a.phrase.length)

export function getCityByKey(key: string): CityRecord | undefined {
  return recordByKey.get(key)
}

interface PlaceQualifier {
  country: CountryInfo
  state?: { name: string; lat: number; lon: number }
}

function qualifierFrom(text: string): PlaceQualifier | null {
  if (!text) return null
  const state = stateByAlias.get(text)
  if (state) return { country: countryByName.get('United States')!, state }
  const country = countryByAlias.get(text)
  if (country) return { country }
  return null
}

export function haversineKm(
  a: { lat: number; lon: number },
  b: { lat: number; lon: number },
): number {
  const R = 6371
  const dLat = ((b.lat - a.lat) * Math.PI) / 180
  const dLon = ((b.lon - a.lon) * Math.PI) / 180
  const lat1 = (a.lat * Math.PI) / 180
  const lat2 = (b.lat * Math.PI) / 180
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}

function titleCase(value: string): string {
  return value.replace(/\b\w/g, (c) => c.toUpperCase())
}

/**
 * Resolves free text like "Zermatt", "Paris, France", "PHL", or "Boise, ID" to a city.
 * Matching is whole-word only, so "Lyon, France" never matches "fra" (Frankfurt).
 * Unknown towns fall back to an approximate location for their state or country.
 */
export function resolveCity(input: string): ResolvedCity | null {
  const clean = normalizeText(input)
  if (!clean) return null

  const parts = clean
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
  const cityPart = parts[0] ?? ''
  const qualifierText = parts.slice(1).join(' ').trim()
  const qualifier = qualifierFrom(qualifierText)
  const compatible = (record: CityRecord) => {
    if (!qualifier) return true
    if (qualifier.country.name !== record.country) return false
    return !qualifier.state || haversineKm(record, qualifier.state) < 900
  }

  const exact = exactIndex.get(cityPart) ?? exactIndex.get(parts.join(' '))
  if (exact && compatible(exact)) return { ...exact, approximate: false }

  const padded = ` ${cityPart} `
  for (const { phrase, record } of phraseIndex) {
    if (padded.includes(` ${phrase} `) && compatible(record)) {
      return { ...record, approximate: false }
    }
  }

  const place = qualifier ?? qualifierFrom(cityPart)
  if (place) {
    const point = place.state ?? place.country
    const basis = place.state ? `${place.state.name}, USA` : place.country.name
    const isWholeRegion = !qualifier
    return {
      key: `approx:${basis}`,
      city: isWholeRegion ? basis : titleCase(cityPart),
      country: place.country.name,
      lat: point.lat,
      lon: point.lon,
      zone: place.country.zone,
      landmass: place.state?.name === 'Hawaii' ? 'oahu' : place.country.landmass,
      aliases: [],
      codes: [],
      approximate: true,
      approximateBasis: basis,
    }
  }

  return null
}

export interface CitySuggestion {
  key: string
  label: string
  city: string
  country: string
  rank?: number
}

function toSuggestion(record: CityRecord): CitySuggestion {
  return {
    key: record.key,
    label: `${record.city}, ${record.country}`,
    city: record.city,
    country: record.country,
    rank: record.rank,
  }
}

const POPULAR_SUGGESTIONS = CITY_RECORDS.filter((r) => r.rank !== undefined)
  .slice(0, 8)
  .map(toSuggestion)

/** Ranked suggestions for autocomplete: top destinations first, then other known cities. */
export function searchCities(query: string, limit = 8): CitySuggestion[] {
  const q = cityKey(query)
  if (!q) return POPULAR_SUGGESTIONS.slice(0, limit)

  const scored: Array<{ record: CityRecord; score: number }> = []
  for (const record of CITY_RECORDS) {
    const country = cityKey(record.country)
    const label = `${record.key} ${country}`
    const aliases = record.aliases.map(cityKey)
    let score: number | null = null

    if (record.key === q) score = 0
    else if (record.key.startsWith(q)) score = 1
    else if (record.codes.includes(q) || aliases.includes(q)) score = 1
    else if (record.key.split(' ').some((word) => word.startsWith(q))) score = 2
    else if (aliases.some((alias) => alias.startsWith(q))) score = 2.5
    else if (label.startsWith(q)) score = 3
    else if (country.startsWith(q)) score = 4

    if (score !== null) scored.push({ record, score })
  }

  return scored
    .sort((a, b) => a.score - b.score || (a.record.rank ?? 1000) - (b.record.rank ?? 1000))
    .slice(0, limit)
    .map(({ record }) => toSuggestion(record))
}
