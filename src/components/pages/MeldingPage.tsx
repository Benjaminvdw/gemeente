import { useEffect, useId, useState } from 'react'
import { MELDING_CATEGORIES, MELDING_KERNEN } from '../../data/portalData'
import {
  createPublicReport,
  subscribeRecentPublicReports,
  type PublicReportRecord,
} from '../../lib/firestoreService'
import type { PageId } from '../../types'
import { SubpageHeader } from '../SubpageHeader'

interface MeldingPageProps {
  onNavigate: (page: PageId) => void
}

interface ReportConfirmation {
  category: string
  kern: string
  location: string
  code: string
}

const DATE_FORMATTER = new Intl.DateTimeFormat('nl-NL', {
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
})

export function MeldingPage({ onNavigate }: MeldingPageProps) {
  const [category, setCategory] = useState(MELDING_CATEGORIES[0])
  const [kern, setKern] = useState(MELDING_KERNEN[0])
  const [location, setLocation] = useState('')
  const [description, setDescription] = useState('')
  const [touched, setTouched] = useState({ location: false, description: false })
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [confirmation, setConfirmation] = useState<ReportConfirmation | null>(
    null,
  )

  const [recentReports, setRecentReports] = useState<PublicReportRecord[]>([])
  const [loadingReports, setLoadingReports] = useState(true)
  const [feedError, setFeedError] = useState<string | null>(null)

  const catId = useId()
  const kernId = useId()
  const locId = useId()
  const locErrorId = useId()
  const descId = useId()
  const descErrorId = useId()

  useEffect(() => {
    const unsubscribe = subscribeRecentPublicReports(
      (items) => {
        setRecentReports(items)
        setLoadingReports(false)
        setFeedError(null)
      },
      () => {
        setLoadingReports(false)
        setFeedError('Recente meldingen konden tijdelijk niet worden geladen.')
      },
      8,
    )
    return () => unsubscribe()
  }, [])

  const locInvalid = touched.location && location.trim().length < 3
  const descInvalid = touched.description && description.trim().length < 5

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const trimmedLoc = location.trim()
    const trimmedDesc = description.trim()
    const isLocOk = trimmedLoc.length >= 3
    const isDescOk = trimmedDesc.length >= 5

    setTouched({ location: true, description: true })
    setSubmitError(null)

    if (!isLocOk) {
      document.getElementById(locId)?.focus()
      return
    }
    if (!isDescOk) {
      document.getElementById(descId)?.focus()
      return
    }

    const code = `MLD-2026-${Math.floor(1000 + Math.random() * 9000)}`
    setSubmitting(true)
    try {
      await createPublicReport({
        category,
        kern,
        location: trimmedLoc,
        description: trimmedDesc,
        code,
      })
      setConfirmation({
        category,
        kern,
        location: trimmedLoc,
        code,
      })
      setLocation('')
      setDescription('')
      setTouched({ location: false, description: false })
    } catch {
      setSubmitError(
        'Uw melding kon helaas niet worden verstuurd. Probeer het opnieuw of bel 0297 38 75 75.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      <SubpageHeader
        breadcrumbs={[
          { label: 'Start', page: 'home' },
          { label: 'Melding openbare ruimte' },
        ]}
        title="Melding openbare ruimte doen"
        lead="Ziet u iets kapot, vies of onveilig op straat, bij het water of in het groen? Meld het direct zodat onze buitendienst het kan oplossen."
        onNavigate={onNavigate}
      />

      <section className="py-12">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-8 px-6 lg:grid-cols-[1.35fr_1fr]">
          <form
            noValidate
            onSubmit={handleSubmit}
            className="rounded-lg border border-border-subtle bg-surface-white p-7 shadow-[var(--shadow-card)]"
          >
            <div className="mb-5">
              <label
                htmlFor={catId}
                className="mb-1.5 block font-heading text-[0.94rem] font-semibold text-ink-primary"
              >
                1. Waar gaat uw melding over?
              </label>
              <select
                id={catId}
                value={category}
                disabled={submitting}
                onChange={(e) => setCategory(e.target.value)}
                className="min-h-[46px] w-full rounded-md border-[1.5px] border-border-strong bg-white px-3.5 py-2.5 font-body text-base text-ink-primary disabled:opacity-60"
              >
                {MELDING_CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-5">
              <label
                htmlFor={kernId}
                className="mb-1.5 block font-heading text-[0.94rem] font-semibold text-ink-primary"
              >
                2. Kern / Wijk
              </label>
              <select
                id={kernId}
                value={kern}
                disabled={submitting}
                onChange={(e) => setKern(e.target.value)}
                className="min-h-[46px] w-full rounded-md border-[1.5px] border-border-strong bg-white px-3.5 py-2.5 font-body text-base text-ink-primary disabled:opacity-60"
              >
                {MELDING_KERNEN.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-5">
              <label
                htmlFor={locId}
                className="mb-1.5 block font-heading text-[0.94rem] font-semibold text-ink-primary"
              >
                3. Straatnaam of locatie
              </label>
              <input
                id={locId}
                type="text"
                required
                minLength={3}
                maxLength={140}
                disabled={submitting}
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                onBlur={() =>
                  setTouched((prev) => ({ ...prev, location: true }))
                }
                aria-invalid={locInvalid ? 'true' : 'false'}
                aria-describedby={locInvalid ? locErrorId : undefined}
                placeholder="Bijvoorbeeld Zijdstraat ter hoogte van nr. 24"
                className="civic-field-input min-h-[46px] w-full rounded-md border-[1.5px] border-border-strong bg-white px-3.5 py-2.5 font-body text-base text-ink-primary disabled:opacity-60"
              />
              {locInvalid && (
                <p
                  id={locErrorId}
                  className="mt-1.5 mb-0 text-[0.88rem] font-medium text-status-error"
                >
                  <span role="img" aria-label="Foutmelding">
                    ⚠
                  </span>{' '}
                  Vul een straatnaam of duidelijke locatie in.
                </p>
              )}
            </div>

            <div className="mb-6">
              <label
                htmlFor={descId}
                className="mb-1.5 block font-heading text-[0.94rem] font-semibold text-ink-primary"
              >
                4. Korte omschrijving
              </label>
              <textarea
                id={descId}
                required
                minLength={5}
                maxLength={600}
                disabled={submitting}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                onBlur={() =>
                  setTouched((prev) => ({ ...prev, description: true }))
                }
                aria-invalid={descInvalid ? 'true' : 'false'}
                aria-describedby={descInvalid ? descErrorId : undefined}
                placeholder="Beschrijf kort wat er aan de hand is..."
                className="civic-field-input min-h-[110px] w-full resize-y rounded-md border-[1.5px] border-border-strong bg-white px-3.5 py-2.5 font-body text-base text-ink-primary disabled:opacity-60"
              />
              {descInvalid && (
                <p
                  id={descErrorId}
                  className="mt-1.5 mb-0 text-[0.88rem] font-medium text-status-error"
                >
                  <span role="img" aria-label="Foutmelding">
                    ⚠
                  </span>{' '}
                  Geef een korte omschrijving van het probleem (minimaal 5
                  tekens).
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-md bg-brand-magenta px-6 py-3 font-heading text-[0.95rem] font-semibold text-white transition-colors hover:bg-brand-magenta-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? 'Melding versturen...' : 'Melding versturen'}
            </button>

            {submitError && (
              <div
                role="alert"
                className="mt-5 rounded-lg border border-[#F3C4C3] border-l-[5px] border-l-status-error bg-status-error-bg p-4 text-[0.92rem] text-ink-primary"
              >
                <strong className="font-heading text-status-error">
                  Fout bij versturen:
                </strong>{' '}
                {submitError}
              </div>
            )}

            {confirmation && (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 rounded-lg border border-[#B7D896] border-l-[5px] border-l-green-accessible bg-green-tint p-5.5"
              >
                <h2 className="mb-1.5 font-heading text-lg font-bold text-green-accessible">
                  Bedankt voor uw melding!
                </h2>
                <p className="m-0 text-ink-primary">
                  Uw melding (<strong>{confirmation.category}</strong> in{' '}
                  <strong>{confirmation.kern}</strong>, {confirmation.location})
                  is ontvangen met referentienummer{' '}
                  <code className="rounded bg-white px-2 py-0.5 font-mono text-[0.9rem] font-semibold text-ink-primary">
                    {confirmation.code}
                  </code>
                  . Onze buitendienst pakt dit binnen 3 werkdagen op.
                </p>
              </div>
            )}
          </form>

          <aside
            aria-label="Recente meldingen in de buurt"
            className="rounded-lg border border-border-subtle border-t-4 border-t-water-blue bg-surface-subtle p-6"
          >
            <h2 className="mb-1 font-heading text-lg font-bold text-ink-primary">
              Recente meldingen in Aalsmeer
            </h2>
            <p className="mb-4 text-[0.88rem] text-ink-secondary">
              Live overzicht van openbare meldingen uit de wijken.
            </p>

            {loadingReports ? (
              <p className="m-0 text-[0.9rem] text-ink-secondary">
                Meldingen laden...
              </p>
            ) : feedError ? (
              <p className="m-0 text-[0.9rem] text-status-error">{feedError}</p>
            ) : recentReports.length === 0 ? (
              <div className="rounded-md border border-border-subtle bg-surface-white p-4 text-[0.9rem] text-ink-secondary">
                Er zijn op dit moment nog geen recente meldingen geregistreerd.
                Dien links een melding in om deze direct hier te zien.
              </div>
            ) : (
              <ul className="m-0 list-none space-y-3 p-0">
                {recentReports.map((report) => (
                  <li
                    key={report.id}
                    className="rounded-md border border-border-subtle bg-surface-white p-3.5 shadow-[var(--shadow-card)]"
                  >
                    <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-brand-green px-2.5 py-0.5 font-heading text-[0.74rem] font-bold text-ink-primary">
                        {report.kern}
                      </span>
                      <span className="font-mono text-[0.74rem] font-medium text-green-accessible">
                        {report.status}
                      </span>
                    </div>
                    <strong className="block font-heading text-[0.94rem] text-ink-primary">
                      {report.category}
                    </strong>
                    <p className="mb-1 text-[0.86rem] font-medium text-water-blue">
                      {report.location}
                    </p>
                    <p className="mb-1.5 text-[0.86rem] text-ink-secondary">
                      {report.description}
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[0.76rem] text-ink-secondary">
                      <span className="font-mono">{report.code}</span>
                      {report.createdAt && (
                        <span>{DATE_FORMATTER.format(report.createdAt)}</span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </aside>
        </div>
      </section>
    </div>
  )
}
