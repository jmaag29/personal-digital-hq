import {
  DESTINATIONS,
  buildFallbackProfile,
  findDestination,
  inferArchetype,
  type Activity,
  type Archetype,
  type BudgetTier,
  type DayTemplate,
  type DestinationProfile,
  type Neighborhood,
  type Season,
} from './destinations'
import { getHotelRecommendations, type HotelRecommendation } from './hotels'
import { applySeasonToProfile, getSeasonalContext, type SeasonalContext } from './seasonality'
import { recommendLeg, type RouteLeg, type TransportMode } from './transport'

export type { HotelRecommendation, RouteLeg, TransportMode }

export interface TripInput {
  origin?: string
  destination?: string
  destinations?: string[]
  startDate: string
  endDate: string
  travelers: number
  budget?: string
}

export interface DayPlan extends DayTemplate {
  day: number
  dateLabel: string
  stopName?: string
}

export interface ItineraryNote {
  label: string
  text: string
}

export interface HotelPick extends HotelRecommendation {
  destination: string
}

export interface SeasonWeatherItem {
  destination: string
  badge: string
  summary: string
}

export interface TripItinerary {
  origin?: string
  destination: string
  destinations: string[]
  routeLabel: string
  routeLegs: RouteLeg[]
  guideName: string
  matched: boolean
  matchedCount: number
  archetype?: Archetype
  dateRange: string
  daysCount: number
  travelers: number
  budgetLabel: string
  gettingThere: string
  seasonWeather: SeasonWeatherItem[]
  lodgingVibe: string
  whereToStay: Neighborhood[]
  hotels: HotelPick[]
  days: DayPlan[]
  activities: Activity[]
  notes: ItineraryNote[]
}

export const GUIDE_DESTINATION_COUNT = DESTINATIONS.length

export const TRIP_PRESETS: Array<{
  label: string
  origin?: string
  destinations: string[]
  travelers: number
  budget: string
}> = [
  {
    label: 'Kraków, Poland',
    destinations: ['Kraków, Poland'],
    travelers: 2,
    budget: '$3,000',
  },
  {
    label: 'Rome → Florence → Amalfi',
    origin: 'Chicago, IL',
    destinations: ['Rome', 'Florence', 'Amalfi Coast'],
    travelers: 2,
    budget: '$6,500',
  },
  {
    label: 'Tokyo → Kyoto',
    origin: 'San Francisco, CA',
    destinations: ['Tokyo, Japan', 'Kyoto, Japan'],
    travelers: 2,
    budget: '$6,000',
  },
  {
    label: 'Bali, Indonesia',
    destinations: ['Bali, Indonesia'],
    travelers: 2,
    budget: '$3,500',
  },
]

const MAX_DAYS = 14
const DAY_MS = 1000 * 60 * 60 * 24

const ARCHETYPE_LABEL: Record<Archetype, string> = {
  beach: 'beach & coast',
  mountain: 'mountains & outdoors',
  city: 'city break',
}

function parseLocalDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, (m || 1) - 1, d || 1)
}

