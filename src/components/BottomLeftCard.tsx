import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

function BottomLeftCard() {
  return (
    <motion.div
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.7 }}
      className="absolute bottom-24 left-3 md:bottom-5 md:left-5 p-3 md:p-4 lg:p-5 rounded-[1.2rem] md:rounded-[1.5rem] lg:rounded-[2.2rem] bg-white/30 backdrop-blur-xl border border-white/40 flex flex-col gap-2 lg:gap-3 min-w-[140px] md:min-w-[150px] lg:min-w-[180px] w-fit"
    >
      <div className="flex flex-col">
        <span className="text-2xl md:text-3xl font-normal text-[rgba(30,50,90,0.9)] tracking-tight">6</span>
        <span className="text-[10px] md:text-[12px] font-normal text-[rgba(30,50,90,0.6)] uppercase tracking-wider">AI-werknemers, altijd aan het werk</span>
      </div>

      <button
        onClick={() => document.getElementById('team')?.scrollIntoView({ behavior: 'smooth' })}
        className="flex items-center bg-white rounded-full pl-1.5 pr-5 py-1.5 gap-2 self-start"
      >
        <div className="bg-[rgba(30,50,90,0.1)] p-1 rounded-full flex items-center justify-center">
          <ArrowUpRight className="w-4 h-4 text-[rgba(30,50,90,0.9)]" />
        </div>
        <span className="text-[14px] font-normal text-[rgba(30,50,90,0.9)]">Ontdek het team</span>
      </button>
    </motion.div>
  )
}

export default BottomLeftCard
