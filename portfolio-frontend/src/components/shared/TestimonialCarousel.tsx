import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'

const testimonials = [
  {
    quote: "Marc Daniel developed an incredibly responsive MVP for our e-commerce platform using Flutter and Node.js. His understanding of full-stack architecture and rapid problem-solving skills saved us weeks of development time. Highly recommended.",
    name: "Arnaud D.",
    designation: "Tech Lead, StartupInc",
  },
  {
    quote: "The AERIS air quality monitoring system he built is phenomenal. Bridging IoT hardware (ESP32) with a smooth web dashboard requires serious skill. Marc's dedication to environmental tech and clean software architecture is inspiring.",
    name: "Michelle N.",
    designation: "Project Manager",
  },
  {
    quote: "Marc is an exceptionally fast learner. I assigned him to implement a complex Python data pipeline for our machine learning dataset, and he delivered clean, fully documented, and robust code in record time.",
    name: "Cedric B.",
    designation: "Data Scientist",
  },
]

export function TestimonialCarousel() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1)
      setCurrent(prev => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const handlePrev = () => {
    setDirection(-1)
    setCurrent(prev => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const handleNext = () => {
    setDirection(1)
    setCurrent(prev => (prev + 1) % testimonials.length)
  }

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 200 : -200, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -200 : 200, opacity: 0 }),
  }

  return (
    <div className="relative max-w-2xl mx-auto">
      <div className="min-h-[200px] flex items-center">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="text-center"
          >
            <p className="text-muted-foreground leading-relaxed mb-6 italic">
              &ldquo;{testimonials[current].quote}&rdquo;
            </p>
            <p className="font-semibold text-foreground">{testimonials[current].name}</p>
            <p className="text-sm text-muted-foreground">{testimonials[current].designation}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex justify-center gap-4 mt-6">
        <button onClick={handlePrev} className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary transition-all cursor-pointer">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-2">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => { setDirection(idx > current ? 1 : -1); setCurrent(idx) }}
              className={`w-2 h-2 rounded-full transition-all cursor-pointer ${idx === current ? 'bg-primary w-6' : 'bg-muted-foreground/30'}`}
            />
          ))}
        </div>
        <button onClick={handleNext} className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary transition-all cursor-pointer">
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}