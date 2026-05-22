import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSpecializations } from '../../hooks/useSpecializations'
import { motion } from 'framer-motion'
import {
  Code, Cpu, Database, Cloud, Globe, Shield, Smartphone, Palette,
  Laptop, Brain, Music, ChevronLeft, ChevronRight, Monitor, Microchip,
} from 'lucide-react'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  'code': Code, 'cpu': Cpu, 'database': Database, 'cloud': Cloud,
  'globe': Globe, 'shield': Shield, 'smartphone': Smartphone, 'palette': Palette,
  'laptop': Laptop, 'laptop-code': Laptop,
  'mobile': Smartphone, 'mobile-alt': Smartphone,
  'brain': Brain, 'fa-brain': Brain,
  'microchip': Microchip, 'fa-microchip': Microchip,
  'guitar': Music, 'fa-guitar': Music,
  'laptop-code': Laptop, 'fas fa-laptop-code': Laptop, 'fas fa-mobile-alt': Smartphone,
  'fas fa-brain': Brain, 'fas fa-microchip': Microchip, 'fas fa-guitar': Music,
}

const themeGradients = [
  ['--color-primary', '--color-ring'],
  ['--color-primary', '--color-accent-foreground'],
  ['--color-ring', '--color-accent-foreground'],
  ['--color-accent-foreground', '--color-primary'],
  ['--color-primary', '--color-muted-foreground'],
]

function getIcon(iconName?: string) {
  if (!iconName) return <Code className="w-6 h-6" />
  const Icon = iconMap[iconName.toLowerCase()] || Code
  return <Icon className="w-6 h-6" />
}

