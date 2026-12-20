export interface TripInput {
  destination: string
  startDate: string
  endDate: string
  travelers: number
  budget?: string
}

export interface DayPlan {
  day: number
  dateLabel: string
  title: string
  morning: string
  afternoon: string
  evening: string
}

export interface TripItinerary {
  destination: string
  dateRange: string
  daysCount: number
  travelers: number
  budgetLabel: string
  lodgingVibe: string
  days: DayPlan[]
  activities: string[]
  notes: string[]
}

export const TRIP_PRESETS: Array<{ label: string; destination: string; travelers: number; budget: string }> = [
  { label: 'Kraków, Poland', destination: 'Kraków, Poland', travelers: 2, budget: '$3,000' },
  { label: 'Amalfi Coast, Italy', destination: 'Amalfi Coast, Italy', travelers: 4, budget: '$6,500' },
  { label: 'Tokyo, Japan', destination: 'Tokyo, Japan', travelers: 2, budget: '$4,500' },
]

function parseLocalDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, (m || 1) - 1, d || 1)
}

function formatShortDate(date: Date): string {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function inferBudgetTier(budget?: string): 'value' | 'balanced' | 'elevated' {
  if (!budget?.trim()) return 'balanced'
  const numeric = Number(budget.replace(/[^0-9.]/g, ''))
  if (!Number.isFinite(numeric) || numeric === 0) return 'balanced'
  if (numeric < 1800) return 'value'
  if (numeric >= 5000) return 'elevated'
  return 'balanced'
}

export function generateItinerary(input: TripInput): TripItinerary {
  const destination = input.destination.trim()
  const start = parseLocalDate(input.startDate)
  const end = parseLocalDate(input.endDate)
  const rawDays = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1
  const daysCount = Math.min(Math.max(rawDays, 1), 10)
  const travelers = Math.max(1, Math.min(20, Math.round(input.travelers || 1)))
  const tier = inferBudgetTier(input.budget)

  const lodgingByTier: Record<typeof tier, string> = {
    value:
      travelers > 2
        ? `Bright, walkable apartment in a local neighborhood of ${destination} with a shared kitchen and easy transit access.`
        : `Clean, design-forward boutique guesthouse in central ${destination}—close to coffee shops and transit.`,
    balanced:
      travelers > 2
        ? `Spacious multi-bedroom stay or boutique hotel cluster in ${destination}'s historic center with a great common space for the group.`
        : `Well-located 4-star boutique hotel in ${destination} with standout breakfast, walkable streets, and a quiet room to recharge.`,
    elevated:
      travelers > 2
        ? `Curated private villa or luxury suite collection in ${destination} with concierge support and a terrace for evening hangouts.`
        : `Top-tier design hotel in ${destination} with skyline or water views, spa access, and effortless concierge reservations.`,
  }

  const dayTemplates: Array<{
    title: string
    morning: string
    afternoon: string
    evening: string
  }> = [
    {
      title: 'Arrival & First Impressions',
      morning: `Drop bags, grab espresso, and take an unhurried orientation walk through ${destination}'s main square.`,
      afternoon: `Hit one iconic landmark without rushing—let the group shake off travel fatigue and get the lay of the land.`,
      evening: `Welcome dinner at a lively neighborhood spot featuring ${destination}'s signature local dishes.`,
    },
    {
      title: 'Iconic Highlights & Hidden Corners',
      morning: `Early start at ${destination}'s top cultural or historic site before the crowds build.`,
      afternoon: `Wander the side streets, browse independent shops, and stop for a long, unhurried lunch.`,
      evening: `Golden-hour viewpoint followed by cocktails and dinner in an up-and-coming district.`,
    },
    {
      title: 'Local Flavor & Day Excursion',
      morning: `Visit a morning market or bakery crawl to taste local staples like a regular.`,
      afternoon: `Half-day excursion just outside central ${destination}—scenic views, nature, or a neighboring town.`,
      evening: `Relaxed evening back in town with casual street food or a cozy wine bar.`,
    },
    {
      title: 'Slow Pace & Personal Picks',
      morning: `Sleep in, grab a great coffee, and leave a few hours open for spontaneous exploring.`,
      afternoon: `Hands-on local experience—cooking class, guided food tour, or water/outdoor activity.`,
      evening: `Memorable group dinner at a reservation-worthy restaurant to celebrate the trip.`,
    },
    {
      title: 'Neighborhood Deep Dive',
      morning: `Explore a quieter residential district of ${destination} known for architecture and cafés.`,
      afternoon: `Museum, gallery, or park afternoon with zero schedule pressure.`,
      evening: `Sunset stroll and a low-key nightcap near your stay.`,
    },
  ]

  const days: DayPlan[] = Array.from({ length: daysCount }, (_, idx) => {
    const current = new Date(start)
    current.setDate(start.getDate() + idx)
    const isLast = idx === daysCount - 1 && daysCount > 1
    const template = isLast
      ? {
          title: 'Final Morning & Departure',
          morning: `Favorite coffee spot one last time, pick up a few thoughtful souvenirs, and pack without rushing.`,
          afternoon: `Final lunch in ${destination} before heading to the airport or train station.`,
          evening: `Smooth transit home with a camera roll full of highlights.`,
        }
      : dayTemplates[idx % dayTemplates.length]

    return {
      day: idx + 1,
      dateLabel: formatShortDate(current),
      ...template,
    }
  })

  const activities = [
    `Guided walking or food tour in ${destination}`,
    'Golden-hour viewpoint & photo walk',
    'Local morning market & café crawl',
    travelers > 2 ? 'Group dinner reservation with shared plates' : 'Reservation-worthy tasting menu night',
    `Half-day scenic excursion near ${destination}`,
  ]

  const notes = [
    travelers > 2
      ? `For a group of ${travelers}, lock in lodging and 1–2 anchor dinner reservations early so nobody is scrambling.`
      : `Book your top 1–2 must-do spots in ${destination} ahead of time and keep the rest of each day flexible.`,
    'Build in a 2-hour buffer on arrival day—jet lag and transit delays are much easier with zero rigid plans.',
    'Download offline maps and save restaurant pins before you leave so exploring stays effortless.',
  ]

  return {
    destination,
    dateRange:
      daysCount === 1
        ? formatShortDate(start)
        : `${formatShortDate(start)} – ${formatShortDate(end)}`,
    daysCount,
    travelers,
    budgetLabel: input.budget?.trim() ? input.budget.trim() : 'Flexible budget',
    lodgingVibe: lodgingByTier[tier],
    days,
    activities,
    notes,
  }
}

export function formatItineraryAsText(itinerary: TripItinerary): string {
  const lines = [
    `Trip Plan: ${itinerary.destination}`,
    `${itinerary.dateRange} (${itinerary.daysCount} ${itinerary.daysCount === 1 ? 'day' : 'days'}) · ${itinerary.travelers} ${itinerary.travelers === 1 ? 'traveler' : 'travelers'} · ${itinerary.budgetLabel}`,
    '',
    `Lodging Vibe: ${itinerary.lodgingVibe}`,
    '',
    'Daily Highlights:',
    ...itinerary.days.flatMap((d) => [
      `Day ${d.day} (${d.dateLabel}) — ${d.title}`,
      `  • Morning: ${d.morning}`,
      `  • Afternoon: ${d.afternoon}`,
      `  • Evening: ${d.evening}`,
    ]),
    '',
    'Activity Ideas:',
    ...itinerary.activities.map((a) => `  • ${a}`),
    '',
    'Travel Notes:',
    ...itinerary.notes.map((n) => `  • ${n}`),
  ]
  return lines.join('\n')
}
