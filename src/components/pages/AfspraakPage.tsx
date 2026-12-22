import { useId, useState } from 'react'
import { AFSPRAAK_PRODUCTS, AFSPRAAK_SLOTS } from '../../data/portalData'
import { createAppointment } from '../../lib/firestoreService'
import type { PageId } from '../../types'
import { SubpageHeader } from '../SubpageHeader'

interface AfspraakPageProps {
  onNavigate: (page: PageId) => void
}

interface Confirmation {
  name: string
  product: string
  slot: string
  code: string
}

export function AfspraakPage({ onNavigate }: AfspraakPageProps) {
  const [product, setProduct] = useState(AFSPRAAK_PRODUCTS[0])
  const [selectedSlot, setSelectedSlot] = useState(AFSPRAAK_SLOTS[0])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [touched, setTouched] = useState({ name: false, email: false })
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null)

  const productId = useId()
  const nameId = useId()
  const nameErrorId = useId()
  const emailId = useId()
  const emailHintId = useId()
  const emailErrorId = useId()

  const nameInvalid = touched.name && name.trim().length < 2
  const emailInvalid =
    touched.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const trimmedName = name.trim()
    const trimmedEmail = email.trim()
    const isNameOk = trimmedName.length >= 2
    const isEmailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)

    setTouched({ name: true, email: true })
    setSubmitError(null)

    if (!isNameOk) {
      document.getElementById(nameId)?.focus()
      return
    }
    if (!isEmailOk) {
      document.getElementById(emailId)?.focus()
      return
    }

    const code = `AAL-2026-${Math.floor(1000 + Math.random() * 9000)}`
    setSubmitting(true)
    try {
      await createAppointment({
        product,
        slot: selectedSlot,
        name: trimmedName,
        email: trimmedEmail,
        code,
      })
      setConfirmation({
        name: trimmedName,
        product,
        slot: selectedSlot,
        code,
      })
      setName('')
      setEmail('')
      setTouched({ name: false, email: false })
    } catch {
      setSubmitError(
        'Het opslaan van uw afspraak is helaas niet gelukt. Probeer het nogmaals of bel 0297 38 75 75.',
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
          { label: 'Afspraak maken' },
        ]}
        title="Afspraak maken in het raadhuis"
        lead="Kies uw product en een beschikbaar tijdstip op Raadhuisplein 1, 1431 EH Aalsmeer."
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
                htmlFor={productId}
                className="mb-1.5 block font-heading text-[0.94rem] font-semibold text-ink-primary"
              >
                1. Waarvoor wilt u een afspraak maken?
              </label>
              <select
                id={productId}
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                disabled={submitting}
                className="min-h-[46px] w-full rounded-md border-[1.5px] border-border-strong bg-white px-3.5 py-2.5 font-body text-base text-ink-primary disabled:opacity-60"
              >
                {AFSPRAAK_PRODUCTS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <fieldset className="mb-5 border-0 p-0">
              <legend className="mb-2 block font-heading text-[0.94rem] font-semibold text-ink-primary">
                2. Kies een datum en tijdslot
              </legend>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {AFSPRAAK_SLOTS.map((slot) => {
                  const isSelected = selectedSlot === slot
                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={submitting}
                      aria-pressed={isSelected}
                      onClick={() => setSelectedSlot(slot)}
                      className={`min-h-[44px] cursor-pointer rounded-md border-[1.5px] px-2.5 py-2.5 font-heading text-[0.86rem] font-semibold transition-colors disabled:opacity-60 ${
                        isSelected
                          ? 'border-brand-magenta bg-brand-magenta text-white'
                          : 'border-border-strong bg-white text-ink-primary hover:border-brand-magenta hover:bg-brand-magenta-tint'
                      }`}
                    >
                      {slot}
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <div className="mb-5">
              <label
                htmlFor={nameId}
                className="mb-1.5 block font-heading text-[0.94rem] font-semibold text-ink-primary"
              >
                3. Uw voor- en achternaam
              </label>
              <input
                id={nameId}
                type="text"
                autoComplete="name"
                required
                minLength={2}
                maxLength={100}
                disabled={submitting}
                value={name}
                onChange={(e) => setName(e.target.value)}
                onBlur={() => setTouched((prev) => ({ ...prev, name: true }))}
                aria-invalid={nameInvalid ? 'true' : 'false'}
                aria-describedby={nameInvalid ? nameErrorId : undefined}
                placeholder="Bijvoorbeeld Sanne de Vries"
                className="civic-field-input min-h-[46px] w-full rounded-md border-[1.5px] border-border-strong bg-white px-3.5 py-2.5 font-body text-base text-ink-primary disabled:opacity-60"
              />
              {nameInvalid && (
                <p
                  id={nameErrorId}
                  className="mt-1.5 mb-0 text-[0.88rem] font-medium text-status-error"
                >
                  <span role="img" aria-label="Foutmelding">
                    ⚠
                  </span>{' '}
                  Vul uw volledige voor- en achternaam in.
                </p>
              )}
            </div>

            <div className="mb-6">
              <label
                htmlFor={emailId}
                className="mb-1 block font-heading text-[0.94rem] font-semibold text-ink-primary"
              >
                E-mailadres (voor bevestiging)
              </label>
              <span
                id={emailHintId}
                className="mb-1.5 block text-[0.84rem] text-ink-secondary"
              >
                Formaat: naam@voorbeeld.nl
              </span>
              <input
                id={emailId}
                type="email"
                autoComplete="email"
                required
                maxLength={150}
                disabled={submitting}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
                aria-invalid={emailInvalid ? 'true' : 'false'}
                aria-describedby={
                  emailInvalid ? `${emailHintId} ${emailErrorId}` : emailHintId
                }
                placeholder="naam@voorbeeld.nl"
                className="civic-field-input min-h-[46px] w-full rounded-md border-[1.5px] border-border-strong bg-white px-3.5 py-2.5 font-body text-base text-ink-primary disabled:opacity-60"
              />
              {emailInvalid && (
                <p
                  id={emailErrorId}
                  className="mt-1.5 mb-0 text-[0.88rem] font-medium text-status-error"
                >
                  <span role="img" aria-label="Foutmelding">
                    ⚠
                  </span>{' '}
                  Vul een geldig e-mailadres in, zoals naam@voorbeeld.nl.
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-md bg-brand-magenta px-6 py-3 font-heading text-[0.95rem] font-semibold text-white transition-colors hover:bg-brand-magenta-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? 'Afspraak opslaan...' : 'Afspraak bevestigen'}
            </button>

            {submitError && (
              <div
                role="alert"
                className="mt-5 rounded-lg border border-[#F3C4C3] border-l-[5px] border-l-status-error bg-status-error-bg p-4 text-[0.92rem] text-ink-primary"
              >
                <strong className="font-heading text-status-error">
                  Fout bij opslaan:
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
                  Afspraak bevestigd!
                </h2>
                <p className="m-0 text-ink-primary">
                  Beste <strong>{confirmation.name}</strong>, uw afspraak voor{' '}
                  <strong>{confirmation.product}</strong> staat gepland op{' '}
                  <strong>{confirmation.slot}</strong> op Raadhuisplein 1. Uw
                  reserveringsnummer is{' '}
                  <code className="rounded bg-white px-2 py-0.5 font-mono text-[0.9rem] font-semibold text-ink-primary">
                    {confirmation.code}
                  </code>
                  .
                </p>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  )
}
