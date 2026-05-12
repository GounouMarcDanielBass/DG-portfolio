import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Mail } from 'lucide-react'

const linkSections = [
  {
    label: 'Services',
    links: [
      { title: 'Web Development', href: '#services' },
      { title: 'Mobile Apps', href: '#services' },
      { title: 'AI Solutions', href: '#services' },
      { title: 'Cloud & DevOps', href: '#services' },
    ],
  },
  {
    label: 'Explore',
    links: [
      { title: 'Projects', href: '/projects' },
      { title: 'Blog', href: '/blog' },
      { title: 'About Me', href: '#about' },
      { title: 'Contact', href: '#contact' },
    ],
  },
  {
    label: 'Contact',
    links: [
      { title: 'LinkedIn', href: 'https://linkedin.com/in/gounou-marc-daniel' },
      { title: 'GitHub', href: 'https://github.com/GounouMarcDanielBass' },
      { title: 'Email', href: 'mailto:gounounoubissiemarcdaniel@gmail.com' },
    ],
  },
]

type DivProps = React.ComponentPropsWithoutRef<'div'>
type MotionDivProps = React.ComponentPropsWithoutRef<typeof motion.div>

function AnimatedContainer({ className, delay = 0.1, children }: { delay?: number; className?: MotionDivProps['className']; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ filter: 'blur(4px)', translateY: -8, opacity: 0 }}
      whileInView={{ filter: 'blur(0px)', translateY: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.8 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function Footer() {
  const year = useMemo(() => new Date().getFullYear(), [])

  return (
    <footer className="relative w-full max-w-6xl mx-auto flex flex-col items-center justify-center rounded-t-4xl border-t bg-[radial-gradient(35%_128px_at_50%_0%,theme(backgroundColor.white/8%),transparent)] px-6 py-12 lg:py-16">
      <div className="bg-foreground/20 absolute top-0 right-1/2 left-1/2 h-px w-1/3 -translate-x-1/2 -translate-y-1/2 rounded-full blur" />

      <div className="grid w-full gap-8 xl:grid-cols-3 xl:gap-8">
        <AnimatedContainer className="space-y-4">
          <span className="text-2xl font-bold bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
            MD
          </span>
          <p className="text-muted-foreground mt-8 text-sm md:mt-0">
            &copy; {year} Gounou Marc Daniel. All rights reserved.
          </p>
        </AnimatedContainer>

        <div className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-3 xl:col-span-2 xl:mt-0">
          {linkSections.map((section, index) => (
            <AnimatedContainer key={section.label} delay={0.1 + index * 0.1}>
              <div className="mb-10 md:mb-0">
                <h3 className="text-xs">{section.label}</h3>
                <ul className="text-muted-foreground mt-4 space-y-2 text-sm">
                  {section.links.map((link) => (
                    <li key={link.title}>
                      <a
                        href={link.href}
                        target={link.href.startsWith('http') ? '_blank' : undefined}
                        rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="hover:text-foreground inline-flex items-center transition-all duration-300"
                      >
                        {link.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedContainer>
          ))}
        </div>
      </div>
    </footer>
  )
}