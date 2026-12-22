import { useState } from 'react'
import { QUICK_CHIPS, SEARCH_INDEX } from '../data/portalData'
import type { PageId } from '../types'
import { SearchIcon } from './Icons'

interface HeroSearchProps {
  onNavigate: (page: PageId) => void
}

export function HeroSearch({ onNavigate }: HeroSearchProps) {
  const [query, setQuery] = useState('')
  const [showResults, setShowResults] = useState(false)

  const trimmed = query.trim().toLowerCase()
  const matches = trimmed
    ? SEARCH_INDEX.filter(
        (item) =>
          item.title.toLowerCase().includes(trimmed) ||
          item.category.toLowerCase().includes(trimmed),
      )
    : []

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!query.trim()) {
      setQuery('paspoort')
    }
    setShowResults(true)
  }

  function handleSelectResult(page: PageId) {
    setQuery('')
    setShowResults(false)
    onNavigate(page)
  }

  return (
    <div>
      <form onSubmit={handleSearchSubmit} className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor="home-search" className="sr-only">
          Zoeken op aalsmeer.nl
        </label>
        <input
          id="home-search"
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setShowResults(e.target.value.trim().length > 0)
          }}
          placeholder="Zoek op paspoort, verhuizen, afval, melding..."
          autoComplete="off"
          className="h-12 flex-1 rounded-md border-[1.5px] border-border-strong bg-white px-4 font-body text-base text-ink-primary placeholder:text-ink-secondary/80"
        />
        <button
          type="submit"
          className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-md bg-brand-magenta px-5 py-3 font-heading text-[0.95rem] font-semibold text-white transition-colors hover:bg-brand-magenta-dark"
        >
          <SearchIcon />
          <span>Zoeken</span>
        </button>
      </form>

      {showResults && trimmed && (
        <div
          role="listbox"
          aria-label="Zoeksuggesties"
          className="mt-2 overflow-hidden rounded-md border border-border-subtle bg-white shadow-[var(--shadow-card-hover)]"
        >
          {matches.length === 0 ? (
            <div className="px-3.5 py-3 text-[0.9rem] text-ink-secondary">
              Geen resultaten voor &ldquo;{query.trim()}&rdquo;. Probeer bijv.
              paspoort, afspraak of melding, of bel{' '}
              <a
                href="tel:0297387575"
                className="font-semibold text-water-blue underline"
              >
                0297 38 75 75
              </a>
              .
            </div>
          ) : (
            matches.map((entry) => (
              <button
                key={entry.title}
                type="button"
                role="option"
                aria-selected="false"
                onClick={() => handleSelectResult(entry.page)}
                className="flex w-full cursor-pointer items-center justify-between gap-3 border-b border-border-subtle bg-white px-3.5 py-2.5 text-left transition-colors last:border-b-0 hover:bg-brand-magenta-tint"
              >
                <strong className="font-heading text-[0.92rem] text-ink-primary">
                  {entry.title}
                </strong>
                <span className="shrink-0 text-[0.8rem] font-semibold text-water-blue">
                  {entry.category} →
                </span>
              </button>
            ))
          )}
        </div>
      )}

      <div className="mt-3.5 flex flex-wrap items-center gap-2 text-[0.84rem] text-ink-secondary">
        <span>Veelgezocht:</span>
        {QUICK_CHIPS.map((chip) => (
          <button
            key={chip.label}
            type="button"
            onClick={() => onNavigate(chip.page)}
            className="cursor-pointer rounded-full border border-border-subtle bg-surface-subtle px-3 py-1 font-heading text-[0.8rem] font-semibold text-ink-primary transition-colors hover:border-brand-magenta hover:bg-brand-magenta-tint hover:text-brand-magenta"
          >
            {chip.label}
          </button>
        ))}
      </div>
    </div>
  )
}
