import { motion } from 'motion/react'
import { BrandLogo, GRAY } from './ui'

const tools = [
  'Shopify',
  'Meta Ads',
  'Klaviyo',
  'Gmail',
  'Stripe',
  'WhatsApp',
  'Slack',
  'TikTok',
  'Google Analytics',
  'Notion',
  'n8n',
  'Zapier',
]

function LogoRow() {
  return (
    <div className="flex items-center gap-10 md:gap-14 pr-10 md:pr-14 shrink-0">
      {tools.map((name) => (
        <span key={name} className="flex items-center gap-2.5 shrink-0 opacity-70">
          <BrandLogo name={name} className="w-5 h-5" />
          <span className="text-[15px] whitespace-nowrap" style={{ color: '#5E6470' }}>{name}</span>
        </span>
      ))}
    </div>
  )
}

function LogoBar() {
  return (
    <section className="w-full bg-[#F2E9E6] pt-14 md:pt-20 pb-4 flex flex-col items-center gap-7">
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-[12px] uppercase tracking-[0.18em] px-6 text-center"
        style={{ color: GRAY }}
      >
        Je digitale team werkt in de programma's die je vandaag al gebruikt
      </motion.span>

      <div className="w-full max-w-[1536px] overflow-hidden relative">
        <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-[#F2E9E6] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-[#F2E9E6] to-transparent z-10 pointer-events-none" />
        <div className="flex w-max animate-marquee">
          <LogoRow />
          <LogoRow />
        </div>
      </div>
    </section>
  )
}

export default LogoBar
