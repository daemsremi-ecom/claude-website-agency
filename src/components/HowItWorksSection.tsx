import { motion } from 'motion/react'
import { Search, Wrench, Rocket } from 'lucide-react'
import { CARD, INK, GRAY, SectionIntro, TILE_SHADOW } from './ui'

const steps = [
  {
    icon: Search,
    step: 'Stap 1',
    title: 'De gratis groeiscan',
    text: 'Vul het korte formulier in (2 minuten). Binnen 48 uur krijg je van mij persoonlijk een plan: wat digitale werknemers in jouw webshop kunnen opleveren, en waar je het best mee start. Gratis — ook als we elkaar daarna nooit meer spreken.',
    callout: 'Kost je 2 minuten, levert je een concreet plan op',
  },
  {
    icon: Wrench,
    step: 'Stap 2',
    title: 'Ik bouw je team',
    text: 'Ik zet je digitale werknemers op in de programma’s die je vandaag al gebruikt en stem ze af op jouw merk, producten en schrijfstijl. We testen alles samen vóór er ook maar iets naar je klanten vertrekt.',
    callout: 'Live binnen 14 dagen',
  },
  {
    icon: Rocket,
    step: 'Stap 3',
    title: 'Ik run het. Jij groeit.',
    text: 'Je team werkt elke dag, ik kijk alles na en stuur bij. Je hoort wekelijks van me, en met een vraag of idee stuur je me gewoon een WhatsApp-berichtje. Eén vast bedrag per maand.',
    callout: 'Jij houdt de touwtjes in handen, ik doe het werk',
  },
]

function HowItWorksSection() {
  return (
    <section className="relative w-full bg-[#F2E9E6] px-3 md:px-5 py-16 md:py-24 flex flex-col items-center gap-10 md:gap-14">
      <SectionIntro
        id="how-it-works"
        eyebrow="Zo werkt het"
        title="Van kennismaking naar meer omzet in drie stappen"
        text="Geen lange opstart, geen dikke rapporten vooraf. We houden het simpel, snel en meetbaar — van het eerste contact tot je eerste werkende digitale werknemer."
      />

      <div className="w-full max-w-[1100px] grid md:grid-cols-3 gap-3 md:gap-4">
        {steps.map((step, i) => (
          <motion.div
            key={step.step}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: i * 0.15, ease: 'easeOut' }}
            className={`${CARD} p-5 md:p-6 flex flex-col gap-4`}
          >
            <div className="flex items-center justify-between">
              <div className={`w-11 h-11 rounded-full bg-white ${TILE_SHADOW} flex items-center justify-center`}>
                <step.icon className="w-4.5 h-4.5" style={{ color: INK }} />
              </div>
              <span className="text-[12px] uppercase tracking-wider" style={{ color: GRAY }}>{step.step}</span>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-[18px]" style={{ color: INK }}>{step.title}</h3>
              <p className="text-[13px] leading-relaxed" style={{ color: GRAY }}>{step.text}</p>
            </div>

            <div className={`mt-auto bg-white rounded-xl px-3.5 py-3 ${TILE_SHADOW}`}>
              <span className="text-[12px]" style={{ color: INK }}>→ {step.callout}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default HowItWorksSection
