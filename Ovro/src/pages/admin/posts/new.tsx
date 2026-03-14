import React, { useState, useEffect } from 'react'
import { navigate, Link } from 'gatsby'
import { supabase, API_URL } from '../../../lib/supabase'


const NewPostPage = () => {
  const [title, setTitle] = useState('')
  const [slug, setSlug] = useState('')
  const [excerpt, setExcerpt] = useState('')
  const [content, setContent] = useState('')
  const [coverImage, setCoverImage] = useState('')
  const [uploading, setUploading] = useState(false)
  const [tags, setTags] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')


  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session || session.user.email !== process.env.GATSBY_ADMIN_EMAIL) {
        navigate('/admin')
      }
    }
    checkAuth()
  }, [])

  // Auto-generate slug from title
  useEffect(() => {
    const generated = title.toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
    setSlug(generated)
  }, [title])

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    setError('')

    const { data: { session } } = await supabase.auth.getSession()
    if (!session) { navigate('/admin'); return }

    const formData = new FormData()
    formData.append('image', file)

    try {
      const res = await fetch(`${API_URL}/api/upload`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${session.access_token}`
        },
        body: formData
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error)

      setCoverImage(data.url)
    } catch (err: any) {
      setError(err.message || 'Erreur lors de l\'upload de l\'image')
    } finally {
      setUploading(false)
    }
  }


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const { data: { session } } = await supabase.auth.getSession()
    if (!session) { navigate('/admin'); return }

    try {
      const res = await fetch(`${API_URL}/api/posts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.access_token}`
        },
        body: JSON.stringify({
          title, slug, content, excerpt,
          cover_image: coverImage,
          tags: tags.split(',').map(t => t.trim()).filter(Boolean)
        })
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error)

      setSuccess(true)
      setTimeout(() => navigate('/admin/dashboard'), 2000)
    } catch (err: any) {
      setError(err.message || 'Erreur lors de la création de l\'article')
    }
    setLoading(false)
  }

  return (
    <>

      <div style={styles.container}>
        <aside style={styles.sidebar}>
          <div style={styles.sidebarLogo}>
            <span style={styles.logoBox}>MD</span>
            <span style={styles.logoLabel}>Admin</span>
          </div>
          <nav style={styles.nav}>
            <Link to="/admin/dashboard" style={styles.navItem}>📊 Dashboard</Link>
            <Link to="/admin/posts/new" style={{ ...styles.navItem, ...styles.navActive }}>✍️ Nouvel Article</Link>
            <Link to="/admin/projects/new" style={styles.navItem}>🚀 Nouveau Projet</Link>
            <Link to="/demo-5/" style={styles.navItem}>🌐 Voir le Site</Link>
          </nav>
        </aside>

        <main style={styles.main}>
          <div style={styles.header}>
            <h1 style={styles.title}>✍️ Nouvel Article</h1>
            <Link to="/admin/dashboard" style={styles.backBtn}>← Retour</Link>
          </div>

          {success && <div style={styles.successMsg}>✅ Article publié avec succès ! Redirection...</div>}
          {error && <div style={styles.errorMsg}>❌ {error}</div>}

          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.formGrid}>
              {/* Main column */}
              <div style={styles.mainCol}>
                <Field label="Titre de l'article *">
                  <input style={styles.input} value={title} onChange={e => setTitle(e.target.value)} required placeholder="Mon super article sur React..." />
                </Field>

                <Field label="Slug (URL auto-générée)">
                  <input style={{ ...styles.input, color: 'rgba(255,255,255,0.5)' }} value={slug} onChange={e => setSlug(e.target.value)} placeholder="mon-article-sur-react" />
                </Field>

                <Field label="Résumé (Excerpt)">
                  <textarea style={{ ...styles.input, ...styles.textarea }} value={excerpt} onChange={e => setExcerpt(e.target.value)} rows={3} placeholder="Un résumé accrocheur de votre article (160 caractères)..." />
                </Field>

                <Field label="Contenu complet *">
                  <textarea style={{ ...styles.input, ...styles.textareaLarge }} value={content} onChange={e => setContent(e.target.value)} required rows={20} placeholder={"# Titre\n\nÉcrivez votre article ici...\n\n## Sous-titre\n\nVotre contenu en Markdown..."} />
                  <p style={styles.hint}>💡 Tu peux écrire en Markdown (# pour les titres, **gras**, etc.)</p>
                </Field>
              </div>

              {/* Side column */}
              <div style={styles.sideCol}>
                <div style={styles.sideCard}>
                  <h3 style={styles.sideCardTitle}>📤 Publication</h3>
                  <button type="submit" disabled={loading} style={styles.publishBtn}>
                    {loading ? '⏳ Publication...' : '🚀 Publier l\'Article'}
                  </button>
                </div>

                <div style={styles.sideCard}>
                  <h3 style={styles.sideCardTitle}>🖼️ Image de couverture</h3>
                  <div style={styles.uploadBox}>
                    <input 
                      type="file" 
                      id="cover-upload" 
                      hidden 
                      accept="image/*"
                      onChange={handleFileUpload} 
                    />
                    <label htmlFor="cover-upload" style={styles.uploadLabel}>
                      {uploading ? '⌛ Upload...' : (coverImage ? '✅ Changer l\'image' : '📁 Choisir un fichier')}
                    </label>
                  </div>
                  {coverImage && (
                    <div style={{ marginTop: '12px' }}>
                      <input 
                        style={{ ...styles.input, fontSize: '11px', marginBottom: '8px' }} 
                        value={coverImage} 
                        readOnly 
                      />
                      <img src={coverImage} alt="Preview" style={styles.imgPreview} />
                    </div>
                  )}
                </div>


                <div style={styles.sideCard}>
                  <h3 style={styles.sideCardTitle}>🏷️ Tags</h3>
                  <input style={styles.input} value={tags} onChange={e => setTags(e.target.value)} placeholder="React, Flutter, Android,...  (séparés par virgule)" />
                </div>
              </div>
            </div>
          </form>
        </main>
      </div>
    </>
  )
}

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div style={{ marginBottom: '20px' }}>
    <label style={{ display: 'block', color: 'rgba(255,255,255,0.6)', fontSize: '12px', fontWeight: '600', letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: '8px' }}>{label}</label>
    {children}
  </div>
)

const styles: Record<string, React.CSSProperties> = {
  container: { display: 'flex', minHeight: '100vh', background: '#0a0a14', fontFamily: 'Inter, sans-serif' },
  sidebar: { width: '240px', background: '#111120', borderRight: '1px solid rgba(255,255,255,0.07)', padding: '24px 16px', display: 'flex', flexDirection: 'column', position: 'sticky' as const, top: 0, height: '100vh' },
  sidebarLogo: { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px', padding: '0 8px' },
  logoBox: { width: '42px', height: '42px', background: 'linear-gradient(135deg, #00c6a2, #0072ff)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: '800', fontSize: '16px', flexShrink: 0 },
  logoLabel: { color: 'white', fontWeight: '700', fontSize: '16px' },
  nav: { display: 'flex', flexDirection: 'column', gap: '4px' },
  navItem: { display: 'block', padding: '10px 14px', borderRadius: '10px', color: 'rgba(255,255,255,0.65)', textDecoration: 'none', fontSize: '14px', fontWeight: '500' },
  navActive: { background: 'rgba(0,198,162,0.12)', color: '#00c6a2' },
  main: { flex: 1, padding: '32px', overflowY: 'auto' as const },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' },
  title: { color: 'white', fontSize: '24px', fontWeight: '700', margin: 0 },
  backBtn: { color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: '14px', background: 'rgba(255,255,255,0.06)', padding: '8px 16px', borderRadius: '8px' },
  successMsg: { background: 'rgba(0,198,162,0.1)', border: '1px solid rgba(0,198,162,0.3)', color: '#00c6a2', borderRadius: '10px', padding: '14px 18px', marginBottom: '24px', fontSize: '15px' },
  errorMsg: { background: 'rgba(255,80,80,0.1)', border: '1px solid rgba(255,80,80,0.3)', color: '#ff6b6b', borderRadius: '10px', padding: '14px 18px', marginBottom: '24px', fontSize: '15px' },
  form: {},
  formGrid: { display: 'grid', gridTemplateColumns: '1fr 300px', gap: '24px' },
  mainCol: {},
  sideCol: { display: 'flex', flexDirection: 'column', gap: '16px' },
  sideCard: { background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '14px', padding: '20px' },
  sideCardTitle: { color: 'rgba(255,255,255,0.8)', fontSize: '14px', fontWeight: '600', margin: '0 0 16px' },
  input: { width: '100%', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', padding: '12px 14px', color: '#ffffff', fontSize: '14px', outline: 'none', boxSizing: 'border-box' as const, resize: 'vertical' as const },
  textarea: { minHeight: '90px' },
  textareaLarge: { minHeight: '400px', fontFamily: 'monospace', fontSize: '13px' },
  hint: { color: 'rgba(255,255,255,0.3)', fontSize: '12px', marginTop: '6px' },
  publishBtn: { width: '100%', background: 'linear-gradient(135deg, #00c6a2, #0072ff)', border: 'none', borderRadius: '10px', padding: '14px', color: 'white', fontSize: '15px', fontWeight: '600', cursor: 'pointer' },
  imgPreview: { width: '100%', borderRadius: '8px', marginTop: '12px', objectFit: 'cover' as const },
  uploadBox: { display: 'flex', flexDirection: 'column' as const, gap: '10px' },
  uploadLabel: { display: 'block', padding: '12px', background: 'rgba(255,255,255,0.05)', border: '2px dashed rgba(255,255,255,0.1)', borderRadius: '10px', color: 'rgba(255,255,255,0.7)', textAlign: 'center' as const, fontSize: '14px', cursor: 'pointer', transition: 'all 0.2s' },
}


export default NewPostPage

export { Head } from "../../../components/PageTitle"
