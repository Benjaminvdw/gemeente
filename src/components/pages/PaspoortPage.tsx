import { useState } from 'react'
import { PASPOORT_FAQS } from '../../data/portalData'
import { submitPageFeedback } from '../../lib/firestoreService'
import type { PageId } from '../../types'
import { FaqAccordion } from '../FaqAccordion'
import { SubpageHeader } from '../SubpageHeader'

interface PaspoortPageProps {
  onNavigate: (page: PageId) => void
}

const STEPS = [
  {
    number: 1,
    title: 'Maak online een afspraak',
    text: 'Kies een datum en tijd die u uitkomt (op woensdagavond is de balie Documenten extra geopend).',
  },
  {
    number: 2,
    title: 'Kom langs op Raadhuisplein 1',
    text: 'Neem uw pasfoto en huidige documenten mee. U rekent uw aanvraag direct af per pin.',
  },
  {
    number: 3,
    title: 'Haal uw paspoort op (na 5 werkdagen)',
    text: 'U ontvangt bericht zodra uw nieuwe paspoort klaarligt. Ook voor ophalen maakt u een korte afspraak.',
  },
]

export function PaspoortPage({ onNavigate }: PaspoortPageProps) {
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null)
  const [savingFeedback, setSavingFeedback] = useState(false)

  async function handleFeedback(helpful: boolean) {
    setSavingFeedback(true)
    try {
      await submitPageFeedback('paspoort', helpful)
    } catch {
      // Keep confirmation friendly even if offline
    } finally {
      setSavingFeedback(false)
      setFeedbackMessage(
        helpful
          ? 'Bedankt! Fijn dat deze informatie u verder heeft geholpen.'
          : 'Bedankt voor uw signaal. We gebruiken uw feedback om aalsmeer.nl te verbeteren.',
      )
    }
  }

  return (
    <div>
      <SubpageHeader
        breadcrumbs={[
          { label: 'Start', page: 'home' },
          { label: 'Inwoners', page: 'inwoners' },
          { label: 'Paspoort aanvragen' },
        ]}
        title="Paspoort aanvragen"
        lead="U vraagt een paspoort persoonlijk aan in het raadhuis van Aalsmeer. Maak hiervoor eerst online een afspraak. Na 5 werkdagen kunt u uw paspoort ophalen."
        onNavigate={onNavigate}
      />

      <section className="py-12">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-8 px-6 lg:grid-cols-[2fr_1fr]">
          <div>
            <div className="mb-7">
              <button
                type="button"
                onClick={() => onNavigate('afspraak')}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-md bg-brand-magenta px-5 py-3 font-heading text-[0.95rem] font-semibold text-white transition-colors hover:bg-brand-magenta-dark"
              >
                Maak direct een afspraak →
              </button>
            </div>

            <h2 className="mb-3 font-heading text-xl font-bold text-ink-primary">
              Wat neemt u mee naar het raadhuis?
            </h2>
            <ul className="mb-7 list-disc space-y-2 pl-5 text-ink-primary">
              <li>
                <strong>Eén recente kleurenpasfoto</strong> die voldoet aan de
                officiële eisen (niet ouder dan 6 maanden).
              </li>
              <li>
                <strong>Alle paspoorten en identiteitskaarten</strong> die u nog
                in bezit heeft — ook als ze zijn verlopen.
              </li>
              <li>
                <strong>Uw pinpas</strong> (u betaalt direct bij de aanvraag aan
                de balie).
              </li>
            </ul>

            <h2 className="mb-3 font-heading text-xl font-bold text-ink-primary">
              Hoe werkt het?
            </h2>
            <ol className="mb-8 list-none space-y-4 p-0">
              {STEPS.map((step) => (
                <li key={step.number} className="flex items-start gap-3.5">
                  <span className="mt-0.5 grid h-[30px] w-[30px] shrink-0 place-items-center rounded-full bg-brand-magenta font-heading text-[0.88rem] font-bold text-white">
                    {step.number}
                  </span>
                  <div>
                    <strong className="font-heading text-ink-primary">
                      {step.title}
                    </strong>
                    <p className="m-0 text-ink-secondary">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <FaqAccordion
              heading="Veelgestelde vragen en uitzonderingen"
              headingId="paspoort-faq-heading"
              items={PASPOORT_FAQS}
            />

            <div
              role="status"
              aria-live="polite"
              className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border-subtle bg-surface-subtle px-5 py-4"
            >
              {feedbackMessage ? (
                <strong className="font-heading text-green-accessible">
                  {feedbackMessage}
                </strong>
              ) : (
                <>
                  <strong className="font-heading text-ink-primary">
                    Heeft deze pagina u geholpen?
                  </strong>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      disabled={savingFeedback}
                      onClick={() => handleFeedback(true)}
                      className="min-h-[38px] cursor-pointer rounded-md border-2 border-water-blue bg-white px-4 py-1.5 font-heading text-[0.9rem] font-semibold text-water-blue transition-colors hover:bg-water-blue-tint disabled:opacity-60"
                    >
                      Ja
                    </button>
                    <button
                      type="button"
                      disabled={savingFeedback}
                      onClick={() => handleFeedback(false)}
                      className="min-h-[38px] cursor-pointer rounded-md border-2 border-water-blue bg-white px-4 py-1.5 font-heading text-[0.9rem] font-semibold text-water-blue transition-colors hover:bg-water-blue-tint disabled:opacity-60"
                    >
                      Nee
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          <aside
            aria-label="Samenvatting paspoort aanvragen"
            className="rounded-lg border border-border-subtle border-l-4 border-l-brand-green bg-surface-subtle p-5.5 lg:sticky lg:top-24"
          >
            <h2 className="mb-3.5 font-heading text-[1.1rem] font-bold text-ink-primary">
              In het kort
            </h2>
            <ul className="mb-4.5 list-none p-0">
              <li className="flex justify-between gap-2.5 border-b border-border-subtle py-2 text-[0.92rem]">
                <span>Volwassenen (18+)</span>
                <strong>€ 88,65</strong>
              </li>
              <li className="flex justify-between gap-2.5 border-b border-border-subtle py-2 text-[0.92rem]">
                <span>Kinderen (tot 18)</span>
                <strong>€ 67,05</strong>
              </li>
              <li className="flex justify-between gap-2.5 border-b border-border-subtle py-2 text-[0.92rem]">
                <span>Spoedtoeslag</span>
                <strong>+ € 60,30</strong>
              </li>
              <li className="flex justify-between gap-2.5 border-b border-border-subtle py-2 text-[0.92rem]">
                <span>Geldigheid</span>
                <strong>10 jaar (5 jr kind)</strong>
              </li>
              <li className="flex justify-between gap-2.5 py-2 text-[0.92rem]">
                <span>Levertijd</span>
                <strong>5 werkdagen</strong>
              </li>
            </ul>

            <button
              type="button"
              onClick={() => onNavigate('afspraak')}
              className="mb-3.5 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-md bg-brand-magenta px-5 py-3 font-heading text-[0.95rem] font-semibold text-white transition-colors hover:bg-brand-magenta-dark"
            >
              Afspraak maken
            </button>

            <p className="m-0 text-[0.86rem] text-ink-secondary">
              <strong>Vragen?</strong> Bel{' '}
              <a
                href="tel:0297387575"
                className="font-bold text-water-blue underline"
              >
                0297 38 75 75
              </a>{' '}
              of bezoek Raadhuisplein 1.
            </p>
          </aside>
        </div>
      </section>
    </div>
  )
}
