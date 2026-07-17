import { useEffect, useState } from 'react'
import { Bell, ChevronDown, Hexagon } from 'lucide-react'
import { INK, GRAY, TILE_SHADOW, BTN_SHADOW } from '../components/ui'
import OverviewTab from './OverviewTab'
import AgentsTab from './AgentsTab'
import ReportsTab from './ReportsTab'
import { useLinks } from './useLinks'

const TABS = ['Overzicht', 'Werknemers', 'Rapporten'] as const
type Tab = (typeof TABS)[number]

const WORKSPACE_KEY = 'rivr-dashboard-workspace'

function DashboardApp() {
  const [tab, setTab] = useState<Tab>('Overzicht')
  const [workspace, setWorkspace] = useState(() => localStorage.getItem(WORKSPACE_KEY) || 'Jouw werkruimte')
  const { links, setLink } = useLinks()

  useEffect(() => {
    document.title = `${workspace} — Dashboard`
  }, [workspace])

  function renameWorkspace() {
    const name = window.prompt('Naam van deze werkruimte (bijv. de naam van je klant):', workspace)
    if (name && name.trim()) {
      setWorkspace(name.trim())
      localStorage.setItem(WORKSPACE_KEY, name.trim())
    }
  }

  return (
    <div className="min-h-screen bg-[#F2E9E6] px-3 md:px-5 py-3 md:py-5">
      <div className="max-w-[1400px] mx-auto bg-white/45 backdrop-blur-md rounded-[1.5rem] md:rounded-[2.5rem] border border-white/60 p-3 md:p-6 flex flex-col gap-3 md:gap-4 shadow-[0_24px_60px_rgba(0,0,0,0.08)]">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-2 px-1 md:px-2 pt-1 flex-wrap">
          <a href="/" title="Naar de website" className="shrink-0">
            <Hexagon className="w-8 h-8" style={{ color: INK }} fill={INK} />
          </a>

          <div className="flex items-center gap-2 md:gap-3 flex-wrap">
            <div className={`flex items-center bg-white/50 rounded-full p-1 ${TILE_SHADOW}`}>
              {TABS.map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`px-3 md:px-4 py-1.5 rounded-full text-[12px] md:text-[13px] font-normal ${
                    t === tab ? `bg-white ${BTN_SHADOW}` : ''
                  }`}
                  style={{ color: t === tab ? INK : GRAY }}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className={`relative w-9 h-9 rounded-full bg-white ${BTN_SHADOW} hidden sm:flex items-center justify-center`}>
              <Bell className="w-4 h-4" style={{ color: INK }} />
              <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
            </div>

            <button
              onClick={renameWorkspace}
              title="Klik om de naam aan te passen"
              className={`flex items-center gap-2 bg-white rounded-full pl-1.5 pr-3 py-1.5 ${TILE_SHADOW}`}
            >
              <span className="w-7 h-7 rounded-full bg-[#111] flex items-center justify-center text-white text-[11px]">
                AI
              </span>
              <span className="hidden md:flex flex-col leading-tight text-left">
                <span className="text-[12px]" style={{ color: INK }}>{workspace}</span>
                <span className="text-[10px]" style={{ color: GRAY }}>Live · 6 werknemers</span>
              </span>
              <ChevronDown className="w-4 h-4" style={{ color: GRAY }} />
            </button>
          </div>
        </div>

        {/* Actieve tab */}
        {tab === 'Overzicht' && <OverviewTab onOpenAgents={() => setTab('Werknemers')} />}
        {tab === 'Werknemers' && <AgentsTab links={links} setLink={setLink} />}
        {tab === 'Rapporten' && <ReportsTab links={links} setLink={setLink} />}
      </div>
    </div>
  )
}

export default DashboardApp
