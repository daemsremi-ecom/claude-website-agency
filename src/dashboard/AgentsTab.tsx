import { useState } from 'react'
import { motion } from 'motion/react'
import { Check, ExternalLink, Link2, Pencil, X } from 'lucide-react'
import { CARD, INK, GRAY, TILE_SHADOW, BTN_SHADOW, BrandLogo } from '../components/ui'
import { agents, quickLinks } from './config'
import { hostnameOf } from './useLinks'

type LinkEditorProps = {
  value: string
  onSave: (url: string) => void
  onCancel: () => void
}

function LinkEditor({ value, onSave, onCancel }: LinkEditorProps) {
  const [draft, setDraft] = useState(value)
  return (
    <div className="flex items-center gap-1.5 w-full" onClick={(e) => e.stopPropagation()}>
      <input
        autoFocus
        type="text"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter') onSave(draft); if (e.key === 'Escape') onCancel() }}
        placeholder="https://replit.com/@jouwnaam/…"
        className={`flex-1 min-w-0 bg-white rounded-lg px-2.5 py-2 text-[11px] ${TILE_SHADOW} border border-black/5 outline-none focus:border-[rgba(30,50,90,0.4)]`}
      />
      <button
        onClick={() => onSave(draft)}
        aria-label="Opslaan"
        className="w-8 h-8 rounded-lg bg-green-500 text-white flex items-center justify-center shrink-0"
      >
        <Check className="w-3.5 h-3.5" />
      </button>
      <button
        onClick={onCancel}
        aria-label="Annuleren"
        className={`w-8 h-8 rounded-lg bg-white ${TILE_SHADOW} flex items-center justify-center shrink-0`}
      >
        <X className="w-3.5 h-3.5" style={{ color: GRAY }} />
      </button>
    </div>
  )
}

type Props = {
  links: Record<string, string>
  setLink: (key: string, url: string) => void
}

function AgentsTab({ links, setLink }: Props) {
  const [editing, setEditing] = useState<string | null>(null)

  function openLink(key: string) {
    const url = links[key]
    if (url && editing !== key) window.open(url, '_blank', 'noopener')
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Agent cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
        {agents.map((agent, i) => {
          const url = links[agent.key]
          const isEditing = editing === agent.key
          return (
            <motion.div
              key={agent.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              onClick={() => openLink(agent.key)}
              className={`${CARD} p-4 flex flex-col gap-3 ${url && !isEditing ? 'cursor-pointer' : ''}`}
            >
              <div className="relative rounded-[14px] overflow-hidden bg-[#F2E9E6] aspect-[16/9]">
                <img src={agent.img} alt={agent.name} className="absolute inset-0 w-full h-full object-cover" />
                <span className="absolute top-2.5 left-2.5 flex items-center gap-1.5 bg-white/85 backdrop-blur-md rounded-full px-2.5 py-1">
                  <span className={`w-1.5 h-1.5 rounded-full ${url ? 'bg-green-500' : 'bg-amber-400'}`} />
                  <span className="text-[10px]" style={{ color: INK }}>{url ? 'Gekoppeld' : 'Nog geen link'}</span>
                </span>
                {url && !isEditing && (
                  <span className={`absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white ${TILE_SHADOW} flex items-center justify-center`}>
                    <ExternalLink className="w-3 h-3" style={{ color: INK }} />
                  </span>
                )}
              </div>

              <div className="flex items-baseline gap-2 px-0.5">
                <h3 className="text-[16px]" style={{ color: INK }}>{agent.name}</h3>
                <span className="text-[11px]" style={{ color: GRAY }}>{agent.role}</span>
              </div>
              <p className="text-[12px] leading-snug px-0.5 -mt-1.5" style={{ color: GRAY }}>{agent.desc}</p>

              <div className="mt-auto pt-1" onClick={(e) => e.stopPropagation()}>
                {isEditing ? (
                  <LinkEditor
                    value={url}
                    onSave={(u) => { setLink(agent.key, u); setEditing(null) }}
                    onCancel={() => setEditing(null)}
                  />
                ) : (
                  <div className="flex items-center gap-1.5">
                    {url ? (
                      <a
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className={`flex-1 min-w-0 flex items-center gap-2 bg-[#111] text-white rounded-[10px] px-3 py-2.5 ${BTN_SHADOW}`}
                      >
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        <span className="text-[12px] truncate">Open in {hostnameOf(url)}</span>
                      </a>
                    ) : (
                      <span className={`flex-1 flex items-center gap-2 bg-white rounded-[10px] px-3 py-2.5 ${TILE_SHADOW}`}>
                        <Link2 className="w-3.5 h-3.5 shrink-0" style={{ color: GRAY }} />
                        <span className="text-[12px]" style={{ color: GRAY }}>Koppel je Replit-link →</span>
                      </span>
                    )}
                    <button
                      onClick={() => setEditing(agent.key)}
                      aria-label={`Link van ${agent.name} bewerken`}
                      className={`w-9 h-9 rounded-[10px] bg-white ${TILE_SHADOW} flex items-center justify-center shrink-0`}
                    >
                      <Pencil className="w-3.5 h-3.5" style={{ color: INK }} />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Snelkoppelingen */}
      <div className={`${CARD} p-4 md:p-5 flex flex-col gap-3`}>
        <h3 className="text-[15px]" style={{ color: INK }}>Snelkoppelingen</h3>
        <div className="flex flex-wrap gap-2">
          {quickLinks.map((tool) => {
            const url = links[tool.key]
            const isEditing = editing === tool.key
            if (isEditing) {
              return (
                <div key={tool.key} className="w-full max-w-[420px]">
                  <LinkEditor
                    value={url}
                    onSave={(u) => { setLink(tool.key, u); setEditing(null) }}
                    onCancel={() => setEditing(null)}
                  />
                </div>
              )
            }
            return (
              <span key={tool.key} className={`flex items-center rounded-full bg-white ${TILE_SHADOW} overflow-hidden`}>
                <a
                  href={url || undefined}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => { if (!url) { e.preventDefault(); setEditing(tool.key) } }}
                  className="flex items-center gap-2 pl-3 pr-2 py-2"
                >
                  <BrandLogo name={tool.brand} className="w-3.5 h-3.5" />
                  <span className="text-[12px]" style={{ color: url ? INK : GRAY }}>{tool.name}</span>
                  {url && <ExternalLink className="w-3 h-3 opacity-40" style={{ color: INK }} />}
                </a>
                <button
                  onClick={() => setEditing(tool.key)}
                  aria-label={`Link van ${tool.name} bewerken`}
                  className="px-2 py-2 border-l border-black/5"
                >
                  <Pencil className="w-3 h-3" style={{ color: GRAY }} />
                </button>
              </span>
            )
          })}
        </div>
        <p className="text-[11px]" style={{ color: GRAY }}>
          Tip: klik op het potloodje om een link te (her)koppelen. Links die je hier aanpast worden in deze browser
          onthouden — wil je ze standaard maken voor iedereen, zet ze dan in <code>src/dashboard/config.ts</code>.
        </p>
      </div>
    </div>
  )
}

export default AgentsTab
