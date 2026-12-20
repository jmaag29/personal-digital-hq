import { resolveCity } from '../data/cityIndex'
import type {
  Activity,
  Archetype,
  DayTemplate,
  DestinationProfile,
  Neighborhood,
  Season,
} from './destinations'

export type ClimateType =
  | 'ski'
  | 'mountain'
  | 'tropical'
  | 'desert'
  | 'mediterranean'
  | 'europe'
  | 'temperate'

type Slot = 'morning' | 'afternoon' | 'evening'

export interface SeasonalContext {
  destination: string
  climate: ClimateType
  localSeason: Season
  badge: string
  summary: string
  tip: string
  lodgingAdjustment: string
  packingNote: string
  /** Seasonal highlights, always listed first. */
  activities: Activity[]
  /** Replaces the base plan entirely (e.g. ski season) so off-season ideas can't leak in. */
  exclusive?: {
    arrival: DayTemplate
    days: DayTemplate[]
    /** Additional distinct days used when the stay is longer than `days`. */
    extraDays?: DayTemplate[]
    signatureBite?: string
    neighborhoods?: Neighborhood[]
    gettingAround?: string
    bookingTip?: string
  }
  /** Off-season content to strip from guide days and activities. */
  avoid?: RegExp
  featuredDays?: DayTemplate[]
  fallbackDayTrip?: DayTemplate
  swaps?: Record<Slot, string[]>
}

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

/** Inclusive month range (0 = January) that wraps past December. */
function months(from: number, to: number): number[] {
  const out: number[] = []
  for (let m = from; ; m = (m + 1) % 12) {
    out.push(m)
    if (m === to) break
  }
  return out
}

function localSeason(month: number, southern: boolean): Season {
  const m = southern ? (month + 6) % 12 : month
  if (m === 11 || m <= 1) return 'winter'
  if (m <= 4) return 'spring'
  if (m <= 7) return 'summer'
  return 'fall'
}

// ---------------------------------------------------------------------------
// Climate data
// ---------------------------------------------------------------------------

const SKI_KEYS = new Set([
  'zermatt',
  'st moritz',
  'verbier',
  'chamonix',
  'interlaken',
  'innsbruck',
  'st anton',
  'kitzbuhel',
  'cortina d ampezzo',
  'aspen',
  'vail',
  'park city',
  'jackson hole',
  'lake tahoe',
  'whistler',
  'banff',
  'niseko',
  'queenstown',
])
const SKI_WORDS = /\b(ski|skiing|snowboard\w*|alps|alpine|dolomites)\b/i

type WetKind = 'monsoon' | 'rainy' | 'hurricane' | 'wetter'
interface WetSeason {
  months: number[]
  kind: WetKind
  hot?: number[]
}

const WET_BY_KEY: Record<string, WetSeason> = {
  bali: { months: months(10, 2), kind: 'rainy' },
  hanoi: { months: months(4, 8), kind: 'monsoon' },
  'da nang': { months: months(8, 11), kind: 'monsoon' },
  'hoi an': { months: months(8, 11), kind: 'monsoon' },
  singapore: { months: months(10, 0), kind: 'monsoon' },
  'kuala lumpur': { months: [3, 9, 10], kind: 'monsoon' },
  'hong kong': { months: months(4, 8), kind: 'monsoon' },
  macau: { months: months(4, 8), kind: 'monsoon' },
  taipei: { months: months(4, 8), kind: 'monsoon' },
  honolulu: { months: months(10, 2), kind: 'wetter' },
  maui: { months: months(10, 2), kind: 'wetter' },
  cancun: { months: months(5, 9), kind: 'hurricane' },
  tulum: { months: months(5, 9), kind: 'hurricane' },
  'playa del carmen': { months: months(5, 9), kind: 'hurricane' },
  miami: { months: months(5, 9), kind: 'hurricane' },
  'puerto vallarta': { months: months(6, 9), kind: 'rainy' },
  'cabo san lucas': { months: [7, 8, 9], kind: 'hurricane' },
  'mexico city': { months: months(5, 8), kind: 'rainy' },
  oaxaca: { months: months(5, 8), kind: 'rainy' },
  cartagena: { months: months(8, 10), kind: 'rainy' },
  medellin: { months: [3, 4, 9, 10], kind: 'rainy' },
  'rio de janeiro': { months: months(11, 2), kind: 'rainy' },
  cusco: { months: months(10, 2), kind: 'rainy' },
  'machu picchu': { months: months(10, 2), kind: 'rainy' },
  cairns: { months: months(11, 2), kind: 'rainy' },
  nadi: { months: months(11, 3), kind: 'rainy' },
  nairobi: { months: [2, 3, 4, 10], kind: 'rainy' },
  zanzibar: { months: months(2, 4), kind: 'rainy' },
}

const WET_BY_COUNTRY: Record<string, WetSeason> = {
  Indonesia: { months: months(10, 2), kind: 'rainy' },
  Thailand: { months: months(4, 9), kind: 'monsoon', hot: [2, 3] },
  Cambodia: { months: months(4, 9), kind: 'monsoon', hot: [2, 3] },
  Vietnam: { months: months(4, 9), kind: 'monsoon', hot: [2, 3] },
  Philippines: { months: months(5, 9), kind: 'monsoon', hot: [3, 4] },
  India: { months: months(5, 8), kind: 'monsoon', hot: [3, 4] },
  'Sri Lanka': { months: months(4, 8), kind: 'monsoon' },
  Maldives: { months: months(4, 9), kind: 'monsoon' },
  Nepal: { months: months(5, 8), kind: 'monsoon' },
  Malaysia: { months: months(9, 11), kind: 'monsoon' },
  Mexico: { months: months(5, 9), kind: 'rainy' },
  'Dominican Republic': { months: months(5, 9), kind: 'hurricane' },
  Jamaica: { months: months(5, 9), kind: 'hurricane' },
  Bahamas: { months: months(5, 9), kind: 'hurricane' },
  Cuba: { months: months(5, 9), kind: 'hurricane' },
  'Puerto Rico': { months: months(5, 9), kind: 'hurricane' },
  'Costa Rica': { months: months(4, 10), kind: 'rainy' },
  Colombia: { months: [3, 4, 9, 10], kind: 'rainy' },
  Brazil: { months: months(11, 2), kind: 'rainy' },
  Kenya: { months: [2, 3, 4, 10], kind: 'rainy' },
  Tanzania: { months: months(2, 4), kind: 'rainy' },
  Fiji: { months: months(11, 3), kind: 'rainy' },
}

