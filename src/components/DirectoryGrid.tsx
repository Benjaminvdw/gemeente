import type { DirectoryCategory, PageId } from '../types'

interface DirectoryGridProps {
  categories: DirectoryCategory[]
  onNavigate: (page: PageId) => void
}

export function DirectoryGrid({ categories, onNavigate }: DirectoryGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4.5 md:grid-cols-2 lg:grid-cols-3">
      {categories.map((category) => (
        <section
          key={category.id}
          className="rounded-lg border border-border-subtle bg-surface-white p-5 shadow-[var(--shadow-card)]"
        >
          <h2 className="mb-3 font-heading text-[1.08rem] font-bold text-brand-magenta">
            {category.title}
          </h2>
          <ul className="m-0 list-none space-y-2 p-0">
            {category.links.map((item) => (
              <li key={item.label} className="text-[0.94rem] text-ink-primary">
                {item.page ? (
                  <button
                    type="button"
                    onClick={() => onNavigate(item.page!)}
                    className="cursor-pointer bg-transparent p-0 text-left font-semibold text-water-blue underline underline-offset-3 transition-colors hover:text-water-blue-dark"
                  >
                    {item.label}
                  </button>
                ) : (
                  <span>{item.label}</span>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
