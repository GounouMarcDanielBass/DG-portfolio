import { useState } from 'react'
import { X, Heart, MessageCircle } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { useComments } from '../../hooks/useComments'

interface BlogModalProps {
  open: boolean
  onClose: () => void
  post: Record<string, unknown> | null
}

export function BlogModal({ open, onClose, post }: BlogModalProps) {
  const { user } = useAuth()
  const postId = post?.id as string || null
  const { comments, addComment, loading: commentsLoading } = useComments(postId)
  const [newComment, setNewComment] = useState('')
  const [liked, setLiked] = useState(false)

  const handlePostComment = async () => {
    if (!newComment.trim() || !user || !postId) return
    const name = user.email?.split('@')[0] || 'Anonymous'
    await addComment(name, newComment, user.id)
    setNewComment('')
  }

  if (!open || !post) return null

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={onClose}>
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-border bg-card shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-background/80 flex items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer">
          <X className="w-4 h-4" />
        </button>

        <div className="aspect-video bg-gradient-to-br from-primary/10 to-primary/10">
          {post.image_url && post.image_url !== '#' ? (
            <img src={post.image_url as string} alt={post.title as string} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground text-sm">No image</div>
          )}
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <span>{post.author as string}</span>
            <span>&middot;</span>
            <span>{new Date(post.created_at as string).toLocaleDateString()}</span>
          </div>

          <h3 className="text-2xl font-bold text-foreground">{post.title as string}</h3>

          <div className="text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: post.content as string }} />

          <div className="flex items-center gap-4 pt-2 border-t border-border">
            <button
              onClick={() => setLiked(!liked)}
              className={`flex items-center gap-1.5 text-sm transition-colors cursor-pointer ${liked ? 'text-red-400' : 'text-muted-foreground hover:text-red-400'}`}
            >
              <Heart className={`w-4 h-4 ${liked ? 'fill-red-400' : ''}`} />
              <span>{liked ? (post.likes_count as number + 1) : post.likes_count as number}</span>
            </button>
          </div>

          <div className="pt-4 border-t border-border">
            <h4 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
              <MessageCircle className="w-4 h-4" /> Comments ({comments.length})
            </h4>

            {user ? (
              <div className="flex gap-2 mb-4">
                <textarea
                  value={newComment}
                  onChange={e => setNewComment(e.target.value)}
                  placeholder="Write a comment..."
                  rows={2}
                  className="flex-1 px-3 py-2 text-sm rounded-lg bg-secondary border border-input text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                />
                <button
                  onClick={handlePostComment}
                  disabled={!newComment.trim() || commentsLoading}
                  className="px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:opacity-90 disabled:opacity-50 self-end cursor-pointer"
                >
                  Post
                </button>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground mb-4">Login to post a comment.</p>
            )}

            <div className="space-y-3">
              {commentsLoading ? (
                <div className="flex justify-center py-4"><span className="loader" /></div>
              ) : comments.length === 0 ? (
                <p className="text-sm text-muted-foreground">No comments yet.</p>
              ) : (
                comments.map(c => (
                  <div key={c.id} className="p-3 rounded-lg bg-secondary">
                    <p className="text-xs font-semibold text-foreground">{c.user_name}</p>
                    <p className="text-sm text-muted-foreground mt-1">{c.content}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}