const BEACH_KEYS = new Set([
  'bali',
  'phuket',
  'krabi',
  'pattaya',
  'cancun',
  'tulum',
  'playa del carmen',
  'punta cana',
  'nassau',
  'montego bay',
  'san juan',
  'male',
  'goa',
  'zanzibar',
  'honolulu',
  'maui',
  'cabo san lucas',
  'puerto vallarta',
  'nadi',
  'cairns',
  'da nang',
  'rio de janeiro',
  'miami',
  'cartagena',
])

const GULF_COUNTRIES = new Set(['United Arab Emirates', 'Qatar', 'Saudi Arabia', 'Oman', 'Kuwait', 'Bahrain'])
const DESERT_COUNTRIES = new Set([...GULF_COUNTRIES, 'Egypt', 'Jordan', 'Morocco'])
const DESERT_KEYS = new Set(['las vegas', 'phoenix', 'scottsdale', 'palm springs'])

const MED_COUNTRIES = new Set([
  'Italy',
  'Spain',
  'Portugal',
  'Greece',
  'Croatia',
  'Malta',
  'Cyprus',
  'Monaco',
  'Turkey',
  'Israel',
])
const MED_KEYS = new Set(['nice', 'marseille', 'monaco'])
const COASTAL_RESORT_KEYS = new Set([
  'amalfi coast',
  'santorini',
  'mykonos',
  'cinque terre',
  'ibiza',
  'dubrovnik',
  'split',
])

interface Classification {
  climate: ClimateType
  southern: boolean
  lat: number
  key: string
  country: string
  zone?: string
  wet?: WetSeason
  beach: boolean
}

function classify(input: string, archetype?: Archetype): Classification {
  const resolved = resolveCity(input)
  const key = resolved?.key ?? ''
  const country = resolved?.country ?? ''
  const lat = resolved?.lat ?? 40
  const southern = lat < 0
  const base = { southern, lat, key, country, zone: resolved?.zone }
  const beach = BEACH_KEYS.has(key) || archetype === 'beach'

  if (SKI_KEYS.has(key) || SKI_WORDS.test(input)) return { ...base, climate: 'ski', beach: false }

  const wet = WET_BY_KEY[key] ?? WET_BY_COUNTRY[country]
  if (wet) return { ...base, climate: 'tropical', wet, beach }

  if (DESERT_KEYS.has(key) || DESERT_COUNTRIES.has(country)) {
    return { ...base, climate: 'desert', beach }
  }

  // Mountain keywords (e.g. "Switzerland") shouldn't turn real cities into mountain trips.
  if (archetype === 'mountain' && (!resolved || resolved.approximate)) {
    return { ...base, climate: 'mountain', beach: false }
  }

  if (MED_KEYS.has(key) || MED_COUNTRIES.has(country)) {
    return { ...base, climate: 'mediterranean', beach: beach || COASTAL_RESORT_KEYS.has(key) }
  }
  if (resolved?.zone === 'europe') return { ...base, climate: 'europe', beach }
  return { ...base, climate: 'temperate', beach }
}

// ---------------------------------------------------------------------------
// Shared content
// ---------------------------------------------------------------------------

const SNOW_SPORTS = /\bski|snowboard|snowshoe|sledding|toboggan|après/i
const HEAVY_WATER =
  /snorkel|scuba|\bdiv(e|es|ing)\b|surf|kayak|paddle|boat|catamaran|\bsail|cruise|ferry|island[- ]hop|\bswim|get in the water|on the water|water ?sport|jet ?ski|raft|\btrek|\bhik(e|ing)|waterfall|manta/i
const COLD_CITY =
  /picnic|beach|\bswim|sunbath|boat|cruise|kayak|paddle|rooftop|beer garden|\bbik(e|es|ing)\b|cycling|\bhik(e|ing)\b|\bparks?\b|river walk|outdoor pool|riverside bars/i
const WARM_CITY = /christmas market|holiday market|mulled|ice[- ]skat|\bski|snowboard|snowshoe/i
const EXTREME_HEAT = /\bhik(e|ing)\b|\btrek|\bbik(e|es|ing)\b|cycling|walking tour|picnic|\bparks?\b/i

function isMarketSeason(date: Date): boolean {
  return (date.getMonth() === 10 && date.getDate() >= 20) || date.getMonth() === 11
}

// ---------------------------------------------------------------------------
// Climate builders
// ---------------------------------------------------------------------------

interface BuildArgs {
  place: string
  month: number
  monthName: string
  date: Date
  c: Classification
  season: Season
}

