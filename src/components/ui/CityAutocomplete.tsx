import { useId, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { searchCities } from '../../data/cityIndex'
import { cn } from '../../lib/cn'

interface CityAutocompleteProps {
  id: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
  required?: boolean
  'aria-label'?: string
}

export function CityAutocomplete({
  id,
  value,
  onChange,
  placeholder,
  className,
  required,
  'aria-label': ariaLabel,
}: CityAutocompleteProps) {
  const listboxId = useId()
  const listRef = useRef<HTMLUListElement>(null)
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)

  const suggestions = useMemo(() => searchCities(value), [value])
  const alreadySelected =
    suggestions.length === 1 && suggestions[0].label.toLowerCase() === value.trim().toLowerCase()
  const showList = open && suggestions.length > 0 && !alreadySelected

  const select = (label: string) => {
    onChange(label)
    setOpen(false)
    setActiveIndex(-1)
  }

  const moveActive = (next: number) => {
    setActiveIndex(next)
    listRef.current?.children[next]?.scrollIntoView({ block: 'nearest' })
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (!showList) {
        setOpen(true)
        setActiveIndex(0)
        return
      }
      moveActive((activeIndex + 1) % suggestions.length)
    } else if (event.key === 'ArrowUp') {
      if (!showList) return
      event.preventDefault()
      moveActive(activeIndex <= 0 ? suggestions.length - 1 : activeIndex - 1)
    } else if (event.key === 'Enter') {
      if (showList && activeIndex >= 0) {
        event.preventDefault()
        select(suggestions[activeIndex].label)
      }
    } else if (event.key === 'Escape') {
      if (showList) {
        event.preventDefault()
        setOpen(false)
        setActiveIndex(-1)
      }
    } else if (event.key === 'Tab') {
      setOpen(false)
    }
  }

  return (
    <div className="relative min-w-0 flex-1">
      <input
        id={id}
        type="text"
        role="combobox"
        autoComplete="off"
        spellCheck={false}
        aria-autocomplete="list"
        aria-expanded={showList}
        aria-controls={listboxId}
        aria-activedescendant={
          showList && activeIndex >= 0 ? `${listboxId}-opt-${activeIndex}` : undefined
        }
        aria-label={ariaLabel}
        required={required}
        value={value}
        placeholder={placeholder}
        onChange={(event) => {
          onChange(event.target.value)
          setOpen(true)
          setActiveIndex(-1)
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => {
          setOpen(false)
          setActiveIndex(-1)
        }}
        onKeyDown={handleKeyDown}
        className={className}
      />

      {showList && (
        <ul
          ref={listRef}
          id={listboxId}
          role="listbox"
          aria-label="City suggestions"
          className="absolute inset-x-0 top-full z-30 mt-1.5 max-h-72 overflow-y-auto overscroll-contain rounded-xl border border-border bg-surface p-1 shadow-[0_12px_32px_-12px_var(--glow-strong)]"
        >
          {suggestions.map((suggestion, index) => (
            <li
              key={suggestion.key}
              id={`${listboxId}-opt-${index}`}
              role="option"
              aria-selected={index === activeIndex}
              onMouseDown={(event) => {
                event.preventDefault()
                select(suggestion.label)
              }}
              onMouseEnter={() => setActiveIndex(index)}
              className={cn(
                'flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm transition-colors sm:min-h-9',
                index === activeIndex ? 'bg-accent-soft text-fg' : 'text-fg',
              )}
            >
              <span className="min-w-0 truncate">
                <span className="font-medium">{suggestion.city}</span>
                <span className="text-fg-muted">, {suggestion.country}</span>
              </span>
              {suggestion.rank !== undefined && (
                <span className="shrink-0 font-mono text-[11px] text-fg-muted">
                  #{suggestion.rank}
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
