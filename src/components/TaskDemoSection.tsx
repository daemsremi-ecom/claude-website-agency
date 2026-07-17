import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowUpRight, Send, Star, TrendingUp } from 'lucide-react'
import { CARD, INK, GRAY, TILE_SHADOW, BTN_SHADOW, SectionIntro, scrollToBook } from './ui'

const LIME = '#D9F05F'

type TaskId = 'ad' | 'email' | 'blog' | 'report'

const tasks: { id: TaskId; label: string; agent: string; img: string; working: string }[] = [
  {
    id: 'ad',
    label: 'Maak een advertentie voor mijn solden',
    agent: 'Nova',
    img: '/agents/nova.webp',
    working: 'Nova ontwerpt je advertentie…',
  },
  {
    id: 'email',
    label: 'Schrijf een e-mail voor verlaten winkelmandjes',
    agent: 'Emma',
    img: '/agents/emma.webp',
    working: 'Emma schrijft je e-mail…',
  },
  {
    id: 'blog',
    label: 'Zorg dat klanten me via Google vinden',
    agent: 'Leo',
    img: '/agents/leo.webp',
    working: 'Leo schrijft een artikel…',
  },
  {
    id: 'report',
    label: 'Hoe deden mijn advertenties het deze week?',
    agent: 'Aria',
    img: '/agents/aria.webp',
    working: 'Aria maakt je rapport…',
  },
]

/* ---------- Resultaat-mockups ---------- */

function AdResult() {
  return (
    <div className={`bg-white rounded-[16px] overflow-hidden ${TILE_SHADOW} max-w-[340px] mx-auto`}>
      <div className="px-3.5 py-2.5 flex items-center gap-2 border-b border-black/5">
        <img src="/agents/nova.webp" alt="" className="w-6 h-6 rounded-full object-cover" />
        <div className="leading-tight">
          <span className="block text-[11px] font-medium" style={{ color: INK }}>jouwwebshop.be</span>
          <span className="block text-[9px]" style={{ color: GRAY }}>Gesponsord</span>
        </div>
      </div>
      <div className="aspect-[4/3] bg-gradient-to-br from-[#F2E9E6] to-[#E3D5CC] flex flex-col items-center justify-center gap-1">
        <span className="text-[11px] uppercase tracking-[0.25em]" style={{ color: INK }}>Zomersolden</span>
        <span className="text-[44px] leading-none tracking-tight" style={{ color: INK }}>-30%</span>
        <span className="text-[11px]" style={{ color: GRAY }}>alleen dit weekend</span>
      </div>
      <div className="px-3.5 py-3 flex items-center justify-between">
        <span className="text-[12px]" style={{ color: INK }}>Op je favorieten. Op alles.</span>
        <span className="text-[11px] px-3 py-1.5 rounded-lg bg-[#111] text-white">Shop nu</span>
      </div>
    </div>
  )
}

function EmailResult() {
  return (
    <div className={`bg-white rounded-[16px] overflow-hidden ${TILE_SHADOW} max-w-[380px] mx-auto`}>
      <div className="px-4 py-3 border-b border-black/5 flex flex-col gap-0.5">
        <span className="text-[10px]" style={{ color: GRAY }}>Van: Jouw webshop &lt;hallo@jouwwebshop.be&gt;</span>
        <span className="text-[13px] font-medium" style={{ color: INK }}>Je vergat iets moois 👀</span>
      </div>
      <div className="px-4 py-3.5 flex flex-col gap-2.5">
        <p className="text-[12px] leading-relaxed" style={{ color: INK }}>
          Hoi Sarah, je winkelmandje wacht nog steeds op je. Geen zorgen — we hebben alles even voor je vastgehouden.
        </p>
        <div className="flex items-center gap-2.5 bg-[#F7F3F0] rounded-lg p-2">
          <div className="w-9 h-9 rounded-md bg-[#E3D5CC]" />
          <div className="leading-tight">
            <span className="block text-[11px]" style={{ color: INK }}>Jouw artikel · maat M</span>
            <span className="block text-[11px] tabular-nums" style={{ color: GRAY }}>€42,00</span>
          </div>
        </div>
        <span className="text-[11px] px-3 py-2 rounded-lg bg-[#111] text-white w-fit">Maak je bestelling af →</span>
      </div>
    </div>
  )
}