function skiContext({ place, month, monthName, c, season }: BuildArgs): SeasonalContext {
  const m = c.southern ? (month + 6) % 12 : month
  const skiMonths = [11, 0, 1, 2]
  const springSki = m === 3
  const alpineSummer = m >= 5 && m <= 8
  const base = { destination: place, climate: 'ski' as const, localSeason: season }

  if (skiMonths.includes(m) || springSki) {
    const neighborhoods: Neighborhood[] = [
      { name: 'Village center', vibe: 'Walk to restaurants, après-ski bars, and ski shops.' },
      { name: 'Near the main lift or gondola', vibe: 'Shortest walk in ski boots—best for early first runs.' },
      { name: 'Quiet chalet area', vibe: 'Calmer nights and more space for families and groups.' },
    ]
    return {
      ...base,
      badge: springSki ? 'Spring skiing' : 'Ski season',
      summary: springSki
        ? `${monthName} is late ski season in ${place}: long sunny days, softer spring snow, and the best conditions on higher runs. Ski in the morning while the snow is firm.`
        : `${monthName} is the heart of ski season in ${place}: cold, snowy, and built around skiing and snowboarding, with winter hiking trails and cozy après-ski evenings.`,
      tip: springSki
        ? 'Check which lifts are still running—lower slopes can close in April while high-altitude and glacier runs stay open.'
        : 'Buy multi-day lift passes online ahead of time, book ski school early over holidays, and check avalanche and lift reports each morning.',
      lodgingAdjustment:
        'Choose a ski-in/ski-out lodge or a stay near the main gondola, with a boot room, sauna, and fireplace lounge.',
      packingNote:
        'Insulated ski jacket and pants, thermal base layers, ski gloves, goggles, helmet (or rent one), warm hat, and waterproof winter boots with good grip for icy village streets.',
      activities: [
        { category: 'Ski', text: 'Skiing on groomed runs with lunch at a slopeside mountain hut' },
        { category: 'Ski', text: 'Snowboarding lesson or a terrain-park session' },
        { category: 'Winter', text: 'Winter hiking or snowshoeing on prepared trails' },
        { category: 'Evening', text: 'Après-ski drinks at the bottom of the slopes' },
        { category: 'Scenic', text: 'Gondola or cog railway to a panoramic summit viewpoint' },
        { category: 'Indoor', text: 'Thermal spa, alpine museum, and a fondue or raclette dinner' },
      ],
      exclusive: {
        arrival: {
          title: 'Arrival & Ski Setup',
          morning: `Travel to ${place} and drop your bags at the lodge.`,
          afternoon: 'Pick up ski or snowboard rentals and lift passes, then take an easy walk through the snowy village.',
          evening: 'Fondue or raclette dinner and an early night before the first ski day.',
        },
        days: [
          {
            title: 'Full Ski Day',
            morning: 'First lifts up for freshly groomed runs—ski or snowboard at your level, with a lesson if you are new.',
            afternoon: 'Lunch at a slopeside mountain hut, then a few more runs before the lifts close.',
            evening: 'Après-ski at a lively bar at the bottom of the slopes, then dinner in the village.',
          },
          {
            title: 'Winter Hike & Summit Views',
            morning: 'Prepared winter hiking trail or guided snowshoe walk through snowy forest and hamlets.',
            afternoon: 'Gondola or cog railway to the highest viewpoint for panoramic views of the peaks.',
            evening: 'Cozy dinner by the fire in a traditional chalet restaurant.',
          },
          {
            title: 'Snowboard & Lessons',
            morning: 'Half-day group or private ski or snowboard lesson to sharpen your technique.',
            afternoon: 'Practice on wide, easy runs or try the terrain park.',
            evening: 'Thermal spa or sauna for tired legs, then a raclette dinner.',
          },
          {
            title: 'Explore the Ski Area',
            morning: 'Ski a different sector of the mountain or a long signature run with a local guide.',
            afternoon: 'Long sunny lunch on a mountain terrace, then an easy cruise back down to the village.',
            evening: 'Après-ski drinks and live music.',
          },
          {
            title: 'Rest & Indoor Day',
            morning: 'Slow breakfast, then the local alpine or mountaineering museum.',
            afternoon: 'Spa, indoor pool, or hotel wellness center to recover.',
            evening: 'Chocolate shop or wine bar, then a long multi-course alpine dinner.',
          },
          {
            title: 'Sledding & Village Day',
            morning: 'Toboggan run or a scenic winter walk along groomed paths.',
            afternoon: 'Browse village shops and bakeries, and warm up with hot chocolate.',
            evening: 'Relaxed dinner and an early night before your last ski day.',
          },
        ],
        extraDays: [
          {
            title: 'Glacier Views & Mountain Lunch',
            morning: 'Ride up to a high-altitude glacier viewpoint or ice palace for sweeping winter panoramas.',
            afternoon: 'Long sunlit lunch at a panoramic mountain restaurant, then a gentle afternoon descent.',
            evening: 'Quiet wine bar and an early dinner in the village.',
          },
          {
            title: 'Off-Piste & Guided Touring',
            morning: 'Hire a certified mountain guide for a half-day off-piste or ski-touring introduction.',
            afternoon: 'Warm up with a sauna, steam room, or outdoor heated pool at a local spa.',
            evening: 'Après-ski drinks and a hearty regional dinner.',
          },
          {
            title: 'Ice Skating & Village Culture',
            morning: 'Morning session at the outdoor ice rink or a guided winter photography walk.',
            afternoon: 'Browse local artisan shops, cheese cellars, and mountain galleries.',
            evening: 'Traditional alpine tasting menu at a reservation-worthy spot.',
          },
          {
            title: 'Morning Laps & Afternoon Spa',
            morning: 'Catch first lifts for crisp corduroy laps on your favorite runs of the trip.',
            afternoon: 'Wrap up early for a massage or thermal bath soak while watching the snow.',
            evening: 'Farewell fondue or raclette dinner with live music.',
          },
        ],
        signatureBite: 'a hot chocolate with a view of the peaks',
        neighborhoods,
        gettingAround:
          'Most ski towns are walkable, with free ski buses and shuttles between lifts. Skip driving mountain roads in snow—use trains or transfers, and carry your skis on the lift shuttles.',
        bookingTip:
          'Reserve lift passes, ski or snowboard rentals, and ski school ahead—especially over the holidays and February half-term—plus any popular mountain-hut lunch.',
      },
    }
  }

  if (alpineSummer) {
    return {
      ...base,
      badge: 'Alpine summer',
      summary: `${monthName} is summer in ${place}: snow-free trails, open cable cars, wildflower meadows, and mild days. Afternoon thunderstorms are common, so start hikes early.`,
      tip: 'Most lifts and high trails are open—buy a regional lift or hiking pass and start early to beat afternoon storms.',
      lodgingAdjustment: 'Look for a chalet or hotel with a mountain-view balcony close to the trailheads and lifts.',
      packingNote: 'Broken-in hiking shoes, breathable layers, a warm fleece for high altitude, sunscreen, sunglasses, and a light rain shell.',
      activities: [
        { category: 'Outdoors', text: 'Cable car up for a high-alpine hike past glaciers and mountain lakes' },
        { category: 'Outdoors', text: 'Mountain biking or a guided via ferrata for the adventurous' },
        { category: 'Scenic', text: 'Panoramic train or gondola ride with a summit lunch' },
        { category: 'Food', text: 'Alpine cheese, mountain-hut lunches, and sunset terrace drinks' },
      ],
      exclusive: {
        arrival: {
          title: 'Arrival & Village Walk',
          morning: `Travel to ${place} and drop your bags at your hotel or chalet.`,
          afternoon: 'Easy walk through the village and along the river to get your bearings.',
          evening: 'Dinner on a terrace with a view of the peaks.',
        },
        days: [
          {
            title: 'Signature Alpine Hike',
            morning: 'Early cable car up for the area’s most famous hike, past glaciers and mountain lakes.',
            afternoon: 'Long lunch at a mountain hut, then hike or ride the lift back down before afternoon storms.',
            evening: 'Sunset drinks on a terrace facing the peaks.',
          },
          {
            title: 'Summit Views',
            morning: 'Panoramic train or gondola to the highest viewpoint while skies are clearest.',
            afternoon: 'Gentle high-alpine walk and a picnic by an alpine lake.',
            evening: 'Alpine cheese and wine dinner in the village.',
          },
          {
            title: 'Adventure Day',
            morning: 'Mountain biking on marked trails or a guided via ferrata.',
            afternoon: 'Gorge walk or swim at a lake in the valley.',
            evening: 'Relaxed dinner and an early night.',
          },
          {
            title: 'Valley & Villages',
            morning: 'Walk or take the train between neighboring villages.',
            afternoon: 'Local museum, bakery stops, and a spa afternoon.',
            evening: 'Traditional restaurant dinner.',
          },
        ],
        signatureBite: 'a coffee on a terrace with a view of the peaks',
        neighborhoods: [
          { name: 'Village center', vibe: 'Walk to restaurants, shops, and the train station.' },
          { name: 'Near the main lift or gondola', vibe: 'Quickest start for early hikes.' },
          { name: 'Quiet chalet area', vibe: 'Calmer nights and more space for families and groups.' },
        ],
        gettingAround:
          'Use trains, lifts, and local buses—regional hiking and lift passes often cover them. Some alpine villages are car-free.',
      },
    }
  }

  return {
    ...base,
    badge: 'Between seasons',
    summary: `${monthName} falls between ski and hiking season in ${place}: many lifts, mountain huts, and some hotels close for maintenance, and weather swings between snow and rain. It's quiet and good value—plan valley-level and indoor activities.`,
    tip: 'Check lift and hotel opening dates before booking—many close from mid-April to June and from October to early December.',
    lodgingAdjustment: 'Pick a central hotel that stays open year-round, ideally with a spa or indoor pool.',
    packingNote: 'Warm layers, a waterproof jacket, and sturdy waterproof shoes—snow is still possible at altitude.',
    activities: [
      { category: 'Scenic', text: 'Scenic mountain railway or whichever gondola is running' },
      { category: 'Outdoors', text: 'Low-elevation valley walks between villages' },
      { category: 'Indoor', text: 'Spa afternoon and the local alpine museum' },
      { category: 'Food', text: 'Hearty alpine comfort food in a cozy village restaurant' },
    ],
    exclusive: {
      arrival: {
        title: 'Arrival & Village Walk',
        morning: `Travel to ${place} and check in.`,
        afternoon: 'Easy walk through the quiet village and along the valley floor.',
        evening: 'Hearty dinner at one of the restaurants that stays open in the off-season.',
      },
      days: [
        {
          title: 'Scenic Rail & Views',
          morning: 'Scenic mountain railway or an open gondola to a viewpoint.',
          afternoon: 'Valley walk between villages on low-elevation paths.',
          evening: 'Cozy dinner by the fire.',
        },
        {
          title: 'Spa & Museum Day',
          morning: 'Local alpine or mountaineering museum.',
          afternoon: 'Thermal spa or hotel wellness center.',
          evening: 'Wine bar and a long alpine dinner.',
        },
      ],
      signatureBite: 'a hot chocolate with a view of the peaks',
    },
  }
}

