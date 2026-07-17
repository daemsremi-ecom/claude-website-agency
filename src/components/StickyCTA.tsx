import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { scrollToBook } from './ui'

function StickyCTA() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const past = window.scrollY > window.innerHeight * 1.5
      const bookEl = document.getElementById('book')
      const nearBook = bookEl ? bookEl.getBoundingClientRect().top < window.innerHeight : false
      setVisible(past && !nearBook)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          onClick={scrollToBook}
          className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 flex items-center gap-2.5 bg-[#111] text-white rounded-full pl-2 pr-5 py-2 shadow-[0_16px_40px_rgba(0,0,0,0.3)]"
        >
          <span className="bg-white/20 p-1.5 rounded-full flex items-center justify-center">
            <ArrowUpRight className="w-4 h-4 text-white" />
          </span>
          <span className="text-[13px]">Vraag je gratis groeiscan aan</span>
        </motion.button>
      )}
    </AnimatePresence>
  )
}

export default StickyCTA
