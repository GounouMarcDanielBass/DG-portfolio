import { useState, useEffect } from 'react'
import { api } from '../lib/api'

export interface Post {
  id: string
  title: string
  slug: string
  category: string
  excerpt: string
  content: string
  image_url: string
  author: string
  likes_count: number
  comments_count?: number
  read_time?: number
  created_at: string
}

export function usePosts() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    api.getPosts()
      .then(data => { setPosts(data); setLoading(false) })
      .catch(err => { setError(err.message); setLoading(false) })
  }, [])

  return { posts, loading, error }
}