import { Link } from 'react-router-dom'
import { usePosts } from '@/hooks/usePosts'
import { Badge } from '@/components/ui/badge'
import { Heart } from 'lucide-react'

export function BlogSection({ onOpenPost }: { onOpenPost: (post: Record<string, unknown>) => void }) {
  const { posts, loading, error } = usePosts()
  const latest = posts.slice(0, 3)

  return (
    <section id="blog" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">News &amp; Articles</p>
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
              Latest from Blog
            </span>
          </h2>
        </div>

        {loading && <div className="flex justify-center"><span className="loader" /></div>}
        {error && <p className="text-center text-red-400">Could not load. Ensure API is running.</p>}

        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latest.map(post => (
              <div
                key={post.id}
                onClick={() => onOpenPost(post as unknown as Record<string, unknown>)}
                className="group relative overflow-hidden rounded-xl border border-border bg-card transition-all duration-500 hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/5 cursor-pointer"
              >
                <div className="aspect-video bg-gradient-to-br from-primary/10 to-blue-500/10 flex items-center justify-center overflow-hidden relative">
                  {post.image_url && post.image_url !== '#' ? (
                    <img src={post.image_url} alt={post.title} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-muted-foreground text-sm">No image</span>
                  )}
                  <div className="absolute top-2 left-2 px-2 py-1 rounded-md bg-background/80 backdrop-blur text-xs">
                    <p className="font-bold text-foreground">{new Date(post.created_at).getDate()}</p>
                    <p className="text-muted-foreground">{new Date(post.created_at).toLocaleDateString('en-US', { month: 'short' })}</p>
                  </div>
                </div>
                <div className="p-4">
                  <Badge variant="secondary" className="mb-2">{post.category}</Badge>
                  <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">{post.title}</h3>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{post.author}</span>
                    <span className="flex items-center gap-1"><Heart className="w-3 h-3" /> {post.likes_count}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="text-center mt-8">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-primary hover:underline text-sm"
          >
            Read More Articles &rarr;
          </Link>
        </div>
      </div>
    </section>
  )
}