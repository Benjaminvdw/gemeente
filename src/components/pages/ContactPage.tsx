import type { PageId } from '../../types'
import { SubpageHeader } from '../SubpageHeader'

interface ContactPageProps {
  onNavigate: (page: PageId) => void
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  return (
    <div>
      <SubpageHeader
        breadcrumbs={[{ label: 'Start', page: 'home' }, { label: 'Contact' }]}
        title="Contact & Openingstijden"
        lead="Neem contact op met de gemeente Aalsmeer of plan een bezoek aan het raadhuis."
        onNavigate={onNavigate}
      />

      <section className="py-12">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <section className="rounded-lg border border-border-subtle bg-surface-white p-5.5 shadow-[var(--shadow-card)]">
              <h2 className="mb-3 font-heading text-[1.08rem] font-bold text-brand-magenta">
                Bellen &amp; Bereikbaarheid
              </h2>
              <p className="mb-2.5 font-heading text-[1.35rem] font-extrabold text-brand-magenta">
                <a
                  href="tel:0297387575"
                  className="text-brand-magenta no-underline hover:underline"
                >
                  0297 38 75 75
                </a>
              </p>
              <p className="m-0 text-[0.92rem] text-ink-secondary">
                Maandag t/m donderdag: 08:30 – 17:00 uur
                <br />
                Vrijdag: 08:30 – 12:30 uur
                <br />
                Vanuit het buitenland: +31 297 38 75 75
              </p>
            </section>

            <section className="rounded-lg border border-border-subtle bg-surface-white p-5.5 shadow-[var(--shadow-card)]">
              <h2 className="mb-3 font-heading text-[1.08rem] font-bold text-brand-magenta">
                Bezoekadres Raadhuis
              </h2>
              <p className="mb-2.5 text-[0.95rem] text-ink-primary">
                <strong>Raadhuisplein 1</strong>
                <br />
                1431 EH Aalsmeer
              </p>
              <p className="mb-4 text-[0.88rem] text-ink-secondary">
                De balies werken uitsluitend op afspraak. Op woensdagavond is de
                balie Documenten extra geopend tot 20:00 uur.
                Rolstoeltoegankelijk.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('afspraak')}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-md bg-brand-magenta px-5 py-2.5 font-heading text-[0.92rem] font-semibold text-white transition-colors hover:bg-brand-magenta-dark"
              >
                Afspraak maken
              </button>
            </section>

            <section className="rounded-lg border border-border-subtle bg-surface-white p-5.5 shadow-[var(--shadow-card)]">
              <h2 className="mb-3 font-heading text-[1.08rem] font-bold text-brand-magenta">
                Online &amp; Spoed
              </h2>
              <ul className="m-0 list-none space-y-2 p-0 text-[0.94rem] text-ink-primary">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('melding')}
                    className="cursor-pointer bg-transparent p-0 text-left font-semibold text-water-blue underline underline-offset-3 transition-colors hover:text-water-blue-dark"
                  >
                    Melding openbare ruimte (24/7)
                  </button>
                </li>
                <li>Postbus 253, 1430 AG Aalsmeer</li>
                <li>
                  E-mail:{' '}
                  <a
                    href="mailto:info@aalsmeer.nl"
                    className="font-semibold text-water-blue underline underline-offset-3 hover:text-water-blue-dark"
                  >
                    info@aalsmeer.nl
                  </a>
                </li>
                <li>
                  <strong>Levensbedreigende spoed: bel 112</strong>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </section>
    </div>
  )
}
