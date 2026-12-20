import { getCityByKey, resolveCity, type ResolvedCity } from '../data/cityIndex'
import { distanceBetweenCities } from '../data/destinationDistances'

export type TransportMode = 'Fly' | 'Train' | 'Drive'

export interface RouteLeg {
  from: string
  to: string
  mode: TransportMode
  duration: string
  distanceKm?: number
  approximate?: boolean
  note: string
}

interface Estimate {
  mode: TransportMode
  low: number
  high?: number
  detail?: string
  note: string
}

// Typical average rail speeds including stops; a pair uses the slower country.
const RAIL_SPEED_KMH: Record<string, number> = {
  France: 200,
  Spain: 190,
  Italy: 170,
  Germany: 150,
  Belgium: 150,
  Netherlands: 150,
  'United Kingdom': 130,
  Switzerland: 130,
  Poland: 120,
  Denmark: 120,
  Sweden: 120,
  Austria: 110,
  Portugal: 100,
  'Czech Republic': 90,
  Hungary: 90,
}
const HIGH_SPEED_RAIL = new Set(['France', 'Spain', 'Italy', 'Germany', 'Belgium', 'Netherlands'])
const ASIA_HIGH_SPEED_RAIL = new Set(['China', 'South Korea', 'Taiwan'])

function formatHours(hours: number): string {
  const totalMinutes = Math.max(30, Math.round((hours * 60) / 15) * 15)
  const h = Math.floor(totalMinutes / 60)
  const m = totalMinutes % 60
  if (h === 0) return `${m}m`
  if (m === 0) return `${h}h`
  return `${h}h ${m}m`
}

function formatEstimate(estimate: Estimate): string {
  const core =
    estimate.high !== undefined && Math.round(estimate.high) > Math.round(estimate.low)
      ? `~${Math.round(estimate.low)}–${Math.round(estimate.high)}h`
      : `~${formatHours(estimate.low)}`
  return estimate.detail ? `${core} · ${estimate.detail}` : core
}

function airHours(distKm: number): number {
  const cruise = distKm > 6000 ? 850 : distKm > 2500 ? 820 : 780
  return distKm / cruise + 0.6
}

function railHours(a: ResolvedCity, b: ResolvedCity, distKm: number): number {
  const speed = Math.min(RAIL_SPEED_KMH[a.country] ?? 100, RAIL_SPEED_KMH[b.country] ?? 100)
  return (distKm * 1.12) / speed + 0.3
}

function driveHours(distKm: number, zone: ResolvedCity['zone']): number {
  const speed = zone === 'us' || zone === 'canada' ? 95 : zone === 'europe' ? 85 : 75
  return (distKm * 1.2) / speed
}

function groundEstimate(a: ResolvedCity, b: ResolvedCity, distKm: number): Estimate | null {
  const access = (a.accessHours ?? 0) + (b.accessHours ?? 0)
  const sameLandmass = a.landmass === b.landmass

  if (distKm < 25) {
    return { mode: 'Drive', low: Math.max(0.5, driveHours(distKm, a.zone)) + access, note: 'Same area—a quick taxi, rideshare, or local transit ride.' }
  }

  if (a.eurostar && b.eurostar && (a.key === 'london' || b.key === 'london')) {
    return {
      mode: 'Train',
      low: (distKm * 1.15) / 165 + 0.25,
      note: 'Eurostar runs city center to city center—faster than flying once you count airport time.',
    }
  }

  if (!sameLandmass) return null

  if (a.zone === 'japan' && b.zone === 'japan' && distKm <= 800) {
    return {
      mode: 'Train',
      low: (distKm * 1.12) / 200 + 0.3 + access,
      note: 'Take the Shinkansen bullet train—frequent, punctual, and downtown to downtown.',
    }
  }

  if (a.neCorridor && b.neCorridor) {
    return {
      mode: 'Train',
      low: (distKm * 1.12) / 110 + 0.25 + access,
      note: 'Amtrak Acela or Northeast Regional beats flying door to door between downtown stations.',
    }
  }

  const shortHop = a.zone === 'europe' ? 100 : 150
  if (distKm <= shortHop) {
    return {
      mode: 'Drive',
      low: driveHours(distKm, a.zone) + access,
      note: 'Short hop—a rental car, private transfer, or regional train all work well.',
    }
  }

  if (a.zone === 'europe' && b.zone === 'europe') {
    const maxRail = HIGH_SPEED_RAIL.has(a.country) && HIGH_SPEED_RAIL.has(b.country) ? 800 : 550
    const hours = railHours(a, b, distKm) + access
    if (distKm <= maxRail && hours <= 6.5) {
      return {
        mode: 'Train',
        low: hours,
        note: 'Rail is the easy call here—comfortable, scenic, and no airport security lines.',
      }
    }
  }

  if (
    a.country === b.country &&
    ASIA_HIGH_SPEED_RAIL.has(a.country) &&
    distKm <= 1300
  ) {
    return {
      mode: 'Train',
      low: (distKm * 1.12) / 250 + 0.3,
      note: 'High-speed rail is fast and frequent on this route—often quicker than flying door to door.',
    }
  }

  const americas = ['us', 'canada', 'latam']
  if (americas.includes(a.zone) && americas.includes(b.zone) && distKm <= 400) {
    return {
      mode: 'Drive',
      low: driveHours(distKm, a.zone) + access,
      note: 'Easy road-trip distance—driving gives you flexibility to stop along the way.',
    }
  }

  if (distKm <= 300) {
    return {
      mode: 'Drive',
      low: driveHours(distKm, a.zone) + access,
      note: 'Manageable by road—book a private transfer or rental car.',
    }
  }

  return null
}

