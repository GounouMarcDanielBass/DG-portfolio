import { SplineScene } from '@/components/shared/SplineScene'
import { Spotlight } from '@/components/shared/Spotlight'
import { Link } from 'react-router-dom'

export function Hero() {
  return (
    <section id="home" className="relative min-h-[calc(100vh-4rem)] flex items-center overflow-hidden">
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="white" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 relative z-10 pt-12 lg:pt-0">
            <p className="text-muted-foreground text-lg mb-2">
              Hey <span className="inline-block">&#x1F44B;</span>, I&apos;m
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
              <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
                GOUNOU MARC DANIEL
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-2">
              AI &amp; Software Engineer
            </p>
            <p className="text-sm text-muted-foreground/70 mb-6">
              Fullstack &amp; Mobile Developer
            </p>
            <p className="text-muted-foreground max-w-lg mb-8 leading-relaxed">
              Motivated Software Engineering graduate with strong experience in AI and mobile development.
              I use AI technologies to solve real-world problems and build exceptional digital products.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <Link
                to="/projects"
                className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
              >
                View Projects
              </Link>
              <button
                onClick={() => alert('CV download placeholder')}
                className="px-6 py-3 rounded-full border border-border text-foreground hover:bg-secondary transition-colors cursor-pointer"
              >
                Download CV
              </button>
            </div>

            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#services" className="hover:text-primary transition-colors">Services &rarr;</a>
              <a href="#portfolio" className="hover:text-primary transition-colors">Projects &rarr;</a>
              <a href="#about" className="hover:text-primary transition-colors">About &rarr;</a>
            </div>
          </div>

          <div className="flex-1 relative w-full h-[400px] lg:h-[500px]">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-blue-500/5 rounded-3xl" />
            <SplineScene
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="w-full h-full"
            />
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground">
        <span className="text-xs">Scroll</span>
        <div className="w-5 h-8 rounded-full border border-border flex items-start justify-center p-1">
          <div className="w-1 h-2 rounded-full bg-muted-foreground/50 animate-bounce" />
        </div>
      </div>
    </section>
  )
}