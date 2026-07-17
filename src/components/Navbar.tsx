import { useState } from 'react'
import { ArrowUpRight, ChevronRight, Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import { scrollToBook } from './ui'

const menuItems = [
  { label: 'Het team', hasDropdown: false, href: '#team' },
  { label: 'Zo werkt het', hasDropdown: true, href: '#how-it-works' },
  { label: 'Resultaten', hasDropdown: false, href: '#results' },
  { label: 'Prijzen', hasDropdown: true, href: '#pricing' },
]

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="flex items-center justify-between py-6 px-6 md:px-10 w-full relative z-30">
      <div className="flex-1 hidden md:block" />

      <ul className="hidden md:flex items-center gap-8 text-[rgb(45,45,45)] font-normal text-sm">
        {menuItems.map((item) => (
          <li key={item.label}>
            <a href={item.href} className="cursor-pointer flex items-center gap-1">
              {item.label}
              {item.hasDropdown && <ChevronRight className="w-4 h-4" />}
            </a>
          </li>
        ))}
      </ul>

      <div className="md:hidden">
        <span className="font-regular tracking-tighter text-xl text-[rgba(30,50,90,0.9)]">RIVR</span>
      </div>

      <div className="flex-1 flex justify-end items-center gap-2">
        <button
          onClick={scrollToBook}
          className="flex items-center bg-[rgba(30,50,90,0.8)] text-white rounded-full pl-2 pr-4 md:pr-6 py-1.5 md:py-2 gap-2 md:gap-3"
        >
          <div className="bg-white/20 p-1 md:p-1.5 rounded-full flex items-center justify-center">
            <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5 text-white" />
          </div>
          <span className="text-xs md:text-sm font-normal">Gratis groeiscan</span>
        </button>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
          className="md:hidden w-9 h-9 rounded-full bg-white/60 backdrop-blur-md flex items-center justify-center"
        >
          {open ? (
            <X className="w-4 h-4 text-[rgba(30,50,90,0.9)]" />
          ) : (
            <Menu className="w-4 h-4 text-[rgba(30,50,90,0.9)]" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="md:hidden absolute top-full left-4 right-4 bg-white/90 backdrop-blur-xl rounded-2xl shadow-[0_16px_40px_rgba(0,0,0,0.12)] p-2 flex flex-col"
          >
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between px-4 py-3.5 rounded-xl text-[14px] text-[rgba(30,50,90,0.9)]"
              >
                {item.label}
                <ChevronRight className="w-4 h-4 opacity-50" />
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navbar
