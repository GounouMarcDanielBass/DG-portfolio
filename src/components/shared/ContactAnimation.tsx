import { motion } from 'framer-motion'

function FloatingShape({
  variant,
  delay,
  position,
}: {
  variant: 'sphere' | 'torus' | 'icosahedron' | 'octahedron' | 'ring'
  delay: number
  position: { x: string; y: string }
}) {
  const baseStyle: React.CSSProperties = {
    position: 'absolute',
    left: position.x,
    top: position.y,
  }

  switch (variant) {
    case 'sphere':
      return (
        <motion.div
          className="absolute"
          style={{ ...baseStyle, width: '40px', height: '40px' }}
          animate={{ y: [0, -12, 0], scale: [1, 1.05, 1], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay }}
        >
          <div
            className="rounded-full"
            style={{
              width: '100%',
              height: '100%',
              backgroundColor: 'var(--primary)',
              opacity: 0.2,
              filter: 'blur(8px)',
              boxShadow: '0 0 20px var(--primary)',
            }}
          />
        </motion.div>
      )
    case 'torus':
      return (
        <motion.div
          className="absolute"
          style={{ ...baseStyle, width: '60px', height: '24px' }}
          animate={{ y: [0, -8, 0], scale: [1, 1.1, 1], rotateX: [0, 180, 360], rotateY: [0, -90, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: delay + 0.3 }}
        >
          <div
            className="rounded-full"
            style={{
              width: '100%',
              height: '100%',
              border: '4px solid var(--primary)',
              opacity: 0.3,
              boxShadow: '0 0 16px var(--primary)',
            }}
          />
        </motion.div>
      )
    case 'icosahedron':
      return (
        <motion.div
          className="absolute"
          style={{ ...baseStyle, width: '50px', height: '50px' }}
          animate={{ y: [0, -10, 0], scale: [1, 1.08, 1], rotate: [0, 180, 360] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: delay + 0.2 }}
        >
          <div
            className="rounded-lg"
            style={{
              width: '100%',
              height: '100%',
              backgroundColor: 'var(--primary)',
              opacity: 0.12,
              clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
              filter: 'blur(6px)',
            }}
          />
        </motion.div>
      )
    case 'octahedron':
      return (
        <motion.div
          className="absolute"
          style={{ ...baseStyle, width: '36px', height: '36px' }}
          animate={{ y: [0, -14, 0], scale: [1, 1.12, 1], rotate: [45, 135, 45] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: delay + 0.5 }}
        >
          <div
            className=""
            style={{
              width: '100%',
              height: '100%',
              border: '3px solid var(--primary)',
              opacity: 0.25,
              boxShadow: '0 0 12px var(--primary)',
            }}
          />
        </motion.div>
      )
    default: // ring
      return (
        <motion.div
          className="absolute"
          style={{ ...baseStyle, width: '70px', height: '70px' }}
          animate={{ y: [0, -6, 0], scale: [1, 1.06, 1], rotate: [0, 360] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: delay + 0.1 }}
        >
          <div
            className="rounded-full"
            style={{
              width: '100%',
              height: '100%',
              border: '2px solid var(--ring)',
              opacity: 0.15,
              boxShadow: '0 0 15px var(--ring)',
            }}
          />
        </motion.div>
      )
  }
}

export function ContactAnimation() {
  return (
    <div className="h-[200px] rounded-xl border border-border bg-card overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5" />

      <FloatingShape variant="sphere" delay={0} position={{ x: '15%', y: '20%' }} />
      <FloatingShape variant="torus" delay={0.5} position={{ x: '60%', y: '15%' }} />
      <FloatingShape variant="icosahedron" delay={1} position={{ x: '75%', y: '55%' }} />
      <FloatingShape variant="octahedron" delay={0.3} position={{ x: '25%', y: '65%' }} />
      <FloatingShape variant="ring" delay={0.8} position={{ x: '45%', y: '40%' }} />
      <FloatingShape variant="sphere" delay={1.2} position={{ x: '85%', y: '35%' }} />
      <FloatingShape variant="torus" delay={0.6} position={{ x: '10%', y: '75%' }} />

      {/* Center glow */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        animate={{ opacity: [0.08, 0.25, 0.08] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div
          className="rounded-full"
          style={{
            width: '140px',
            height: '140px',
            backgroundColor: 'var(--primary)',
            filter: 'blur(30px)',
          }}
        />
      </motion.div>
    </div>
  )
}