function mountainContext({ place, month, monthName, c, season }: BuildArgs): SeasonalContext {
  const base = { destination: place, climate: 'mountain' as const, localSeason: season }
  const m = c.southern ? (month + 6) % 12 : month
  if (m === 11 || m <= 2) {
    return {
      ...base,
      badge: 'Snowy winter',
      summary: `${monthName} is winter in ${place}: cold with snow at elevation, shorter days, and some high roads and trails closed. Focus on winter hikes, snowshoeing, scenic drives, and cozy lodge time.`,
      tip: 'Check road and trail closures daily, carry snow chains or traction, and only attempt winter trails that are open and marked.',
      lodgingAdjustment: 'Choose a warm lodge or cabin with a fireplace and hot tub, close to plowed roads.',
      packingNote: 'Insulated jacket, thermal base layers, waterproof boots with traction, gloves, warm hat, and a headlamp for short days.',
      activities: [
        { category: 'Winter', text: 'Winter hike or snowshoe on an open, marked trail' },
        { category: 'Scenic', text: 'Scenic winter drive to the best snowy overlooks' },
        { category: 'Ski', text: 'Skiing, snowboarding, or sledding at the nearest ski area' },
        { category: 'Indoor', text: 'Fireside lodge afternoon, spa, or hot springs soak' },
      ],
      exclusive: {
        arrival: {
          title: 'Arrival & Mountain Town',
          morning: `Travel to ${place}; check road conditions and pick up a car with winter tires if you are driving.`,
          afternoon: 'Short snowy walk near your lodge to settle in.',
          evening: 'Hearty dinner in town and an early night.',
        },
        days: [
          {
            title: 'Winter Hike & Snowshoe',
            morning: 'Guided snowshoe walk or a winter hike on an open, marked trail.',
            afternoon: 'Warm lunch back in town, then a visitor center or local history museum.',
            evening: 'Hot tub or hot springs under the stars.',
          },
          {
            title: 'Snowy Scenic Drive',
            morning: 'Scenic drive to the snowy overlooks that stay open in winter.',
            afternoon: 'Short frozen-waterfall or lakeshore walk near the road.',
            evening: 'Fireside drinks and dinner at the lodge.',
          },
          {
            title: 'Ski or Sled Day',
            morning: 'Skiing, snowboarding, or tubing at the nearest ski area.',
            afternoon: 'Sledding or a relaxed village wander with hot chocolate.',
            evening: 'Après-ski drinks and a cozy dinner.',
          },
          {
            title: 'Cozy Lodge Day',
            morning: 'Slow breakfast with a view of the snow.',
            afternoon: 'Spa, local galleries, and shops in town.',
            evening: 'Celebratory dinner by the fire.',
          },
        ],
      },
    }
  }
  if (m >= 5 && m <= 8) {
    return {
      ...base,
      badge: 'Peak hiking season',
      summary: `${monthName} is peak summer in ${place}: all trails and roads open, long days, and warm weather, with afternoon thunderstorms at elevation. Start hikes early.`,
      tip: 'Trailheads and parks fill by mid-morning—start early and check whether timed-entry permits are required.',
      lodgingAdjustment: 'Book early—lodges near trailheads sell out in summer.',
      packingNote: 'Hiking shoes, breathable layers, sun hat, sunscreen, plenty of water, and a rain shell for afternoon storms.',
      activities: [
        { category: 'Outdoors', text: 'Sunrise hike on the signature trail' },
        { category: 'Outdoors', text: 'Guided rafting, climbing, or mountain biking' },
        { category: 'Scenic', text: 'Scenic drive and alpine lake picnic' },
      ],
      avoid: SNOW_SPORTS,
    }
  }
  return {
    ...base,
    badge: m <= 4 ? 'Spring thaw' : 'Fall colors',
    summary:
      m <= 4
        ? `${monthName} is spring in ${place}: snowmelt, rushing waterfalls, and quieter trails, though higher trails and roads may still be snowbound.`
        : `${monthName} is fall in ${place}: crisp air, golden foliage, and thinning crowds—early snow is possible at elevation.`,
    tip: 'Conditions change fast between seasons—check which roads and trails are open before each outing.',
    lodgingAdjustment: 'A lodge with a fireplace and flexible cancellation suits the changeable weather.',
    packingNote: 'Warm layers, a waterproof jacket, and sturdy waterproof hiking shoes.',
    activities: [
      { category: 'Outdoors', text: 'Lower-elevation hikes to waterfalls and viewpoints' },
      { category: 'Scenic', text: 'Scenic drive with overlooks' },
    ],
    avoid: SNOW_SPORTS,
  }
}

