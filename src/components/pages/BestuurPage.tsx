import { BESTUUR_DIRECTORY } from '../../data/portalData'
import type { PageId } from '../../types'
import { DirectoryGrid } from '../DirectoryGrid'
import { SubpageHeader } from '../SubpageHeader'

interface BestuurPageProps {
  onNavigate: (page: PageId) => void
}

export function BestuurPage({ onNavigate }: BestuurPageProps) {
  return (
    <div>
      <SubpageHeader
        breadcrumbs={[
          { label: 'Start', page: 'home' },
          { label: 'Bestuur & Organisatie' },
        ]}
        title="Bestuur & Organisatie"
        lead="Transparant lokaal bestuur: volg de gemeenteraad, bekijk besluiten van het college en praat mee over beleid in Aalsmeer."
        onNavigate={onNavigate}
      />

      <section className="py-12">
        <div className="mx-auto max-w-[1200px] px-6">
          <DirectoryGrid
            categories={BESTUUR_DIRECTORY}
            onNavigate={onNavigate}
          />
        </div>
      </section>
    </div>
  )
}
