import type { PageId } from '../types'

interface BreadcrumbItem {
  label: string
  page?: PageId
}

interface SubpageHeaderProps {
  breadcrumbs: BreadcrumbItem[]
  title: string
  lead: string
  onNavigate: (page: PageId) => void
}

export function SubpageHeader({
  breadcrumbs,
  title,
  lead,
  onNavigate,
}: SubpageHeaderProps) {
  return (
    <div className="border-b border-border-subtle bg-surface-subtle py-7">
      <div className="mx-auto max-w-[1200px] px-6">
        <nav
          aria-label="Kruimelpad"
          className="mb-3 flex flex-wrap items-center gap-2 text-[0.84rem] text-ink-secondary"
        >
          {breadcrumbs.map((crumb, index) => (
            <span key={crumb.label} className="inline-flex items-center gap-2">
              {index > 0 && <span aria-hidden="true">›</span>}
              {crumb.page ? (
                <button
                  type="button"
                  onClick={() => onNavigate(crumb.page!)}
                  className="cursor-pointer bg-transparent p-0 text-water-blue underline underline-offset-2 transition-colors hover:text-water-blue-dark"
                >
                  {crumb.label}
                </button>
              ) : (
                <span aria-current="page" className="font-medium text-ink-primary">
                  {crumb.label}
                </span>
              )}
            </span>
          ))}
        </nav>

        <h1 className="mb-2 font-heading text-[clamp(1.6rem,2.5vw,2.15rem)] font-bold leading-tight text-ink-primary">
          {title}
        </h1>
        <p className="m-0 max-w-[64ch] text-[1.08rem] text-ink-secondary">
          {lead}
        </p>
      </div>
    </div>
  )
}
