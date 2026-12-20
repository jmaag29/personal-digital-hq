import { AnimatePresence, motion } from 'motion/react'
import { useState, type FormEvent, type ReactNode } from 'react'
import { Section } from '../components/layout/Section'
import { Card } from '../components/ui/Card'
import { Reveal } from '../components/ui/Reveal'
import { Tag } from '../components/ui/Tag'
import { CityAutocomplete } from '../components/ui/CityAutocomplete'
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
const DEFAULT_END = toIsoDate(36)
const MAX_STOPS = 5
const SAVED_TRIP_KEY = 'trip-planner:saved-trip'

interface TripForm {
  origin: string
  destinations: string[]
  startDate: string
  endDate: string
  travelers: string
  budget: string
}

interface SavedTrip {
  version: 1
  savedAt: string
  form: TripForm
  itinerary: TripItinerary
}

function loadSavedTrip(): SavedTrip | null {
  try {
    const raw = localStorage.getItem(SAVED_TRIP_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as SavedTrip
    const it = parsed?.itinerary
    const valid =
      parsed?.version === 1 &&
      typeof it?.routeLabel === 'string' &&
      [it.days, it.routeLegs, it.seasonWeather, it.hotels, it.activities, it.notes].every(Array.isArray)
    return valid ? parsed : null
  } catch {
    return null
  }
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    try {
      const area = document.createElement('textarea')
      area.value = text
      area.setAttribute('readonly', '')
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      const ok = document.execCommand('copy')
      area.remove()
      return ok
    } catch {
      return false
    }
  }
}

function formatSavedAt(iso: string): string {
  return new Date(iso).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}

function ResultHeading({ children }: { children: ReactNode }) {
  return (
    <div className="mb-3 flex items-center gap-3">
      <h4 className="font-mono text-[11px] font-medium tracking-[0.16em] text-fg-muted uppercase">
        {children}
      </h4>
      <span aria-hidden="true" className="h-px flex-1 bg-linear-to-r from-border to-transparent" />
    </div>
  )
}

const actionButtonClass =
  'inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition-colors sm:min-h-9 sm:px-3.5 sm:py-1.5'

