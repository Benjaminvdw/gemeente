import {
  AGENDA_ITEMS,
  MEDIA,
  NEWS_ARTICLES,
  TOP_TASKS,
} from '../../data/portalData'
import type { PageId, TaskTone } from '../../types'
import { HeroSearch } from '../HeroSearch'
import { TaskIcon } from '../Icons'

interface HomePageProps {
  onNavigate: (page: PageId) => void
}

const TONE_CLASSES: Record<TaskTone, string> = {
  magenta: 'bg-brand-magenta-tint text-brand-magenta',
  blue: 'bg-water-blue-tint text-water-blue',
  green: 'bg-green-tint text-green-accessible',
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div>
      {/* HERO BAND */}
      <section className="relative flex min-h-[380px] items-center overflow-hidden border-b border-border-subtle bg-water-blue-tint py-10">
        <div className="absolute inset-0 z-0">
          <img
            src={MEDIA.westeinderplassen}
            alt="Zonnig uitzicht over de Westeinderplassen en de Watertoren van Aalsmeer"
            fetchPriority="high"
            className="block h-full w-full object-cover object-[center_45%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(95deg,rgba(26,29,27,0.72)_0%,rgba(26,29,27,0.34)_55%,rgba(26,29,27,0.12)_100%)]"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6">
          <div className="max-w-[640px] rounded-lg border border-border-subtle border-t-4 border-t-brand-magenta bg-white/97 p-7 shadow-[0_12px_30px_rgba(26,29,27,0.16)]">
            <h1 className="mb-2 font-heading text-[clamp(1.65rem,2.8vw,2.2rem)] font-bold leading-[1.15] text-ink-primary">
              Waarmee kunnen we u helpen?
            </h1>
            <p className="mb-4 text-ink-secondary">
              Regel uw gemeentelijke zaken direct online met DigiD of maak een
              afspraak in het raadhuis.
            </p>
            <HeroSearch onNavigate={onNavigate} />
          </div>
        </div>
      </section>

      {/* TOPTAKEN */}
      <section className="py-12">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="mb-1 font-heading text-[1.55rem] font-bold text-ink-primary">
                Direct regelen
              </h2>
              <p className="m-0 text-[0.96rem] text-ink-secondary">
                De meest gebruikte diensten van de gemeente Aalsmeer op een rij.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('inwoners')}
              className="cursor-pointer bg-transparent p-0 font-semibold text-water-blue underline underline-offset-3 transition-colors hover:text-water-blue-dark"
            >
              Bekijk alle onderwerpen voor inwoners →
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TOP_TASKS.map((task) => (
              <button
                key={task.id}
                type="button"
                onClick={() => onNavigate(task.page)}
                className="flex w-full cursor-pointer items-start gap-3.5 rounded-lg border border-border-subtle bg-surface-white p-5 text-left transition-all hover:-translate-y-0.5 hover:border-brand-magenta hover:shadow-[var(--shadow-card-hover)]"
              >
                <div
                  className={`grid h-11 w-11 shrink-0 place-items-center rounded-lg ${TONE_CLASSES[task.tone]}`}
                >
                  <TaskIcon name={task.icon} />
                </div>
                <div>
                  <strong className="mb-0.5 block font-heading text-base font-bold text-ink-primary">
                    {task.title}
                  </strong>
                  <span className="block text-[0.88rem] leading-[1.45] text-ink-secondary">
                    {task.description}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* UITGELICHT CULTUUR & WATER */}
      <section className="border-y border-border-subtle bg-surface-subtle py-12">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.05fr_1fr]">
            <div className="aspect-[16/10] overflow-hidden rounded-lg border border-border-subtle bg-surface-white">
              <img
                src={MEDIA.floraHolland}
                alt="Bloemenveiling Royal FloraHolland in Aalsmeer vol bloemenkarren"
                loading="lazy"
                className="block h-full w-full object-cover"
              />
            </div>

            <div>
              <span className="mb-2.5 inline-block rounded-full bg-brand-green px-3 py-1 font-heading text-[0.76rem] font-bold text-ink-primary">
                Groen en blauw voor jou
              </span>
              <h2 className="mb-3 font-heading text-[1.7rem] font-bold leading-[1.2] text-ink-primary">
                Samen werken aan een bloemrijk en waterrijk Aalsmeer
              </h2>
              <p className="mb-5 text-ink-secondary">
                Van duurzame kassen en Royal FloraHolland tot nieuwe
                recreatieplekken rond de Westeinderplassen en het dorpshart van
                Kudelstaart. Denk mee over de plannen in uw wijk.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('projecten')}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-md bg-brand-magenta px-5 py-3 font-heading text-[0.95rem] font-semibold text-white transition-colors hover:bg-brand-magenta-dark"
                >
                  Bekijk projecten in uw wijk
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('bestuur')}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-md border-2 border-water-blue bg-white px-5 py-3 font-heading text-[0.95rem] font-semibold text-water-blue transition-colors hover:bg-water-blue-tint"
                >
                  Meedenken &amp; inspraak
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NIEUWS & AGENDA */}
      <section className="py-12">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-[2fr_1fr]">
            <div>
              <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
                <h2 className="m-0 font-heading text-[1.55rem] font-bold text-ink-primary">
                  Nieuws uit Aalsmeer en Kudelstaart
                </h2>
                <button
                  type="button"
                  onClick={() => onNavigate('bestuur')}
                  className="cursor-pointer bg-transparent p-0 font-semibold text-water-blue underline underline-offset-3 transition-colors hover:text-water-blue-dark"
                >
                  Alle nieuwsberichten →
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {NEWS_ARTICLES.map((article) => (
                  <article
                    key={article.id}
                    className="flex flex-col overflow-hidden rounded-lg border border-border-subtle bg-surface-white shadow-[var(--shadow-card)]"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-surface-subtle">
                      <img
                        src={article.image}
                        alt={article.imageAlt}
                        loading="lazy"
                        className="block h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <span className="mb-1.5 text-[0.78rem] font-semibold text-water-blue">
                        {article.date} · {article.category}
                      </span>
                      <h3 className="mb-2 font-heading text-[1.02rem] font-bold leading-[1.3] text-ink-primary">
                        {article.title}
                      </h3>
                      <p className="mb-3 flex-1 text-[0.88rem] text-ink-secondary">
                        {article.excerpt}
                      </p>
                      <button
                        type="button"
                        onClick={() => onNavigate(article.page)}
                        className="self-start cursor-pointer bg-transparent p-0 font-semibold text-water-blue underline underline-offset-3 transition-colors hover:text-water-blue-dark"
                      >
                        Lees meer
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <aside
              aria-label="Agenda en bekendmakingen"
              className="rounded-lg border border-border-subtle border-t-4 border-t-water-blue bg-surface-subtle p-5"
            >
              <h2 className="mb-2.5 font-heading text-[1.25rem] font-bold text-ink-primary">
                Agenda &amp; Bekendmakingen
              </h2>
              <div>
                {AGENDA_ITEMS.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 border-b border-border-subtle py-3 last:border-b-0"
                  >
                    <div className="min-w-[52px] shrink-0 self-start rounded-md border border-border-subtle bg-surface-white px-1 py-1.5 text-center leading-tight">
                      <strong className="block font-heading text-[1.05rem] font-bold text-brand-magenta">
                        {item.day}
                      </strong>
                      <span className="text-[0.72rem] font-bold uppercase text-ink-secondary">
                        {item.month}
                      </span>
                    </div>
                    <div>
                      <h3 className="mb-0.5 font-heading text-[0.92rem] font-bold text-ink-primary">
                        {item.title}
                      </h3>
                      <p className="m-0 text-[0.82rem] text-ink-secondary">
                        {item.meta}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('bestuur')}
                  className="cursor-pointer bg-transparent p-0 text-left font-semibold text-water-blue underline underline-offset-3 transition-colors hover:text-water-blue-dark"
                >
                  Officiële bekendmakingen (Overheid.nl) →
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  )
}
