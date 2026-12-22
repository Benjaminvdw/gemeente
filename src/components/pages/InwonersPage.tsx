import { INWONERS_DIRECTORY } from '../../data/portalData'
import type { PageId } from '../../types'
import { DirectoryGrid } from '../DirectoryGrid'
import { SubpageHeader } from '../SubpageHeader'

interface InwonersPageProps {
  onNavigate: (page: PageId) => void
}

export function InwonersPage({ onNavigate }: InwonersPageProps) {
  return (
    <div>
      <SubpageHeader
        breadcrumbs={[{ label: 'Start', page: 'home' }, { label: 'Inwoners' }]}
        title="Inwoners"
        lead="Alle diensten en regelingen voor inwoners van Aalsmeer, Kudelstaart en Oosteinde overzichtelijk gerangschikt op thema."
        onNavigate={onNavigate}
      />

      <section className="py-12">
        <div className="mx-auto max-w-[1200px] px-6">
          <DirectoryGrid
            categories={INWONERS_DIRECTORY}
            onNavigate={onNavigate}
          />
        </div>
      </section>
    </div>
  )
}
