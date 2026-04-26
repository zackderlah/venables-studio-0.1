import { useEffect, useState } from 'react'
import LandingView from './components/LandingView.jsx'
import LabView from './components/LabView.jsx'
import ArchiveView from './components/ArchiveView.jsx'
import ContactView from './components/ContactView.jsx'
import ProjectDetailView from './components/ProjectDetailView.jsx'

const TRANSITION_MS = 1000
const SUB_VIEWS = ['lab', 'archive', 'contact', 'project']

export default function App() {
  const [view, setView] = useState('landing')
  const [exitingView, setExitingView] = useState(null)
  const [pendingAnchor, setPendingAnchor] = useState(null)
  const [selectedProjectId, setSelectedProjectId] = useState(null)
  const entered = view !== 'landing'

  useEffect(() => {
    if (!exitingView) return undefined
    const timeout = setTimeout(() => setExitingView(null), TRANSITION_MS)
    return () => clearTimeout(timeout)
  }, [exitingView])

  const navigate = (target, options = {}) => {
    if (options.anchor) setPendingAnchor(options.anchor)
    if (options.projectId !== undefined) setSelectedProjectId(options.projectId)
    if (target === view) return

    // Keep the previous sub-view mounted while the new view transitions in.
    // Needed both for landing sliding over a sub-view, and for sub-view <->
    // sub-view slide animations (e.g. archive <-> project).
    const keepExiting = SUB_VIEWS.includes(view)
    setExitingView(keepExiting ? view : null)
    setView(target)
  }

  const consumeAnchor = () => setPendingAnchor(null)

  return (
    <div className={`app-shell${entered ? ' view-active' : ''}`}>
      <LandingView
        onEnter={() => navigate('archive')}
        onNavigate={navigate}
        view={view}
        pendingAnchor={pendingAnchor}
        onAnchorConsumed={consumeAnchor}
      />
      {(view === 'lab' || exitingView === 'lab') && (
        <LabView active onNavigate={navigate} />
      )}
      {(view === 'archive' || exitingView === 'archive') && (
        <ArchiveView active onNavigate={navigate} />
      )}
      {(view === 'contact' || exitingView === 'contact') && (
        <ContactView active onNavigate={navigate} />
      )}
      {(view === 'project' || exitingView === 'project') && (
        <ProjectDetailView
          active
          projectId={selectedProjectId}
          onNavigate={navigate}
          exiting={exitingView === 'project'}
          targetView={view}
        />
      )}
    </div>
  )
}
