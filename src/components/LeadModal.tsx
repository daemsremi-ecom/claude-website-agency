import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { X } from 'lucide-react'
import { INK, GRAY, TILE_SHADOW, TALLY_EMBED_URL } from './ui'

const SESSION_KEY = 'rivr-lead-modal-shown'

function LeadModal() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY)) return

    const show = () => {
      if (sessionStorage.getItem(SESSION_KEY)) return
      sessionStorage.setItem(SESSION_KEY, '1')
      setOpen(true)
    }

    // Desktop: muis verlaat het venster langs boven (exit intent)
    const onMouseOut = (e: MouseEvent) => {
      if (!e.relatedTarget && e.clientY <= 8) show()
    }
    document.addEventListener('mouseout', onMouseOut)

    // Mobiel/algemeen: na 40s én voorbij 40% van de pagina gescrold
    const timer = window.setTimeout(() => {
      if (window.scrollY > document.body.scrollHeight * 0.4) show()
      else {
        const onScroll = () => {
          if (window.scrollY > document.body.scrollHeight * 0.4) {
            show()
            window.removeEventListener('scroll', onScroll)
          }
        }
        window.addEventListener('scroll', onScroll, { passive: true })
      }
    }, 40000)

    return () => {
      document.removeEventListener('mouseout', onMouseOut)
      window.clearTimeout(timer)
    }
  }, [])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 32, scale: 0.97 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[440px] max-h-[90vh] overflow-y-auto bg-[#F7F1EE] rounded-[1.4rem] shadow-[0_32px_80px_rgba(0,0,0,0.3)] p-6 md:p-8 relative"
          >
            <button
              onClick={() => setOpen(false)}
              aria-label="Sluiten"
              className={`absolute top-4 right-4 w-8 h-8 rounded-full bg-white ${TILE_SHADOW} flex items-center justify-center z-10`}
            >
              <X className="w-4 h-4" style={{ color: GRAY }} />
            </button>

            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 pr-8">
                <div className="w-10 h-10 rounded-full bg-[#131313] text-white flex items-center justify-center text-[13px] shrink-0">R</div>
                <h3 className="text-[17px] leading-snug" style={{ color: INK }}>
                  Voor je gaat — zal ik gratis eens naar je webshop kijken?
                </h3>
              </div>
              <p className="text-[13px] leading-relaxed" style={{ color: GRAY }}>
                Laat je gegevens achter en ik stuur je binnen 48 uur persoonlijk een kort plan: wat digitale
                werknemers in jouw winkel kunnen opleveren. Gratis, zonder verplichtingen.
              </p>

              <iframe
                src={TALLY_EMBED_URL}
                title="Gratis groeiscan aanvragen"
                className="w-full rounded-[12px]"
                style={{ height: 480, border: 'none' }}
              />

              <button onClick={() => setOpen(false)} className="text-[12px] underline w-fit mx-auto" style={{ color: GRAY }}>
                Nee bedankt, ik kijk gewoon rond
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default LeadModal
