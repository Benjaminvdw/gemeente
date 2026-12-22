import type { InfoDialogId, PageId } from '../types'

interface UtilityBarProps {
  onNavigate: (page: PageId) => void
  onOpenInfo: (id: InfoDialogId) => void
}

export function UtilityBar({ onNavigate, onOpenInfo }: UtilityBarProps) {
  return (
    <div className="border-b border-border-subtle bg-surface-subtle text-[0.84rem]">
      <div className="mx-auto flex min-h-[38px] max-w-[1200px] flex-wrap items-center justify-between gap-3 px-6 py-1">
        <div className="flex flex-wrap items-center gap-3.5">
          <a
            href="#portal-main"
            className="py-1 font-semibold text-ink-secondary no-underline transition-colors hover:text-brand-magenta hover:underline"
          >
            Ga direct naar inhoud
          </a>
          <span className="text-border-subtle" aria-hidden="true">
            |
          </span>
          <button
            type="button"
            onClick={() => onNavigate('afspraak')}
            className="cursor-pointer bg-transparent py-1 font-semibold text-ink-secondary transition-colors hover:text-brand-magenta hover:underline"
          >
            Afspraak maken
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="cursor-pointer bg-transparent py-1 font-semibold text-ink-secondary transition-colors hover:text-brand-magenta hover:underline"
          >
            Contact &amp; openingstijden
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3.5">
          <button
            type="button"
            onClick={() => onOpenInfo('lees-voor')}
            className="cursor-pointer bg-transparent py-1 font-semibold text-ink-secondary transition-colors hover:text-brand-magenta hover:underline"
          >
            Lees voor
          </button>
          <span className="text-border-subtle" aria-hidden="true">
            |
          </span>
          <button
            type="button"
            onClick={() => onOpenInfo('english')}
            className="cursor-pointer bg-transparent py-1 font-semibold text-ink-secondary transition-colors hover:text-brand-magenta hover:underline"
          >
            English
          </button>
        </div>
      </div>
    </div>
  )
}
