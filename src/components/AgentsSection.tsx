import { motion } from 'motion/react'
import { CARD, INK, GRAY, SectionIntro, ToolChip } from './ui'

const agents = [
  {
    img: '/agents/emma.webp',
    name: 'Emma',
    role: 'E-mails',
    text: 'Schrijft en verstuurt je automatische e-mails: welkomstmails, herinneringen bij een verlaten winkelmandje en mails die oude klanten terughalen.',
    tools: ['Klaviyo', 'Gmail', 'Shopify'],
  },
  {
    img: '/agents/nova.webp',
    name: 'Nova',
    role: 'Advertenties',
    text: 'Ontwerpt advertenties in jouw huisstijl en vervangt ze op tijd door nieuwe, zodat ze blijven verkopen.',
    tools: ['Meta Ads', 'TikTok'],
  },
  {
    img: '/agents/milo.webp',
    name: 'Milo',
    role: 'Video-advertenties',
    text: 'Maakt korte video-advertenties uit je productfoto’s en -video’s, klaar voor Instagram en TikTok.',
    tools: ['Meta Ads', 'TikTok', 'Instagram'],
  },
  {
    img: '/agents/aria.webp',
    name: 'Aria',
    role: 'Cijfers & rapporten',
    text: 'Houdt bij wat elke advertentie-euro opbrengt en stuurt je elke maandag een rapport in gewone mensentaal.',
    tools: ['Google Analytics', 'Meta Ads', 'Slack'],
  },
  {
    img: '/agents/leo.webp',
    name: 'Leo',
    role: 'Teksten voor Google',
    text: 'Schrijft artikels voor je website waardoor nieuwe klanten je via Google vinden — zonder dat je voor advertenties betaalt.',
    tools: ['Notion', 'Shopify'],
  },
  {
    img: '/agents/juno.webp',
    name: 'Juno',
    role: 'Winkel-administratie',
    text: 'Neemt het routinewerk in je Shopify over: voorraadmeldingen, bestellingen labelen en orders afhandelen.',
    tools: ['Shopify', 'n8n', 'Zapier'],
  },
]

function AgentsSection() {
  return (
    <section className="relative w-full bg-[#F2E9E6] px-3 md:px-5 py-16 md:py-24 flex flex-col items-center gap-10 md:gap-14">
      <SectionIntro
        id="team"
        eyebrow="Het team"
        title="Dit zijn je zes digitale werknemers"
        text="Geen software die jij moet leren. Werknemers waar je werk aan uitbesteedt. Elk van hen wordt afgestemd op jouw winkel, jouw merk en jouw klanten — en alles wat ze maken, kijk ik persoonlijk na voor het vertrekt."
      />

      <div className="w-full max-w-[1200px] grid sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
        {agents.map((agent, i) => (
          <motion.div
            key={agent.name}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.12, ease: 'easeOut' }}
            className={`${CARD} p-4 md:p-5 flex flex-col gap-4`}
          >
            <div className="relative rounded-[1rem] overflow-hidden bg-[#F2E9E6] aspect-[4/3]">
              <img
                src={agent.img}
                alt={`${agent.name} — AI-werknemer ${agent.role}`}
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
              <span className="absolute top-3 left-3 flex items-center gap-1.5 bg-white/80 backdrop-blur-md rounded-full px-2.5 py-1">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500" />
                </span>
                <span className="text-[10px]" style={{ color: INK }}>Online</span>
              </span>
            </div>

            <div className="flex flex-col gap-1 px-1">
              <div className="flex items-baseline gap-2">
                <h3 className="text-[18px]" style={{ color: INK }}>{agent.name}</h3>
                <span className="text-[12px]" style={{ color: GRAY }}>{agent.role}</span>
              </div>
              <p className="text-[13px] leading-relaxed" style={{ color: GRAY }}>{agent.text}</p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 px-1 pb-1 mt-auto">
              <span className="text-[10px] uppercase tracking-wider mr-1" style={{ color: GRAY }}>Werkt in</span>
              {agent.tools.map((tool) => (
                <ToolChip key={tool} name={tool} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default AgentsSection
