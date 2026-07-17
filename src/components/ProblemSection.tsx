import { motion } from 'motion/react'
import { Check, Inbox, TrendingDown, FileClock, X, Hexagon } from 'lucide-react'
import { CARD, INK, GRAY, SectionIntro, TILE_SHADOW } from './ui'

const pains = [
  {
    icon: Inbox,
    title: 'De inbox slaapt nooit',
    text: 'Klanten verwachten binnen minuten een antwoord, ook om middernacht. Jij wordt wakker met 40 ongelezen berichten en een terugbetalingsverzoek.',
  },
  {
    icon: TrendingDown,
    title: 'Je advertenties raken uitgekeken',
    text: 'Wat vorige maand goed verkocht, valt nu stil. Nieuwe advertenties bedenken en maken kost tijd die je simpelweg niet hebt.',
  },
  {
    icon: FileClock,
    title: 'E-mails en teksten blijven liggen',
    text: 'Je wéét dat automatische e-mails en goede teksten geld opbrengen. Maar na het inpakken van de bestellingen is je dag om.',
  },
]

const rows: { label: string; diy: boolean | string; ai: boolean | string; agency: boolean | string }[] = [
  { label: 'Voert elke dag uit, zonder dat jij moet opvolgen', diy: false, ai: true, agency: 'Soms' },
  { label: "Werkt 's nachts en in het weekend", diy: false, ai: true, agency: false },
  { label: 'Kan e-mails, advertenties én teksten', diy: false, ai: true, agency: 'Meerprijs' },
  { label: 'Groeit mee met je webshop', diy: false, ai: true, agency: false },
  { label: 'Een mens die alles nakijkt', diy: true, ai: true, agency: true },
  { label: 'Kost per maand', diy: 'Je avonden', ai: 'Vanaf €900', agency: '€5.000+' },
]

function Cell({ value }: { value: boolean | string }) {
  if (value === true) return <Check className="w-4 h-4 mx-auto text-green-500" />
  if (value === false) return <X className="w-4 h-4 mx-auto opacity-30" style={{ color: GRAY }} />
  return <span className="text-[12px]" style={{ color: 'inherit' }}>{value}</span>
}

function ProblemSection() {
  return (
    <section className="relative w-full bg-[#F2E9E6] px-3 md:px-5 py-16 md:py-24 flex flex-col items-center gap-10 md:gap-14">
      <SectionIntro
        eyebrow="Herkenbaar?"
        title="Een webshop runnen is een 24/7-job. En jij bent (bijna) alleen."
        text="Elke webshop-eigenaar die ik spreek doet het werk van zes mensen: klantenvragen, advertenties, e-mails, teksten, cijfers en de winkel zelf. Er schiet altijd iets bij in — meestal net dat wat geld opbrengt. Misschien heb je zelf al eens iets met ChatGPT geprobeerd. Leuk voor een tekstje, maar het runt je winkel niet."
      />

      {/* Pain cards */}
      <div className="w-full max-w-[1100px] grid md:grid-cols-3 gap-3 md:gap-4">
        {pains.map((pain, i) => (
          <motion.div
            key={pain.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: i * 0.12, ease: 'easeOut' }}
            className={`${CARD} p-5 md:p-6 flex flex-col gap-3`}
          >
            <div className={`w-10 h-10 rounded-full bg-white ${TILE_SHADOW} flex items-center justify-center`}>
              <pain.icon className="w-4 h-4" style={{ color: INK }} />
            </div>
            <h3 className="text-[16px]" style={{ color: INK }}>{pain.title}</h3>
            <p className="text-[13px] leading-relaxed" style={{ color: GRAY }}>{pain.text}</p>
          </motion.div>
        ))}
      </div>

      {/* Comparison table */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className={`${CARD} w-full max-w-[1100px] p-4 md:p-8 overflow-x-auto`}
      >
        <div className="min-w-[640px]">
          {/* Header row */}
          <div className="grid grid-cols-[1.4fr_1fr_1fr_1fr] gap-2 items-end pb-4">
            <span className="text-[13px]" style={{ color: GRAY }}>Jouw opties</span>
            <span className="text-center text-[14px]" style={{ color: INK }}>Zelf doen</span>
            <div className="flex flex-col items-center gap-1.5 bg-[#111] rounded-t-[14px] pt-4 pb-3 px-2 -mb-4">
              <Hexagon className="w-5 h-5 text-white" fill="white" />
              <span className="text-center text-[14px] text-white">Jouw digitale team</span>
            </div>
            <span className="text-center text-[14px]" style={{ color: INK }}>Personeel of bureau</span>
          </div>

          {rows.map((row, i) => (
            <div
              key={row.label}
              className="grid grid-cols-[1.4fr_1fr_1fr_1fr] gap-2 items-center py-3.5"
              style={{ borderTop: '1px solid rgba(0,0,0,0.05)' }}
            >
              <span className="text-[13px]" style={{ color: INK }}>{row.label}</span>
              <div className="text-center" style={{ color: GRAY }}><Cell value={row.diy} /></div>
              <div
                className={`text-center bg-[#111] text-white py-3.5 -my-3.5 px-2 ${i === rows.length - 1 ? 'rounded-b-[14px] pb-5 -mb-5' : ''}`}
              >
                <Cell value={row.ai} />
              </div>
              <div className="text-center" style={{ color: GRAY }}><Cell value={row.agency} /></div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default ProblemSection