const WET_LABEL: Record<WetKind, string> = {
  monsoon: 'Monsoon season',
  rainy: 'Rainy season',
  hurricane: 'Hurricane & rainy season',
  wetter: 'Wetter season',
}

function tropicalContext({ place, month, monthName, c, season }: BuildArgs): SeasonalContext {
  const wet = c.wet!
  const base = { destination: place, climate: 'tropical' as const, localSeason: season }

  if (wet.months.includes(month)) {
    const badge = WET_LABEL[wet.kind]
    const hurricaneNote =
      wet.kind === 'hurricane'
        ? ' Hurricane risk peaks from August to October—watch forecasts and buy travel insurance.'
        : ''
    const intensity =
      wet.kind === 'wetter'
        ? 'more frequent passing showers and rougher surf on some shores'
        : 'hot, humid days with heavy downpours most afternoons and rougher seas'
    return {
      ...base,
      badge,
      summary: `${monthName} is ${badge.toLowerCase()} in ${place}: ${intensity}. Skip boat trips, snorkeling, diving, and surf lessons; do outdoor sightseeing in the morning and save afternoons for covered, indoor, and cultural activities.${hurricaneNote}`,
      tip: 'Rain usually arrives in heavy afternoon bursts rather than all day—book flexible tours and keep outdoor plans to the morning.',
      lodgingAdjustment:
        'Choose a stay with a covered terrace, spa, and good on-site dining so rainy afternoons are still enjoyable.',
      packingNote:
        'Lightweight rain jacket, compact umbrella, quick-dry clothing, waterproof sandals, a dry bag for your phone, and mosquito repellent.',
      activities: [
        { category: 'Culture', text: 'Temples, palaces, or historic quarters early in the morning, before the rain' },
        { category: 'Indoor', text: 'Hands-on cooking class with a market visit' },
        { category: 'Wellness', text: 'Traditional massage or spa afternoon while the downpour passes' },
        { category: 'Indoor', text: 'Museums, galleries, and craft workshops' },
        { category: 'Food', text: 'Covered night markets and food halls' },
      ],
      avoid: HEAVY_WATER,
      featuredDays: [
        {
          title: 'Rainy-Season Culture Day',
          morning: 'Early visit to the main temple, palace, or historic quarter before the afternoon clouds build.',
          afternoon: 'Hands-on cooking class or craft workshop while the downpour passes.',
          evening: 'Dinner at a covered night market or food hall.',
        },
        {
          title: 'Spa & Slow Day',
          morning: 'Yoga class or a slow breakfast on a covered terrace.',
          afternoon: 'Traditional massage or a long spa treatment.',
          evening: 'Relaxed dinner at a restaurant with a covered terrace.',
        },
      ],
      swaps: {
        morning: [
          'Early visit to a temple, palace, or historic quarter before the afternoon rain.',
          'Covered market browse and a local coffee or tea tasting.',
        ],
        afternoon: [
          'Hands-on cooking class or craft workshop while the afternoon rain passes.',
          'Museum or gallery visit, then a traditional massage.',
        ],
        evening: [
          'Dinner at a covered night market or food hall.',
          'Relaxed dinner under cover, close to your stay.',
        ],
      },
    }
  }

  if (wet.hot?.includes(month)) {
    return {
      ...base,
      badge: 'Hot season',
      summary: `${monthName} is the hottest time of year in ${place}: intense sun and high humidity before the rains arrive. Sightsee early, go indoors or to the pool at midday, and head out again in the evening.`,
      tip: 'Plan around the heat: outdoor sights by 10am, indoor or pool time until 4pm, then evening markets.',
      lodgingAdjustment: 'A pool and strong air-conditioning are essential—pick a stay with both.',
      packingNote: 'Ultra-light breathable clothing, high-SPF sunscreen, a sun hat, electrolytes, and modest layers for temples.',
      activities: [
        { category: 'Culture', text: 'Sunrise visit to the main temples or historic sites' },
        { category: 'Indoor', text: 'Air-conditioned museums and malls at midday' },
        { category: 'Food', text: 'Evening street-food tour once it cools down' },
      ],
      avoid: EXTREME_HEAT,
    }
  }

  return {
    ...base,
    badge: 'Dry season',
    summary: c.beach
      ? `${monthName} is dry season in ${place}: sunny skies, lower humidity, and calm, clear water—the best time for beaches, snorkeling, and boat trips. It's peak season, so book early.`
      : `${monthName} is dry season in ${place}: sunny, lower humidity, and ideal for street food, outdoor markets, and sightseeing on foot. It's peak season, so book early.`,
    tip: 'Peak season—book popular tours, boat trips, and standout restaurants a few days ahead.',
    lodgingAdjustment: c.beach
      ? 'Book a beachfront or open-air stay early—dry season fills up fast.'
      : 'Stay central or by the river, ideally with a rooftop pool.',
    packingNote: 'Light linen or cotton clothing, swimwear, reef-safe sunscreen, sunglasses, and a sun hat.',
    activities: c.beach
      ? [
          { category: 'Beach', text: 'Snorkeling or a boat trip while the water is calm and clear' },
          { category: 'Outdoors', text: 'Sunset at a beach club or coastal viewpoint' },
        ]
      : [
          { category: 'Outdoors', text: 'Open-air markets and a walking tour of the historic center' },
          { category: 'Food', text: 'Evening street-food tour' },
        ],
  }
}

