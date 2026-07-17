import { motion } from 'motion/react'
import { Star, Lock } from 'lucide-react'
import { CARD, INK, GRAY, SectionIntro, CountUp, TILE_SHADOW } from './ui'

const stats: { value: number; suffix: string; prefix?: string; label: string }[] = [
  { value: 3, suffix: '', label: 'webshops draaien vandaag op dit team' },
  { value: 38, suffix: '%', label: 'van de omzet komt uit automatische e-mails' },
  { value: 120, suffix: '+', label: 'advertenties gemaakt en getest' },
  { value: 40, suffix: '+', label: 'uur per week teruggegeven aan de eigenaar' },
]

const tabs = ['SKINTONE', 'LASHGYM', 'XPiLLO']

function TrustStars() {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, scale: 0.4 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.3, delay: 0.3 + i * 0.1 }}
          className="w-6 h-6 bg-[#00B67A] flex items-center justify-center"
        >
          <Star className="w-4 h-4 text-white" fill="white" />
        </motion.span>
      ))}
      <span className="ml-2 text-[13px]" style={{ color: INK }}>Trustpilot</span>
    </div>
  )
}

function ResultsSection() {
  return (
    <section className="relative w-full bg-[#F2E9E6] px-3 md:px-5 py-16 md:py-24 flex flex-col items-center gap-10 md:gap-14">
      <SectionIntro
        id="results"
        eyebrow="Bewezen in de praktijk"
        title="Eén digitaal team. Drie webshops. Echte cijfers."
        text="Dit is geen demo. Dit team draait vandaag bij echte webshops — met dezelfde aanpak die jij krijgt, gemeten waar het telt: in omzet en in tijd."
      />

      {/* Big stats */}
      <div className="w-full max-w-[1100px] grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: 'easeOut' }}
            className={`${CARD} p-5 md:p-6 flex flex-col gap-1`}
          >
            <span className="text-[36px] md:text-[44px] leading-none tracking-tight" style={{ color: INK }}>
              {stat.prefix}
              <CountUp to={stat.value} />
              {stat.suffix}
            </span>
            <span className="text-[12px] leading-snug mt-1" style={{ color: GRAY }}>{stat.label}</span>
          </motion.div>
        ))}
      </div>

      {/* Browser-window case study */}
      <motion.div
        initial={{ opacity: 0, y: 48 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="w-full max-w-[900px] rounded-[1.2rem] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.1)] bg-white"
      >
        {/* Chrome top bar */}
        <div className="bg-[#DEE1E6] px-3 pt-2.5 flex items-end gap-2">
          <div className="flex items-center gap-1.5 pb-2.5 pl-1 pr-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
          </div>
          <div className="flex gap-1 overflow-hidden">
            {tabs.map((tab, i) => (
              <div
                key={tab}
                className={`px-4 py-2 text-[11px] rounded-t-lg whitespace-nowrap ${i === 0 ? 'bg-white' : 'bg-white/40'}`}
                style={{ color: i === 0 ? INK : GRAY }}
              >
                {tab}
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white px-3 py-2 border-b border-black/5 flex items-center gap-2">
          <div className="flex-1 bg-[#F1F3F4] rounded-full px-3.5 py-1.5 flex items-center gap-2">
            <Lock className="w-3 h-3" style={{ color: GRAY }} />
            <span className="text-[11px]" style={{ color: GRAY }}>skintone.com — draait op 6 digitale werknemers</span>
          </div>
        </div>

        {/* Testimonial content */}
        <div className="p-6 md:p-10 flex flex-col gap-5">
          <TrustStars />
          <blockquote className="text-lg md:text-2xl leading-relaxed tracking-tight" style={{ color: INK }}>
            "Ik run drie webshops en eerlijk: het voelt alsof ik een volledige marketingafdeling heb aangenomen.
            De e-mails, de advertenties, de teksten — het wordt gewoon geleverd. Elke week. Zonder dat ik iemand moet opjagen."
          </blockquote>
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#131313] text-white flex items-center justify-center text-[13px]">
                IB
              </div>
              <div className="leading-tight">
                <span className="block text-[14px]" style={{ color: INK }}>Ibrahim</span>
                <span className="block text-[12px]" style={{ color: GRAY }}>Oprichter — SKINTONE, LASHGYM & XPiLLO</span>
              </div>
            </div>
            <div className="flex gap-1.5">
              {tabs.map((tab) => (
                <span key={tab} className={`text-[10px] px-2.5 py-1 rounded-full bg-[#F2E9E6] ${TILE_SHADOW}`} style={{ color: INK }}>
                  {tab}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default ResultsSection
