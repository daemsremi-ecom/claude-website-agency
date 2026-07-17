import { useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { Check, Clock, Video } from 'lucide-react'
import { CARD, INK, GRAY, BTN_SHADOW, TILE_SHADOW, LINKS, LEAD_EMAIL, TALLY_EMBED_URL, BrandLogo } from './ui'

const SLOTS = ['10:00', '11:30', '14:00', '16:30']
const DAY_NAMES = ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za']
const DAY_FULL = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag']
const MONTHS = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december']

/** Eerstvolgende 8 werkdagen, vanaf morgen. */
function nextWorkdays(count: number): Date[] {
  const days: Date[] = []
  const d = new Date()
  d.setDate(d.getDate() + 1)
  while (days.length < count) {
    if (d.getDay() !== 0 && d.getDay() !== 6) days.push(new Date(d))
    d.setDate(d.getDate() + 1)
  }
  return days
}

function gcalUrl(day: Date, slot: string): string {
  const [h, m] = slot.split(':').map(Number)
  const pad = (n: number) => String(n).padStart(2, '0')
  const fmt = (date: Date) =>
    `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}T${pad(date.getHours())}${pad(date.getMinutes())}00`
  const start = new Date(day)
  start.setHours(h, m, 0, 0)
  const end = new Date(start.getTime() + 30 * 60 * 1000)
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: 'Kennismaking + gratis groeiscan — met Remi',
    details:
      'Vrijblijvend gesprek van 30 minuten over wat digitale werknemers voor jouw webshop kunnen doen.\n\nIk stuur je vooraf een Google Meet-link. Zet gerust de link van je webshop in dit event, dan bereid ik me voor.\n\nTot dan! — Remi',
    dates: `${fmt(start)}/${fmt(end)}`,
    ctz: 'Europe/Brussels',
    add: LEAD_EMAIL,
  })
  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

/* ---------------- Groeiscan-formulier (Tally) ---------------- */

function ScanForm() {
  return (
    <div className="flex flex-col gap-2">
      <iframe
        src={TALLY_EMBED_URL}
        title="Gratis groeiscan aanvragen"
        className="w-full rounded-[12px]"
        style={{ height: 560, border: 'none' }}
        loading="lazy"
      />
      <p className="text-[11px] leading-snug" style={{ color: GRAY }}>
        Geen nieuwsbrief, geen spam. Je krijgt één persoonlijk antwoord van mij.
      </p>
    </div>
  )
}

/* ---------------- Agenda (Google Calendar) ---------------- */

function BookingCalendar() {
  const days = useMemo(() => nextWorkdays(8), [])
  const [dayIdx, setDayIdx] = useState(0)
  const [slot, setSlot] = useState<string | null>(null)
  const selected = days[dayIdx]

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-4 gap-1.5">
        {days.map((day, i) => (
          <button
            key={day.toISOString()}
            type="button"
            onClick={() => { setDayIdx(i); setSlot(null) }}
            className={`flex flex-col items-center py-2.5 rounded-[10px] text-[12px] transition-colors ${
              i === dayIdx ? 'bg-[#111] text-white' : `bg-white ${TILE_SHADOW}`
            }`}
            style={i === dayIdx ? undefined : { color: INK }}
          >
            <span className="text-[10px] uppercase opacity-60">{DAY_NAMES[day.getDay()]}</span>
            <span className="text-[15px] tabular-nums">{day.getDate()}</span>
          </button>
        ))}
      </div>

      <div>
        <span className="block text-[12px] mb-2" style={{ color: INK }}>
          {DAY_FULL[selected.getDay()]} {selected.getDate()} {MONTHS[selected.getMonth()]}
        </span>
        <div className="grid grid-cols-4 gap-1.5">
          {SLOTS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSlot(s)}
              className={`py-2.5 rounded-[10px] text-[12px] tabular-nums transition-colors ${
                slot === s ? 'bg-[#111] text-white' : `bg-white ${TILE_SHADOW}`
              }`}
              style={slot === s ? undefined : { color: INK }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <a
        href={slot ? gcalUrl(selected, slot) : undefined}
        target="_blank"
        rel="noreferrer"
        aria-disabled={!slot}
        onClick={(e) => { if (!slot) e.preventDefault() }}
        className={`w-full flex items-center justify-center gap-2 rounded-[10px] py-3.5 text-[13px] ${BTN_SHADOW} ${
          slot ? 'bg-green-500 text-white' : 'bg-white opacity-50 cursor-not-allowed'
        }`}
        style={slot ? undefined : { color: GRAY }}
      >
        {slot ? `Zet ${slot} in onze agenda's` : 'Kies eerst een dag en uur'}
      </a>

      <div className="flex items-center justify-between flex-wrap gap-2">
        <span className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-[11px]" style={{ color: GRAY }}>
            <Clock className="w-3 h-3" /> 30 min
          </span>
          <span className="flex items-center gap-1 text-[11px]" style={{ color: GRAY }}>
            <Video className="w-3 h-3" /> Google Meet
          </span>
        </span>
        <a href={LINKS.whatsapp} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-[11px]" style={{ color: INK }}>
          <BrandLogo name="WhatsApp" className="w-3.5 h-3.5" /> Liever WhatsApp? Kan ook.
        </a>
      </div>
    </div>
  )
}

