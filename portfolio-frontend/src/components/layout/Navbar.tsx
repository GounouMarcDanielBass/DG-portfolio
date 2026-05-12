import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ThemeToggle } from '@/components/shared/ThemeToggle'
import { useAuth } from '@/contexts/AuthContext'
import { Menu, X, House, Briefcase, FileText, Mail } from 'lucide-react'

const navLinks = [
  { href: '/', label: 'Home', icon: House },
  { href: '/projects', label: 'Projects', icon: Briefcase },
  { href: '/blog', label: 'Blog', icon: FileText },
  { href: '#contact', label: 'Contact', icon: Mail },
]

function AnimatedNavLink({ href, icon: Icon, children }: { href: string; icon: React.ComponentType<{ className?: string }>; children: React.ReactNode }) {
  const isHash = href.startsWith('#')
  const content = (
    <div className="flex flex-col transition-transform duration-400 ease-out transform group-hover:-translate-y-1/2">
      <span className="inline-flex items-center gap-2 text-muted-foreground"><Icon className="w-3.5 h-3.5" />{children}</span>
      <span className="inline-flex items-center gap-2 text-foreground"><Icon className="w-3.5 h-3.5" />{children}</span>
    </div>
  )

  if (isHash) {
    return (
      <a href={href} className="group relative inline-block overflow-hidden h-5 flex items-center text-sm">
        {content}
      </a>
    )
  }

  return (
    <Link to={href} className="group relative inline-block overflow-hidden h-5 flex items-center text-sm">
      {content}
    </Link>
  )
}

function DotsLogo() {
  return (
    <div className="relative w-5 h-5 flex items-center justify-center">
      <span className="absolute w-1.5 h-1.5 rounded-full bg-muted-foreground top-0 left-1/2 -translate-x-1/2 opacity-80" />
      <span className="absolute w-1.5 h-1.5 rounded-full bg-muted-foreground left-0 top-1/2 -translate-y-1/2 opacity-80" />
      <span className="absolute w-1.5 h-1.5 rounded-full bg-muted-foreground right-0 top-1/2 -translate-y-1/2 opacity-80" />
      <span className="absolute w-1.5 h-1.5 rounded-full bg-muted-foreground bottom-0 left-1/2 -translate-x-1/2 opacity-80" />
    </div>
  )
}

