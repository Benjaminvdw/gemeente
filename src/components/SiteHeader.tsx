import { useState } from 'react'
import { NAV_ITEMS } from '../data/portalData'
import type { PageId } from '../types'
import { AalsmeerEmblem, MenuIcon } from './Icons'

interface SiteHeaderProps {
  currentPage: PageId
  onNavigate: (page: PageId) => void
}

function getActiveNavId(page: PageId): PageId {
  if (page === 'paspoort' || page === 'melding') return 'inwoners'
  if (page === 'afspraak') return 'contact'
  return page
}

export function SiteHeader({ currentPage, onNavigate }: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const activeNavId = getActiveNavId(currentPage)

  function handleSelect(page: PageId) {
    setMobileMenuOpen(false)
    onNavigate(page)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-surface-white/95 backdrop-blur-sm">
      <div className="mx-auto flex min-h-[76px] max-w-[1200px] items-center justify-between gap-4 px-6 py-2.5">
        <button
          type="button"
          onClick={() => handleSelect('home')}
          aria-label="Gemeente Aalsmeer naar startpagina"
          className="flex cursor-pointer items-center gap-3 rounded-md bg-transparent p-1 text-left"
        >
          <div className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-md bg-brand-magenta">
            <AalsmeerEmblem />
          </div>
          <div className="leading-tight">
            <span className="block text-[0.78rem] font-semibold tracking-wide text-ink-secondary">
              Gemeente
            </span>
            <span className="block font-heading text-[1.32rem] font-extrabold text-ink-primary">
              Aalsmeer
            </span>
          </div>
        </button>

        <nav aria-label="Hoofdnavigatie" className="flex items-center">
          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="main-nav-list"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md border border-border-subtle bg-surface-white px-3.5 py-2 font-heading text-[0.9rem] font-semibold text-ink-primary transition-colors hover:bg-brand-magenta-tint hover:text-brand-magenta lg:hidden"
          >
            <MenuIcon open={mobileMenuOpen} />
            <span>Menu</span>
          </button>

          <ul
            id="main-nav-list"
            className={`${
              mobileMenuOpen ? 'flex' : 'hidden'
            } absolute inset-x-0 top-full flex-col gap-1 border-b border-border-subtle bg-surface-white px-6 py-4 shadow-lg lg:static lg:flex lg:flex-row lg:items-center lg:gap-1 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
          >
            {NAV_ITEMS.map((item) => {
              const isCurrent = activeNavId === item.id
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-current={isCurrent ? 'page' : undefined}
                    onClick={() => handleSelect(item.id)}
                    className={`w-full cursor-pointer rounded-md px-3.5 py-2.5 text-left font-heading text-[0.94rem] font-semibold transition-colors lg:w-auto lg:text-center ${
                      isCurrent
                        ? 'bg-brand-magenta-tint font-bold text-brand-magenta shadow-[inset_0_-3px_0_var(--color-brand-magenta)]'
                        : 'bg-transparent text-ink-primary hover:bg-brand-magenta-tint hover:text-brand-magenta'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              )
            })}
            <li className="pt-2 lg:pl-2 lg:pt-0">
              <button
                type="button"
                onClick={() => handleSelect('afspraak')}
                className="min-h-[44px] w-full cursor-pointer rounded-md bg-brand-magenta px-4 py-2.5 font-heading text-[0.88rem] font-semibold text-white transition-colors hover:bg-brand-magenta-dark lg:w-auto"
              >
                Afspraak maken
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
