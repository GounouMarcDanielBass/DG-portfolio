import { cn } from '../../lib/utils'

interface AnimatedCardProps {
  className?: string
  children: React.ReactNode
  onClick?: () => void
}

export function AnimatedCard({ className, children, onClick }: AnimatedCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'group relative overflow-hidden rounded-xl border border-border bg-card transition-all duration-500 hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/5 cursor-pointer',
        className
      )}
    >
      <span className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-primary/5 blur-3xl transition-all duration-500 group-hover:scale-150 pointer-events-none" />
      {children}
    </div>
  )
}