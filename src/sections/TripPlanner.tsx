import { AnimatePresence, motion } from 'motion/react'
import { useState, type FormEvent } from 'react'
import { Section } from '../components/layout/Section'
import { Card } from '../components/ui/Card'
import { Reveal } from '../components/ui/Reveal'
import { Tag } from '../components/ui/Tag'
import {
  GUIDE_DESTINATION_COUNT,
  TRIP_PRESETS,
  describeGuideMatch,
  formatItineraryAsText,
  generateItinerary,
  type TripItinerary,
} from '../lib/tripPlanner'
import { usePrefersReducedMotion } from '../lib/usePrefersReducedMotion'

function toIsoDate(offsetDays: number): string {
  const d = new Date()
  d.setDate(d.getDate() + offsetDays)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

const DEFAULT_START = toIsoDate(30)
const DEFAULT_END = toIsoDate(33)

export function TripPlanner() {
  const reduceMotion = usePrefersReducedMotion()
  const [origin, setOrigin] = useState('')
  const [destination, setDestination] = useState('')
  const [startDate, setStartDate] = useState(DEFAULT_START)
  const [endDate, setEndDate] = useState(DEFAULT_END)
  const [travelers, setTravelers] = useState('2')
  const [budget, setBudget] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [itinerary, setItinerary] = useState<TripItinerary | null>(null)
  const [copied, setCopied] = useState(false)

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!destination.trim()) {
      setError('Enter a destination to build your itinerary.')
      return
    }
    if (!startDate || !endDate) {
      setError('Choose both a start date and an end date.')
      return
    }
    if (endDate < startDate) {
      setError('End date needs to be on or after the start date.')
      return
    }

    setError(null)
    setCopied(false)
    setItinerary(
      generateItinerary({
        origin,
        destination,
        startDate,
        endDate,
        travelers: Number(travelers) || 1,
        budget,
      }),
    )
  }

  const applyPreset = (preset: (typeof TRIP_PRESETS)[number]) => {
    setDestination(preset.destination)
    setTravelers(String(preset.travelers))
    setBudget(preset.budget)
    setError(null)
    setCopied(false)
    setItinerary(
      generateItinerary({
        origin,
        destination: preset.destination,
        startDate,
        endDate,
        travelers: preset.travelers,
        budget: preset.budget,
      }),
    )
  }

  const handleCopy = async () => {
    if (!itinerary) return
    try {
      await navigator.clipboard.writeText(formatItineraryAsText(itinerary))
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard unavailable; ignore quietly.
    }
  }

  const inputClass =
    'mt-1.5 block min-h-12 w-full min-w-0 appearance-none rounded-xl border border-border bg-bg px-3.5 py-2.5 text-base text-fg placeholder:text-fg-muted/70 transition-colors focus:border-accent focus:outline-none sm:min-h-0 sm:text-sm'

  return (
    <Section
      id="trip-planner"
      eyebrow="Trip Planner"
      title="Plan your next getaway"
      description={`I love organizing trips for friends and family. Enter a destination and dates for a day-by-day outline. ${GUIDE_DESTINATION_COUNT} popular destinations have detailed local guides.`}
    >
      <div className="grid items-start gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <Reveal>
          <Card>
            <div className="mb-5">
              <p className="text-xs font-medium tracking-wide text-fg-muted uppercase">
                Quick-fill ideas
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {TRIP_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => applyPreset(preset)}
                    className="min-h-10 rounded-full border border-border bg-surface-muted px-3.5 py-2 text-[13px] font-medium text-fg-muted transition-colors hover:border-accent/50 hover:text-fg sm:min-h-0 sm:px-3 sm:py-1 sm:text-xs"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="trip-origin" className="block text-sm font-medium text-fg">
                    From
                  </label>
                  <input
                    id="trip-origin"
                    type="text"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    placeholder="e.g., Chicago, IL or ORD"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="trip-destination" className="block text-sm font-medium text-fg">
                    Destination
                  </label>
                  <input
                    id="trip-destination"
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="e.g., Lisbon, Portugal"
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="trip-start" className="block text-sm font-medium text-fg">
                    Start date
                  </label>
                  <input
                    id="trip-start"
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="trip-end" className="block text-sm font-medium text-fg">
                    End date
                  </label>
                  <input
                    id="trip-end"
                    type="date"
                    value={endDate}
                    min={startDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="trip-travelers" className="block text-sm font-medium text-fg">
                    Travelers
                  </label>
                  <input
                    id="trip-travelers"
                    type="number"
                    min={1}
                    max={20}
                    value={travelers}
                    onChange={(e) => setTravelers(e.target.value)}
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="trip-budget" className="block text-sm font-medium text-fg">
                    Budget <span className="font-normal text-fg-muted">(optional)</span>
                  </label>
                  <input
                    id="trip-budget"
                    type="text"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    placeholder="e.g., $3,500"
                    className={inputClass}
                  />
                </div>
              </div>

              {error && (
                <p role="alert" className="text-sm font-medium text-fg">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="mt-2 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-base font-medium text-accent-fg shadow-[0_0_0_1px_var(--glow),0_8px_28px_-8px_var(--glow-strong)] transition-all sm:text-sm duration-200 hover:brightness-110 active:scale-[0.99]"
              >
                Build itinerary
                <span aria-hidden="true">→</span>
              </button>
            </form>
          </Card>
        </Reveal>

        <Reveal delay={0.08}>
          <AnimatePresence mode="wait">
            {itinerary ? (
              <motion.div
                key={`${itinerary.origin ?? ''}-${itinerary.destination}-${itinerary.dateRange}-${itinerary.travelers}`}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <Card className="space-y-6">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5">
                    <div>
                      <p className="text-xs font-medium tracking-wide text-fg-muted uppercase">
                        Your itinerary outline
                      </p>
                      <h3 className="mt-1 text-2xl font-semibold text-fg">
                        {itinerary.origin
                          ? `${itinerary.origin} → ${itinerary.destination}`
                          : itinerary.destination}
                      </h3>
                      <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-fg-muted">
                        <span
                          aria-hidden="true"
                          className={
                            itinerary.matched
                              ? 'size-1.5 rounded-full bg-accent'
                              : 'size-1.5 rounded-full border border-fg-muted'
                          }
                        />
                        {describeGuideMatch(itinerary)}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <Tag>{itinerary.dateRange}</Tag>
                        <Tag>
                          {itinerary.daysCount} {itinerary.daysCount === 1 ? 'day' : 'days'}
                        </Tag>
                        <Tag>
                          {itinerary.travelers}{' '}
                          {itinerary.travelers === 1 ? 'traveler' : 'travelers'}
                        </Tag>
                        <Tag>{itinerary.budgetLabel}</Tag>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="min-h-11 rounded-full border border-border bg-surface-muted px-4 py-2 text-xs font-medium text-fg transition-colors hover:border-accent/50 sm:min-h-0 sm:px-3.5 sm:py-1.5"
                    >
                      {copied ? 'Copied!' : 'Copy outline'}
                    </button>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold tracking-wide text-fg uppercase">
                      Getting there
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
                      {itinerary.gettingThere}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold tracking-wide text-fg uppercase">
                      Lodging vibe
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
                      {itinerary.lodgingVibe}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold tracking-wide text-fg uppercase">
                      Where to stay
                    </h4>
                    <ul className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
                      {itinerary.hotels.map((hotel) => (
                        <li
                          key={hotel.name}
                          className="rounded-xl border border-border bg-surface-muted/60 p-3"
                        >
                          <p className="text-xs font-semibold text-fg">{hotel.name}</p>
                          <p className="mt-0.5 text-[11px] font-medium text-fg-muted">
                            {hotel.neighborhood}
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-fg-muted">
                            {hotel.why}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold tracking-wide text-fg uppercase">
                      Daily highlights
                    </h4>
                    <ol className="mt-3 space-y-3">
                      {itinerary.days.map((day) => (
                        <li
                          key={day.day}
                          className="rounded-xl border border-border bg-surface-muted/60 p-4"
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="font-display text-sm font-semibold text-fg">
                              Day {day.day}: {day.title}
                            </span>
                            <span className="text-xs text-fg-muted">{day.dateLabel}</span>
                          </div>
                          <ul className="mt-2 space-y-1 text-xs leading-relaxed text-fg-muted">
                            <li>
                              <strong className="font-medium text-fg">Morning:</strong>{' '}
                              {day.morning}
                            </li>
                            <li>
                              <strong className="font-medium text-fg">Afternoon:</strong>{' '}
                              {day.afternoon}
                            </li>
                            <li>
                              <strong className="font-medium text-fg">Evening:</strong>{' '}
                              {day.evening}
                            </li>
                          </ul>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="border-t border-border pt-5">
                    <h4 className="text-xs font-semibold tracking-wide text-fg uppercase">
                      Activity ideas
                    </h4>
                    <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                      {itinerary.activities.map((activity) => (
                        <li
                          key={activity.text}
                          className="flex items-start gap-2 text-xs leading-relaxed text-fg-muted"
                        >
                          <Tag className="shrink-0 px-2 py-0 text-[10px]">{activity.category}</Tag>
                          <span>{activity.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-border pt-5">
                    <h4 className="text-xs font-semibold tracking-wide text-fg uppercase">
                      Practical notes
                    </h4>
                    <dl className="mt-2.5 space-y-2.5 text-xs leading-relaxed">
                      {itinerary.notes.map((note) => (
                        <div key={note.label}>
                          <dt className="font-medium text-fg">{note.label}</dt>
                          <dd className="mt-0.5 text-fg-muted">{note.text}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </Card>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0 }}
              >
                <Card className="flex min-h-[380px] flex-col items-center justify-center border-dashed text-center">
                  <p className="font-display text-lg font-semibold text-fg">
                    Where are we headed?
                  </p>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-fg-muted">
                    Fill in your trip details on the left—or tap one of the quick-fill ideas—to
                    generate a day-by-day outline with lodging vibes, activities, and travel notes.
                  </p>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </Section>
  )
}
