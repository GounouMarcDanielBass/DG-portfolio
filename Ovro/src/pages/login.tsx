import React, { useState } from 'react'
import { Link, navigate } from 'gatsby'
import { supabase } from '../lib/supabase'
import BaseLayout from '../components/BaseLayout'
import { Container } from 'react-bootstrap'
import { useAuth } from '../lib/AuthContext'

const LoginPage = () => {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { user } = useAuth()

  // Redirect if already logged in
  React.useEffect(() => {
    if (user) {
      const adminEmail = process.env.GATSBY_ADMIN_EMAIL || 'marcdanielbassgounou@gmail.com'
      if (user.email === adminEmail) {
        navigate('/admin/dashboard')
      } else {
        navigate('/')
      }
    }
  }, [user])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
      } else {
        const { error, data } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
            },
          },
        })
        if (error) throw error
        if (data.user) {
          // Success! User is signed up.
          alert('Inscription réussie ! Vous pouvez maintenant vous connecter.')
          setIsLogin(true)
        }
      }
    } catch (err: any) {
      setError(err.message || 'Une erreur est survenue.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <BaseLayout>
      <div style={styles.pageWrapper}>
        <Container>
          <div style={styles.card}>
            <div style={styles.header}>
              <h1 style={styles.title}>{isLogin ? 'Bon retour !' : 'Créer un compte'}</h1>
              <p style={styles.subtitle}>
                {isLogin 
                  ? 'Connectez-vous pour interagir avec le portfolio.' 
                  : 'Rejoignez-nous pour liker et commenter les projets.'}
              </p>
            </div>

            {error && <div style={styles.errorBox}>{error}</div>}

            <form onSubmit={handleSubmit} style={styles.form}>
              {!isLogin && (
                <div style={styles.inputGroup}>
                  <label style={styles.label}>Nom complet</label>
                  <input
                    type="text"
                    placeholder="Marc Daniel"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    style={styles.input}
                    required={!isLogin}
                  />
                </div>
              )}

              <div style={styles.inputGroup}>
                <label style={styles.label}>Email</label>
                <input
                  type="email"
                  placeholder="exemple@mail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={styles.input}
                  required
                />
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>Mot de passe</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={styles.input}
                  required
                />
              </div>

              <button type="submit" disabled={loading} style={styles.submitBtn}>
                {loading ? 'Traitement...' : (isLogin ? 'Se connecter' : "S'inscrire")}
              </button>
            </form>

            <div style={styles.footer}>
              <p style={styles.footerText}>
                {isLogin ? "Pas encore de compte ?" : "Déjà un compte ?"}
                <button 
                  onClick={() => setIsLogin(!isLogin)} 
                  style={styles.toggleBtn}
                >
                  {isLogin ? "S'inscrire" : "Se connecter"}
                </button>
              </p>
              <div style={styles.divider} />
              <Link to="/" style={styles.backLink}>Retour à l'accueil</Link>
            </div>
          </div>
        </Container>
      </div>
    </BaseLayout>
  )
}

const styles: Record<string, React.CSSProperties> = {
  pageWrapper: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'var(--ztc-bg-bg-1)', // Respects site background
    padding: '40px 0',
  },
  card: {
    maxWidth: '450px',
    margin: '0 auto',
    padding: '40px',
    background: 'rgba(255, 255, 255, 0.03)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '24px',
    boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
  },
  header: {
    textAlign: 'center',
    marginBottom: '30px',
  },
  title: {
    fontSize: '32px',
    fontWeight: '700',
    color: '#fff',
    marginBottom: '10px',
  },
  subtitle: {
    fontSize: '15px',
    color: 'rgba(255,255,255,0.5)',
  },
  errorBox: {
    background: 'rgba(255, 82, 82, 0.1)',
    border: '1px solid rgba(255, 82, 82, 0.3)',
    color: '#ff5252',
    padding: '12px',
    borderRadius: '12px',
    fontSize: '14px',
    marginBottom: '20px',
    textAlign: 'center',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontSize: '13px',
    color: 'rgba(255,255,255,0.7)',
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  input: {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '12px',
    padding: '14px 16px',
    color: '#fff',
    fontSize: '15px',
    outline: 'none',
    transition: 'all 0.3s',
  },
  submitBtn: {
    background: 'var(--ztc-primary-primary-1)',
    color: '#fff',
    border: 'none',
    borderRadius: '12px',
    padding: '16px',
    fontSize: '16px',
    fontWeight: '600',
    marginTop: '10px',
    cursor: 'pointer',
    transition: 'all 0.3s',
  },
  footer: {
    marginTop: '30px',
    textAlign: 'center',
  },
  footerText: {
    fontSize: '14px',
    color: 'rgba(255,255,255,0.5)',
  },
  toggleBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--ztc-primary-primary-1)',
    fontWeight: '600',
    marginLeft: '5px',
    cursor: 'pointer',
  },
  divider: {
    height: '1px',
    background: 'rgba(255,255,255,0.1)',
    margin: '20px 0',
  },
  backLink: {
    fontSize: '13px',
    color: 'rgba(255,255,255,0.3)',
    textDecoration: 'none',
  },
}

export default LoginPage

export { Head } from '../components/PageTitle'