function desertContext({ place, month, monthName, c, season }: BuildArgs): SeasonalContext {
  const hotMonths = GULF_COUNTRIES.has(c.country) ? months(4, 8) : months(5, 7)
  const base = { destination: place, climate: 'desert' as const, localSeason: season }
  if (hotMonths.includes(month)) {
    return {
      ...base,
      badge: 'Extreme heat',
      summary: `${monthName} is extremely hot in ${place}, often above 40°C (104°F). Keep midday for air-conditioned sights and the pool, and go out early in the morning or after sunset.`,
      tip: 'Treat midday heat as dangerous: outdoor plans before 10am or after sunset only, and hotel deals are at their best.',
      lodgingAdjustment: 'Prioritize strong air-conditioning, a shaded or chilled pool, and easy taxi access.',
      packingNote: 'Ultra-light breathable clothing, sunglasses, high-SPF sunscreen, a refillable water bottle, and a light layer for cold indoor air-conditioning.',
      activities: [
        { category: 'Indoor', text: 'Air-conditioned museums, landmarks, and malls at midday' },
        { category: 'Evening', text: 'Sunset desert experience or an after-dark waterfront walk' },
        { category: 'Food', text: 'Late dinners and night markets once it cools down' },
      ],
      avoid: EXTREME_HEAT,
      swaps: {
        morning: ['Early-morning walk through the old quarter, then indoors by 10am.'],
        afternoon: ['Air-conditioned museum, mall, or covered souk during the hottest hours.', 'Pool time and a long lunch in the shade.'],
        evening: ['Head out after sunset for a waterfront promenade or night market.'],
      },
    }
  }
  const coolNights = month === 11 || month <= 1
  return {
    ...base,
    badge: 'Peak season',
    summary: `${monthName} is the best time to visit ${place}: warm, sunny days${coolNights ? ' and cool evenings' : ''}, ideal for exploring outdoors, desert trips, and open-air dining.`,
    tip: 'Peak season—book desert tours, popular restaurants, and hotels well ahead.',
    lodgingAdjustment: 'A stay with an outdoor courtyard, terrace, or pool makes the most of the weather.',
    packingNote: `Light daytime clothing, sunglasses, sunscreen, comfortable walking shoes${coolNights ? ', and a warm layer for chilly desert nights' : ''}.`,
    activities: [
      { category: 'Outdoors', text: 'Desert excursion or sunrise hot-air balloon ride' },
      { category: 'Outdoors', text: 'Walking tour of the historic quarter and open-air markets' },
    ],
  }
}

function coldCityWinter(args: BuildArgs, climate: ClimateType, mild: boolean): SeasonalContext {
  const { place, monthName, date, season, c } = args
  const europe = climate === 'europe' || climate === 'mediterranean'
  const markets = isMarketSeason(date) && !c.southern
  const marketName = europe ? 'Christmas markets' : 'holiday markets and lights'
  const coastalClosure =
    climate === 'mediterranean' && c.beach
      ? ' Many seasonal hotels, beach clubs, and ferries close until spring.'
      : ''

  return {
    destination: place,
    climate,
    localSeason: season,
    badge: markets ? (europe ? 'Winter & Christmas markets' : 'Winter holidays') : mild ? 'Mild winter' : 'Winter',
    summary: `${monthName} is ${mild ? 'cool and often rainy' : 'cold, with short days'} in ${place}. Plan around museums, food tours, historic cafés, and indoor culture${markets ? `, plus the ${marketName}` : ''}.${coastalClosure}`,
    tip: markets
      ? `${europe ? 'Christmas markets' : 'Holiday markets'} are busiest on weekend evenings—go on a weekday afternoon. Many museums close on Dec 25 and Jan 1.`
      : 'Museums are quieter than in summer, but opening hours are shorter—check days closed and book the headline exhibitions.',
    lodgingAdjustment: 'Stay central and walkable, near museums and a transit line, so short trips between indoor sights stay comfortable.',
    packingNote: mild
      ? 'Medium-weight coat, sweaters for layering, waterproof walking shoes, and a compact umbrella.'
      : 'Warm insulated coat, knit layers, scarf, hat and gloves, waterproof boots, and a compact umbrella.',
    activities: [
      { category: 'Indoor', text: 'Headline art and history museums at opening time' },
      { category: 'Food', text: 'Guided food tour or covered-market tasting of winter specialties' },
      ...(markets
        ? [{ category: 'Winter' as const, text: europe ? 'Christmas markets with mulled wine, roasted chestnuts, and handmade gifts' : 'Holiday markets, festive light displays, and ice skating' }]
        : [{ category: 'Food' as const, text: 'Historic cafés and cozy wine bars' }]),
      { category: 'Culture', text: 'Concert, opera, theatre, or a jazz club' },
      { category: 'Indoor', text: 'Palace interiors, thermal baths, or a cooking class' },
    ],
    avoid: COLD_CITY,
    featuredDays: [
      markets
        ? {
            title: europe ? 'Christmas Markets & Festive Lights' : 'Holiday Markets & Lights',
            morning: 'Coffee and pastries in a historic café, then a museum while it is coldest.',
            afternoon: europe
              ? 'Browse the main Christmas market for handmade gifts, mulled wine, and roasted chestnuts.'
              : 'Browse the holiday market and go ice skating.',
            evening: 'Walk through the festive lights in the old town, then a hearty traditional dinner.',
          }
        : {
            title: 'Cozy Indoor Day',
            morning: 'Breakfast in a historic café, then a palace or cathedral interior.',
            afternoon: 'Second museum, then a thermal bath or spa to warm up.',
            evening: 'Cooking class or a long dinner in a traditional restaurant.',
          },
      {
        title: 'Museums & Food Tour',
        morning: 'Major art or history museum at opening time.',
        afternoon: 'Guided food tour or covered-market tasting of local winter specialties.',
        evening: 'Concert, opera, or jazz club, then a cozy wine bar.',
      },
    ],
    swaps: {
      morning: ['Major museum or gallery at opening time.', 'Historic café breakfast, then a palace or cathedral interior.'],
      afternoon: [
        markets && europe
          ? 'Browse the Christmas market for handmade gifts and mulled wine.'
          : 'Guided food tour or covered-market tasting of winter specialties.',
        'Second museum, then a warm-up at a historic café.',
      ],
      evening: ['Concert, opera, or jazz club, then a cozy wine bar.', 'Hearty traditional dinner in a candlelit cellar restaurant.'],
    },
  }
}

