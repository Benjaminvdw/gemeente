import type { InfoDialogId, PageId } from '../types'

interface SiteFooterProps {
  onNavigate: (page: PageId) => void
  onOpenInfo: (id: InfoDialogId) => void
}

export function SiteFooter({ onNavigate, onOpenInfo }: SiteFooterProps) {
  return (
    <footer className="mt-8 border-t-4 border-t-brand-green bg-ink-primary pb-7 pt-11 text-[#E3E7E4]">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-7 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="mb-3 font-heading text-base font-bold text-white">
              Gemeente Aalsmeer
            </h2>
            <p className="mb-2 text-[0.9rem] text-[#C8D0CB]">
              Raadhuisplein 1
              <br />
              1431 EH Aalsmeer
            </p>
            <p className="m-0 text-[0.9rem] italic text-brand-green">
              Retine quod habes — Behoud wat gij hebt
            </p>
          </div>

          <div>
            <h2 className="mb-3 font-heading text-base font-bold text-white">
              Contact &amp; Bellen
            </h2>
            <p className="mb-1.5 text-[0.95rem] font-bold text-white">
              <a
                href="tel:0297387575"
                className="text-white no-underline hover:text-brand-green hover:underline"
              >
                0297 38 75 75
              </a>
            </p>
            <p className="mb-2 text-[0.9rem] text-[#C8D0CB]">
              Ma t/m do: 08:30 – 17:00 uur
              <br />
              Vr: 08:30 – 12:30 uur
            </p>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="cursor-pointer bg-transparent py-0.5 text-[0.9rem] text-[#C8D0CB] underline underline-offset-3 transition-colors hover:text-brand-green"
            >
              Alle contactgegevens
            </button>
          </div>

          <div>
            <h2 className="mb-3 font-heading text-base font-bold text-white">
              Direct naar
            </h2>
            <ul className="m-0 list-none space-y-1.5 p-0">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('afspraak')}
                  className="cursor-pointer bg-transparent py-0.5 text-left text-[0.9rem] text-[#C8D0CB] underline underline-offset-3 transition-colors hover:text-brand-green"
                >
                  Afspraak maken
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('paspoort')}
                  className="cursor-pointer bg-transparent py-0.5 text-left text-[0.9rem] text-[#C8D0CB] underline underline-offset-3 transition-colors hover:text-brand-green"
                >
                  Paspoort aanvragen
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('melding')}
                  className="cursor-pointer bg-transparent py-0.5 text-left text-[0.9rem] text-[#C8D0CB] underline underline-offset-3 transition-colors hover:text-brand-green"
                >
                  Melding openbare ruimte
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('projecten')}
                  className="cursor-pointer bg-transparent py-0.5 text-left text-[0.9rem] text-[#C8D0CB] underline underline-offset-3 transition-colors hover:text-brand-green"
                >
                  Projecten in Aalsmeer &amp; Kudelstaart
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-3 font-heading text-base font-bold text-white">
              Over deze website
            </h2>
            <ul className="m-0 list-none space-y-1.5 p-0">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('toegankelijkheid')}
                  className="cursor-pointer bg-transparent py-0.5 text-left text-[0.9rem] text-[#C8D0CB] underline underline-offset-3 transition-colors hover:text-brand-green"
                >
                  Toegankelijkheidsverklaring (WCAG 2.1 AA)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('privacy')}
                  className="cursor-pointer bg-transparent py-0.5 text-left text-[0.9rem] text-[#C8D0CB] underline underline-offset-3 transition-colors hover:text-brand-green"
                >
                  Privacyverklaring
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('cookies')}
                  className="cursor-pointer bg-transparent py-0.5 text-left text-[0.9rem] text-[#C8D0CB] underline underline-offset-3 transition-colors hover:text-brand-green"
                >
                  Cookies &amp; Proclaimer
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('bestuur')}
                  className="cursor-pointer bg-transparent py-0.5 text-left text-[0.9rem] text-[#C8D0CB] underline underline-offset-3 transition-colors hover:text-brand-green"
                >
                  Webarchief &amp; Bekendmakingen
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#343A37] pt-4 text-[0.82rem] text-[#9FA8A2]">
          <span>© 2026 Gemeente Aalsmeer</span>
          <span>Gebouwd volgens NL Design System &amp; Digitoegankelijk richtlijnen</span>
        </div>
      </div>
    </footer>
  )
}
