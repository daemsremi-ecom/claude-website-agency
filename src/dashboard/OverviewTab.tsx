import { useState } from 'react'
import { motion } from 'motion/react'
import { Calendar, Info, Maximize2, Settings } from 'lucide-react'
import { CARD, INK, GRAY, TILE_SHADOW, BTN_SHADOW, CountUp } from '../components/ui'

function ExpandIcon() {
  return (
    <div className={`w-8 h-8 rounded-[10px] bg-white ${BTN_SHADOW} flex items-center justify-center`}>
      <Maximize2 className="w-3 h-3" style={{ color: INK }} />
    </div>
  )
}

const ARC = 2 * Math.PI * 40
const ARC_SWEEP = ARC * 0.75

function Gauge({ value, display, label, gradientId }: { value: number; display: string; label: string; gradientId: string }) {
  return (
    <div className="relative w-28 h-28">
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#16a34a" />
            <stop offset="100%" stopColor="#86efac" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="40" fill="none" stroke="#ECEBE6" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${ARC_SWEEP} ${ARC}`} transform="rotate(135 50 50)" />
        <motion.circle
          cx="50" cy="50" r="40" fill="none" stroke={`url(#${gradientId})`} strokeWidth="8" strokeLinecap="round" transform="rotate(135 50 50)"
          initial={{ strokeDasharray: `0 ${ARC}` }}
          animate={{ strokeDasharray: `${ARC_SWEEP * value} ${ARC}` }}
          transition={{ duration: 1.4, ease: 'easeOut', delay: 0.3 }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[26px] leading-none" style={{ color: INK }}>{display}</span>
        <span className="text-[10px] mt-1" style={{ color: GRAY }}>{label}</span>
      </div>
    </div>
  )
}

const shiftData = {
  nacht: {
    columns: [
      { time: '00:00', filled: 4 },
      { time: '01:30', filled: 5 },
      { time: '03:00', filled: 3 },
      { time: '04:30', filled: 5 },
      { time: '06:00', filled: 6 },
      { time: '07:30', filled: 8 },
    ],
    note: 'Vannacht: 214 taken afgewerkt terwijl niemand wakker was.',
  },
  dag: {
    columns: [
      { time: '09:00', filled: 7 },
      { time: '11:00', filled: 9 },
      { time: '13:00', filled: 6 },
      { time: '15:00', filled: 10 },
      { time: '17:00', filled: 8 },
      { time: '19:00', filled: 5 },
    ],
    note: 'Vandaag: 186 taken afgewerkt, netjes verspreid over de dag.',
  },
}
const MATRIX_ROWS = 12

function DotMatrix({ columns }: { columns: { time: string; filled: number }[] }) {
  return (
    <div>
      <div className="flex justify-between px-1">
        {columns.map((col, ci) => (
          <div key={col.time} className="flex flex-col-reverse items-center gap-[7px]">
            {Array.from({ length: MATRIX_ROWS }).map((_, ri) => {
              const filled = ri < col.filled
              const opacity = filled ? Math.max(0.35, 1 - (ri / col.filled) * 0.6) : 0.14
              return (
                <motion.span
                  key={`${col.time}-${ri}`}
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={{ opacity, scale: 1 }}
                  transition={{ duration: 0.3, delay: ci * 0.07 + ri * 0.03 }}
                  className="w-[11px] h-[11px] rounded-full"
                  style={{ backgroundColor: '#22c55e' }}
                />
              )
            })}
          </div>
        ))}
      </div>
      <div className="flex justify-between px-1 mt-3">
        {columns.map((col) => (
          <span key={col.time} className="text-[10px]" style={{ color: GRAY }}>{col.time}</span>
        ))}
      </div>
    </div>
  )
}

const statusTiles = [
  { label: 'Actieve werknemers', value: '6', unit: '' },
  { label: 'Taken vandaag', value: '348', unit: '' },
  { label: 'Uptime', value: '99,9', unit: '%' },
  { label: 'Gem. reactie', value: '1,2', unit: 's' },
]

const activityItems = [
  { name: 'Emma', action: 'beantwoordde 14 klantvragen', time: '2 min geleden', color: 'bg-green-500' },
  { name: 'Leo', action: 'publiceerde een blogartikel', time: '12 min geleden', color: 'bg-green-500' },
  { name: 'Nova', action: 'lanceerde 3 nieuwe advertenties', time: '26 min geleden', color: 'bg-amber-400' },
]

function weekRange(): string {
  const now = new Date()
  const monday = new Date(now)
  monday.setDate(now.getDate() - ((now.getDay() + 6) % 7))
  const sunday = new Date(monday)
  sunday.setDate(monday.getDate() + 6)
  const fmt = (d: Date) => d.toLocaleDateString('nl-BE', { day: '2-digit', month: '2-digit', year: 'numeric' })
  return `${fmt(monday)} — ${fmt(sunday)}`
}

function OverviewTab({ onOpenAgents }: { onOpenAgents: () => void }) {
  const [shift, setShift] = useState<'dag' | 'nacht'>('nacht')

  return (
    <div className="grid gap-3 md:gap-4 lg:grid-cols-[290px_minmax(0,1fr)_310px]">
      {/* Linkerkolom */}
      <div className="flex flex-col gap-3 md:gap-4 order-2 lg:order-1">
        <div className={`${CARD} p-4 md:p-5`}>
          <div className="flex items-start justify-between mb-1">
            <div>
              <h3 className="text-[17px] font-normal" style={{ color: INK }}>Team status</h3>
              <span className="text-[11px]" style={{ color: GRAY }}>Live overzicht</span>
            </div>
            <ExpandIcon />
          </div>
          <div className="grid grid-cols-2 gap-2 mt-3">
            {statusTiles.map((tile) => (
              <div key={tile.label} className={`bg-white rounded-xl p-3 ${TILE_SHADOW}`}>
                <span className="block text-[11px] mb-3" style={{ color: GRAY }}>{tile.label}</span>
                <span className="text-[22px] leading-none" style={{ color: INK }}>
                  {tile.value}
                  {tile.unit && <span className="text-[12px] ml-0.5" style={{ color: GRAY }}>{tile.unit}</span>}
                </span>
              </div>
            ))}
          </div>
          <button
            onClick={onOpenAgents}
            className={`w-full mt-3 bg-[#111] text-white text-[13px] font-normal rounded-[10px] py-3.5 ${BTN_SHADOW}`}
          >
            Open de werknemers
          </button>
        </div>

        <div className={`${CARD} p-4 md:p-5`}>
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-1.5">
              <h3 className="text-[17px] font-normal" style={{ color: INK }}>Uren bespaard</h3>
              <Info className="w-3.5 h-3.5" style={{ color: GRAY }} />
            </div>
            <ExpandIcon />
          </div>
          <div className="flex items-baseline gap-1">
            <CountUp to={126} className="text-[28px] leading-none" />
            <span className="text-[12px]" style={{ color: GRAY }}>uur / week</span>
          </div>
          <div className="flex items-center justify-between mt-3 mb-2">
            <span className="flex items-center gap-1.5 text-[11px]" style={{ color: GRAY }}>
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" /> Door AI gedaan
            </span>
            <span className="text-[11px]" style={{ color: GRAY }}>Menselijke controle</span>
          </div>
          <div className="flex gap-1.5 h-8">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '80%' }}
              transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
              className="h-full rounded-full bg-gradient-to-r from-green-500 to-green-400 flex items-center px-3"
            >
              <span className="text-[11px] text-[#0d3b1e]">80%</span>
            </motion.div>
            <div className="flex-1 h-full rounded-full bg-[#DCFCE7] flex items-center px-3">
              <span className="text-[11px]" style={{ color: INK }}>20%</span>
            </div>
          </div>
        </div>

        <div className={`${CARD} p-4 md:p-5`}>
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2">
              <h3 className="text-[17px] font-normal" style={{ color: INK }}>Live activiteit (3)</h3>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
            </div>
            <ExpandIcon />
          </div>
          <div className="flex flex-col gap-3.5">
            {activityItems.map((item) => (
              <div key={item.name} className="flex items-start gap-2.5">
                <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${item.color}`} />
                <div className="leading-snug">
                  <span className="text-[13px]" style={{ color: INK }}>{item.name} {item.action}</span>
                  <span className="block text-[11px] mt-0.5" style={{ color: GRAY }}>{item.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Midden: de werkvloer */}
      <div className="relative rounded-[1.2rem] md:rounded-[1.5rem] overflow-hidden min-h-[380px] md:min-h-[480px] lg:min-h-0 order-1 lg:order-2 shadow-[0_12px_32px_rgba(0,0,0,0.06)]">
        <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" src="/0707.mp4" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/45 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 p-4 md:p-6 text-white">
          <h3 className="text-xl md:text-2xl font-normal">De virtuele werkvloer</h3>
          <span className="text-[12px] opacity-80">Waar jouw team werkt</span>
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 mt-4">
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {[
                { label: 'Werkruimte', value: 'WS-01' },
                { label: 'Team', value: '6 digitale werknemers' },
                { label: 'Beschikbaar', value: '24/7, geen downtime' },
                { label: 'Locatie', value: 'In de cloud' },
              ].map((meta) => (
                <div key={meta.label} className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-wider opacity-70">{meta.label}</span>
                  <span className="text-[12px] md:text-[13px]">{meta.value}</span>
                </div>
              ))}
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl md:text-3xl font-normal">1,2</span>
              <span className="text-[12px] opacity-80">s gem. reactie</span>
            </div>
          </div>
        </div>
      </div>

      {/* Rechterkolom */}
      <div className="flex flex-col gap-3 md:gap-4 order-3">
        <div className={`${CARD} flex items-center justify-between !p-2.5 p-4`}>
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-[10px] bg-white ${BTN_SHADOW} flex items-center justify-center`}>
              <Calendar className="w-3.5 h-3.5" style={{ color: INK }} />
            </div>
            <span className="text-[13px]" style={{ color: INK }}>Deze week</span>
          </div>
          <span className="text-[11px] tabular-nums" style={{ color: GRAY }}>{weekRange()}</span>
          <Settings className="w-4 h-4" style={{ color: GRAY }} />
        </div>

        <div className={`${CARD} p-4 md:p-5`}>
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-[17px] font-normal" style={{ color: INK }}>Output</h3>
            <ExpandIcon />
          </div>
          <div className="flex justify-around">
            <Gauge value={0.72} display="42" label="Taken per uur" gradientId="dash-gauge-tasks" />
            <Gauge value={0.9} display="98" label="Kwaliteitsscore" gradientId="dash-gauge-quality" />
          </div>
        </div>

        <div className={`${CARD} p-4 md:p-5`}>
          <div className="flex items-center gap-1.5 mb-3">
            <h3 className="text-[17px] font-normal" style={{ color: INK }}>Team output</h3>
            <Info className="w-3.5 h-3.5" style={{ color: GRAY }} />
          </div>
          <div className="grid grid-cols-2 gap-2 mb-5">
            <button
              onClick={() => setShift('dag')}
              className={`py-3 rounded-[10px] text-[13px] ${shift === 'dag' ? `bg-[#111] text-white ${BTN_SHADOW}` : `bg-[#EFEDEA] ${TILE_SHADOW}`}`}
              style={shift === 'dag' ? undefined : { color: INK }}
            >
              Dagshift
            </button>
            <button
              onClick={() => setShift('nacht')}
              className={`py-3 rounded-[10px] text-[13px] ${shift === 'nacht' ? `bg-[#111] text-white ${BTN_SHADOW}` : `bg-[#EFEDEA] ${TILE_SHADOW}`}`}
              style={shift === 'nacht' ? undefined : { color: INK }}
            >
              Nachtshift
            </button>
          </div>
          <DotMatrix columns={shiftData[shift].columns} />
          <div className="flex items-start gap-1.5 mt-4">
            <Info className="w-3 h-3 mt-0.5 shrink-0" style={{ color: GRAY }} />
            <span className="text-[11px] leading-snug" style={{ color: GRAY }}>{shiftData[shift].note}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OverviewTab
