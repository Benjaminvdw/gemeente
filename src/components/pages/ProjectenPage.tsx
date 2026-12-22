import { useState } from 'react'
import { PROJECT_FILTERS, PROJECTS } from '../../data/portalData'
import type { PageId, ProjectKern } from '../../types'
import { SubpageHeader } from '../SubpageHeader'

interface ProjectenPageProps {
  onNavigate: (page: PageId) => void
}

export function ProjectenPage({ onNavigate }: ProjectenPageProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectKern>('alle')

  const filteredProjects =
    activeFilter === 'alle'
      ? PROJECTS
      : PROJECTS.filter((project) => project.kern === activeFilter)

  return (
    <div>
      <SubpageHeader
        breadcrumbs={[
          { label: 'Start', page: 'home' },
          { label: 'Projecten & Wijken' },
        ]}
        title="Projecten & Wijken"
        lead="Ontdek waaraan we werken in Aalsmeer-Centrum, Kudelstaart, Oosteinde en rond de Westeinderplassen."
        onNavigate={onNavigate}
      />

      <section className="py-12">
        <div className="mx-auto max-w-[1200px] px-6">
          <div
            role="group"
            aria-label="Filter projecten op kern"
            className="mb-6 flex flex-wrap gap-2"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`min-h-[40px] cursor-pointer rounded-full border px-4 py-1.5 font-heading text-[0.85rem] font-semibold transition-colors ${
                    isActive
                      ? 'border-water-blue bg-water-blue text-white'
                      : 'border-border-strong bg-white text-ink-primary hover:border-water-blue hover:bg-water-blue-tint'
                  }`}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col overflow-hidden rounded-lg border border-border-subtle bg-surface-white shadow-[var(--shadow-card)]"
              >
                {project.image && (
                  <div className="aspect-[16/9] overflow-hidden bg-surface-subtle">
                    <img
                      src={project.image}
                      alt={project.imageAlt ?? project.title}
                      loading="lazy"
                      className="block h-full w-full object-cover"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-block rounded-full bg-brand-green px-3 py-1 font-heading text-[0.76rem] font-bold text-ink-primary">
                      {project.kernLabel}
                    </span>
                    <span className="font-mono text-[0.76rem] font-medium text-green-accessible">
                      {project.status}
                    </span>
                  </div>
                  <h2 className="mb-2 font-heading text-lg font-bold text-ink-primary">
                    {project.title}
                  </h2>
                  <p className="m-0 text-[0.92rem] text-ink-secondary">
                    {project.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