function formatShortDate(date: Date): string {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function seasonFor(date: Date): Season {
  const month = date.getMonth()
  if (month === 11 || month <= 1) return 'winter'
  if (month <= 4) return 'spring'
  if (month <= 7) return 'summer'
  return 'fall'
}

function parseBudget(budget?: string): { amount: number; symbol: string } | null {
  if (!budget?.trim()) return null
  const amount = Number(budget.replace(/[^0-9.]/g, ''))
  if (!Number.isFinite(amount) || amount <= 0) return null
  const symbol = budget.trim().match(/^[^\d\s]+/)?.[0] ?? '$'
  return { amount, symbol }
}

function budgetTier(perPersonPerDay: number | null): BudgetTier {
  if (perPersonPerDay === null) return 'balanced'
  if (perPersonPerDay < 150) return 'value'
  if (perPersonPerDay >= 400) return 'elevated'
  return 'balanced'
}

function dayTheme(day: DayTemplate): string {
  const text = `${day.title} ${day.morning}`.toLowerCase()
  if (/snowboard|terrain park/.test(text)) return 'snowboard'
  if (/winter hik|snowshoe/.test(text)) return 'winter-hike'
  if (/sled|toboggan|ice skat/.test(text)) return 'winter-play'
  if (/off-piste|touring/.test(text)) return 'touring'
  if (/\bski\b|skiing|first lifts|ski area/.test(text)) return 'ski'
  if (/spa|wellness|thermal|massage|rest & indoor|slow day/.test(text)) return 'spa'
  if (/christmas market|holiday market/.test(text)) return 'holiday-market'
  if (/cooking class|food tour|market|street-food/.test(text)) return 'food'
  if (/museum|gallery|palace|cathedral|castle/.test(text)) return 'museum'
  if (/day trip|excursion|nearby/.test(text)) return 'day-trip'
  if (/beach|snorkel|boat|swim|surf/.test(text)) return 'water'
  if (/glacier|summit|viewpoint|gondola|cable car|scenic/.test(text)) return 'scenic'
  if (/hike|trail|park|garden|walk/.test(text)) return 'walk'
  return day.title.toLowerCase()
}

function buildOverflowDay(profile: DestinationProfile, offset: number): DayTemplate {
  const area = profile.neighborhoods[offset % profile.neighborhoods.length]
  const variants: DayTemplate[] = [
    {
      title: `Neighborhood Deep Dive: ${area.name}`,
      morning: `Slow start exploring ${area.name}—${area.vibe.charAt(0).toLowerCase()}${area.vibe.slice(1)}`,
      afternoon: 'Browse independent shops, local galleries, and side streets at an unhurried pace.',
      evening: 'Dinner at a neighborhood favorite you spotted earlier in the trip.',
    },
    {
      title: 'Local Food & Café Crawl',
      morning: 'Start at a beloved local bakery or coffee roaster, then wander a neighborhood market.',
      afternoon: 'Sample regional specialties at a lunch counter or book a tasting.',
      evening: 'Cocktail or wine bar, followed by a relaxed dinner.',
    },
    {
      title: 'Culture, Shops & Slow Afternoon',
      morning: 'Visit a smaller museum, architectural sight, or cultural center you haven’t seen yet.',
      afternoon: 'Unwind at a café, spa, or scenic overlook with no fixed schedule.',
      evening: 'Reservation-worthy dinner to celebrate the trip.',
    },
  ]
  return variants[offset % variants.length]
}

function sequenceMiddleDays(profile: DestinationProfile, count: number): DayTemplate[] {
  const pool: DayTemplate[] = []
  const core = [...profile.days]
  const trips = [...profile.dayTrips]
  while (core.length || trips.length) {
    if (core.length) pool.push(core.shift()!)
    if (core.length) pool.push(core.shift()!)
    if (trips.length) pool.push(trips.shift()!)
  }

  // Greedily order the pool so consecutive days never share the same title or main theme.
  const ordered: DayTemplate[] = []
  const remaining = [...pool]
  while (remaining.length > 0 && ordered.length < count) {
    const prev = ordered[ordered.length - 1]
    const prevTheme = prev ? dayTheme(prev) : ''
    const prevTitle = prev ? prev.title.toLowerCase() : ''
    let pickIdx = remaining.findIndex(
      (d) => dayTheme(d) !== prevTheme && d.title.toLowerCase() !== prevTitle,
    )
    if (pickIdx === -1) {
      pickIdx = remaining.findIndex((d) => d.title.toLowerCase() !== prevTitle)
    }
    if (pickIdx === -1) pickIdx = 0
    ordered.push(remaining.splice(pickIdx, 1)[0])
  }

  let overflowIdx = 0
  while (ordered.length < count) {
    ordered.push(buildOverflowDay(profile, overflowIdx))
    overflowIdx += 1
  }

  return ordered
}

function departureDay(profile: DestinationProfile): DayTemplate {
  return {
    title: 'Final Morning & Departure',
    morning: `One last stroll through ${profile.neighborhoods[0].name}, plus ${profile.signatureBite}.`,
    afternoon: 'Pick up last-minute gifts, then head to the airport or station with a comfortable buffer.',
    evening: 'Travel home and start planning the next one.',
  }
}

function buildGettingThereNote(
  origin: string,
  firstDest: string,
  arrivalMorning: string,
  firstLeg?: RouteLeg,
): string {
  if (!origin) {
    return `Plan your arrival into ${firstDest} with a light first afternoon. ${arrivalMorning}`
  }
  const legSummary = firstLeg ? ` (${firstLeg.mode}, ${firstLeg.duration})` : ''
  return `Route: ${origin} → ${firstDest}${legSummary}. ${firstLeg ? `${firstLeg.note} ` : ''}On arrival: ${arrivalMorning.charAt(0).toLowerCase()}${arrivalMorning.slice(1)}`
}

function allocateDays(totalDays: number, stopsCount: number): number[] {
  const base = Math.floor(totalDays / stopsCount)
  const remainder = totalDays % stopsCount
  return Array.from({ length: stopsCount }, (_, i) => Math.max(1, base + (i < remainder ? 1 : 0)))
}

export function generateItinerary(input: TripInput): TripItinerary {
  const origin = input.origin?.trim() || ''
  const rawDestinations =
    input.destinations && input.destinations.length > 0
      ? input.destinations
      : input.destination
        ? [input.destination]
        : []
  const destinations = rawDestinations.map((d) => d.trim()).filter(Boolean)
  const primaryDestination = destinations[0] ?? 'Your Destination'

  const baseStops = destinations.map((dest) => {
    const matchedProfile = findDestination(dest)
    const archetype = matchedProfile ? undefined : inferArchetype(dest)
    const profile = matchedProfile ?? buildFallbackProfile(dest, archetype!)
    return { input: dest, profile, matched: Boolean(matchedProfile), archetype }
  })

  const start = parseLocalDate(input.startDate)
  const end = parseLocalDate(input.endDate)
  const rawDays = Math.round((end.getTime() - start.getTime()) / DAY_MS) + 1
  const minDays = Math.max(1, baseStops.length)
  const daysCount = Math.min(Math.max(rawDays, minDays), MAX_DAYS)

  // Season and weather per stop, judged at the middle of that stop's dates.
  const stopAllocations = allocateDays(daysCount, baseStops.length)
  let dayOffset = 0
  const seasonalByStop: SeasonalContext[] = baseStops.map((stop, idx) => {
    const midpoint = new Date(start)
    midpoint.setDate(start.getDate() + dayOffset + Math.floor((stopAllocations[idx] - 1) / 2))
    dayOffset += stopAllocations[idx]
    return getSeasonalContext(stop.input, midpoint, stop.archetype)
  })
  const resolvedStops = baseStops.map((stop, idx) => ({
    ...stop,
    profile: applySeasonToProfile(stop.profile, seasonalByStop[idx], stop.matched),
  }))
  const travelers = Math.max(1, Math.min(20, Math.round(input.travelers || 1)))

  const budget = parseBudget(input.budget)
  const perPersonPerDay = budget ? budget.amount / travelers / daysCount : null
  const tier = budgetTier(perPersonPerDay)

  // Build legs: origin -> dest[0] -> dest[1] -> ...
  const routePoints = origin ? [origin, ...destinations] : [...destinations]
  const routeLegs: RouteLeg[] = []
  for (let i = 0; i < routePoints.length - 1; i += 1) {
    routeLegs.push(recommendLeg(routePoints[i], routePoints[i + 1]))
  }

  // Build day plans
  const isMulti = resolvedStops.length > 1
  const templatesWithStop: Array<{ template: DayTemplate; stopName?: string }> = []

  if (!isMulti) {
    const first = resolvedStops[0]
    const templates =
      daysCount === 1
        ? [first.profile.days[0]]
        : [first.profile.arrival, ...sequenceMiddleDays(first.profile, daysCount - 2), departureDay(first.profile)]
    for (const template of templates) {
      templatesWithStop.push({ template })
    }
  } else {
    resolvedStops.forEach((stop, stopIdx) => {
      const count = stopAllocations[stopIdx]
      const isFirstStop = stopIdx === 0
      const isLastStop = stopIdx === resolvedStops.length - 1
      const incomingLeg = origin ? routeLegs[stopIdx] : stopIdx > 0 ? routeLegs[stopIdx - 1] : undefined

      if (count === 1) {
        const core = stop.profile.days[0]
        templatesWithStop.push({
          stopName: stop.profile.name,
          template: isFirstStop
            ? core
            : {
                title: `Transfer & ${core.title}`,
                morning: incomingLeg
                  ? `${incomingLeg.mode} from ${incomingLeg.from} to ${stop.input} (${incomingLeg.duration}), then drop bags.`
                  : core.morning,
                afternoon: core.afternoon,
                evening: core.evening,
              },
        })
        return
      }

      // First day at this stop
      if (isFirstStop) {
        templatesWithStop.push({ stopName: stop.profile.name, template: stop.profile.arrival })
      } else {
        templatesWithStop.push({
          stopName: stop.profile.name,
          template: {
            title: `Travel to ${stop.profile.name}`,
            morning: incomingLeg
              ? `${incomingLeg.mode} from ${incomingLeg.from} to ${stop.input} (${incomingLeg.duration}). ${incomingLeg.note}`
              : `Travel to ${stop.input} and check in.`,
            afternoon: stop.profile.arrival.afternoon,
            evening: stop.profile.arrival.evening,
          },
        })
      }

      // Middle days at this stop
      const middleCount = isLastStop ? count - 2 : count - 1
      if (middleCount > 0) {
        for (const template of sequenceMiddleDays(stop.profile, middleCount)) {
          templatesWithStop.push({ stopName: stop.profile.name, template })
        }
      }

      // Final departure day only on last stop
      if (isLastStop) {
        templatesWithStop.push({ stopName: stop.profile.name, template: departureDay(stop.profile) })
      }
    })
  }

  const days: DayPlan[] = templatesWithStop.slice(0, daysCount).map(({ template, stopName }, index) => {
    const date = new Date(start)
    date.setDate(start.getDate() + index)
    return { ...template, day: index + 1, dateLabel: formatShortDate(date), stopName }
  })

  // Hotels: 3 for single stop; top 1-2 per stop (up to 6 total) for multi-stop
  const hotels: HotelPick[] = isMulti
    ? resolvedStops.flatMap((stop) =>
        getHotelRecommendations(
          stop.profile.name,
          stop.matched,
          stop.input,
          stop.profile.neighborhoods,
          tier,
          stop.archetype,
        )
          .slice(0, resolvedStops.length <= 2 ? 2 : 1)
          .map((h) => ({ ...h, destination: stop.profile.name })),
      )
    : getHotelRecommendations(
        resolvedStops[0].profile.name,
        resolvedStops[0].matched,
        resolvedStops[0].input,
        resolvedStops[0].profile.neighborhoods,
        tier,
        resolvedStops[0].archetype,
      ).map((h) => ({ ...h, destination: resolvedStops[0].profile.name }))

  const seasonWeather: SeasonWeatherItem[] = seasonalByStop.map((s) => ({
    destination: s.destination,
    badge: s.badge,
    summary: s.summary,
  }))

  // Season-adjusted profiles list seasonal highlights first, with off-season ideas removed.
  const activities: Activity[] = isMulti
    ? resolvedStops.flatMap((stop) =>
        stop.profile.activities.slice(0, 3).map((a) => ({
          category: a.category,
          text: `${stop.profile.name}: ${a.text}`,
        })),
      )
    : resolvedStops[0].profile.activities.slice(0, 8)

  const firstStop = resolvedStops[0]
  const firstSeason = seasonalByStop[0]
  const seasonTip = firstStop.matched
    ? firstStop.profile.seasonal[seasonFor(start)]
    : firstSeason.tip

  const packingText = isMulti
    ? seasonalByStop.map((s) => `${s.destination}: ${s.packingNote}`).join(' ')
    : seasonalByStop[0].packingNote

  const notes: ItineraryNote[] = [
    {
      label: 'Packing',
      text: packingText,
    },
    {
      label: 'Getting around',
      text: isMulti
        ? resolvedStops.map((s) => `${s.profile.name}: ${s.profile.gettingAround}`).join(' ')
        : firstStop.profile.gettingAround,
    },
    { label: `${firstSeason.badge} tip`, text: seasonTip },
    {
      label: 'Book ahead',
      text: isMulti
        ? `Lock in intercity transfers (${routeLegs.map((l) => `${l.from} → ${l.to}`).join(', ')}) early. ${firstStop.profile.bookingTip}`
        : firstStop.profile.bookingTip,
    },
  ]

  if (travelers >= 4) {
    notes.push({
      label: 'Group tip',
      text: `With ${travelers} travelers, an apartment or villa often beats multiple hotel rooms. Lock in 1–2 group dinner reservations early.`,
    })
  } else if (travelers === 1) {
    notes.push({
      label: 'Solo tip',
      text: 'Walking and food tours are a great way to meet people. Counter seating makes solo dining easy.',
    })
  }

  if (budget && perPersonPerDay !== null) {
    const rounded = Math.round(perPersonPerDay)
    notes.push({
      label: 'Budget check',
      text: `About ${budget.symbol}${rounded.toLocaleString('en-US')} per person per day, including lodging. That fits ${tier === 'elevated' ? 'an' : 'a'} ${tier} trip style.`,
    })
  }

  const matchedCount = resolvedStops.filter((s) => s.matched).length
  const routeLabel = routePoints.join(' → ')

  return {
    origin: origin || undefined,
    destination: primaryDestination,
    destinations,
    routeLabel,
    routeLegs,
    guideName: firstStop.profile.name,
    matched: matchedCount > 0,
    matchedCount,
    archetype: firstStop.archetype,
    dateRange:
      daysCount === 1 ? formatShortDate(start) : `${formatShortDate(start)} – ${formatShortDate(end)}`,
    daysCount,
    travelers,
    budgetLabel: input.budget?.trim() ? input.budget.trim() : 'Flexible budget',
    gettingThere: buildGettingThereNote(
      origin,
      primaryDestination,
      firstStop.profile.arrival.morning,
      origin ? routeLegs[0] : undefined,
    ),
    seasonWeather,
    lodgingVibe: isMulti
      ? resolvedStops
          .map((s, idx) => `${s.profile.name}: ${s.profile.lodging[tier]} ${seasonalByStop[idx].lodgingAdjustment}`)
          .join(' ')
      : `${firstStop.profile.lodging[tier]} ${seasonalByStop[0].lodgingAdjustment}`,
    whereToStay: firstStop.profile.neighborhoods,
    hotels,
    days,
    activities,
    notes,
  }
}

export function describeGuideMatch(itinerary: TripItinerary): string {
  if (itinerary.destinations.length > 1) {
    if (itinerary.matchedCount === itinerary.destinations.length) {
      return `Built from local guides for all ${itinerary.destinations.length} stops`
    }
    if (itinerary.matchedCount > 0) {
      return `Local guides matched for ${itinerary.matchedCount} of ${itinerary.destinations.length} stops`
    }
    return 'Custom multi-stop framework'
  }
  if (itinerary.matched) return `Built from the local guide for ${itinerary.guideName}`
  return `Not in the local guide yet. This is a general ${ARCHETYPE_LABEL[itinerary.archetype ?? 'city']} framework.`
}

export function formatItineraryAsText(itinerary: TripItinerary): string {
  const lines = [
    `Trip Plan: ${itinerary.routeLabel}`,
    `${itinerary.dateRange} (${itinerary.daysCount} ${itinerary.daysCount === 1 ? 'day' : 'days'}) · ${itinerary.travelers} ${itinerary.travelers === 1 ? 'traveler' : 'travelers'} · ${itinerary.budgetLabel}`,
    '',
    ...(itinerary.routeLegs.length > 0
      ? [
          'Route & transport:',
          ...itinerary.routeLegs.map(
            (leg) => `  • ${leg.from} → ${leg.to}: ${leg.mode} (${leg.duration}) — ${leg.note}`,
          ),
          '',
        ]
      : [`Getting there: ${itinerary.gettingThere}`, '']),
    'Season & weather:',
    ...itinerary.seasonWeather.map(
      (sw) => `  • ${sw.destination} (${sw.badge}): ${sw.summary}`,
    ),
    '',
    `Lodging vibe: ${itinerary.lodgingVibe}`,
    '',
    'Where to stay:',
    ...itinerary.hotels.map(
      (h) => `  • ${h.name} (${h.destination} · ${h.neighborhood}) — ${h.why}`,
    ),
    '',
    'Daily highlights:',
    ...itinerary.days.flatMap((d) => [
      `Day ${d.day}${d.stopName ? ` · ${d.stopName}` : ''} (${d.dateLabel}): ${d.title}`,
      `  • Morning: ${d.morning}`,
      `  • Afternoon: ${d.afternoon}`,
      `  • Evening: ${d.evening}`,
    ]),
    '',
    'Activity ideas:',
    ...itinerary.activities.map((a) => `  • [${a.category}] ${a.text}`),
    '',
    'Practical notes:',
    ...itinerary.notes.map((n) => `  • ${n.label}: ${n.text}`),
  ]
  return lines.join('\n')
}
