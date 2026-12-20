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

export type { HotelRecommendation }

export interface TripInput {
  origin?: string
  destination: string
  startDate: string
  endDate: string
  travelers: number
  budget?: string
}

export interface DayPlan extends DayTemplate {
  day: number
  dateLabel: string
}

export interface ItineraryNote {
  label: string
  text: string
}

export interface TripItinerary {
  origin?: string
  destination: string
  guideName: string
  matched: boolean
  archetype?: Archetype
  dateRange: string
  daysCount: number
  travelers: number
  budgetLabel: string
  gettingThere: string
  lodgingVibe: string
  whereToStay: Neighborhood[]
  hotels: HotelRecommendation[]
  days: DayPlan[]
  activities: Activity[]
  notes: ItineraryNote[]
}

export const GUIDE_DESTINATION_COUNT = DESTINATIONS.length

export const TRIP_PRESETS: Array<{ label: string; destination: string; travelers: number; budget: string }> = [
  { label: 'Kraków, Poland', destination: 'Kraków, Poland', travelers: 2, budget: '$3,000' },
  { label: 'Amalfi Coast, Italy', destination: 'Amalfi Coast, Italy', travelers: 4, budget: '$8,000' },
  { label: 'Tokyo, Japan', destination: 'Tokyo, Japan', travelers: 2, budget: '$5,000' },
  { label: 'Bali, Indonesia', destination: 'Bali, Indonesia', travelers: 2, budget: '$3,500' },
]

const MAX_DAYS = 10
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

function sequenceMiddleDays(profile: DestinationProfile, count: number): DayTemplate[] {
  const pool: DayTemplate[] = []
  const core = [...profile.days]
  const trips = [...profile.dayTrips]
  while (core.length || trips.length) {
    if (core.length) pool.push(core.shift()!)
    if (core.length) pool.push(core.shift()!)
    if (trips.length) pool.push(trips.shift()!)
  }

  return Array.from({ length: count }, (_, index) => {
    if (index < pool.length) return pool[index]
    const area = profile.neighborhoods[(index - pool.length) % profile.neighborhoods.length]
    return {
      title: `Free Day in ${area.name}`,
      morning: `Slow start exploring ${area.name}—${area.vibe.charAt(0).toLowerCase()}${area.vibe.slice(1)}`,
      afternoon: 'Revisit a favorite from earlier in the trip, or book the experience you skipped.',
      evening: 'Dinner wherever looked best on your walks.',
    }
  })
}

function departureDay(profile: DestinationProfile): DayTemplate {
  return {
    title: 'Final Morning & Departure',
    morning: `One last stroll through ${profile.neighborhoods[0].name}, plus ${profile.signatureBite}.`,
    afternoon: 'Pick up last-minute gifts, then head to the airport or station with a comfortable buffer.',
    evening: 'Travel home and start planning the next one.',
  }
}

function buildGettingThereNote(origin: string, destination: string, arrivalMorning: string): string {
  if (!origin) {
    return `Plan your arrival into ${destination} with a light first afternoon. ${arrivalMorning}`
  }
  return `Route: ${origin} → ${destination}. Compare nonstop and 1-stop flights (or rail if nearby), aim to land by early afternoon for an easy check-in, and plan your transfer into town: ${arrivalMorning.charAt(0).toLowerCase()}${arrivalMorning.slice(1)}`
}

export function generateItinerary(input: TripInput): TripItinerary {
  const origin = input.origin?.trim() || ''
  const destination = input.destination.trim()
  const matchedProfile = findDestination(destination)
  const archetype = matchedProfile ? undefined : inferArchetype(destination)
  const profile = matchedProfile ?? buildFallbackProfile(destination, archetype!)

  const start = parseLocalDate(input.startDate)
  const end = parseLocalDate(input.endDate)
  const rawDays = Math.round((end.getTime() - start.getTime()) / DAY_MS) + 1
  const daysCount = Math.min(Math.max(rawDays, 1), MAX_DAYS)
  const travelers = Math.max(1, Math.min(20, Math.round(input.travelers || 1)))

  const budget = parseBudget(input.budget)
  const perPersonPerDay = budget ? budget.amount / travelers / daysCount : null
  const tier = budgetTier(perPersonPerDay)

  let templates: DayTemplate[]
  if (daysCount === 1) {
    templates = [profile.days[0]]
  } else {
    templates = [profile.arrival, ...sequenceMiddleDays(profile, daysCount - 2), departureDay(profile)]
  }

  const days: DayPlan[] = templates.map((template, index) => {
    const date = new Date(start)
    date.setDate(start.getDate() + index)
    return { ...template, day: index + 1, dateLabel: formatShortDate(date) }
  })

  const season = seasonFor(start)
  const seasonLabel = season.charAt(0).toUpperCase() + season.slice(1)

  const notes: ItineraryNote[] = [
    { label: 'Getting around', text: profile.gettingAround },
    { label: `${seasonLabel} tip`, text: profile.seasonal[season] },
    { label: 'Book ahead', text: profile.bookingTip },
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

  const hotels = getHotelRecommendations(
    profile.name,
    Boolean(matchedProfile),
    destination,
    profile.neighborhoods,
    tier,
    archetype,
  )

  return {
    origin: origin || undefined,
    destination,
    guideName: profile.name,
    matched: Boolean(matchedProfile),
    archetype,
    dateRange:
      daysCount === 1 ? formatShortDate(start) : `${formatShortDate(start)} – ${formatShortDate(end)}`,
    daysCount,
    travelers,
    budgetLabel: input.budget?.trim() ? input.budget.trim() : 'Flexible budget',
    gettingThere: buildGettingThereNote(origin, destination, profile.arrival.morning),
    lodgingVibe: profile.lodging[tier],
    whereToStay: profile.neighborhoods,
    hotels,
    days,
    activities: profile.activities,
    notes,
  }
}

export function describeGuideMatch(itinerary: TripItinerary): string {
  if (itinerary.matched) return `Built from the local guide for ${itinerary.guideName}`
  return `Not in the local guide yet. This is a general ${ARCHETYPE_LABEL[itinerary.archetype ?? 'city']} framework.`
}

export function formatItineraryAsText(itinerary: TripItinerary): string {
  const header = itinerary.origin
    ? `Trip Plan: ${itinerary.origin} → ${itinerary.destination}`
    : `Trip Plan: ${itinerary.destination}`
  const lines = [
    header,
    `${itinerary.dateRange} (${itinerary.daysCount} ${itinerary.daysCount === 1 ? 'day' : 'days'}) · ${itinerary.travelers} ${itinerary.travelers === 1 ? 'traveler' : 'travelers'} · ${itinerary.budgetLabel}`,
    '',
    `Getting there: ${itinerary.gettingThere}`,
    '',
    `Lodging vibe: ${itinerary.lodgingVibe}`,
    '',
    'Where to stay:',
    ...itinerary.hotels.map((h) => `  • ${h.name} (${h.neighborhood}) — ${h.why}`),
    '',
    'Daily highlights:',
    ...itinerary.days.flatMap((d) => [
      `Day ${d.day} (${d.dateLabel}): ${d.title}`,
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
