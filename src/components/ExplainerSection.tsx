import { motion } from 'motion/react'
import { ArrowRight, ArrowDown, Check, X, Mail, Megaphone, PenLine, MessageCircle, BarChart3, Store, ShieldCheck } from 'lucide-react'
import { CARD, INK, GRAY, SectionIntro, TILE_SHADOW } from './ui'

const outputs = [
  { icon: Mail, label: 'Verstuurde e-mails' },
  { icon: Megaphone, label: 'Advertenties die live staan' },
  { icon: PenLine, label: 'Artikels op je website' },
  { icon: MessageCircle, label: 'Beantwoorde klantvragen' },
  { icon: BarChart3, label: 'Rapporten in mensentaal' },
]

const notList = [
  'Geen software die je zelf moet leren',
  'Geen cursus, opleiding of "AI-training"',
  'Geen scherm vol knoppen en instellingen',
  'Geen bureau dat elk uurtje factureert',
]

const isList = [
  'Een team dat elke week werk aflevert',
  'Alles komt terecht in je eigen programma’s',
  'Eén vast bedrag per maand',
  'Eén persoon die je altijd kan bereiken: ik',
]

const agentAvatars = ['/agents/emma.webp', '/agents/nova.webp', '/agents/milo.webp', '/agents/aria.webp', '/agents/leo.webp', '/agents/juno.webp']

function FlowCard({ title, subtitle, children, delay }: { title: string; subtitle: string; children: React.ReactNode; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      className={`${CARD} p-5 md:p-6 flex flex-col gap-3 flex-1 min-w-0`}
    >
      <span className="text-[11px] uppercase tracking-wider" style={{ color: GRAY }}>{subtitle}</span>
      <h3 className="text-[17px]" style={{ color: INK }}>{title}</h3>
      {children}
    </motion.div>
  )
}

function ExplainerSection() {
  return (
    <section className="relative w-full bg-[#F2E9E6] px-3 md:px-5 py-16 md:py-24 flex flex-col items-center gap-10 md:gap-14">
      <SectionIntro
        eyebrow="Wat ik voor je doe"
        title="Ik verkoop geen software. Ik lever afgewerkt werk."
        text="Je hoeft geen AI te begrijpen, geen programma te leren en niets in te stellen. Ik bouw digitale werknemers die het werk gewoon dóén, ik kijk alles persoonlijk na, en jij ziet alleen het resultaat: in je mailbox, in je advertenties en in je omzet."
      />

      {/* Input → Team → Output flow */}
      <div className="w-full max-w-[1100px] flex flex-col md:flex-row items-stretch gap-3 md:gap-0">
        <FlowCard title="Jouw webshop" subtitle="Dit heb jij al" delay={0}>
          <div className="flex items-center gap-3">
            <div className={`w-11 h-11 rounded-full bg-white ${TILE_SHADOW} flex items-center justify-center shrink-0`}>
              <Store className="w-4.5 h-4.5" style={{ color: INK }} />
            </div>
            <p className="text-[13px] leading-relaxed" style={{ color: GRAY }}>
              Je producten, je merk en je klanten. Meer heb ik niet nodig.
            </p>
          </div>
        </FlowCard>

        <div className="flex items-center justify-center px-2 md:px-3 py-1 md:py-0">
          <ArrowRight className="w-5 h-5 hidden md:block" style={{ color: GRAY }} />
          <ArrowDown className="w-5 h-5 md:hidden" style={{ color: GRAY }} />
        </div>

        <FlowCard title="Jouw digitale team + mijn controle" subtitle="Dit doe ik" delay={0.12}>
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2.5 shrink-0">
              {agentAvatars.slice(0, 4).map((src) => (
                <img key={src} src={src} alt="" className="w-9 h-9 rounded-full object-cover border-2 border-white" />
              ))}
              <span className={`w-9 h-9 rounded-full bg-[#111] text-white text-[10px] flex items-center justify-center border-2 border-white`}>
                +2
              </span>
            </div>
            <p className="text-[13px] leading-relaxed" style={{ color: GRAY }}>
              Zes digitale werknemers doen het werk. Ik kijk alles na voor het vertrekt.
            </p>
          </div>
          <span className="flex items-center gap-1.5 text-[11px]" style={{ color: GRAY }}>
            <ShieldCheck className="w-3.5 h-3.5 text-green-500" /> Niets gaat naar je klanten zonder mijn goedkeuring
          </span>
        </FlowCard>

        <div className="flex items-center justify-center px-2 md:px-3 py-1 md:py-0">
          <ArrowRight className="w-5 h-5 hidden md:block" style={{ color: GRAY }} />
          <ArrowDown className="w-5 h-5 md:hidden" style={{ color: GRAY }} />
        </div>

        <FlowCard title="Kant-en-klare output" subtitle="Dit krijg jij" delay={0.24}>
          <div className="flex flex-wrap gap-1.5">
            {outputs.map((output) => (
              <span key={output.label} className={`inline-flex items-center gap-1.5 bg-white rounded-full pl-2 pr-2.5 py-1 ${TILE_SHADOW}`}>
                <output.icon className="w-3 h-3 text-green-600" />
                <span className="text-[11px]" style={{ color: INK }}>{output.label}</span>
              </span>
            ))}
          </div>
        </FlowCard>
      </div>

      {/* Niet dit / wel dit */}
      <div className="w-full max-w-[900px] grid sm:grid-cols-2 gap-3 md:gap-4">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className={`${CARD} p-5 md:p-6 flex flex-col gap-3`}
        >
          <h3 className="text-[15px]" style={{ color: GRAY }}>Wat we niét zijn</h3>
          {notList.map((item) => (
            <div key={item} className="flex items-start gap-2.5">
              <X className="w-4 h-4 mt-0.5 shrink-0 opacity-40" style={{ color: GRAY }} />
              <span className="text-[13px] leading-relaxed" style={{ color: GRAY }}>{item}</span>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          className="bg-[#131313] rounded-[1.4rem] shadow-[0_24px_60px_rgba(0,0,0,0.15)] p-5 md:p-6 flex flex-col gap-3"
        >
          <h3 className="text-[15px] text-white">Wat je wél krijgt</h3>
          {isList.map((item) => (
            <div key={item} className="flex items-start gap-2.5">
              <Check className="w-4 h-4 mt-0.5 shrink-0 text-green-500" />
              <span className="text-[13px] leading-relaxed text-white/85">{item}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-[14px] md:text-[16px] text-center max-w-xl leading-relaxed"
        style={{ color: INK }}
      >
        Ik noem het: <em>resultaat als dienst</em>. Je betaalt voor wat er af is,
        <br className="hidden sm:block" /> niet voor de technologie erachter.
      </motion.p>
    </section>
  )
}

export default ExplainerSection
