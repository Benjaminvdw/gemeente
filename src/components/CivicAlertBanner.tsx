import type { PageId } from '../types'

interface CivicAlertBannerProps {
  visible: boolean
  onDismiss: () => void
  onNavigate: (page: PageId) => void
}

export function CivicAlertBanner({
  visible,
  onDismiss,
  onNavigate,
}: CivicAlertBannerProps) {
  if (!visible) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className="border-b border-[#F3C4C3] border-l-[5px] border-l-status-error bg-status-error-bg py-3"
    >
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 text-[0.92rem]">
        <p className="m-0 text-ink-primary">
          <strong className="font-heading text-status-error">
            Belangrijke melding:
          </strong>{' '}
          Wegwerkzaamheden Burgemeester Kasteleinweg (N196) van 18 t/m 20
          december. Houd rekening met 10 minuten extra reistijd.
        </p>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate('projecten')}
            className="cursor-pointer bg-transparent p-0 font-semibold text-water-blue underline underline-offset-3 transition-colors hover:text-water-blue-dark"
          >
            Bekijk omleidingsroute
          </button>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Melding sluiten"
            className="cursor-pointer rounded border border-[#E5B7B6] bg-white px-2.5 py-1 font-heading text-[0.8rem] font-semibold text-ink-primary transition-colors hover:bg-[#FBE7E7]"
          >
            Sluiten
          </button>
        </div>
      </div>
    </div>
  )
}
