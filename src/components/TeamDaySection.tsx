import { motion } from 'motion/react'
import { ArrowUpRight, MessageCircle, Megaphone, PenLine, Package, Mail, Moon, FileText } from 'lucide-react'
import { INK, GRAY, TILE_SHADOW, SectionIntro, CountUp, BrandLogo } from './ui'

const LIME = '#D9F05F'
const CARD_WHITE = `bg-white rounded-[20px] ${TILE_SHADOW}`

const agentAvatars = ['/agents/emma.webp', '/agents/nova.webp', '/agents/milo.webp', '/agents/aria.webp', '/agents/leo.webp', '/agents/juno.webp']

/* ---------- Dagplanning (tijdlijn over de hele dag) ---------- */

const timeline = [
  { time: '07:00', icon: FileText, text: 'Je krijgt het dagrapport van Remi in je WhatsApp', live: false },
  { time: '09:12', icon: MessageCircle, text: 'Emma beantwoordt 6 klantvragen over leveringen', live: false },
  { time: '11:00', icon: Megaphone, text: 'Nova zet 2 nieuwe advertenties live', live: true },
  { time: '14:30', icon: PenLine, text: 'Leo publiceert een artikel dat klanten via Google binnenbrengt', live: false },
  { time: '17:05', icon: Package, text: 'Juno werkt de voorraad bij en labelt 23 bestellingen', live: false },
  { time: '21:38', icon: Mail, text: 'Emma redt een verlaten winkelmandje: €126,00', live: false },
  { time: '02:14', icon: Moon, text: "En 's nachts? Gewoon door: nieuwe bestelling €47,99", live: false },
]

