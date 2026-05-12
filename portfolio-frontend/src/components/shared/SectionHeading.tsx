import { motion } from 'framer-motion'

interface SectionHeadingProps {
  subtitle: string
  title: string
}

export function SectionHeading({ subtitle, title }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="text-center mb-12"
    >
      <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">{subtitle}</p>
      <h2 className="text-3xl md:text-4xl font-bold font-serif tracking-tight">
        <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
          {title}
        </span>
      </h2>
    </motion.div>
  )
}