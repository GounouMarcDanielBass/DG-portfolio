import { HeroGlowEffect } from '../../components/shared/HeroGlowEffect'
import { SplineScene } from '../../components/shared/SplineScene'
import { Spotlight } from '../../components/shared/Spotlight'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-background">
      <HeroGlowEffect />

      {/* Spline 3D as full background */}
      <div className="absolute inset-0 z-0">
        <SplineScene
          scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
          className="w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background/80" />
      </div>

      {/* Centered text overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-5 md:px-10 gap-3">
        {/* Hello World label — hover reactive */}
        <motion.p
          className="text-sm font-mono text-muted-foreground/60 tracking-widest cursor-default select-none"
          whileHover={{ scale: 1.05, color: 'var(--primary)', textShadow: '0 0 20px var(--primary)' }}
          transition={{ type: 'spring', stiffness: 400, damping: 10 }}
        >
          {'>'} Hello, World
        </motion.p>

        {/* Name — giant Clash Display */}
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tight leading-[1.1]">
          <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
            GOUNOU MARC
          </span>
          <br />
          <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
            DANIEL
          </span>
        </h1>

        {/* Subtitle with animated X */}
        <div className="flex items-center gap-3 text-lg md:text-xl text-muted-foreground">
          <span>AI</span>
          <motion.span
            className="text-primary font-bold inline-block"
            whileHover={{ rotate: 180, scale: 1.3 }}
            transition={{ type: 'spring', stiffness: 200, damping: 10 }}
          >
            x
          </motion.span>
          <span>Software Engineer</span>
        </div>

        {/* Punch line — fades in */}
        <motion.p
          className="text-muted-foreground/70 max-w-md mt-2"
          initial={{ opacity: 0, filter: 'blur(4px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          I build software that computes, creates, and breathes.
        </motion.p>

        {/* CTA buttons */}
        <div className="flex flex-wrap gap-4 mt-6">
          <Link
            to="/projects"
            className="group relative px-8 py-3.5 rounded-full bg-primary text-primary-foreground font-medium overflow-hidden transition-all duration-300 hover:scale-105"
          >
            <span className="relative z-10">View Projects</span>
            <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </Link>
          <a
            href="/CV.pdf"
            download
            className="group relative px-8 py-3.5 rounded-full border border-border text-foreground font-medium overflow-hidden transition-all duration-300 hover:scale-105 hover:bg-secondary cursor-pointer"
          >
            <span className="relative z-10">Download CV</span>
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground z-10">
        <span className="text-xs">Scroll</span>
        <div className="w-5 h-8 rounded-full border border-border flex items-start justify-center p-1">
          <div className="w-1 h-2 rounded-full bg-muted-foreground/50 animate-bounce" />
        </div>
      </div>
    </section>
  )
}