import { useMotionValue, useMotionTemplate, motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { cn } from '../../lib/utils'

function generateRandomString(length: number) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let result = ''
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

interface EvervaultCardProps {
  text?: string
  className?: string
  children?: React.ReactNode
  icon?: string
  description?: string
  badge?: string | number
}

export function EvervaultCard({ text, className, children, icon, description, badge }: EvervaultCardProps) {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const [randomString, setRandomString] = useState('')

  useEffect(() => {
    setRandomString(generateRandomString(1500))
  }, [])

  function onMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect()
    mouseX.set(clientX - left)
    mouseY.set(clientY - top)
    setRandomString(generateRandomString(500))
  }

  const maskImage = useMotionTemplate`radial-gradient(200px at ${mouseX}px ${mouseY}px, white, transparent)`
  const style = { maskImage, WebkitMaskImage: maskImage }

  return (
    <div
      onMouseMove={onMouseMove}
      className={cn('group relative flex items-center justify-center w-full h-full', className)}
    >
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,white,transparent)] pointer-events-none" />
      <div className="relative z-10 flex flex-col items-center justify-center p-6 text-center">
        {icon && <i className={`${icon} text-3xl text-primary mb-3`} />}
        {text && <h3 className="text-lg font-semibold text-foreground mb-2">{text}</h3>}
        {description && <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>}
        {badge !== undefined && (
          <span className="mt-3 text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary">
            {badge} projects
          </span>
        )}
        {children}
      </div>
      <motion.div
        className="pointer-events-none absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={style}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-primary/5" />
      </motion.div>
    </div>
  )
}