export function TripPlanner() {
  const reduceMotion = usePrefersReducedMotion()
  const [initialSaved] = useState(loadSavedTrip)
  const [origin, setOrigin] = useState(initialSaved?.form.origin ?? '')
  const [destinations, setDestinations] = useState<string[]>(
    initialSaved?.form.destinations.length ? initialSaved.form.destinations : [''],
  )
  const [startDate, setStartDate] = useState(initialSaved?.form.startDate ?? DEFAULT_START)
  const [endDate, setEndDate] = useState(initialSaved?.form.endDate ?? DEFAULT_END)
  const [travelers, setTravelers] = useState(initialSaved?.form.travelers ?? '2')
  const [budget, setBudget] = useState(initialSaved?.form.budget ?? '')
  const [error, setError] = useState<string | null>(null)
  const [itinerary, setItinerary] = useState<TripItinerary | null>(
    initialSaved?.itinerary ?? null,
  )
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle')
  const [savedTrip, setSavedTrip] = useState<SavedTrip | null>(initialSaved)
  const [showingSaved, setShowingSaved] = useState(Boolean(initialSaved))
  const [saveError, setSaveError] = useState(false)

  const showItinerary = (next: TripItinerary) => {
    setItinerary(next)
    setCopyState('idle')
    setShowingSaved(false)
    setSaveError(false)
  }

  const updateDestination = (index: number, value: string) => {
    setDestinations((prev) => prev.map((item, i) => (i === index ? value : item)))
  }

  const addDestination = () => {
    setDestinations((prev) => (prev.length < MAX_STOPS ? [...prev, ''] : prev))
  }

  const removeDestination = (index: number) => {
    setDestinations((prev) => (prev.length > 1 ? prev.filter((_, i) => i !== index) : prev))
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const cleaned = destinations.map((d) => d.trim()).filter(Boolean)
    if (cleaned.length === 0) {
      setError('Enter at least one destination to build your itinerary.')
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
    showItinerary(
      generateItinerary({
        origin,
        destinations: cleaned,
        startDate,
        endDate,
        travelers: Number(travelers) || 1,
        budget,
      }),
    )
  }

  const applyPreset = (preset: (typeof TRIP_PRESETS)[number]) => {
    const nextOrigin = preset.origin ?? origin
    if (preset.origin) setOrigin(preset.origin)
    setDestinations([...preset.destinations])
    setTravelers(String(preset.travelers))
    setBudget(preset.budget)
    setError(null)
    showItinerary(
      generateItinerary({
        origin: nextOrigin,
        destinations: preset.destinations,
        startDate,
        endDate,
        travelers: preset.travelers,
        budget: preset.budget,
      }),
    )
  }

  const handleCopy = async () => {
    if (!itinerary) return
    const ok = await copyText(formatItineraryAsText(itinerary))
    setCopyState(ok ? 'copied' : 'error')
    setTimeout(() => setCopyState('idle'), 2500)
  }

  const handleSave = () => {
    if (!itinerary) return
    const trip: SavedTrip = {
      version: 1,
      savedAt: new Date().toISOString(),
      form: { origin, destinations, startDate, endDate, travelers, budget },
      itinerary,
    }
    try {
      localStorage.setItem(SAVED_TRIP_KEY, JSON.stringify(trip))
      setSavedTrip(trip)
      setShowingSaved(true)
      setSaveError(false)
    } catch {
      setSaveError(true)
    }
  }

  const handleOpenSaved = () => {
    if (!savedTrip) return
    const { form } = savedTrip
    setOrigin(form.origin)
    setDestinations(form.destinations.length ? form.destinations : [''])
    setStartDate(form.startDate)
    setEndDate(form.endDate)
    setTravelers(form.travelers)
    setBudget(form.budget)
    setError(null)
    setItinerary(savedTrip.itinerary)
    setCopyState('idle')
    setShowingSaved(true)
  }

  const handleClearSaved = () => {
    try {
      localStorage.removeItem(SAVED_TRIP_KEY)
    } catch {
      // Storage unavailable; nothing to clear.
    }
    setSavedTrip(null)
    setShowingSaved(false)
  }

  const inputClass =
    'mt-1.5 block min-h-12 w-full min-w-0 appearance-none rounded-xl border border-border bg-bg px-3.5 py-2.5 text-base text-fg placeholder:text-fg-muted/70 transition-colors focus:border-accent focus:outline-none sm:min-h-0 sm:text-sm'

  const isMultiStop = (itinerary?.destinations.length ?? 0) > 1

  return (
    <Section
      id="trip-planner"
      eyebrow="Trip Planner"
      title="Plan your next getaway"
      description={`I love organizing trips for friends and family. Plan a single city or chain multiple stops together for smart transport picks and a day-by-day outline. ${GUIDE_DESTINATION_COUNT} popular destinations have detailed local guides.`}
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
              <div>
                <label htmlFor="trip-origin" className="block text-sm font-medium text-fg">
                  From <span className="font-normal text-fg-muted">(optional)</span>
                </label>
                <CityAutocomplete
                  id="trip-origin"
                  value={origin}
                  onChange={setOrigin}
                  placeholder="e.g., Philadelphia, PA or ORD"
                  className={inputClass}
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="trip-dest-0" className="block text-sm font-medium text-fg">
                    {destinations.length > 1 ? 'Destinations' : 'Destination'}
                  </label>
                  {destinations.length < MAX_STOPS && (
                    <button
                      type="button"
                      onClick={addDestination}
                      className="inline-flex min-h-9 items-center gap-1 rounded-full border border-border bg-surface-muted px-3 py-1 text-xs font-medium text-fg transition-colors hover:border-accent/50 sm:min-h-0"
                    >
                      <span aria-hidden="true">+</span> Add stop
                    </button>
                  )}
                </div>

                {destinations.map((dest, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CityAutocomplete
                      id={`trip-dest-${index}`}
                      value={dest}
                      onChange={(value) => updateDestination(index, value)}
                      placeholder={
                        index === 0
                          ? 'e.g., Rome, Italy'
                          : index === 1
                            ? 'e.g., Florence, Italy'
                            : `Stop ${index + 1}`
                      }
                      required={index === 0}
                      aria-label={destinations.length > 1 ? `Destination ${index + 1}` : 'Destination'}
                      className={`${inputClass} mt-0`}
                    />
                    {destinations.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeDestination(index)}
                        aria-label={`Remove destination ${index + 1}`}
                        className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-muted text-fg-muted transition-colors hover:border-accent/50 hover:text-fg sm:size-10"
                      >
                        ×
                      </button>
                    )}
                  </div>
                ))}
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
                className="mt-2 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-base font-medium text-accent-fg shadow-[0_0_0_1px_var(--glow),0_8px_28px_-8px_var(--glow-strong)] transition-all duration-200 hover:brightness-110 active:scale-[0.99] sm:text-sm"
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
                key={`${itinerary.routeLabel}-${itinerary.dateRange}-${itinerary.travelers}`}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <Card className="space-y-8 p-5 sm:p-7">
                  <div className="border-b border-border pb-6">
                    <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-fg-muted uppercase">
                      Your itinerary
                    </p>
                    <h3 className="mt-2 text-2xl leading-tight font-semibold tracking-tight text-fg sm:text-[1.7rem]">
                      {itinerary.routeLabel}
                    </h3>
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-fg-muted">
                      <span
                        aria-hidden="true"
                        className={
                          itinerary.matched
                            ? 'size-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--glow)]'
                            : 'size-1.5 rounded-full border border-fg-muted'
                        }
                      />
                      {describeGuideMatch(itinerary)}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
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

                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={handleCopy}
                        className={`${actionButtonClass} border-accent bg-accent text-accent-fg shadow-[0_0_18px_-6px_var(--glow-strong)] hover:opacity-90`}
                      >
                        {copyState === 'copied'
                          ? 'Copied ✓'
                          : copyState === 'error'
                            ? 'Copy failed'
                            : 'Copy itinerary'}
                      </button>
                      <button
                        type="button"
                        onClick={handleSave}
                        disabled={showingSaved}
                        className={`${actionButtonClass} border-border bg-surface-muted text-fg hover:border-accent/50 disabled:cursor-default disabled:opacity-100`}
                      >
                        {showingSaved ? 'Saved ✓' : savedTrip ? 'Save (replace saved)' : 'Save trip'}
                      </button>
                      {savedTrip && !showingSaved && (
                        <button
                          type="button"
                          onClick={handleOpenSaved}
                          className={`${actionButtonClass} border-transparent text-fg-muted hover:text-fg`}
                        >
                          Open saved trip
                        </button>
                      )}
                    </div>
                    <p aria-live="polite" className="mt-2.5 min-h-4 text-[11px] text-fg-muted">
                      {saveError ? (
                        'Couldn’t save—your browser may be blocking storage.'
                      ) : savedTrip ? (
                        <>
                          Saved on this device · {formatSavedAt(savedTrip.savedAt)}{' '}
                          <button
                            type="button"
                            onClick={handleClearSaved}
                            className="ml-1 underline decoration-border underline-offset-2 hover:text-fg"
                          >
                            Clear
                          </button>
                        </>
                      ) : (
                        'Save this trip to keep it after a refresh.'
                      )}
                    </p>
                  </div>

                  {itinerary.routeLegs.length > 0 ? (
                    <div>
                      <ResultHeading>Route &amp; transport</ResultHeading>
                      <ol className="space-y-2.5">
                        {itinerary.routeLegs.map((leg, i) => (
                          <li
                            key={`${leg.from}-${leg.to}-${i}`}
                            className="rounded-xl border border-border bg-surface-muted/50 p-4"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-xs font-semibold text-fg">
                                {leg.from} → {leg.to}
                              </span>
                              <div className="flex items-center gap-2">
                                <Tag className="px-2.5 py-0.5 text-[11px]">{leg.mode}</Tag>
                                <span className="font-mono text-[11px] text-fg-muted">
                                  {leg.duration}
                                  {leg.distanceKm ? (
                                    <span className="text-fg-muted/70">
                                      {' '}
                                      · {leg.approximate ? '≈' : ''}
                                      {leg.distanceKm.toLocaleString()} km
                                    </span>
                                  ) : null}
                                </span>
                              </div>
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-fg-muted">
                              {leg.note}
                            </p>
                          </li>
                        ))}
                      </ol>
                    </div>
                  ) : (
                    <div>
                      <ResultHeading>Getting there</ResultHeading>
                      <p className="text-sm leading-relaxed text-fg-muted">
                        {itinerary.gettingThere}
                      </p>
                    </div>
                  )}

                  <div>
                    <ResultHeading>Season &amp; weather</ResultHeading>
                    <ul className="space-y-2.5">
                      {itinerary.seasonWeather.map((sw, i) => (
                        <li
                          key={`${sw.destination}-${i}`}
                          className="rounded-xl border border-accent/20 bg-accent-soft/40 p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-fg">
                              {sw.destination}
                            </span>
                            <Tag className="px-2.5 py-0.5 text-[11px]">{sw.badge}</Tag>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-fg-muted">
                            {sw.summary}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <ResultHeading>Where to stay</ResultHeading>
                    <p className="mb-3 text-sm leading-relaxed text-fg-muted">
                      {itinerary.lodgingVibe}
                    </p>
                    <ul className="grid gap-2.5 sm:grid-cols-3">
                      {itinerary.hotels.map((hotel) => (
                        <li
                          key={`${hotel.destination}-${hotel.name}`}
                          className="flex flex-col rounded-xl border border-border bg-surface-muted/50 p-3.5 transition-colors hover:border-accent/40"
                        >
                          <p className="text-[13px] leading-snug font-semibold text-fg">
                            {hotel.name}
                          </p>
                          <p className="mt-1 font-mono text-[10px] tracking-wide text-fg-muted uppercase">
                            {isMultiStop
                              ? `${hotel.destination} · ${hotel.neighborhood}`
                              : hotel.neighborhood}
                          </p>
                          <p className="mt-2 text-xs leading-relaxed text-fg-muted">
                            {hotel.why}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <ResultHeading>Day by day</ResultHeading>
                    <ol className="relative space-y-3 before:pointer-events-none before:absolute before:top-4 before:bottom-4 before:left-[15px] before:w-px before:bg-linear-to-b before:from-accent/50 before:via-border before:to-transparent">
                      {itinerary.days.map((day) => (
                        <li key={day.day} className="relative pl-11">
                          <span
                            aria-hidden="true"
                            className="absolute top-3.5 left-0 inline-flex size-8 items-center justify-center rounded-full border border-border bg-surface font-mono text-[11px] font-semibold text-fg shadow-[0_0_12px_-4px_var(--glow)]"
                          >
                            {day.day}
                          </span>
                          <div className="rounded-xl border border-border bg-surface-muted/50 p-4">
                            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                              <h5 className="text-sm font-semibold tracking-tight text-fg">
                                {day.title}
                              </h5>
                              <span className="font-mono text-[11px] text-fg-muted">
                                {day.stopName ? `${day.stopName} · ` : ''}
                                {day.dateLabel}
                              </span>
                            </div>
                            <dl className="mt-3 grid gap-x-3 gap-y-1.5 text-xs leading-relaxed sm:grid-cols-[76px_1fr]">
                              {(
                                [
                                  ['Morning', day.morning],
                                  ['Afternoon', day.afternoon],
                                  ['Evening', day.evening],
                                ] as const
                              ).map(([label, text]) => (
                                <div key={label} className="contents">
                                  <dt className="font-mono text-[10px] tracking-wider text-fg-muted/80 uppercase sm:pt-0.5">
                                    {label}
                                  </dt>
                                  <dd className="mb-1.5 text-fg-muted sm:mb-0">{text}</dd>
                                </div>
                              ))}
                            </dl>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div>
                    <ResultHeading>Activity ideas</ResultHeading>
                    <ul className="grid gap-2 sm:grid-cols-2">
                      {itinerary.activities.map((activity) => (
                        <li
                          key={activity.text}
                          className="flex items-start gap-2.5 rounded-lg border border-border/70 px-3 py-2.5 text-xs leading-relaxed text-fg-muted"
                        >
                          <Tag className="shrink-0 px-2 py-0 text-[10px]">{activity.category}</Tag>
                          <span>{activity.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <ResultHeading>Practical notes</ResultHeading>
                    <dl className="grid gap-2.5 text-xs leading-relaxed sm:grid-cols-2">
                      {itinerary.notes.map((note) => (
                        <div
                          key={note.label}
                          className="rounded-xl border border-border bg-surface-muted/50 p-3.5"
                        >
                          <dt className="font-semibold text-fg">{note.label}</dt>
                          <dd className="mt-1 text-fg-muted">{note.text}</dd>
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
                transition={{ duration: 0.25 }}
              >
                <Card className="flex min-h-[320px] flex-col items-center justify-center border-dashed text-center">
                  <span
                    aria-hidden="true"
                    className="mb-4 inline-flex size-12 items-center justify-center rounded-2xl bg-accent-soft font-display text-lg font-semibold text-accent"
                  >
                    ✈
                  </span>
                  <h3 className="text-lg font-semibold text-fg">Where are we headed?</h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-fg-muted">
                    Fill in your trip details on the left—or tap one of the quick-fill ideas—to
                    generate a route with transport picks, hotels, and a day-by-day outline.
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
