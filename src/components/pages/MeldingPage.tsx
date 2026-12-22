import { useId, useState } from 'react'
import { MELDING_CATEGORIES, MELDING_KERNEN } from '../../data/portalData'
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

export function MeldingPage({ onNavigate }: MeldingPageProps) {
  const [category, setCategory] = useState(MELDING_CATEGORIES[0])
  const [kern, setKern] = useState(MELDING_KERNEN[0])
  const [location, setLocation] = useState('')
  const [description, setDescription] = useState('')
  const [touched, setTouched] = useState({ location: false, description: false })
  const [confirmation, setConfirmation] = useState<ReportConfirmation | null>(
    null,
  )

  const catId = useId()
  const kernId = useId()
  const locId = useId()
  const locErrorId = useId()
  const descId = useId()
  const descErrorId = useId()

  const locInvalid = touched.location && location.trim().length < 3
  const descInvalid = touched.description && description.trim().length < 5

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const isLocOk = location.trim().length >= 3
    const isDescOk = description.trim().length >= 5

    setTouched({ location: true, description: true })

    if (!isLocOk) {
      document.getElementById(locId)?.focus()
      return
    }
    if (!isDescOk) {
      document.getElementById(descId)?.focus()
      return
    }

    const code = `MLD-2026-${Math.floor(1000 + Math.random() * 9000)}`
    setConfirmation({
      category,
      kern,
      location: location.trim(),
      code,
    })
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
        <div className="mx-auto max-w-[1200px] px-6">
          <form
            noValidate
            onSubmit={handleSubmit}
            className="max-w-[720px] rounded-lg border border-border-subtle bg-surface-white p-7 shadow-[var(--shadow-card)]"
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
                onChange={(e) => setCategory(e.target.value)}
                className="min-h-[46px] w-full rounded-md border-[1.5px] border-border-strong bg-white px-3.5 py-2.5 font-body text-base text-ink-primary"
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
                onChange={(e) => setKern(e.target.value)}
                className="min-h-[46px] w-full rounded-md border-[1.5px] border-border-strong bg-white px-3.5 py-2.5 font-body text-base text-ink-primary"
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
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                onBlur={() =>
                  setTouched((prev) => ({ ...prev, location: true }))
                }
                aria-invalid={locInvalid ? 'true' : 'false'}
                aria-describedby={locInvalid ? locErrorId : undefined}
                placeholder="Bijvoorbeeld Zijdstraat ter hoogte van nr. 24"
                className="civic-field-input min-h-[46px] w-full rounded-md border-[1.5px] border-border-strong bg-white px-3.5 py-2.5 font-body text-base text-ink-primary"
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
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                onBlur={() =>
                  setTouched((prev) => ({ ...prev, description: true }))
                }
                aria-invalid={descInvalid ? 'true' : 'false'}
                aria-describedby={descInvalid ? descErrorId : undefined}
                placeholder="Beschrijf kort wat er aan de hand is..."
                className="civic-field-input min-h-[110px] w-full resize-y rounded-md border-[1.5px] border-border-strong bg-white px-3.5 py-2.5 font-body text-base text-ink-primary"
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
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-md bg-brand-magenta px-6 py-3 font-heading text-[0.95rem] font-semibold text-white transition-colors hover:bg-brand-magenta-dark"
            >
              Melding versturen
            </button>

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
        </div>
      </section>
    </div>
  )
}
