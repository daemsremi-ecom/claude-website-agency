import { useEffect, useRef } from 'react'
import { motion, animate, useInView, useMotionValue, useTransform } from 'motion/react'
import { Sparkles, Slack, Linkedin, Instagram } from 'lucide-react'

/**
 * Centrale links — vervang deze placeholders door je echte gegevens.
 * Alle knoppen op de site gebruiken deze constanten.
 */
export const LINKS = {
  whatsapp: 'https://wa.me/32470000000', // TODO: echt WhatsApp-nummer
  linkedin: 'https://www.linkedin.com/', // TODO: eigen LinkedIn-profiel
  instagram: 'https://www.instagram.com/', // TODO: eigen Instagram
  discord: 'https://discord.com/', // TODO: eigen Discord-server
  email: 'mailto:daems.remi@gmail.com',
}

/** E-mailadres waar leads (groeiscan-formulier) en agenda-afspraken toekomen. */
export const LEAD_EMAIL = 'daems.remi@gmail.com'

/** Tally-formulier "Gratis groeiscan" — inzendingen komen in je Tally-account + mail. Beheer: https://tally.so */
export const TALLY_FORM_URL = 'https://tally.so/r/7R58ra'
export const TALLY_EMBED_URL = 'https://tally.so/embed/7R58ra?alignLeft=1&hideTitle=1&transparentBackground=1'

export function scrollToBook() {
  document.getElementById('scan')?.scrollIntoView({ behavior: 'smooth' })
}

export const INK = '#1B1B1B'
export const GRAY = '#8A8781'
export const CARD = 'bg-white/55 backdrop-blur-xl rounded-[1.4rem] border border-white/60 shadow-[0_12px_32px_rgba(0,0,0,0.06)]'
export const TILE_SHADOW = 'shadow-[0_1px_3px_rgba(0,0,0,0.06)]'
export const BTN_SHADOW = 'shadow-[0_2px_6px_rgba(0,0,0,0.08)]'

export function SectionIntro({ eyebrow, title, text, id }: { eyebrow: string; title: string; text: string; id?: string }) {
  return (
    <div id={id} className="w-full flex flex-col items-center text-center px-3 max-w-3xl scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-md border border-white/20 mb-4 w-fit"
      >
        <Sparkles className="w-4 h-4 text-[rgba(30,50,90,0.8)]" />
        <span className="text-[14px] font-normal text-[rgba(30,50,90,0.9)]">{eyebrow}</span>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
        className="text-3xl sm:text-4xl md:text-5xl font-normal mb-4 tracking-tight leading-[1.08]"
        style={{ color: '#404652' }}
      >
        {title}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, delay: 0.25 }}
        className="text-sm sm:text-base md:text-lg text-[#5E6470] opacity-80 leading-relaxed font-normal max-w-2xl"
      >
        {text}
      </motion.p>
    </div>
  )
}

export function CountUp({ to, className, decimals = 0 }: { to: number; className?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const mv = useMotionValue(0)
  const text = useTransform(mv, (v) =>
    decimals > 0
      ? v.toFixed(decimals).replace('.', ',')
      : Math.round(v).toLocaleString('nl-BE'),
  )

  useEffect(() => {
    if (inView) {
      const controls = animate(mv, to, { duration: 1.6, ease: 'easeOut' })
      return () => controls.stop()
    }
  }, [inView, mv, to])

  return (
    <motion.span ref={ref} className={`tabular-nums ${className ?? ''}`}>
      {text}
    </motion.span>
  )
}

/** Brand logo — simple-icons CDN where available, lucide/wordmark fallbacks. */
export function BrandLogo({ name, className = 'w-4 h-4' }: { name: string; className?: string }) {
  const slugs: Record<string, string> = {
    Shopify: 'shopify',
    'Meta Ads': 'meta',
    Meta: 'meta',
    Gmail: 'gmail',
    Stripe: 'stripe',
    WhatsApp: 'whatsapp',
    Notion: 'notion',
    'Google Analytics': 'googleanalytics',
    TikTok: 'tiktok',
    Zapier: 'zapier',
    n8n: 'n8n',
    Trustpilot: 'trustpilot',
    Discord: 'discord',
    'Apple Pay': 'applepay',
    'Google Pay': 'googlepay',
  }

  if (name === 'Slack') return <Slack className={className} style={{ color: '#611f69' }} />
  if (name === 'LinkedIn') return <Linkedin className={className} style={{ color: '#0a66c2' }} />
  if (name === 'Instagram') return <Instagram className={className} style={{ color: '#e1306c' }} />
  if (name === 'Klaviyo') {
    return (
      <span
        className={`${className} inline-flex items-center justify-center rounded-[3px] bg-[#111] text-white font-bold`}
        style={{ fontSize: '0.6em', lineHeight: 1 }}
      >
        K
      </span>
    )
  }

  const slug = slugs[name]
  if (!slug) return null
  return <img src={`https://cdn.simpleicons.org/${slug}`} alt={name} className={className} loading="lazy" />
}

export function ToolChip({ name }: { name: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 bg-white rounded-full pl-2 pr-2.5 py-1 ${TILE_SHADOW}`}>
      <BrandLogo name={name} className="w-3.5 h-3.5" />
      <span className="text-[11px]" style={{ color: INK }}>{name}</span>
    </span>
  )
}