export function Navbar({ onOpenAuth }: { onOpenAuth: () => void }) {
  const [isOpen, setIsOpen] = useState(false)
  const [headerShape, setHeaderShape] = useState('rounded-full')
  const { user, isAdmin, logout } = useAuth()
  const navigate = useNavigate()
  const shapeTimeout = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (shapeTimeout.current) clearTimeout(shapeTimeout.current)
    if (isOpen) {
      setHeaderShape('rounded-xl')
    } else {
      shapeTimeout.current = setTimeout(() => setHeaderShape('rounded-full'), 300)
    }
    return () => { if (shapeTimeout.current) clearTimeout(shapeTimeout.current) }
  }, [isOpen])

  const initials = user?.email
    ? user.email.split('@')[0].slice(0, 2).toUpperCase()
    : ''

  return (
    <header className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center pl-6 pr-6 py-3 backdrop-blur-sm ${headerShape} border border-border bg-background/50 w-[calc(100%-2rem)] sm:w-auto transition-[border-radius] duration-0 ease-in-out`}>
      <div className="flex items-center justify-between w-full gap-x-6 sm:gap-x-8">
        <Link to="/" className="flex items-center">
          <DotsLogo />
        </Link>

        <nav className="hidden sm:flex items-center space-x-4 sm:space-x-6 text-sm">
          {navLinks.map(link => (
            <AnimatedNavLink key={link.href} href={link.href} icon={link.icon}>
              {link.label}
            </AnimatedNavLink>
          ))}
          {isAdmin && (
            <AnimatedNavLink href="/admin" icon={Briefcase}>Admin</AnimatedNavLink>
          )}
        </nav>

        <div className="hidden sm:flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          {user ? (
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigate(isAdmin ? '/admin' : '/settings')}
                className="w-8 h-8 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center hover:opacity-90 transition-opacity cursor-pointer"
              >
                {initials}
              </button>
              <button onClick={logout}
                className="px-3 py-1.5 text-xs border border-border bg-background/60 text-muted-foreground rounded-full hover:border-red-400/50 hover:text-red-400 transition-colors duration-200 cursor-pointer">
                Logout
              </button>
            </div>
          ) : (
            <>
              <button onClick={onOpenAuth}
                className="px-4 py-2 text-xs sm:text-sm border border-border bg-background/60 text-muted-foreground rounded-full hover:border-primary/50 hover:text-foreground transition-colors duration-200 cursor-pointer">
                LogIn
              </button>
              <div className="relative group">
                <div className="absolute inset-0 -m-2 rounded-full hidden sm:block bg-primary opacity-20 blur-lg pointer-events-none transition-all duration-300 group-hover:opacity-30 group-hover:blur-xl group-hover:-m-3" />
                <button onClick={onOpenAuth}
                  className="relative z-10 px-4 py-2 text-xs sm:text-sm font-semibold text-primary-foreground bg-primary rounded-full hover:opacity-90 transition-all duration-200 cursor-pointer">
                  Signup
                </button>
              </div>
            </>
          )}
        </div>

        <button className="sm:hidden flex items-center justify-center w-8 h-8 text-muted-foreground focus:outline-none cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <div className={`sm:hidden flex flex-col items-center w-full transition-all ease-in-out duration-300 overflow-hidden ${isOpen ? 'max-h-[1000px] opacity-100 pt-4' : 'max-h-0 opacity-0 pt-0 pointer-events-none'}`}>
        <nav className="flex flex-col items-center space-y-4 text-base w-full">
          {navLinks.map(link => (
            link.href.startsWith('#') ? (
              <a key={link.href} href={link.href} onClick={() => setIsOpen(false)}
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors w-full text-center justify-center">
                <link.icon className="w-4 h-4" />{link.label}
              </a>
            ) : (
              <Link key={link.href} to={link.href} onClick={() => setIsOpen(false)}
                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors w-full text-center justify-center">
                <link.icon className="w-4 h-4" />{link.label}
              </Link>
            )
          ))}
          {isAdmin && (
            <Link to="/admin" onClick={() => setIsOpen(false)}
              className="text-muted-foreground hover:text-foreground transition-colors w-full text-center">
              Admin
            </Link>
          )}
        </nav>
        <div className="flex flex-col items-center space-y-4 mt-4 w-full">
          <ThemeToggle />
          {user ? (
            <>
              <button onClick={() => { setIsOpen(false); navigate(isAdmin ? '/admin' : '/settings') }}
                className="px-4 py-2 text-sm bg-primary text-primary-foreground rounded-full hover:opacity-90 cursor-pointer">
                {initials}
              </button>
              <button onClick={() => { logout(); setIsOpen(false) }}
                className="px-4 py-2 text-sm border border-border text-muted-foreground rounded-full hover:border-red-400/50 hover:text-red-400 cursor-pointer">
                Logout
              </button>
            </>
          ) : (
            <>
              <button onClick={() => { onOpenAuth(); setIsOpen(false) }}
                className="px-4 py-2 text-xs sm:text-sm border border-border bg-background/60 text-muted-foreground rounded-full hover:border-primary/50 hover:text-foreground transition-colors duration-200 cursor-pointer w-auto">
                LogIn
              </button>
              <button onClick={() => { onOpenAuth(); setIsOpen(false) }}
                className="px-4 py-2 text-xs sm:text-sm font-semibold text-primary-foreground bg-primary rounded-full hover:opacity-90 transition-all duration-200 cursor-pointer w-auto">
                Signup
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}