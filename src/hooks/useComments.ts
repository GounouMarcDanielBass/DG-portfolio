import { useState, useEffect, useCallback } from 'react'
import { api } from '../lib/api'

export interface Comment {
  id: string
  post_id: string
  user_name: string
  content: string
  created_at: string
}

export function useComments(postId: string | null) {
  const [comments, setComments] = useState<Comment[]>([])
  const [loading, setLoading] = useState(false)

  const fetchComments = useCallback(async () => {
    if (!postId) return
    setLoading(true)
    try {
      const data = await api.getComments(postId)
      setComments(data)
    } catch {
      // silent
    }
    setLoading(false)
  }, [postId])

  useEffect(() => {
    fetchComments()
  }, [fetchComments])

  const addComment = async (author_name: string, content: string, user_id: string) => {
    if (!postId) return
    await api.postComment(postId, { author_name, content, user_id })
    fetchComments()
  }

  return { comments, loading, addComment, refresh: fetchComments }
}