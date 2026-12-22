import type { FaqItem } from '../types'

interface FaqAccordionProps {
  heading: string
  headingId: string
  items: FaqItem[]
}

export function FaqAccordion({ heading, headingId, items }: FaqAccordionProps) {
  return (
    <section className="faq-accordion mb-6" aria-labelledby={headingId}>
      <h2 id={headingId} className="mb-3 font-heading text-xl font-bold text-ink-primary">
        {heading}
      </h2>
      <div className="overflow-hidden rounded-lg border border-border-subtle bg-surface-white">
        {items.map((item) => (
          <details
            key={item.id}
            className="border-b border-border-subtle last:border-b-0"
          >
            <summary className="px-[18px] py-4 font-heading text-base font-semibold text-ink-primary transition-colors hover:bg-surface-subtle">
              <span>{item.question}</span>
            </summary>
            <div className="px-[18px] pb-4 pl-[46px] text-[0.95rem] text-ink-secondary">
              {item.answer}
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}
