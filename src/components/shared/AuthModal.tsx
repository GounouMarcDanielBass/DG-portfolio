import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { X } from 'lucide-react'

interface AuthModalProps {
  open: boolean
  onClose: () => void
}

const AVATARS = [
  'https://randomuser.me/api/portraits/men/32.jpg',
  'https://randomuser.me/api/portraits/women/44.jpg',
  'https://randomuser.me/api/portraits/men/54.jpg',
  'https://randomuser.me/api/portraits/women/68.jpg',
]

export function AuthModal({ open, onClose }: AuthModalProps) {
  const [tab, setTab] = useState<'login' | 'signup'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [adminPassword, setAdminPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login, signup, adminLogin } = useAuth()
  const navigate = useNavigate()
  const isAdminEmail = email === 'gounounoubissiemarcdaniel@gmail.com'

  if (!open) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    if (!email || !password) {
      setError('Please enter both email and password.')
      setLoading(false)
      return
    }

    if (tab === 'login') {
      let result
      if (isAdminEmail) {
        result = await adminLogin(email, password, adminPassword)
      } else {
        result = await login(email, password)
      }
      if (result.error) {
        setError(result.error)
      } else {
        onClose()
        if (isAdminEmail) navigate('/admin')
      }
    } else {
      const result = await signup(email, password)
      if (result.error) {
        setError(result.error)
      } else {
        setError('Verification email sent. Check your inbox.')
      }
    }
    setLoading(false)
  }

  return (
    <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div className="relative z-10 w-full max-w-sm rounded-3xl bg-gradient-to-r from-[#ffffff10] to-background backdrop-blur-sm shadow-2xl p-8 flex flex-col items-center" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground cursor-pointer">
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-white/20 mb-6 shadow-lg">
          <span className="text-white font-bold text-lg">MD</span>
        </div>

        <h2 className="text-2xl font-semibold text-foreground mb-6 text-center">
          {tab === 'login' ? 'Welcome Back' : 'Join Now'}
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col w-full gap-4">
          <div className="w-full flex flex-col gap-3">
            <input
              placeholder="Email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full px-5 py-3 rounded-xl bg-white/10 text-foreground placeholder-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <input
              placeholder="Password"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full px-5 py-3 rounded-xl bg-white/10 text-foreground placeholder-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
            {isAdminEmail && tab === 'login' && (
              <input
                placeholder="Admin Password"
                type="password"
                value={adminPassword}
                onChange={e => setAdminPassword(e.target.value)}
                className="w-full px-5 py-3 rounded-xl bg-white/10 text-foreground placeholder-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            )}
            {error && (
              <div className={`text-sm text-left ${error.includes('sent') || error.includes('Verification') ? 'text-green-400' : 'text-red-400'}`}>
                {error}
              </div>
            )}
          </div>

          <hr className="opacity-10 border-border" />

          <div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-white/10 text-foreground font-medium px-5 py-3 rounded-full shadow hover:bg-white/20 transition mb-3 text-sm cursor-pointer disabled:opacity-50"
            >
              {loading ? 'Processing...' : tab === 'login' ? 'Sign In' : 'Create Account'}
            </button>

            <div className="w-full text-center mt-2">
              <span className="text-xs text-muted-foreground">
                {tab === 'login' ? "Don't have an account? " : "Already have an account? "}
                <button
                  type="button"
                  onClick={() => { setTab(tab === 'login' ? 'signup' : 'login'); setError('') }}
                  className="underline text-foreground/80 hover:text-foreground cursor-pointer"
                >
                  {tab === 'login' ? "Sign up, it's free!" : 'Sign in'}
                </button>
              </span>
            </div>
          </div>
        </form>
      </div>

      <div className="relative z-10 mt-6 flex flex-col items-center text-center">
        <p className="text-muted-foreground text-sm mb-2">
          Join <span className="font-medium text-foreground">thousands</span> of developers already connected.
        </p>
        <div className="flex">
          {AVATARS.map((src, i) => (
            <img key={i} src={src} alt="user" className="w-8 h-8 rounded-full border-2 border-background object-cover -ml-2 first:ml-0" />
          ))}
        </div>
      </div>
    </div>
  )
}