export function Specializations() {
  const { specs, loading, error } = useSpecializations(true)
  const navigate = useNavigate()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [exitX, setExitX] = useState(0)

  const handleNext = useCallback(() => {
    setExitX(-300)
    setTimeout(() => {
      setCurrentIndex(prev => (prev + 1) % specs.length)
      setExitX(0)
    }, 200)
  }, [specs.length])

  const handlePrev = useCallback(() => {
    setExitX(300)
    setTimeout(() => {
      setCurrentIndex(prev => (prev - 1 + specs.length) % specs.length)
      setExitX(0)
    }, 200)
  }, [specs.length])

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: { offset: { x: number } }) => {
    if (Math.abs(info.offset.x) > 80) {
      if (info.offset.x > 0) handlePrev()
      else handleNext()
    }
  }

  return (
    <section id="services" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="font-mono text-sm text-muted-foreground/50 tracking-wider mb-3 transition-all duration-300 hover:text-primary hover:drop-shadow-[0_0_6px_var(--primary)] cursor-default">
            {'//'} my_services
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
              Core Specializations
            </span>
          </h2>
        </div>

        {loading && <div className="flex justify-center"><span className="loader" /></div>}
        {error && <p className="text-center text-destructive py-20">Could not load. Ensure API is running.</p>}

        {!loading && !error && specs.length > 0 && (
          <>
            {/* Desktop: grid layout - all cards visible */}
            <div className="hidden lg:grid lg:grid-cols-2 lg:gap-6 lg:mx-auto lg:max-w-5xl">
              {specs.map((spec, index) => {
                const g = themeGradients[index % themeGradients.length]
                return (
                  <div
                    key={spec.id}
                    className="cursor-pointer group"
                    onClick={() => navigate(`/projects?category=${spec.slug}`)}
                  >
                    <div className="relative w-full h-[280px] rounded-2xl overflow-hidden">
                      <span
                        className="absolute top-0 left-[40px] w-1/2 h-full rounded-lg transform skew-x-[15deg] transition-all duration-500 group-hover:skew-x-0 group-hover:left-[10px] group-hover:w-[calc(100%-40px)]"
                        style={{ background: `linear-gradient(315deg, var(${g[0]}), var(${g[1]}))` }}
                      />
                      <span
                        className="absolute top-0 left-[40px] w-1/2 h-full rounded-lg transform skew-x-[15deg] blur-[30px] transition-all duration-500 group-hover:skew-x-0 group-hover:left-[10px] group-hover:w-[calc(100%-40px)]"
                        style={{ background: `linear-gradient(315deg, var(${g[0]}), var(${g[1]}))` }}
                      />

                      <div className="relative z-20 p-[20px_30px] bg-card/60 backdrop-blur-[10px] shadow-lg rounded-lg text-card-foreground h-full flex flex-col justify-center">
                        <div className="mb-3 text-primary">{getIcon(spec.icon)}</div>
                        <h3 className="text-xl font-bold mb-2">{spec.title}</h3>
                        <p className="text-sm leading-relaxed text-muted-foreground">{spec.description}</p>
                        {spec.project_count !== undefined && spec.project_count > 0 && (
                          <span className="inline-block mt-3 text-xs font-bold text-primary bg-primary/20 px-3 py-1.5 rounded-full w-fit">
                            {spec.project_count} {spec.project_count === 1 ? 'Project' : 'Projects'}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Mobile/Tablet: stacked carousel layout */}
            <div className="flex flex-col items-center lg:hidden">
              <div className="relative w-full max-w-sm h-[360px] flex items-center justify-center">
                {specs.map((spec, index) => {
                  const isCurrent = index === currentIndex
                  const isPrev = index === (currentIndex + 1) % specs.length
                  const isNext = index === (currentIndex + 2) % specs.length

                  if (!isCurrent && !isPrev && !isNext) return null

                  const g = themeGradients[index % themeGradients.length]

                  return (
                    <motion.div
                      key={spec.id}
                      className="absolute w-full cursor-grab active:cursor-grabbing"
                      style={{ zIndex: isCurrent ? 3 : isPrev ? 2 : 1 }}
                      drag={isCurrent ? 'x' : false}
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.5}
                      onDragEnd={isCurrent ? handleDragEnd : undefined}
                      initial={{
                        scale: 0.9,
                        opacity: 0,
                        y: isCurrent ? 0 : isPrev ? 8 : 16,
                        rotate: isCurrent ? 0 : isPrev ? -2 : -4,
                      }}
                      animate={{
                        scale: isCurrent ? 1 : 0.9,
                        opacity: isCurrent ? 1 : isPrev ? 0.5 : 0.2,
                        x: isCurrent ? exitX : 0,
                        y: isCurrent ? 0 : isPrev ? 8 : 16,
                        rotate: isCurrent ? exitX / 20 : isPrev ? -2 : -4,
                      }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      onClick={() => { if (isCurrent) navigate(`/projects?category=${spec.slug}`) }}
                    >
                      <div className="group relative w-full h-[320px] rounded-2xl overflow-hidden">
                        <span
                          className="absolute top-0 left-[40px] w-1/2 h-full rounded-lg transform skew-x-[15deg] transition-all duration-500 group-hover:skew-x-0 group-hover:left-[10px] group-hover:w-[calc(100%-40px)]"
                          style={{ background: `linear-gradient(315deg, var(${g[0]}), var(${g[1]}))` }}
                        />
                        <span
                          className="absolute top-0 left-[40px] w-1/2 h-full rounded-lg transform skew-x-[15deg] blur-[30px] transition-all duration-500 group-hover:skew-x-0 group-hover:left-[10px] group-hover:w-[calc(100%-40px)]"
                          style={{ background: `linear-gradient(315deg, var(${g[0]}), var(${g[1]}))` }}
                        />

                        <div className="relative z-20 p-[20px_30px] bg-card/60 backdrop-blur-[10px] shadow-lg rounded-lg text-card-foreground h-full flex flex-col justify-center">
                          <div className="mb-3 text-primary">{getIcon(spec.icon)}</div>
                          <h3 className="text-xl font-bold mb-2">{spec.title}</h3>
                          <p className="text-sm leading-relaxed text-muted-foreground">{spec.description}</p>
                          {spec.project_count !== undefined && spec.project_count > 0 && (
                            <span className="inline-block mt-3 text-xs font-bold text-primary bg-primary/20 px-3 py-1.5 rounded-full w-fit">
                              {spec.project_count} {spec.project_count === 1 ? 'Project' : 'Projects'}
                            </span>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>

              <div className="flex items-center gap-4 mt-6">
                <button onClick={handlePrev} className="w-10 h-10 rounded-full bg-secondary text-muted-foreground hover:text-foreground flex items-center justify-center transition-colors cursor-pointer">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="flex items-center gap-2">
                  {specs.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        const diff = index - currentIndex
                        if (diff > 0) setExitX(-300)
                        else setExitX(300)
                        setTimeout(() => {
                          setCurrentIndex(index)
                          setExitX(0)
                        }, 200)
                      }}
                      className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                        index === currentIndex ? 'bg-primary w-5' : 'bg-muted-foreground/30 hover:bg-muted-foreground/60'
                      }`}
                    />
                  ))}
                </div>
                <button onClick={handleNext} className="w-10 h-10 rounded-full bg-secondary text-muted-foreground hover:text-foreground flex items-center justify-center transition-colors cursor-pointer">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  )
}