function DayTimeline() {
  return (
    <div className={`${CARD_WHITE} p-5 md:p-6 flex flex-col gap-1 h-full`}>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-[16px]" style={{ color: INK }}>De dagplanning</h3>
        <span className="text-[10px] px-2.5 py-1 rounded-full" style={{ backgroundColor: LIME, color: INK }}>
          vandaag
        </span>
      </div>
      <div className="flex flex-col">
        {timeline.map((item, i) => (
          <motion.div
            key={item.time}
            initial={{ opacity: 0, x: -14 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: 0.15 + i * 0.09 }}
            className="flex gap-3"
          >
            <div className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${item.live ? '' : 'bg-[#F4EFEC]'}`}
                style={item.live ? { backgroundColor: LIME } : undefined}
              >
                <item.icon className="w-3.5 h-3.5" style={{ color: INK }} />
              </div>
              {i < timeline.length - 1 && <div className="w-px flex-1 my-1 bg-black/8" />}
            </div>
            <div className="pb-4 pt-1">
              <div className="flex items-center gap-2">
                <span className="text-[11px] tabular-nums" style={{ color: GRAY }}>{item.time}</span>
                {item.live && (
                  <span className="flex items-center gap-1 text-[10px]" style={{ color: INK }}>
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500" />
                    </span>
                    nu bezig
                  </span>
                )}
              </div>
              <p className="text-[13px] leading-snug mt-0.5" style={{ color: INK }}>{item.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

/* ---------- Activiteit (staafgrafiek per dag, zoals referentie) ---------- */

const weekBars = [
  { day: 'Ma', value: 24 },
  { day: 'Di', value: 31 },
  { day: 'Wo', value: 26 },
  { day: 'Do', value: 38, highlight: true },
  { day: 'Vr', value: 29 },
  { day: 'Za', value: 21 },
  { day: 'Zo', value: 17 },
]
const MAX_BAR = 38

function ActivityCard() {
  return (
    <div className={`${CARD_WHITE} p-5 md:p-6 flex flex-col gap-4`}>
      <h3 className="text-[16px]" style={{ color: INK }}>Activiteit</h3>
      <div>
        <span className="block text-[11px] mb-1" style={{ color: GRAY }}>Taken deze week</span>
        <span className="text-[32px] leading-none" style={{ color: INK }}>
          <CountUp to={186} /><span className="text-[14px] ml-0.5" style={{ color: GRAY }}>taken</span>
        </span>
      </div>
      <div className="flex items-end justify-between gap-2 h-[120px] mt-1">
        {weekBars.map((bar, i) => (
          <div key={bar.day} className="flex flex-col items-center gap-2 flex-1 h-full justify-end relative">
            {bar.highlight && (
              <motion.span
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: 0.9 }}
                className="absolute -top-1 text-[10px] px-2 py-0.5 rounded-full whitespace-nowrap z-10"
                style={{ backgroundColor: LIME, color: INK }}
              >
                38 taken
              </motion.span>
            )}
            <motion.div
              initial={{ height: '8%' }}
              whileInView={{ height: `${(bar.value / MAX_BAR) * 82}%` }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.07, ease: 'easeOut' }}
              className="w-full rounded-full"
              style={{ backgroundColor: bar.highlight ? LIME : '#F0EBE7' }}
            />
            <span className="text-[10px]" style={{ color: GRAY }}>{bar.day}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------- Tijd bespaard (lijngrafiek, zoals referentie) ---------- */

function TimeSavedCard() {
  return (
    <div className={`${CARD_WHITE} p-5 md:p-6 flex flex-col gap-3`}>
      <h3 className="text-[16px]" style={{ color: INK }}>Jouw tijd terug</h3>
      <div className="flex items-baseline justify-between flex-wrap gap-2">
        <span className="text-[32px] leading-none" style={{ color: INK }}>
          <CountUp to={29} /><span className="text-[14px] ml-1" style={{ color: GRAY }}>uur deze week</span>
        </span>
        <span className="text-[11px] px-2.5 py-1 rounded-full bg-[#F4EFEC]" style={{ color: INK }}>
          = 4 volle werkdagen
        </span>
      </div>
      <svg viewBox="0 0 300 80" className="w-full h-[72px]" aria-hidden="true">
        <defs>
          <linearGradient id="saved-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E8E2DD" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#E8E2DD" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d="M0,62 C30,58 45,48 70,50 C95,52 110,34 140,36 C170,38 185,24 215,26 C245,28 265,14 300,12 L300,80 L0,80 Z"
          fill="url(#saved-fill)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 1 }}
        />
        <motion.path
          d="M0,62 C30,58 45,48 70,50 C95,52 110,34 140,36 C170,38 185,24 215,26 C245,28 265,14 300,12"
          fill="none"
          stroke="#1B1B1B"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
        />
        <motion.circle
          cx="300" cy="12" r="3.5" fill="#1B1B1B"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.3 }}
        />
      </svg>
      <span className="text-[11px]" style={{ color: GRAY }}>Sinds je team erbij kwam — week na week iets meer lucht.</span>
    </div>
  )
}

/* ---------- Omzetkaart (groene kaart, zoals referentie) ---------- */

function RevenueCard() {
  return (
    <div className="bg-[#DCEFDD] rounded-[20px] p-5 md:p-6 flex flex-col justify-between min-h-[190px] shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
      <div className="flex items-start justify-between">
        <span className="text-[11px] uppercase tracking-wider" style={{ color: INK }}>Omzet vandaag</span>
        <BrandLogo name="Shopify" className="w-5 h-5" />
      </div>
      <div>
        <span className="text-[34px] leading-none tabular-nums" style={{ color: INK }}>
          €<CountUp to={2341} />
        </span>
      </div>
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1 text-[12px]" style={{ color: INK }}>
          <ArrowUpRight className="w-3.5 h-3.5 text-green-700" /> +18% vs vorige week
        </span>
        <span className="text-[11px] tabular-nums" style={{ color: GRAY }}>23:59</span>
      </div>
    </div>
  )
}

/* ---------- Zelfstandig afgehandeld (donut, zoals referentie) ---------- */

const RING = 2 * Math.PI * 34

function AutonomyCard() {
  return (
    <div className={`${CARD_WHITE} p-5 md:p-6 flex flex-col gap-4`}>
      <h3 className="text-[16px]" style={{ color: INK }}>Zelfstandig afgehandeld</h3>
      <div className="flex items-center justify-center relative py-2">
        <svg viewBox="0 0 100 100" className="w-32 h-32">
          <circle cx="50" cy="50" r="34" fill="none" stroke="#F0EBE7" strokeWidth="12" />
          <motion.circle
            cx="50" cy="50" r="34" fill="none" stroke="#7CC98F" strokeWidth="12" strokeLinecap="round"
            transform="rotate(-90 50 50)"
            initial={{ strokeDasharray: `0 ${RING}` }}
            whileInView={{ strokeDasharray: `${RING * 0.86} ${RING}` }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 1.4, ease: 'easeOut', delay: 0.2 }}
          />
        </svg>
        <span className="absolute text-[24px]" style={{ color: INK }}>86%</span>
        <motion.span
          initial={{ opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1, duration: 0.4 }}
          className="absolute top-1 right-6 text-[10px] px-2 py-1 rounded-full bg-[#DCEFDD]"
          style={{ color: INK }}
        >
          14% door Remi
        </motion.span>
      </div>
      <div className="grid grid-cols-3 pt-3 border-t border-black/5">
        {[
          { value: '186', label: 'taken' },
          { value: '172', label: 'automatisch' },
          { value: '14', label: 'nagekeken' },
        ].map((stat) => (
          <div key={stat.label} className="flex flex-col items-center gap-0.5">
            <span className="text-[16px] tabular-nums" style={{ color: INK }}>{stat.value}</span>
            <span className="text-[10px]" style={{ color: GRAY }}>{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------- Sectie ---------- */

function TeamDaySection() {
  return (
    <section className="relative w-full bg-[#F2E9E6] px-3 md:px-5 py-16 md:py-24 flex flex-col items-center gap-10 md:gap-14">
      <SectionIntro
        eyebrow="Een gewone donderdag"
        title="Wat je team op één dag doet"
        text="Van de eerste klantvraag 's ochtends tot de bestelling die 's nachts binnenrolt: je digitale werknemers nemen de hele dag door taken over. Dit is hoe dat eruitziet."
      />

      <motion.div
        initial={{ opacity: 0, y: 56 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="w-full max-w-[1200px] bg-white/55 backdrop-blur-xl rounded-[1.5rem] md:rounded-[2rem] border border-white/60 p-4 md:p-6 flex flex-col gap-4 shadow-[0_24px_60px_rgba(0,0,0,0.08)]"
      >
        {/* Header zoals referentie: titel links, datum + team rechts */}
        <div className="flex items-center justify-between flex-wrap gap-3 px-1 pt-1">
          <h3 className="text-[20px] md:text-[24px] tracking-tight" style={{ color: INK }}>
            Jouw team vandaag
          </h3>
          <div className="flex items-center gap-3">
            <span className={`hidden sm:block text-[11px] px-3 py-1.5 rounded-full bg-white ${TILE_SHADOW} tabular-nums`} style={{ color: INK }}>
              07:00 — 02:14 · doorlopend
            </span>
            <div className="flex items-center">
              <div className="flex -space-x-2">
                {agentAvatars.map((src) => (
                  <img key={src} src={src} alt="" className="w-8 h-8 rounded-full object-cover border-2 border-white" />
                ))}
              </div>
              <span className={`-ml-2 w-8 h-8 rounded-full bg-[#131313] text-white text-[10px] flex items-center justify-center border-2 border-white z-10`}>
                +R
              </span>
            </div>
          </div>
        </div>

        <div className="grid gap-3 md:gap-4 lg:grid-cols-[1fr_1.1fr_1fr]">
          <DayTimeline />
          <div className="flex flex-col gap-3 md:gap-4">
            <ActivityCard />
            <TimeSavedCard />
          </div>
          <div className="flex flex-col gap-3 md:gap-4">
            <RevenueCard />
            <AutonomyCard />
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default TeamDaySection
