import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { api } from '@/lib/api'
import { Plus, Pencil, Trash2, LogOut, ArrowLeft } from 'lucide-react'

type Tab = 'projects' | 'posts' | 'specializations'

interface AdminItem {
  id: string
  title?: string
  category?: string
  image_url?: string
  created_at?: string
  icon?: string
  slug?: string
}

export default function Admin() {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const [tab, setTab] = useState<Tab>('projects')
  const [items, setItems] = useState<AdminItem[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<AdminItem | null>(null)
  const [specs, setSpecs] = useState<AdminItem[]>([])

  const fetchItems = async () => {
    setLoading(true)
    try {
      let data: AdminItem[] = []
      if (tab === 'projects') data = await api.getProjects()
      else if (tab === 'posts') data = await api.getPosts()
      else data = await api.getSpecializations()
      setItems(data)
    } catch { /* silent */ }
    setLoading(false)
  }

  const fetchSpecs = async () => {
    try {
      const data = await api.getSpecializations()
      setSpecs(data)
    } catch { /* silent */ }
  }

  useEffect(() => { fetchItems() }, [tab])
  useEffect(() => { fetchSpecs() }, [])

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return
    try {
      if (tab === 'projects') await api.deleteProject(id)
      else if (tab === 'posts') await api.deletePost(id)
      else await api.deleteSpecialization(id)
      fetchItems()
      if (tab === 'specializations') fetchSpecs()
    } catch { /* silent */ }
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      <aside className="w-60 border-r border-border bg-card flex-shrink-0 hidden md:flex flex-col">
        <div className="p-4 border-b border-border">
          <span className="text-lg font-bold bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">MD Admin</span>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {(['projects', 'posts', 'specializations'] as Tab[]).map(t => (
            <button
              key={t}
              onClick={() => { setTab(t); setModalOpen(false); setEditing(null) }}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer capitalize ${
                tab === t ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
              }`}
            >
              {t === 'projects' ? 'Projects' : t === 'posts' ? 'Blog Posts' : 'Specializations'}
            </button>
          ))}
        </nav>
        <div className="p-3 border-t border-border space-y-1">
          <button onClick={() => navigate('/')} className="w-full text-left px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors flex items-center gap-2 cursor-pointer">
            <ArrowLeft className="w-4 h-4" /> Back to Site
          </button>
          <button onClick={() => { logout(); navigate('/') }} className="w-full text-left px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-red-400 hover:bg-secondary transition-colors flex items-center gap-2 cursor-pointer">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </aside>

      <div className="flex-1 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold font-serif tracking-tight text-foreground capitalize">{tab}</h2>
          <button
            onClick={() => { setEditing(null); setModalOpen(true) }}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm hover:opacity-90 transition-opacity cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add New
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><span className="loader" /></div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/50">
                  <th className="text-left p-3 text-muted-foreground font-medium">Image</th>
                  <th className="text-left p-3 text-muted-foreground font-medium">Title</th>
                  {tab !== 'specializations' && <th className="text-left p-3 text-muted-foreground font-medium">Category</th>}
                  {tab === 'posts' && <th className="text-left p-3 text-muted-foreground font-medium">Date</th>}
                  {tab === 'specializations' && <th className="text-left p-3 text-muted-foreground font-medium">Slug</th>}
                  <th className="text-right p-3 text-muted-foreground font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map(item => (
                  <tr key={item.id} className="border-b border-border hover:bg-secondary/30">
                    <td className="p-3">
                      <div className="w-10 h-10 rounded-lg bg-secondary overflow-hidden">
                        {item.image_url && item.image_url !== '#' ? (
                          <img src={item.image_url} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xs">
                            {item.icon ? <i className={item.icon} /> : 'N/A'}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="p-3 text-foreground font-medium">{item.title || item.slug}</td>
                    {tab !== 'specializations' && <td className="p-3 text-muted-foreground">{item.category}</td>}
                    {tab === 'posts' && <td className="p-3 text-muted-foreground">{item.created_at ? new Date(item.created_at).toLocaleDateString() : '-'}</td>}
                    {tab === 'specializations' && <td className="p-3 text-muted-foreground">{item.slug}</td>}
                    <td className="p-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => { setEditing(item); setModalOpen(true) }}
                          className="p-1.5 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors cursor-pointer"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="p-1.5 rounded-lg text-muted-foreground hover:text-red-400 hover:bg-red-400/10 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modalOpen && (
        <CrudModal
          tab={tab}
          editing={editing}
          specs={specs}
          onClose={() => { setModalOpen(false); setEditing(null) }}
          onSaved={() => { setModalOpen(false); setEditing(null); fetchItems(); if (tab === 'specializations') fetchSpecs() }}
        />
      )}
    </div>
  )
}

function CrudModal({ tab, editing, specs, onClose, onSaved }: {
  tab: Tab
  editing: AdminItem | null
  specs: AdminItem[]
  onClose: () => void
  onSaved: () => void
}) {
  const [form, setForm] = useState<Record<string, string>>(() => {
    if (editing) {
      return {
        title: editing.title || '',
        category: editing.category || '',
        slug: editing.slug || '',
        icon: editing.icon || '',
        image_url: editing.image_url || '',
        description: '', tech_stack: '', project_url: '', github_url: '', excerpt: '', content: '',
      }
    }
    return {
      title: '', category: '', slug: '', icon: '', image_url: '',
      description: '', tech_stack: '', project_url: '', github_url: '', excerpt: '', content: '',
    }
  })
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const payload = { ...form }
      if (tab === 'projects') {
        if (editing) await api.updateProject(editing.id, payload)
        else await api.createProject(payload)
      } else if (tab === 'posts') {
        if (editing) await api.updatePost(editing.id, payload)
        else await api.createPost(payload)
      } else {
        if (editing) await api.updateSpecialization(editing.id, payload)
        else await api.createSpecialization(payload)
      }
      onSaved()
    } catch { /* silent */ }
    setSaving(false)
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-border bg-card p-6" onClick={e => e.stopPropagation()}>
        <h3 className="text-lg font-bold text-foreground mb-4">
          {editing ? 'Edit' : 'Add'} {tab === 'projects' ? 'Project' : tab === 'posts' ? 'Blog Post' : 'Specialization'}
        </h3>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input name="title" placeholder="Title" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
            className="w-full px-3 py-2 rounded-lg bg-secondary border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring" />

          {tab !== 'specializations' && (
            <select name="category" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
              className="w-full px-3 py-2 rounded-lg bg-secondary border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring">
              <option value="">Select category</option>
              {specs.map(s => <option key={s.id} value={s.slug}>{s.title}</option>)}
            </select>
          )}

          {tab === 'specializations' && (
            <>
              <input name="slug" placeholder="Slug" value={form.slug} onChange={e => setForm(f => ({ ...f, slug: e.target.value }))}
                className="w-full px-3 py-2 rounded-lg bg-secondary border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              <input name="icon" placeholder="Icon CSS class" value={form.icon} onChange={e => setForm(f => ({ ...f, icon: e.target.value }))}
                className="w-full px-3 py-2 rounded-lg bg-secondary border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
            </>
          )}

          {(tab === 'projects' || tab === 'posts') && (
            <input name="image_url" placeholder={editing ? 'Leave empty to keep existing' : 'Image URL'}
              value={form.image_url} onChange={e => setForm(f => ({ ...f, image_url: e.target.value }))}
              className="w-full px-3 py-2 rounded-lg bg-secondary border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
          )}

          {tab === 'projects' && (
            <>
              <input name="tech_stack" placeholder="Tech Stack (comma-separated)" value={form.tech_stack}
                onChange={e => setForm(f => ({ ...f, tech_stack: e.target.value }))}
                className="w-full px-3 py-2 rounded-lg bg-secondary border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              <input name="project_url" placeholder="Live URL" value={form.project_url}
                onChange={e => setForm(f => ({ ...f, project_url: e.target.value }))}
                className="w-full px-3 py-2 rounded-lg bg-secondary border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              <input name="github_url" placeholder="GitHub URL" value={form.github_url}
                onChange={e => setForm(f => ({ ...f, github_url: e.target.value }))}
                className="w-full px-3 py-2 rounded-lg bg-secondary border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
            </>
          )}

          {tab === 'posts' && (
            <>
              <input name="slug" placeholder="Slug" value={form.slug} onChange={e => setForm(f => ({ ...f, slug: e.target.value }))}
                className="w-full px-3 py-2 rounded-lg bg-secondary border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              <input name="excerpt" placeholder="Excerpt" value={form.excerpt} onChange={e => setForm(f => ({ ...f, excerpt: e.target.value }))}
                className="w-full px-3 py-2 rounded-lg bg-secondary border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
            </>
          )}

          <textarea name="description" placeholder={tab === 'posts' ? 'Content (HTML)' : 'Description'} rows={4}
            value={tab === 'posts' ? form.content : form.description}
            onChange={e => setForm(f => ({ ...f, [tab === 'posts' ? 'content' : 'description']: e.target.value }))}
            className="w-full px-3 py-2 rounded-lg bg-secondary border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none" />

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose}
              className="flex-1 py-2 rounded-lg border border-border text-foreground text-sm hover:bg-secondary transition-colors cursor-pointer">
              Cancel
            </button>
            <button type="submit" disabled={saving}
              className="flex-1 py-2 rounded-lg bg-primary text-primary-foreground text-sm hover:opacity-90 disabled:opacity-50 transition-opacity cursor-pointer">
              {saving ? 'Saving...' : editing ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}