import { useState } from 'react'
import { motion } from 'motion/react'
import { ExternalLink, FileBarChart, Link2, Pencil, Check, X } from 'lucide-react'
import { CARD, INK, GRAY, TILE_SHADOW, BTN_SHADOW } from '../components/ui'
import { reports } from './config'
import { hostnameOf } from './useLinks'

type Props = {
  links: Record<string, string>
  setLink: (key: string, url: string) => void
}

function ReportsTab({ links, setLink }: Props) {
  const [editing, setEditing] = useState<string | null>(null)
  const [draft, setDraft] = useState('')

  return (
    <div className="grid sm:grid-cols-2 gap-3 md:gap-4">
      {reports.map((report, i) => {
        const url = links[report.key]
        const isEditing = editing === report.key
        return (
          <motion.div
            key={report.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: i * 0.07 }}
            className={`${CARD} p-5 flex flex-col gap-3`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className={`w-10 h-10 rounded-full bg-white ${TILE_SHADOW} flex items-center justify-center shrink-0`}>
                <FileBarChart className="w-4 h-4" style={{ color: INK }} />
              </div>
              <button
                onClick={() => { setEditing(report.key); setDraft(url) }}
                aria-label={`Link van ${report.title} bewerken`}
                className={`w-8 h-8 rounded-[10px] bg-white ${TILE_SHADOW} flex items-center justify-center shrink-0`}
              >
                <Pencil className="w-3 h-3" style={{ color: GRAY }} />
              </button>
            </div>
            <div>
              <h3 className="text-[15px]" style={{ color: INK }}>{report.title}</h3>
              <p className="text-[12px] leading-snug mt-1" style={{ color: GRAY }}>{report.desc}</p>
            </div>

            {isEditing ? (
              <div className="flex items-center gap-1.5">
                <input
                  autoFocus
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') { setLink(report.key, draft); setEditing(null) } if (e.key === 'Escape') setEditing(null) }}
                  placeholder="https://…"
                  className={`flex-1 min-w-0 bg-white rounded-lg px-2.5 py-2 text-[11px] ${TILE_SHADOW} border border-black/5 outline-none focus:border-[rgba(30,50,90,0.4)]`}
                />
                <button
                  onClick={() => { setLink(report.key, draft); setEditing(null) }}
                  aria-label="Opslaan"
                  className="w-8 h-8 rounded-lg bg-green-500 text-white flex items-center justify-center shrink-0"
                >
                  <Check className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setEditing(null)}
                  aria-label="Annuleren"
                  className={`w-8 h-8 rounded-lg bg-white ${TILE_SHADOW} flex items-center justify-center shrink-0`}
                >
                  <X className="w-3.5 h-3.5" style={{ color: GRAY }} />
                </button>
              </div>
            ) : url ? (
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className={`mt-auto flex items-center gap-2 bg-[#111] text-white rounded-[10px] px-3 py-2.5 w-fit ${BTN_SHADOW}`}
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span className="text-[12px]">Open {hostnameOf(url)}</span>
              </a>
            ) : (
              <span className={`mt-auto flex items-center gap-2 bg-white rounded-[10px] px-3 py-2.5 w-fit ${TILE_SHADOW}`}>
                <Link2 className="w-3.5 h-3.5" style={{ color: GRAY }} />
                <span className="text-[12px]" style={{ color: GRAY }}>Nog geen link gekoppeld</span>
              </span>
            )}
          </motion.div>
        )
      })}
    </div>
  )
}

export default ReportsTab