function BlogResult() {
  return (
    <div className={`bg-white rounded-[16px] overflow-hidden ${TILE_SHADOW} max-w-[380px] mx-auto`}>
      <div className="px-4 py-2.5 border-b border-black/5 flex items-center gap-2">
        <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ backgroundColor: LIME, color: INK }}>
          Google · pagina 1
        </span>
        <span className="text-[10px]" style={{ color: GRAY }}>jouwwebshop.be/blog</span>
      </div>
      <div className="px-4 py-3.5 flex flex-col gap-2">
        <h4 className="text-[14px] leading-snug" style={{ color: INK }}>
          5 fouten die je huid duur betaalt (en hoe je ze vermijdt)
        </h4>
        <p className="text-[11px] leading-relaxed" style={{ color: GRAY }}>
          Iedereen maakt ze — vooral fout nummer 3. In dit artikel lees je wat je huid écht nodig heeft, per huidtype…
        </p>
        <div className="flex flex-col gap-1.5 mt-1">
          <div className="h-1.5 rounded-full bg-[#F0EBE7] w-full" />
          <div className="h-1.5 rounded-full bg-[#F0EBE7] w-[85%]" />
          <div className="h-1.5 rounded-full bg-[#F0EBE7] w-[70%]" />
        </div>
        <span className="text-[10px] mt-1" style={{ color: GRAY }}>Geschreven en gepubliceerd door Leo · 6 min leestijd</span>
      </div>
    </div>
  )
}

function ReportResult() {
  return (
    <div className={`bg-white rounded-[16px] overflow-hidden ${TILE_SHADOW} max-w-[380px] mx-auto`}>
      <div className="px-4 py-3 border-b border-black/5 flex items-center gap-2">
        <img src="/agents/aria.webp" alt="" className="w-6 h-6 rounded-full object-cover" />
        <span className="text-[12px]" style={{ color: INK }}>Weekrapport — in mensentaal</span>
      </div>
      <div className="px-4 py-3.5 flex flex-col gap-2.5">
        {[
          { label: 'Omzet deze week', value: '€14.882', extra: '+18%' },
          { label: 'Beste advertentie', value: '"Zomer-video"', extra: '€4,60 per €1' },
          { label: 'E-mails brachten op', value: '€3.120', extra: '38 verkopen' },
        ].map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-2">
            <span className="text-[11px]" style={{ color: GRAY }}>{row.label}</span>
            <span className="text-[12px] tabular-nums" style={{ color: INK }}>
              {row.value} <span className="text-green-600 text-[10px]">{row.extra}</span>
            </span>
          </div>
        ))}
        <div className="flex items-start gap-1.5 bg-[#F7F3F0] rounded-lg p-2.5 mt-1">
          <TrendingUp className="w-3.5 h-3.5 mt-0.5 shrink-0 text-green-600" />
          <span className="text-[11px] leading-snug" style={{ color: INK }}>
            Advies: zet €10 per dag extra op de zomer-video. Zal ik dat regelen?
          </span>
        </div>
      </div>
    </div>
  )
}

const results: Record<TaskId, () => React.ReactNode> = {
  ad: AdResult,
  email: EmailResult,
  blog: BlogResult,
  report: ReportResult,
}

/* ---------- Sectie ---------- */

