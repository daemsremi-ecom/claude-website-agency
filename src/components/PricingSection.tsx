import { motion } from 'motion/react'
import { Check } from 'lucide-react'
import { CARD, INK, GRAY, SectionIntro, BTN_SHADOW, BrandLogo } from './ui'

const tiers = [
  {
    name: 'Groeipartner',
    tagline: 'Ik word je volledige groeiteam',
    price: '€2.500',
    period: '/ maand',
    hours: '100 uur werk per maand',
    highlighted: false,
    features: [
      'Alle 6 digitale werknemers, op volle kracht',
      'Elke week nieuwe advertenties, e-mails én teksten',
      'Wekelijkse strategie-call: ik denk actief mee over acties, solden en nieuwe producten',
      'Onbeperkte aanpassingen — ook in het weekend',
      'Hoogste prioriteit: ik neem max. 3 groeipartners aan',
    ],
    cta: 'Plan een gesprek',
    target: 'agenda',
  },
  {
    name: 'Het Volledige Team',
    tagline: 'Zes werknemers, volledig gerund',
    price: '€1.500',
    period: '/ maand',
    hours: '65 uur werk per maand',
    highlighted: true,
    features: [
      'Alle 6 digitale werknemers gebouwd en gerund',
      'Elke maand nieuwe advertenties, e-mails en artikels',
      'Om de twee weken een videocall',
      'Aanpassingen binnen 2 werkdagen',
      'Maandelijks rapport in mensentaal',
      'Rechtstreekse WhatsApp-lijn met mij',
    ],
    cta: 'Vraag je gratis groeiscan aan',
    target: 'scan',
  },
  {
    name: 'De Starter',
    tagline: 'Je eerste digitale werknemers',
    price: '€900',
    period: '/ maand',
    hours: '40 uur werk per maand',
    highlighted: false,
    features: [
      'Ik bouw je 6 digitale werknemers en houd ze draaiende',
      'Kant-en-klare advertenties, e-mails en teksten, elke maand geleverd',
      'Aanpassingen op aanvraag',
      'Maandelijks rapport',
      'WhatsApp-contact met mij',
    ],
    cta: 'Start met de gratis groeiscan',
    target: 'scan',
  },
]

function PricingSection() {
  return (
    <section className="relative w-full bg-[#F2E9E6] px-3 md:px-5 py-16 md:py-24 flex flex-col items-center gap-10 md:gap-14">
      <SectionIntro
        id="pricing"
        eyebrow="Investering"
        title="Eén vast bedrag. Je weet altijd wat je betaalt én wat je krijgt."
        text="Elke formule is hetzelfde persoonlijke werk: ik bouw je digitale team en houd het elke maand draaiende. Het verschil zit in hoeveel uur je team voor je werkt en hoe nauw we samenwerken. Geen contracten — elke maand kan je stoppen."
      />

      <div className="w-full max-w-[1100px] grid md:grid-cols-3 gap-3 md:gap-4 items-stretch">
        {tiers.map((tier, i) => (
          <motion.div
            key={tier.name}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: i * 0.12, ease: 'easeOut' }}
            className={`${tier.highlighted ? 'bg-[#131313] rounded-[1.4rem] shadow-[0_24px_60px_rgba(0,0,0,0.18)]' : CARD} p-5 md:p-7 flex flex-col gap-5 relative`}
          >
            {tier.highlighted && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-green-500 text-white text-[11px] px-3 py-1 rounded-full whitespace-nowrap">
                Meest gekozen
              </span>
            )}

            <div className="flex flex-col gap-1">
              <h3 className="text-[18px]" style={{ color: tier.highlighted ? '#fff' : INK }}>{tier.name}</h3>
              <span className="text-[12px]" style={{ color: tier.highlighted ? 'rgba(255,255,255,0.5)' : GRAY }}>
                {tier.tagline}
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-baseline gap-1.5 flex-wrap">
                <span className="text-[34px] leading-none tracking-tight" style={{ color: tier.highlighted ? '#fff' : INK }}>
                  {tier.price}
                </span>
                <span className="text-[12px]" style={{ color: tier.highlighted ? 'rgba(255,255,255,0.5)' : GRAY }}>
                  {tier.period}
                </span>
              </div>
              <span
                className={`text-[11px] w-fit px-2.5 py-1 rounded-full ${tier.highlighted ? 'bg-white/10 text-white/80' : 'bg-[rgba(30,50,90,0.06)]'}`}
                style={tier.highlighted ? undefined : { color: INK }}
              >
                {tier.hours}
              </span>
            </div>

            <div className="flex flex-col gap-2.5">
              {tier.features.map((feature) => (
                <div key={feature} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 mt-0.5 shrink-0 text-green-500" />
                  <span className="text-[13px] leading-snug" style={{ color: tier.highlighted ? 'rgba(255,255,255,0.85)' : INK }}>
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={() => document.getElementById(tier.target)?.scrollIntoView({ behavior: 'smooth' })}
              className={`mt-auto w-full rounded-[10px] py-3.5 text-[13px] ${BTN_SHADOW} ${
                tier.highlighted ? 'bg-white text-[#111]' : 'bg-[#111] text-white'
              }`}
            >
              {tier.cta}
            </button>
          </motion.div>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-[13px] text-center max-w-xl leading-relaxed px-4"
        style={{ color: GRAY }}
      >
        Twijfel je welke formule past? Vraag de gratis groeiscan aan — dan zeg ik je eerlijk wat voor jouw webshop
        zinvol is. Ook als dat betekent: nog even niets.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.15 }}
        className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 px-4"
      >
        <span className="text-[12px]" style={{ color: GRAY }}>Veilig betalen via</span>
        <span className="flex items-center gap-1.5 opacity-80">
          <BrandLogo name="Stripe" className="w-4 h-4" />
          <span className="text-[13px]" style={{ color: INK }}>Stripe</span>
        </span>
        <span className="flex items-center gap-1.5 opacity-80">
          <BrandLogo name="Apple Pay" className="w-6 h-4" />
        </span>
        <span className="flex items-center gap-1.5 opacity-80">
          <BrandLogo name="Google Pay" className="w-6 h-4" />
        </span>
        <span className="text-[13px] opacity-80" style={{ color: INK }}>SEPA-overschrijving</span>
        <span className="text-[12px]" style={{ color: GRAY }}>· Geen contracten · Maandelijks stopzetten kan</span>
      </motion.div>
    </section>
  )
}

export default PricingSection
