import { motion } from 'framer-motion'

export function HeroGlowEffect() {
  return (
    <div className="absolute top-0 isolate z-0 flex w-screen flex-1 items-start justify-center">
      <div className="absolute top-0 z-50 h-48 w-screen bg-transparent opacity-10 backdrop-blur-md" />

      <div className="absolute inset-auto z-50 h-36 w-[28rem] -translate-y-[-30%] rounded-full bg-primary/60 opacity-80 blur-3xl" />

      <motion.div
        initial={{ width: '8rem' }}
        whileInView={{ width: '16rem' }}
        transition={{ ease: 'easeInOut', delay: 0.3, duration: 0.8 }}
        viewport={{ once: true }}
        className="absolute top-0 z-30 h-36 -translate-y-[20%] rounded-full bg-primary/60 blur-2xl"
      />

      <motion.div
        initial={{ width: '15rem' }}
        whileInView={{ width: '30rem' }}
        transition={{ ease: 'easeInOut', delay: 0.3, duration: 0.8 }}
        viewport={{ once: true }}
        className="absolute inset-auto z-50 h-0.5 -translate-y-[-10%] bg-primary/60"
      />

      <motion.div
        initial={{ opacity: 0.5, width: '15rem' }}
        whileInView={{ opacity: 1, width: '30rem' }}
        transition={{ delay: 0.3, duration: 0.8, ease: 'easeInOut' }}
        viewport={{ once: true }}
        style={{ backgroundImage: `conic-gradient(from 70deg at center top, var(--color-primary), transparent, transparent)` }}
        className="absolute inset-auto right-1/2 h-56 overflow-visible w-[30rem] [--conic-position:from_70deg_at_center_top]"
      >
        <div className="absolute w-[100%] left-0 bg-background h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
        <div className="absolute w-40 h-[100%] left-0 bg-background bottom-0 z-20 [mask-image:linear-gradient(to_right,white,transparent)]" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0.5, width: '15rem' }}
        whileInView={{ opacity: 1, width: '30rem' }}
        transition={{ delay: 0.3, duration: 0.8, ease: 'easeInOut' }}
        viewport={{ once: true }}
        style={{ backgroundImage: `conic-gradient(from 290deg at center top, transparent, transparent, var(--color-primary))` }}
        className="absolute inset-auto left-1/2 h-56 w-[30rem] [--conic-position:from_290deg_at_center_top]"
      >
        <div className="absolute w-40 h-[100%] right-0 bg-background bottom-0 z-20 [mask-image:linear-gradient(to_left,white,transparent)]" />
        <div className="absolute w-[100%] right-0 bg-background h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
      </motion.div>
    </div>
  )
}