function warmCitySummer(args: BuildArgs, climate: ClimateType, hot: boolean): SeasonalContext {
  const { place, monthName, season, c } = args
  const coastal = climate === 'mediterranean' && c.beach
  return {
    destination: place,
    climate,
    localSeason: season,
    badge: hot ? 'Hot summer' : 'Summer',
    summary: hot
      ? `${monthName} is hot and sunny in ${place}. Sightsee early, rest through the midday heat, and spend long evenings at outdoor cafés, parks, and terraces${coastal ? ', with beach and boat days on the coast' : ''}.`
      : `${monthName} brings long, warm days in ${place}—the best time for outdoor cafés, parks, walking tours, and day trips.`,
    tip: 'Peak season—book headline museums and popular restaurants in advance and do the busiest sights first thing in the morning.',
    lodgingAdjustment: hot
      ? 'Make sure your stay has reliable air-conditioning; a terrace or pool is a big bonus.'
      : 'Look for a stay in a leafy neighborhood with outdoor cafés nearby.',
    packingNote: 'Breathable linen or cotton, comfortable walking shoes, sunglasses, a sun hat, sunscreen, and a light layer for the evening.',
    activities: [
      { category: 'Outdoors', text: 'Outdoor café terraces and people-watching' },
      { category: 'Neighborhood', text: 'Guided walking tour of the old town in the cool morning' },
      { category: 'Outdoors', text: 'City parks, gardens, and riverside walks' },
      coastal
        ? { category: 'Beach', text: 'Beach day or a boat trip along the coast' }
        : { category: 'Day trip', text: 'Day trip to a nearby lake, coast, or countryside town' },
    ],
    avoid: WARM_CITY,
    featuredDays: [
      {
        title: 'Walking Tour & Outdoor Cafés',
        morning: 'Guided walking tour of the old town while it is still cool.',
        afternoon: 'Long lunch on an outdoor café terrace, then a stroll through the biggest park or gardens.',
        evening: 'Drinks on a terrace or by the river, then dinner outdoors.',
      },
    ],
    fallbackDayTrip: {
      title: 'Summer Day Trip',
      morning: `Train or tour to a nearby lake, coastal town, or countryside village near ${place}.`,
      afternoon: 'Swim, walk, or wander, with lunch outdoors.',
      evening: 'Back in the city for a late outdoor dinner.',
    },
    swaps: {
      morning: ['Guided walking tour of the old town while it is still cool.'],
      afternoon: ['Long lunch on an outdoor café terrace, then a stroll through the biggest park.'],
      evening: ['Drinks on a terrace or by the river, then dinner outdoors.'],
    },
  }
}

function shoulderCity(args: BuildArgs, climate: ClimateType): SeasonalContext {
  const { place, monthName, season, month, c } = args
  const spring = season === 'spring'
  const japanBlossom = c.zone === 'japan' && (month === 2 || month === 3)
  const japanFoliage = c.zone === 'japan' && month === 10
  const highlight = japanBlossom
    ? 'cherry blossom season—expect crowds at famous hanami spots'
    : japanFoliage
      ? 'fall foliage season, with temple gardens at their most colorful'
      : spring
        ? 'blooming parks and mild walking weather'
        : 'crisp walking weather and fall colors'
  return {
    destination: place,
    climate,
    localSeason: season,
    badge: japanBlossom ? 'Cherry blossom season' : japanFoliage ? 'Autumn foliage' : spring ? 'Spring' : 'Fall',
    summary: `${monthName} is a comfortable shoulder season in ${place}: ${highlight}, with smaller crowds than summer. Mix outdoor walks with museums for the occasional rainy day.`,
    tip: 'Weather is changeable—keep one museum or indoor plan ready for rainy days.',
    lodgingAdjustment: 'A central, walkable boutique hotel makes it easy to switch between outdoor walks and indoor sights.',
    packingNote: 'Layers, a light waterproof jacket, comfortable walking shoes, and a compact umbrella.',
    activities: [
      { category: 'Neighborhood', text: 'Walking tour through the historic center' },
      { category: 'Outdoors', text: japanBlossom ? 'Cherry blossom viewing in the best parks and along the canals' : spring ? 'Parks and gardens in bloom' : 'Fall colors in the main parks and gardens' },
      { category: 'Indoor', text: 'A headline museum for the rainy afternoon' },
    ],
    avoid: /christmas market|mulled|ice[- ]skat|\bski|snowboard/i,
  }
}