function TaskDemoSection() {
  const [selected, setSelected] = useState<TaskId | null>(null)
  const [phase, setPhase] = useState<'idle' | 'working' | 'done'>('idle')

  useEffect(() => {
    if (phase !== 'working') return
    const t = window.setTimeout(() => setPhase('done'), 1600)
    return () => window.clearTimeout(t)
  }, [phase])

  const task = tasks.find((t) => t.id === selected)
  const Result = selected ? results[selected] : null

  return (
    <section className="relative w-full bg-[#F2E9E6] px-3 md:px-5 py-16 md:py-24 flex flex-col items-center gap-10 md:gap-14">
      <SectionIntro
        eyebrow="Probeer het zelf"
        title="Geef je team een opdracht"
        text="Zo voelt het om met digitale werknemers te werken: jij zegt wat er moet gebeuren, zij gaan aan de slag. Klik op een opdracht en kijk wat er gebeurt."
      />

      <motion.div
        initial={{ opacity: 0, y: 48 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className={`${CARD} w-full max-w-[1000px] p-5 md:p-10 flex flex-col gap-7`}
      >
        {/* Team */}
        <div className="flex items-center justify-center gap-2 md:gap-4 flex-wrap">
          {tasks.map((t) => (
            <div key={t.id} className="flex flex-col items-center gap-1.5">
              <div className="relative">
                <img
                  src={t.img}
                  alt={t.agent}
                  className={`w-12 h-12 md:w-14 md:h-14 rounded-full object-cover border-2 transition-all duration-300 ${
                    selected === t.id ? 'border-green-500 scale-110' : 'border-white'
                  }`}
                />
                {selected === t.id && phase === 'working' && (
                  <span className="absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-green-500 border-2 border-white" />
                  </span>
                )}
              </div>
              <span className="text-[10px]" style={{ color: selected === t.id ? INK : GRAY }}>{t.agent}</span>
            </div>
          ))}
        </div>

        {/* Opdrachten */}
        <div className="flex flex-wrap justify-center gap-2">
          {tasks.map((t) => (
            <button
              key={t.id}
              onClick={() => { setSelected(t.id); setPhase('working') }}
              className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-[12px] md:text-[13px] transition-colors ${
                selected === t.id ? 'bg-[#111] text-white' : `bg-white ${TILE_SHADOW}`
              }`}
              style={selected === t.id ? undefined : { color: INK }}
            >
              <Send className="w-3 h-3 opacity-60" />
              {t.label}
            </button>
          ))}
        </div>

        {/* Resultaat */}
        <div className="min-h-[280px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {phase === 'idle' && (
              <motion.p
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-[13px] text-center max-w-[300px]"
                style={{ color: GRAY }}
              >
                👆 Kies een opdracht — je team staat klaar.
              </motion.p>
            )}

            {phase === 'working' && task && (
              <motion.div
                key="working"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className={`flex items-center gap-3 bg-white rounded-full pl-2 pr-5 py-2 ${TILE_SHADOW}`}
              >
                <img src={task.img} alt="" className="w-8 h-8 rounded-full object-cover" />
                <span className="text-[13px]" style={{ color: INK }}>{task.working}</span>
                <span className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      className="w-1.5 h-1.5 rounded-full bg-[#111]"
                      animate={{ opacity: [0.2, 1, 0.2] }}
                      transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                    />
                  ))}
                </span>
              </motion.div>
            )}

            {phase === 'done' && task && Result && (
              <motion.div
                key={`done-${task.id}`}
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="w-full flex flex-col items-center gap-5"
              >
                <Result />
                <div className="flex flex-col items-center gap-3 text-center">
                  <p className="text-[12px] max-w-[420px] leading-relaxed" style={{ color: GRAY }}>
                    <Star className="w-3 h-3 inline mr-1 text-green-600" />
                    Dit is een voorbeeldje. Voor jouw winkel maakt {task.agent} dit écht — met jouw producten, in
                    jouw huisstijl, klaar voor jouw goedkeuring.
                  </p>
                  <button
                    onClick={scrollToBook}
                    className={`flex items-center gap-2.5 bg-[#111] text-white rounded-full pl-2 pr-6 py-2 ${BTN_SHADOW}`}
                  >
                    <span className="bg-white/20 p-1.5 rounded-full flex items-center justify-center">
                      <ArrowUpRight className="w-4 h-4 text-white" />
                    </span>
                    <span className="text-[13px]">Zien wat het team voor jóuw shop maakt? Gratis groeiscan</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  )
}

export default TaskDemoSection
