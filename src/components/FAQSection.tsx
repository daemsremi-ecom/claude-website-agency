import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Plus } from 'lucide-react'
import { CARD, INK, GRAY, SectionIntro } from './ui'

const faqs = [
  {
    q: 'Ik ben niet zo van de computers — is dit wel iets voor mij?',
    a: 'Juist wél. Je hoeft zelf niets in te stellen, niets te leren en geen enkel programma te openen als je dat niet wil. Jij vertelt me gewoon wat je wil ("doe eens iets rond de solden"), en het werk verschijnt. De meeste van mijn klanten omschrijven zichzelf niet als technisch.',
  },
  {
    q: 'Is dit écht AI, of zit er ergens iemand te typen?',
    a: 'Het is echte AI — dezelfde technologie waar je over leest in het nieuws — maar met een belangrijke regel: er vertrekt niets naar jouw klanten voor ik het persoonlijk heb nagekeken. Jij krijgt dus de snelheid van AI, met de zorgvuldigheid van een mens.',
  },
  {
    q: 'Wat als er een fout tegenover mijn klanten wordt gemaakt?',
    a: 'Daarom kijk ik alles na vóór het live gaat: elke e-mail, elke advertentie, elk artikel. Jij keurt in het begin de schrijfstijl goed en die wordt daarna nooit losgelaten. En gebeurt er toch iets? Dan ben ik één berichtje verwijderd en los ik het meteen op.',
  },
  {
    q: 'Ik heb zelf al eens iets met ChatGPT geprobeerd. Wat is het verschil?',
    a: 'ChatGPT wacht tot jij iets vraagt en geeft je tekst terug die je zelf nog moet gebruiken. Digitale werknemers werken zelf, elke dag, in je eigen programma’s: de e-mail wordt écht verstuurd, de advertentie staat écht live. Het verschil tussen een hulpje en een team.',
  },
  {
    q: 'Met welke programma’s werk je?',
    a: 'Met wat je vandaag al gebruikt: Shopify, Klaviyo, Meta (Facebook & Instagram), TikTok, Google Analytics, WhatsApp en meer. Ik bouw alles in jouw eigen accounts — je hoeft nergens iets nieuws voor te installeren of te leren.',
  },
  {
    q: 'Hoe snel merk ik er iets van?',
    a: 'Je eerste digitale werknemer is live binnen 14 dagen na de groeiscan. We starten met wat het snelst geld opbrengt — meestal de automatische e-mails of de advertenties — en bouwen van daaruit verder.',
  },
  {
    q: 'Wat kost dit vergeleken met iemand aannemen?',
    a: 'Eén marketingmedewerker kost al snel €3.000+ per maand, kan één ding goed en werkt 38 uur per week. Jouw digitale team kan e-mails, advertenties én teksten, werkt dag en nacht, en start vanaf €900 per maand. En je kan elke maand stoppen.',
  },
  {
    q: 'Zijn mijn winkel- en klantgegevens veilig?',
    a: 'Ja. Alles wordt gebouwd in jouw eigen accounts, dus jij blijft eigenaar en kan mijn toegang op elk moment intrekken. Ik werk vanuit België volgens de Europese privacyregels (GDPR) — je klantgegevens worden nooit verkocht of gedeeld.',
  },
  {
    q: 'Kan ik stoppen wanneer ik wil?',
    a: 'Ja — geen contracten, elke maand opzegbaar. En omdat alles in jouw eigen programma’s gebouwd is, blijft wat ik bouwde gewoon voor jou werken, ook als je vertrekt. Dat is bewust: ik wil dat je blijft omdat het opbrengt, niet omdat je vastzit.',
  },
]

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className={`${CARD} overflow-hidden`}
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-4 p-5 text-left cursor-pointer"
      >
        <span className="text-[15px]" style={{ color: INK }}>{q}</span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          className="shrink-0"
        >
          <Plus className="w-4 h-4" style={{ color: GRAY }} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <p className="px-5 pb-5 text-[13px] leading-relaxed" style={{ color: GRAY }}>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function FAQSection() {
  return (
    <section id="faq" className="relative w-full bg-[#F2E9E6] px-3 md:px-5 py-16 md:py-24 flex flex-col items-center gap-10 md:gap-14 scroll-mt-16">
      <SectionIntro
        eyebrow="Vragen"
        title="Wat webshop-eigenaars mij eerst vragen"
        text="Geen kleine lettertjes, geen vage antwoorden. Staat je vraag er niet tussen? Stuur me een WhatsApp en je hebt meestal binnen het uur een antwoord."
      />

      <div className="w-full max-w-[760px] flex flex-col gap-3">
        {faqs.map((faq, i) => (
          <FAQItem key={faq.q} q={faq.q} a={faq.a} index={i} />
        ))}
      </div>
    </section>
  )
}

export default FAQSection
