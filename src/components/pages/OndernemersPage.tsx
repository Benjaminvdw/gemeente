import { ONDERNEMERS_DIRECTORY } from '../../data/portalData'
import type { PageId } from '../../types'
import { DirectoryGrid } from '../DirectoryGrid'
import { SubpageHeader } from '../SubpageHeader'

interface OndernemersPageProps {
  onNavigate: (page: PageId) => void
}

export function OndernemersPage({ onNavigate }: OndernemersPageProps) {
  return (
    <div>
      <SubpageHeader
        breadcrumbs={[
          { label: 'Start', page: 'home' },
          { label: 'Ondernemers' },
        ]}
        title="Ondernemers in Aalsmeer"
        lead="Van internationale sierteelt rond Royal FloraHolland tot lokale winkels, horeca en watersportbedrijven aan de Westeinderplassen."
        onNavigate={onNavigate}
      />

      <section className="py-12">
        <div className="mx-auto max-w-[1200px] px-6">
          <DirectoryGrid
            categories={ONDERNEMERS_DIRECTORY}
            onNavigate={onNavigate}
          />
        </div>
      </section>
    </div>
  )
}