function windFactor(a: ResolvedCity, b: ResolvedCity, distKm: number): number {
  if (distKm < 2500 || distKm > 12000) return 1
  const deltaLon = ((b.lon - a.lon + 540) % 360) - 180
  return deltaLon < 0 ? 1.1 : 0.95
}

function flightEstimate(a: ResolvedCity, b: ResolvedCity, distKm: number): Estimate {
  const air = airHours(distKm) * windFactor(a, b, distKm)
  const bothHubs = Boolean(a.hub && b.hub)
  const bothGlobal = a.hub === 'global' && b.hub === 'global'

  const nonstop = (note: string): Estimate => ({ mode: 'Fly', low: air, detail: 'nonstop', note })
  const oneStop: Estimate = {
    mode: 'Fly',
    low: air * 1.04 + 1.5,
    high: air * 1.12 + 3,
    detail: '1 stop',
    note: 'Most itineraries connect once through a major hub—leave at least 90 minutes for international transfers.',
  }

  if (distKm < 4000) {
    return {
      mode: 'Fly',
      low: air,
      note: 'Flying is fastest for this distance—aim for a morning departure to keep the afternoon free.',
    }
  }
  if (distKm <= 7000) {
    return bothHubs
      ? nonstop('Nonstop service is common on this route—book early for the best schedules and fares.')
      : oneStop
  }
  if (distKm <= 12000) {
    return bothGlobal
      ? nonstop('Long-haul nonstop between major hubs—pick an overnight departure to help with jet lag.')
      : oneStop
  }
  if (bothGlobal && distKm <= 15500) {
    return nonstop('Ultra-long-haul nonstop—one of the longest flights in service, so book a good seat.')
  }
  return {
    mode: 'Fly',
    low: air * 1.03 + 1.75,
    high: air * 1.12 + 3.5,
    detail: '1–2 stops',
    note: 'Ultra-long-haul trip with at least one connection—pick a single-stop routing through a major hub and plan a light arrival day.',
  }
}

function resolveGateway(city: ResolvedCity): { city: ResolvedCity; hours: number } {
  if (!city.gateway) return { city, hours: 0 }
  const gateway = getCityByKey(city.gateway.key)
  return gateway ? { city: { ...gateway, approximate: false }, hours: city.gateway.hours } : { city, hours: 0 }
}

export function recommendLeg(fromLabel: string, toLabel: string): RouteLeg {
  const from = resolveCity(fromLabel)
  const to = resolveCity(toLabel)

  if (!from || !to) {
    const missing = !from ? fromLabel : toLabel
    return {
      from: fromLabel,
      to: toLabel,
      mode: 'Fly',
      duration: 'Check route times',
      note: `Couldn't place "${missing}". Pick a city from the suggestions or add a country or state (for example, "Zermatt, Switzerland" or "Boise, ID").`,
    }
  }

  const distanceKm = distanceBetweenCities(from, to)
  const approximate = from.approximate || to.approximate
  const approxPrefix = approximate
    ? `Approximate—based on ${[from, to]
        .filter((c) => c.approximate)
        .map((c) => c.approximateBasis)
        .join(' and ')}. `
    : ''

  if (approximate && distanceKm < 150) {
    return {
      from: fromLabel,
      to: toLabel,
      mode: from.zone === 'europe' || from.zone === 'japan' ? 'Train' : 'Drive',
      duration: 'Varies by town',
      distanceKm,
      approximate,
      note: `${approxPrefix}Likely an overland trip—check local train or driving times for the exact towns.`,
    }
  }

  const ground = groundEstimate(from, to, distanceKm)
  if (ground) {
    return {
      from: fromLabel,
      to: toLabel,
      mode: ground.mode,
      duration: formatEstimate(ground),
      distanceKm,
      approximate,
      note: approxPrefix + ground.note,
    }
  }

  const origin = resolveGateway(from)
  const destination = resolveGateway(to)
  const transfer = origin.hours + destination.hours

  if (origin.city.key === destination.city.key) {
    return {
      from: fromLabel,
      to: toLabel,
      mode: from.zone === 'europe' || from.zone === 'japan' ? 'Train' : 'Drive',
      duration: `~${formatHours(Math.max(transfer, driveHours(distanceKm, from.zone)))}`,
      distanceKm,
      approximate,
      note: `${approxPrefix}Both stops connect through ${origin.city.city}—go overland rather than flying.`,
    }
  }
  const flight = flightEstimate(origin.city, destination.city, distanceBetweenCities(origin.city, destination.city))

  const transferNotes = [
    origin.hours ? `No airport in ${from.city}—allow ~${formatHours(origin.hours)} to reach ${origin.city.city}.` : '',
    destination.hours ? `From ${destination.city.city}, allow ~${formatHours(destination.hours)} onward to ${to.city}.` : '',
  ].filter(Boolean)

  const total: Estimate = transfer
    ? {
        ...flight,
        low: flight.low + transfer,
        high: flight.high !== undefined ? flight.high + transfer : undefined,
        detail: [flight.detail, 'incl. transfer'].filter(Boolean).join(', '),
      }
    : flight

  return {
    from: fromLabel,
    to: toLabel,
    mode: 'Fly',
    duration: formatEstimate(total),
    distanceKm,
    approximate,
    note: [approxPrefix + flight.note, ...transferNotes].join(' '),
  }
}
