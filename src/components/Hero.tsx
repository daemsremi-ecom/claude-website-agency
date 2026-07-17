import { useRef } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import Navbar from './Navbar'
import HeroBadge from './HeroBadge'
import BottomLeftCard from './BottomLeftCard'
import BottomRightCorner from './BottomRightCorner'

function Hero() {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end end'],
  })

  const textOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0])
  const textY = useTransform(scrollYProgress, [0, 0.3], [0, -48])
  const textWrapRef = useRef<HTMLDivElement>(null)
  useMotionValueEvent(textOpacity, 'change', (v) => {
    if (textWrapRef.current) textWrapRef.current.style.opacity = v.toFixed(3)
  })
  const panelTop = useTransform(scrollYProgress, [0, 1], ['57%', '0%'])
  const panelSide = useTransform(scrollYProgress, [0, 1], ['10%', '0%'])
  const panelBottom = useTransform(scrollYProgress, [0, 1], ['4%', '0%'])
  const panelRadius = useTransform(scrollYProgress, [0, 1], ['2.5rem', '0rem'])

  return (
    <div ref={wrapperRef} className="relative h-[200vh] bg-[#F2E9E6]">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center p-3 md:p-5">
        <section className="relative w-full max-w-[1536px] h-full rounded-[1.5rem] md:rounded-[3rem] overflow-hidden shadow-none bg-white/55">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            style={{
              top: panelTop,
              left: panelSide,
              right: panelSide,
              bottom: panelBottom,
              borderRadius: panelRadius,
            }}
            className="absolute z-0 overflow-hidden"
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
              src="/0707.mp4"
            />
            <BottomLeftCard />
          </motion.div>

          <div className="relative z-10 w-full flex flex-col items-center">
            <Navbar />

            <div ref={textWrapRef} className="w-full flex flex-col items-center">
            <motion.div
              style={{ y: textY }}
              className="w-full flex flex-col items-center pt-4 md:pt-6 px-6 text-center max-w-4xl"
            >
              <HeroBadge />

              <motion.h1
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-[34px] sm:text-5xl md:text-[48px] lg:text-[56px] font-normal text-[#4A5160] mb-2 tracking-tight leading-[1.05]"
              >
                AI-werknemers voor jouw webshop
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-[13px] sm:text-base md:text-lg text-[#5E6470] opacity-80 leading-relaxed max-w-xl font-normal"
              >
                Ik bouw en run een team van zes digitale werknemers dat je e-mails schrijft, je advertenties maakt en je klanten beantwoordt — elke dag opnieuw. Jij hoeft niets van AI te kennen. Je merkt alleen dat het werk gedaan is.
              </motion.p>
            </motion.div>
            </div>
          </div>

          <BottomRightCorner />
        </section>
      </div>
    </div>
  )
}

export default Hero