/* ---------------- Sectie ---------------- */

const bullets = [
  'Binnen 48 uur een persoonlijk plan voor jouw webshop',
  'Je ziet zwart op wit wat het je kan opleveren',
  'Geen verkooppraatje, geen verplichtingen — het plan is van jou',
]

function FinalCTA() {
  return (
    <section id="book" className="relative w-full bg-[#F2E9E6] px-3 md:px-5 py-16 md:py-24 flex flex-col items-center gap-10 scroll-mt-16">
      <div className="w-full flex flex-col items-center text-center px-3 max-w-3xl">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-3xl md:text-5xl font-normal tracking-tight leading-[1.08] text-[#404652] mb-4"
        >
          Benieuwd wat het voor jouw webshop oplevert?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-sm md:text-lg text-[#5E6470] opacity-80 leading-relaxed max-w-2xl"
        >
          Start met de gratis groeiscan, of plan meteen een gesprek. Allebei vrijblijvend, allebei met mij persoonlijk.
        </motion.p>
      </div>

      <div className="w-full max-w-[1100px] grid md:grid-cols-2 gap-3 md:gap-4 items-stretch">
        {/* Groeiscan */}
        <motion.div
          id="scan"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className={`${CARD} p-5 md:p-8 flex flex-col gap-5 scroll-mt-24`}
        >
          <div className="flex flex-col gap-2">
            <span className="text-[11px] uppercase tracking-[0.18em] w-fit bg-green-500/10 text-green-700 px-2.5 py-1 rounded-full">
              Start hier · Gratis
            </span>
            <h3 className="text-[20px]" style={{ color: INK }}>De gratis groeiscan</h3>
            <p className="text-[13px] leading-relaxed" style={{ color: GRAY }}>
              Vul dit in — het kost je 2 minuten. Ik bekijk je webshop persoonlijk en stuur je binnen 48 uur een kort,
              concreet plan.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            {bullets.map((bullet) => (
              <div key={bullet} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 mt-0.5 shrink-0 text-green-500" />
                <span className="text-[12px] leading-relaxed" style={{ color: INK }}>{bullet}</span>
              </div>
            ))}
          </div>

          <ScanForm />
        </motion.div>

        {/* Agenda */}
        <motion.div
          id="agenda"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.12, ease: 'easeOut' }}
          className={`${CARD} p-5 md:p-8 flex flex-col gap-5 scroll-mt-24`}
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-[#131313] text-white flex items-center justify-center text-[13px] shrink-0">R</div>
            <div className="flex flex-col gap-1">
              <h3 className="text-[20px]" style={{ color: INK }}>Liever meteen praten?</h3>
              <p className="text-[13px] leading-relaxed" style={{ color: GRAY }}>
                Kies een moment dat jou past — de afspraak komt rechtstreeks in onze agenda's terecht.
              </p>
            </div>
          </div>

          <BookingCalendar />
        </motion.div>
      </div>
    </section>
  )
}

export default FinalCTA
