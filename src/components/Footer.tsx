import { Hexagon, Linkedin, Instagram } from 'lucide-react'
import { BrandLogo, LINKS } from './ui'

const columns = [
  {
    title: 'Product',
    links: [
      { label: 'Het team', href: '#team' },
      { label: 'Zo werkt het', href: '#how-it-works' },
      { label: 'Resultaten', href: '#results' },
      { label: 'Prijzen', href: '#pricing' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: 'Over Remi', href: '#over' },
      { label: 'Gratis groeiscan', href: '#scan' },
      { label: 'Plan een gesprek', href: '#agenda' },
      { label: 'Veelgestelde vragen', href: '#faq' },
    ],
  },
]

function Footer() {
  return (
    <footer className="w-full bg-[#F2E9E6] px-3 md:px-5 pb-3 md:pb-5 pt-8">
      <div className="max-w-[1536px] mx-auto bg-[#131313] rounded-[1.5rem] md:rounded-[2.5rem] px-6 py-12 md:p-16 flex flex-col gap-12">
        <div className="grid sm:grid-cols-2 md:grid-cols-[1.5fr_1fr_1fr_1.2fr] gap-10">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <Hexagon className="w-7 h-7 text-white" fill="white" />
              <span className="text-xl text-white tracking-tighter">RIVR</span>
            </div>
            <p className="text-[13px] leading-relaxed text-white/50 max-w-[280px]">
              Digitale werknemers voor webshops. Gebouwd voor jou, gerund voor jou, persoonlijk gecontroleerd door
              Remi — zodat jouw winkel groeit terwijl jij slaapt.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title} className="flex flex-col gap-3">
              <span className="text-[12px] uppercase tracking-wider text-white/40">{col.title}</span>
              {col.links.map((link) => (
                <a key={link.label} href={link.href} className="text-[13px] text-white/70 hover:text-white w-fit">
                  {link.label}
                </a>
              ))}
            </div>
          ))}

          <div className="flex flex-col gap-3">
            <span className="text-[12px] uppercase tracking-wider text-white/40">Contact</span>
            <div className="flex items-center gap-3">
              <a href={LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
                <Linkedin className="w-4 h-4 text-white" />
              </a>
              <a href={LINKS.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
                <Instagram className="w-4 h-4 text-white" />
              </a>
              <a href={LINKS.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
                <BrandLogo name="WhatsApp" className="w-4 h-4 brightness-0 invert" />
              </a>
              <a href={LINKS.discord} target="_blank" rel="noreferrer" aria-label="Discord" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
                <BrandLogo name="Discord" className="w-4 h-4 brightness-0 invert" />
              </a>
            </div>
            <span className="text-[12px] text-white/40 mt-2">Antwoordt meestal binnen het uur.</span>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10">
          <span className="text-[12px] text-white/40">© 2026 RIVR — Gemaakt in België 🇧🇪</span>
          <div className="flex items-center gap-4 text-white/40 flex-wrap justify-center">
            <span className="flex items-center gap-1.5 text-[12px]">
              <BrandLogo name="Stripe" className="w-3.5 h-3.5 brightness-0 invert opacity-60" /> Betalingen via Stripe & SEPA
            </span>
            <span className="text-[12px]">GDPR-conform</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
