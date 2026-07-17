import { motion } from 'motion/react'
import { Check, ImagePlus, MessageCircle, Video, FileText } from 'lucide-react'
import { CARD, INK, GRAY, BTN_SHADOW, TILE_SHADOW, BrandLogo, LINKS, scrollToBook } from './ui'

const trustPoints = [
  'Alles wat je team maakt, kijk ik persoonlijk na voor het vertrekt',
  "Je WhatsApp't rechtstreeks met mij — niet met een helpdesk",
  'Gevestigd in België 🇧🇪 — we spreken elkaar ook gewoon in het echt',
]

const rhythm = [
  {
    icon: MessageCircle,
    when: 'Elke dag',
    what: 'WhatsApp',
    text: 'Een vraag, een idee of een aanpassing? Stuur me een berichtje. Ik antwoord meestal binnen het uur.',
  },
  {
    icon: Video,
    when: 'Elke week',
    what: 'Videocall of koffie',
    text: 'We overlopen samen wat er gebeurd is en wat er komt. In persoon als je in de buurt zit.',
  },
  {
    icon: FileText,
    when: 'Elke maand',
    what: 'Rapport in mensentaal',
    text: 'Wat heeft je team gedaan en wat heeft het opgebracht — zonder vakjargon.',
  },
]

function PersonalChat() {
  return (
    <div className={`rounded-[18px] overflow-hidden ${TILE_SHADOW}`}>
      <div className="bg-[#075E54] px-3.5 py-2.5 flex items-center gap-2.5">
        <BrandLogo name="WhatsApp" className="w-4 h-4 brightness-0 invert" />
        <span className="text-[12px] text-white">Jij & Remi</span>
        <span className="ml-auto text-[10px] text-white/60">vandaag</span>
      </div>
      <div className="bg-[#ECE5DD] p-3.5 flex flex-col gap-2">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white rounded-lg rounded-tl-none px-3 py-2 max-w-[85%] self-start shadow-sm"
        >
          <p className="text-[12px]" style={{ color: INK }}>
            Remi, kunnen we deze week iets doen rond de solden?
          </p>
          <span className="block text-right text-[9px] mt-0.5" style={{ color: GRAY }}>09:12</span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="bg-[#DCF8C6] rounded-lg rounded-tr-none px-3 py-2 max-w-[85%] self-end shadow-sm"
        >
          <p className="text-[12px]" style={{ color: INK }}>
            Al mee bezig 👍 Nova maakt vanmiddag 3 soldenadvertenties en Emma zet de e-mail klaar. Ik stuur je vanavond alles ter goedkeuring.
          </p>
          <span className="block text-right text-[9px] mt-0.5" style={{ color: GRAY }}>09:14</span>
        </motion.div>
      </div>
    </div>
  )
}

function FounderSection() {
  return (
    <section id="over" className="relative w-full bg-[#F2E9E6] px-3 md:px-5 py-16 md:py-24 flex flex-col items-center gap-10 md:gap-14 scroll-mt-16">
      <SectionIntroReplacement />

      <motion.div
        initial={{ opacity: 0, y: 48 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className={`${CARD} w-full max-w-[1100px] p-5 md:p-10 grid md:grid-cols-[340px_1fr] gap-8 md:gap-12 items-center`}
      >
        {/* Photo placeholder — vervang door echte foto van Remi */}
        <div className="flex flex-col gap-4">
          <div className="relative aspect-[4/5] rounded-[1.2rem] overflow-hidden bg-white/70 border-2 border-dashed border-[rgba(30,50,90,0.15)] flex flex-col items-center justify-center gap-3 text-center p-6">
            <ImagePlus className="w-8 h-8" style={{ color: GRAY }} />
            <span className="text-[13px] leading-relaxed" style={{ color: GRAY }}>
              Hier komt jouw foto.
              <br />
              <span className="text-[11px] opacity-70">Een échte foto — geen AI — dát bouwt vertrouwen.</span>
            </span>
          </div>
          <PersonalChat />
        </div>

        <div className="flex flex-col gap-5">
          <span className="text-[12px] uppercase tracking-[0.18em]" style={{ color: GRAY }}>
            De mens achter je digitale team
          </span>
          <h2 className="text-3xl md:text-4xl font-normal tracking-tight leading-[1.1] text-[#404652]">
            Hoi, ik ben Remi. Je werkt rechtstreeks met mij.
          </h2>
          <p className="text-[14px] md:text-[15px] leading-relaxed" style={{ color: GRAY }}>
            Ik bouw en run digitale teams voor webshops — dat is het enige wat ik doe. Geen bureau met tien
            tussenpersonen, geen ticketsysteem: je krijgt mijn nummer en we staan gewoon in contact, zoals met een
            goede collega. Ik ken je winkel, ik ken je klanten, en alles wat je team maakt, gaat door mijn handen
            voor het live gaat. Zo krijg je de snelheid van AI, met iemand die je kent en die verantwoordelijk is.
          </p>

          {/* Samenwerkritme */}
          <div className="grid sm:grid-cols-3 gap-2.5">
            {rhythm.map((item, i) => (
              <motion.div
                key={item.what}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
                className={`bg-white rounded-xl p-3.5 ${TILE_SHADOW} flex flex-col gap-1.5`}
              >
                <item.icon className="w-4 h-4 text-green-600" />
                <span className="text-[10px] uppercase tracking-wider" style={{ color: GRAY }}>{item.when}</span>
                <span className="text-[13px]" style={{ color: INK }}>{item.what}</span>
                <span className="text-[11px] leading-snug" style={{ color: GRAY }}>{item.text}</span>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-col gap-2.5">
            {trustPoints.map((point) => (
              <div key={point} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 mt-0.5 shrink-0 text-green-500" />
                <span className="text-[13px] leading-relaxed" style={{ color: INK }}>{point}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-1">
            <button
              onClick={scrollToBook}
              className={`flex items-center gap-2.5 bg-[#111] text-white rounded-full pl-2 pr-6 py-2 ${BTN_SHADOW}`}
            >
              <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-[11px]">R</span>
              <span className="text-[13px]">Vraag je gratis groeiscan aan</span>
            </button>
            <a
              href={LINKS.whatsapp}
              target="_blank"
              rel="noreferrer"
              className={`flex items-center gap-2 bg-white rounded-full px-5 py-3 ${BTN_SHADOW}`}
            >
              <BrandLogo name="WhatsApp" className="w-4 h-4" />
              <span className="text-[13px]" style={{ color: INK }}>Stuur me een WhatsApp</span>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

function SectionIntroReplacement() {
  return (
    <div className="w-full flex flex-col items-center text-center px-3 max-w-3xl">
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="text-3xl sm:text-4xl md:text-5xl font-normal text-[#404652] mb-4 tracking-tight leading-[1.08]"
      >
        Persoonlijker dan een bureau. Sneller dan personeel.
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="text-sm sm:text-base md:text-lg text-[#5E6470] opacity-80 leading-relaxed font-normal max-w-2xl"
      >
        De technologie doet het zware werk. Maar de samenwerking? Die is ouderwets persoonlijk.
      </motion.p>
    </div>
  )
}

export default FounderSection
