import React, { useState, useEffect } from 'react'
import { navigate, Link } from 'gatsby'
import { supabase, API_URL } from '../../lib/supabase'
import BaseLayout from '../../components/BaseLayout'



const AdminDashboard = () => {
  const [user, setUser] = useState<any>(null)
  const [stats, setStats] = useState({ posts: 0, projects: 0, comments: 0, likes: 0 })
  const [recentPosts, setRecentPosts] = useState<any[]>([])
  const [recentProjects, setRecentProjects] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session || session.user.email !== process.env.GATSBY_ADMIN_EMAIL) {
        navigate('/admin')
        return
      }
      setUser(session.user)
      await fetchStats(session.access_token)
    }
    checkAuth()
  }, [])

  const fetchStats = async (token: string) => {
    try {
      const [postsRes, projectsRes, commentsRes, likesRes] = await Promise.all([
        fetch(`${API_URL}/api/posts`),
        fetch(`${API_URL}/api/projects`),
        supabase.from('comments').select('id', { count: 'exact', head: true }),
        supabase.from('likes').select('id', { count: 'exact', head: true }),
      ])
      const postsData = await postsRes.json()
      const projectsData = await projectsRes.json()
      setStats({
        posts: postsData.posts?.length || 0,
        projects: projectsData.projects?.length || 0,
        comments: commentsRes.count || 0,
        likes: likesRes.count || 0,
      })
      setRecentPosts(postsData.posts?.slice(0, 3) || [])
      setRecentProjects(projectsData.projects?.slice(0, 3) || [])
    } catch (err) {
      console.error(err)
    }
    setLoading(false)
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    navigate('/admin')
  }

  const handleDeletePost = async (id: string) => {
    if (!confirm('Supprimer cet article ?')) return
    const { data: { session } } = await supabase.auth.getSession()
    await fetch(`${API_URL}/api/posts/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${session?.access_token}` }
    })
    setRecentPosts(prev => prev.filter(p => p.id !== id))
    setStats(prev => ({ ...prev, posts: prev.posts - 1 }))
  }

  const handleDeleteProject = async (id: string) => {
    if (!confirm('Supprimer ce projet ?')) return
    const { data: { session } } = await supabase.auth.getSession()
    await fetch(`${API_URL}/api/projects/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${session?.access_token}` }
    })
    setRecentProjects(prev => prev.filter(p => p.id !== id))
    setStats(prev => ({ ...prev, projects: prev.projects - 1 }))
  }

  if (loading) return <div style={styles.loading}>Chargement...</div>

  return (
    <BaseLayout>
      <div style={styles.container}>
        {/* Sidebar */}
        <aside style={styles.sidebar}>
          <div style={styles.sidebarLogo}>
            <span style={styles.logoText}>MD</span>
            <span style={styles.logoLabel}>Admin</span>
          </div>
          <nav style={styles.nav}>
            <Link to="/admin/dashboard" style={{...styles.navItem, ...styles.navItemActive}}>📊 Dashboard</Link>
            <Link to="/admin/posts/new" style={styles.navItem}>✍️ Nouvel Article</Link>
            <Link to="/admin/projects/new" style={styles.navItem}>🚀 Nouveau Projet</Link>
            <Link to="/demo-5/" style={styles.navItem}>🌐 Voir le Site</Link>
          </nav>
          <button onClick={handleLogout} style={styles.logoutBtn}>🚪 Déconnexion</button>
        </aside>

        {/* Main Content */}
        <main style={styles.main}>
          <div style={styles.header}>
            <div>
              <h1 style={styles.title}>Tableau de bord</h1>
              <p style={styles.subtitle}>Bienvenue, Marc Daniel 👋</p>
            </div>
            <div style={styles.quickActions}>
              <Link to="/admin/posts/new" style={styles.btnPrimary}>+ Nouveau Article</Link>
              <Link to="/admin/projects/new" style={styles.btnSecondary}>+ Nouveau Projet</Link>
            </div>
          </div>

          {/* Stats */}
          <div style={styles.statsGrid}>
            {[
              { label: 'Articles', value: stats.posts, icon: '📝', color: '#00c6a2' },
              { label: 'Projets', value: stats.projects, icon: '🚀', color: '#0072ff' },
              { label: 'Commentaires', value: stats.comments, icon: '💬', color: '#ff6b9d' },
              { label: 'Likes', value: stats.likes, icon: '❤️', color: '#ffd60a' },
            ].map(stat => (
              <div key={stat.label} style={{ ...styles.statCard, borderColor: stat.color + '30' }}>
                <span style={{ ...styles.statIcon, background: stat.color + '20', color: stat.color }}>{stat.icon}</span>
                <div>
                  <div style={{ ...styles.statValue, color: stat.color }}>{stat.value}</div>
                  <div style={styles.statLabel}>{stat.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Recent Posts */}
          <section style={styles.section}>
            <div style={styles.sectionHeader}>
              <h2 style={styles.sectionTitle}>📝 Articles Récents</h2>
              <Link to="/admin/posts/new" style={styles.linkBtn}>+ Nouveau</Link>
            </div>
            {recentPosts.length === 0 ? (
              <div style={styles.emptyState}>Aucun article pour l'instant. <Link to="/admin/posts/new" style={{ color: '#00c6a2' }}>Créez votre premier article !</Link></div>
            ) : (
              recentPosts.map(post => (
                <div key={post.id} style={styles.itemRow}>
                  <div>
                    <div style={styles.itemTitle}>{post.title}</div>
                    <div style={styles.itemMeta}>❤️ {post.likes_count} · 💬 {post.comments_count}</div>
                  </div>
                  <button onClick={() => handleDeletePost(post.id)} style={styles.deleteBtn}>🗑️</button>
                </div>
              ))
            )}
          </section>

          {/* Recent Projects */}
          <section style={styles.section}>
            <div style={styles.sectionHeader}>
              <h2 style={styles.sectionTitle}>🚀 Projets Récents</h2>
              <Link to="/admin/projects/new" style={styles.linkBtn}>+ Nouveau</Link>
            </div>
            {recentProjects.length === 0 ? (
              <div style={styles.emptyState}>Aucun projet pour l'instant. <Link to="/admin/projects/new" style={{ color: '#00c6a2' }}>Ajoutez votre premier projet !</Link></div>
            ) : (
              recentProjects.map(project => (
                <div key={project.id} style={styles.itemRow}>
                  <div>
                    <div style={styles.itemTitle}>{project.title}</div>
                    <div style={styles.itemMeta}>{project.tech_stack?.join(', ')}</div>
                  </div>
                  <button onClick={() => handleDeleteProject(project.id)} style={styles.deleteBtn}>🗑️</button>
                </div>
              ))
            )}
          </section>
        </main>
      </div>
    </BaseLayout>

  )
}

const styles: Record<string, React.CSSProperties> = {
  loading: { minHeight: '100vh', background: '#0f0f1a', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontFamily: 'Inter, sans-serif', fontSize: '18px' },
  container: { display: 'flex', minHeight: '100vh', background: 'transparent', fontFamily: 'Inter, sans-serif' },

  sidebar: { width: '240px', background: '#111120', borderRight: '1px solid rgba(255,255,255,0.07)', padding: '24px 16px', display: 'flex', flexDirection: 'column', position: 'sticky' as const, top: 0, height: '100vh' },
  sidebarLogo: { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px', padding: '0 8px' },
  logoText: { width: '42px', height: '42px', background: 'linear-gradient(135deg, #00c6a2, #0072ff)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: '800', fontSize: '16px', flexShrink: 0 },
  logoLabel: { color: 'white', fontWeight: '700', fontSize: '16px' },
  nav: { display: 'flex', flexDirection: 'column', gap: '4px', flex: 1 },
  navItem: { display: 'block', padding: '10px 14px', borderRadius: '10px', color: 'rgba(255,255,255,0.65)', textDecoration: 'none', fontSize: '14px', fontWeight: '500', transition: 'all 0.2s' },
  navItemActive: { background: 'rgba(0,198,162,0.12)', color: '#00c6a2' },
  logoutBtn: { background: 'rgba(255,80,80,0.1)', border: '1px solid rgba(255,80,80,0.2)', borderRadius: '10px', color: '#ff6b6b', padding: '10px 14px', cursor: 'pointer', fontSize: '14px', fontWeight: '500' },
  main: { flex: 1, padding: '32px', overflowY: 'auto' as const },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px', flexWrap: 'wrap' as const, gap: '16px' },
  title: { color: 'white', fontSize: '28px', fontWeight: '700', margin: 0 },
  subtitle: { color: 'rgba(255,255,255,0.5)', fontSize: '14px', marginTop: '4px' },
  quickActions: { display: 'flex', gap: '12px' },
  btnPrimary: { background: 'linear-gradient(135deg, #00c6a2, #0072ff)', color: 'white', padding: '10px 20px', borderRadius: '10px', textDecoration: 'none', fontSize: '14px', fontWeight: '600' },
  btnSecondary: { background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', color: 'white', padding: '10px 20px', borderRadius: '10px', textDecoration: 'none', fontSize: '14px', fontWeight: '600' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px', marginBottom: '32px' },
  statCard: { background: 'rgba(255,255,255,0.04)', border: '1px solid', borderRadius: '16px', padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' },
  statIcon: { width: '48px', height: '48px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', flexShrink: 0 },
  statValue: { fontSize: '28px', fontWeight: '800' },
  statLabel: { color: 'rgba(255,255,255,0.5)', fontSize: '13px', marginTop: '2px' },
  section: { background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '16px', padding: '24px', marginBottom: '24px' },
  sectionHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  sectionTitle: { color: 'white', fontSize: '18px', fontWeight: '600', margin: 0 },
  linkBtn: { color: '#00c6a2', textDecoration: 'none', fontSize: '14px', fontWeight: '600' },
  itemRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.06)' },
  itemTitle: { color: 'white', fontSize: '15px', fontWeight: '500' },
  itemMeta: { color: 'rgba(255,255,255,0.4)', fontSize: '13px', marginTop: '4px' },
  deleteBtn: { background: 'rgba(255,80,80,0.1)', border: 'none', borderRadius: '8px', color: '#ff6b6b', width: '34px', height: '34px', cursor: 'pointer', fontSize: '16px' },
  emptyState: { color: 'rgba(255,255,255,0.4)', fontSize: '14px', textAlign: 'center' as const, padding: '20px 0' },
}

export default AdminDashboard

export { Head } from "../../components/PageTitle"
