import { useEffect, useState } from 'react'
import { CivicAlertBanner } from './components/CivicAlertBanner'
import { HeritageRibbon } from './components/HeritageRibbon'
import { InfoDialog } from './components/InfoDialog'
import { AfspraakPage } from './components/pages/AfspraakPage'
import { BestuurPage } from './components/pages/BestuurPage'
import { ContactPage } from './components/pages/ContactPage'
import { HomePage } from './components/pages/HomePage'
import { InwonersPage } from './components/pages/InwonersPage'
import { MeldingPage } from './components/pages/MeldingPage'
import { OndernemersPage } from './components/pages/OndernemersPage'
import { PaspoortPage } from './components/pages/PaspoortPage'
import { ProjectenPage } from './components/pages/ProjectenPage'
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'
import { UtilityBar } from './components/UtilityBar'
import type { InfoDialogId, PageId } from './types'

const VALID_PAGES: PageId[] = [
  'home',
  'inwoners',
  'paspoort',
  'afspraak',
  'melding',
  'ondernemers',
  'bestuur',
  'projecten',
  'contact',
]

const PAGE_TITLES: Record<PageId, string> = {
  home: 'Gemeente Aalsmeer — Werelddorp van Bloemen en Water',
  inwoners: 'Inwoners — Gemeente Aalsmeer',
  paspoort: 'Paspoort aanvragen — Gemeente Aalsmeer',
  afspraak: 'Afspraak maken — Gemeente Aalsmeer',
  melding: 'Melding openbare ruimte — Gemeente Aalsmeer',
  ondernemers: 'Ondernemers — Gemeente Aalsmeer',
  bestuur: 'Bestuur & Organisatie — Gemeente Aalsmeer',
  projecten: 'Projecten & Wijken — Gemeente Aalsmeer',
  contact: 'Contact & Openingstijden — Gemeente Aalsmeer',
}

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId
  return VALID_PAGES.includes(hash) ? hash : 'home'
}

export function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getInitialPage)
  const [alertVisible, setAlertVisible] = useState(true)
  const [activeDialog, setActiveDialog] = useState<InfoDialogId | null>(null)

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage]
  }, [currentPage])

  useEffect(() => {
    function onHashChange() {
      setCurrentPage(getInitialPage())
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  function handleNavigate(page: PageId) {
    setCurrentPage(page)
    const nextHash = page === 'home' ? '' : `#${page}`
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash || window.location.pathname)
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function renderPage() {
    switch (currentPage) {
      case 'inwoners':
        return <InwonersPage onNavigate={handleNavigate} />
      case 'paspoort':
        return <PaspoortPage onNavigate={handleNavigate} />
      case 'afspraak':
        return <AfspraakPage onNavigate={handleNavigate} />
      case 'melding':
        return <MeldingPage onNavigate={handleNavigate} />
      case 'ondernemers':
        return <OndernemersPage onNavigate={handleNavigate} />
      case 'bestuur':
        return <BestuurPage onNavigate={handleNavigate} />
      case 'projecten':
        return <ProjectenPage onNavigate={handleNavigate} />
      case 'contact':
        return <ContactPage onNavigate={handleNavigate} />
      case 'home':
      default:
        return <HomePage onNavigate={handleNavigate} />
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface-white text-ink-primary">
      <HeritageRibbon />
      <UtilityBar onNavigate={handleNavigate} onOpenInfo={setActiveDialog} />
      <SiteHeader currentPage={currentPage} onNavigate={handleNavigate} />
      <CivicAlertBanner
        visible={alertVisible}
        onDismiss={() => setAlertVisible(false)}
        onNavigate={handleNavigate}
      />

      <main id="portal-main" className="flex-1">
        {renderPage()}
      </main>

      <SiteFooter onNavigate={handleNavigate} onOpenInfo={setActiveDialog} />
      <InfoDialog
        activeDialog={activeDialog}
        onClose={() => setActiveDialog(null)}
      />
    </div>
  )
}

export default App
