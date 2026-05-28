const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000/api'

export const api = {
  // Projects
  getProjects: async () => {
    const res = await fetch(`${API_BASE}/projects`)
    if (!res.ok) throw new Error('Failed to fetch projects')
    return res.json()
  },
  getProject: async (id: string) => {
    const res = await fetch(`${API_BASE}/projects/single/${id}`)
    if (!res.ok) throw new Error('Project not found')
    return res.json()
  },
  createProject: async (data: Record<string, unknown>) => {
    const res = await fetch(`${API_BASE}/projects`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data)
    })
    if (!res.ok) throw new Error('Failed to create project')
    return res.json()
  },
  updateProject: async (id: string, data: Record<string, unknown>) => {
    const res = await fetch(`${API_BASE}/projects/${id}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data)
    })
    if (!res.ok) throw new Error('Failed to update project')
    return res.json()
  },
  deleteProject: async (id: string) => {
    const res = await fetch(`${API_BASE}/projects/${id}`, { method: 'DELETE' })
    if (!res.ok) throw new Error('Failed to delete project')
    return res.json()
  },

  // Posts
  getPosts: async () => {
    const res = await fetch(`${API_BASE}/posts`)
    if (!res.ok) throw new Error('Failed to fetch posts')
    return res.json()
  },
  getPost: async (slug: string) => {
    const res = await fetch(`${API_BASE}/posts/${slug}`)
    if (!res.ok) throw new Error('Post not found')
    return res.json()
  },
  createPost: async (data: Record<string, unknown>) => {
    const res = await fetch(`${API_BASE}/posts`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data)
    })
    if (!res.ok) throw new Error('Failed to create post')
    return res.json()
  },
  updatePost: async (id: string, data: Record<string, unknown>) => {
    const res = await fetch(`${API_BASE}/posts/${id}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data)
    })
    if (!res.ok) throw new Error('Failed to update post')
    return res.json()
  },
  deletePost: async (id: string) => {
    const res = await fetch(`${API_BASE}/posts/${id}`, { method: 'DELETE' })
    if (!res.ok) throw new Error('Failed to delete post')
    return res.json()
  },
  likePost: async (id: string) => {
    const res = await fetch(`${API_BASE}/posts/${id}/like`, { method: 'POST' })
    if (!res.ok) throw new Error('Failed to like post')
    return res.json()
  },

  // Comments
  getComments: async (postId: string) => {
    const res = await fetch(`${API_BASE}/posts/${postId}/comments`)
    if (!res.ok) throw new Error('Failed to fetch comments')
    return res.json()
  },
  postComment: async (postId: string, data: { author_name: string; content: string; user_id: string }) => {
    const res = await fetch(`${API_BASE}/posts/${postId}/comments`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data)
    })
    if (!res.ok) throw new Error('Failed to post comment')
    return res.json()
  },

  // Specializations
  getSpecializations: async () => {
    const res = await fetch(`${API_BASE}/specializations`)
    if (!res.ok) throw new Error('Failed to fetch specializations')
    return res.json()
  },
  getSpecializationStats: async () => {
    const res = await fetch(`${API_BASE}/specializations/stats`)
    if (!res.ok) throw new Error('Failed to fetch spec stats')
    return res.json()
  },
  createSpecialization: async (data: Record<string, unknown>) => {
    const res = await fetch(`${API_BASE}/specializations`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data)
    })
    if (!res.ok) throw new Error('Failed to create specialization')
    return res.json()
  },
  updateSpecialization: async (id: string, data: Record<string, unknown>) => {
    const res = await fetch(`${API_BASE}/specializations/${id}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data)
    })
    if (!res.ok) throw new Error('Failed to update specialization')
    return res.json()
  },
  deleteSpecialization: async (id: string) => {
    const res = await fetch(`${API_BASE}/specializations/${id}`, { method: 'DELETE' })
    if (!res.ok) throw new Error('Failed to delete specialization')
    return res.json()
  },

  // Upload
  uploadImage: async (file: File) => {
    const formData = new FormData()
    formData.append('image', file)
    const res = await fetch(`${API_BASE}/upload`, { method: 'POST', body: formData })
    if (!res.ok) throw new Error('Failed to upload image')
    return res.json()
  },

  // Profiles
  getProfile: async (id: string) => {
    const res = await fetch(`${API_BASE}/profiles/${id}`)
    if (!res.ok) throw new Error('Failed to fetch profile')
    return res.json()
  },
  updateProfile: async (id: string, data: Record<string, unknown>) => {
    const res = await fetch(`${API_BASE}/profiles/${id}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data)
    })
    if (!res.ok) throw new Error('Failed to update profile')
    return res.json()
  },

  // Contact form
  sendContactMessage: async (data: { name: string; email: string; phone: string; message: string; company?: string }) => {
    const res = await fetch(`${API_BASE}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!res.ok) {
      const body = await res.json().catch(() => ({}))
      throw new Error(body.error || 'Failed to send message')
    }
    return res.json()
  },
}