function eastAsiaSummer(args: BuildArgs): SeasonalContext {
  const { place, month, monthName, season, c } = args
  const rainy = month === 5 || (month === 6 && c.country !== 'China')
  return {
    destination: place,
    climate: 'temperate',
    localSeason: season,
    badge: rainy ? 'Rainy season' : 'Hot & humid summer',
    summary: rainy
      ? `${monthName} is the early-summer rainy season in ${place}: warm, humid, and often drizzly for days at a time. Plan around museums, food halls, shopping arcades, and indoor culture, with outdoor sights in drier spells.`
      : `${monthName} is hot and very humid in ${place}, and typhoons are possible. Sightsee early, spend midday indoors, and enjoy summer festivals and evening fireworks.`,
    tip: rainy
      ? 'Carry a compact umbrella every day; indoor attractions and department-store food halls are your best friends.'
      : 'Stay hydrated, plan indoor afternoons, and check typhoon forecasts before day trips.',
    lodgingAdjustment: 'Stay near a major train or subway station so you can move between indoor sights without getting soaked.',
    packingNote: 'Breathable quick-dry clothing, compact umbrella, comfortable waterproof shoes, and a small towel for the humidity.',
    activities: [
      { category: 'Indoor', text: 'Museums, department-store food halls, and covered shopping streets' },
      { category: 'Culture', text: 'Temples and gardens early in the morning' },
      { category: 'Evening', text: rainy ? 'Cozy izakaya or tea house evening' : 'Summer festival, fireworks, or a river-terrace dinner' },
    ],
    avoid: /\bhik(e|ing)\b|picnic|christmas market|ice[- ]skat|\bski/i,
  }
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

export function getSeasonalContext(destLabel: string, date: Date, archetype?: Archetype): SeasonalContext {
  const month = date.getMonth()
  const c = classify(destLabel, archetype)
  const args: BuildArgs = {
    place: destLabel.split(',')[0].replace(/\s*\(.*\)\s*/, '').trim() || destLabel,
    month,
    monthName: MONTHS[month],
    date,
    c,
    season: localSeason(month, c.southern),
  }

  switch (c.climate) {
    case 'ski':
      return skiContext(args)
    case 'mountain':
      return mountainContext(args)
    case 'tropical':
      return tropicalContext(args)
    case 'desert':
      return desertContext(args)
    default: {
      const mildLat = Math.abs(c.lat) < 35
      if (args.season === 'winter') {
        if (c.climate === 'temperate' && mildLat) {
          return {
            ...shoulderCity(args, 'temperate'),
            badge: 'Mild winter',
            summary: `${args.monthName} is mild winter in ${args.place}: cool mornings, pleasant afternoons, and occasional rain. Outdoor sightseeing is comfortable, but the ocean is chilly.`,
            activities: [
              { category: 'Neighborhood', text: 'Walking tour through the historic center on a sunny afternoon' },
              { category: 'Outdoors', text: 'Coastal or waterfront walk with a jacket' },
              { category: 'Indoor', text: 'A headline museum for the rainy day' },
            ],
            avoid: /\bswim|snorkel|surf|christmas market|mulled|beach day/i,
          }
        }
        return coldCityWinter(args, c.climate, c.climate === 'mediterranean' || mildLat)
      }
      if (args.season === 'summer') {
        if (c.climate === 'temperate' && (c.zone === 'japan' || c.country === 'South Korea' || c.country === 'China')) {
          return eastAsiaSummer(args)
        }
        return warmCitySummer(args, c.climate, c.climate === 'mediterranean' || mildLat)
      }
      if (isMarketSeason(date) && (c.climate === 'europe' || c.climate === 'mediterranean')) {
        return coldCityWinter(args, c.climate, c.climate === 'mediterranean')
      }
      return shoulderCity(args, c.climate)
    }
  }
}

function interleave<T>(first: T[], second: T[]): T[] {
  const out: T[] = []
  for (let i = 0; i < Math.max(first.length, second.length); i += 1) {
    if (i < first.length) out.push(first[i])
    if (i < second.length) out.push(second[i])
  }
  return out
}

/** Returns a copy of the profile with off-season days and activities removed or replaced. */
export function applySeasonToProfile(
  profile: DestinationProfile,
  ctx: SeasonalContext,
  matchedGuide: boolean,
): DestinationProfile {
  if (ctx.exclusive) {
    const { arrival, days, extraDays, signatureBite, neighborhoods, gettingAround, bookingTip } =
      ctx.exclusive
    const combined = extraDays ? [...days, ...extraDays] : days
    return {
      ...profile,
      arrival,
      days: combined,
      dayTrips: [],
      activities: ctx.activities,
      signatureBite: signatureBite ?? profile.signatureBite,
      neighborhoods: !matchedGuide && neighborhoods ? neighborhoods : profile.neighborhoods,
      gettingAround: !matchedGuide && gettingAround ? gettingAround : profile.gettingAround,
      bookingTip: !matchedGuide && bookingTip ? bookingTip : profile.bookingTip,
    }
  }

  const avoid = ctx.avoid
  const counters: Record<Slot, number> = { morning: 0, afternoon: 0, evening: 0 }
  const swapSlot = (slot: Slot, text: string): string => {
    if (!avoid || !avoid.test(text)) return text
    const options = ctx.swaps?.[slot]
    if (!options?.length) return ''
    return options[counters[slot]++ % options.length]
  }

  const adjustDay = (day: DayTemplate, allowDrop: boolean): DayTemplate | null => {
    if (!avoid) return day
    const slots: Slot[] = ['morning', 'afternoon', 'evening']
    const flagged = slots.filter((slot) => avoid.test(day[slot])).length
    if (allowDrop && (avoid.test(day.title) || avoid.test(day.morning) || flagged >= 2)) return null
    const next = { ...day }
    if (avoid.test(day.title)) next.title = 'Arrival & Settle In'
    for (const slot of slots) {
      const replacement = swapSlot(slot, day[slot])
      if (!replacement) return allowDrop ? null : next
      next[slot] = replacement
    }
    return next
  }

  const days = profile.days.map((d) => adjustDay(d, true)).filter((d): d is DayTemplate => d !== null)
  const dayTrips = profile.dayTrips
    .map((d) => adjustDay(d, true))
    .filter((d): d is DayTemplate => d !== null)
  const baseActivities = avoid ? profile.activities.filter((a) => !avoid.test(a.text)) : profile.activities
  const seen = new Set<string>()
  const activities = [...ctx.activities, ...baseActivities].filter((a) => {
    const key = a.text.toLowerCase()
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })

  return {
    ...profile,
    arrival: adjustDay(profile.arrival, false) ?? profile.arrival,
    days: interleave(ctx.featuredDays ?? [], days),
    dayTrips: dayTrips.length > 0 ? dayTrips : ctx.fallbackDayTrip ? [ctx.fallbackDayTrip] : [],
    activities,
  }
}
