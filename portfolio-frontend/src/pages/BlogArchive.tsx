import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { usePosts } from '@/hooks/usePosts'
import { useSpecializations } from '@/hooks/useSpecializations'
import { BlogModal } from '@/components/shared/BlogModal'
import { Badge } from '@/components/ui/badge'
import { Heart, Home } from 'lucide-react'

const ITEMS_PER_PAGE = 6

export default function BlogArchive() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { posts, loading, error } = usePosts()
  const { specs } = useSpecializations()
  const [selectedPost, setSelectedPost] = useState<Record<string, unknown> | null>(null)

  const activeCategory = searchParams.get('category') || 'all'

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return posts
    return posts.filter(p => p.category?.toLowerCase() === activeCategory.toLowerCase())
  }, [posts, activeCategory])

  const [page, setPage] = useState(1)
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const paged = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)

  const handleCategoryChange = (category: string) => {
    setPage(1)
    if (category === 'all') {
      setSearchParams({})
    } else {
      setSearchParams({ category })
    }
  }

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <Home className="w-3.5 h-3.5" />
            <span>/</span>
            <span className="text-foreground">Blog</span>
          </div>
          <div className="flex items-center gap-4">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">Blog Archive</h1>
            <Badge className="text-sm">Articles &amp; Insights</Badge>
          </div>
        </div>

        <div className="mb-8">
          <select
            value={activeCategory}
            onChange={e => handleCategoryChange(e.target.value)}
            className="px-4 py-2.5 rounded-lg bg-secondary border border-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
          >
            <option value="all">All Categories</option>
            {specs.map(spec => (
              <option key={spec.id} value={spec.slug}>{spec.title}</option>
            ))}
          </select>
        </div>

        {loading && <div className="flex justify-center py-20"><span className="loader" /></div>}
        {error && <p className="text-center text-red-400 py-20">Could not load. Ensure API is running.</p>}

        {!loading && !error && (
          <>
            {paged.length === 0 ? (
              <p className="text-center text-muted-foreground py-20">No posts found.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {paged.map(post => (
                  <div
                    key={post.id}
                    onClick={() => setSelectedPost(post as unknown as Record<string, unknown>)}
                    className="group relative overflow-hidden rounded-xl border border-border bg-card transition-all duration-500 hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/5 cursor-pointer"
                  >
                    <div className="aspect-video bg-gradient-to-br from-primary/10 to-blue-500/10 relative">
                      {post.image_url && post.image_url !== '#' ? (
                        <img src={post.image_url} alt={post.title} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-muted-foreground text-sm">No image</div>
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
                        <span className="flex items-center gap-1"><Heart className="w-3 h-3" />{post.likes_count}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-10">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`w-9 h-9 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                      p === page
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      <BlogModal open={!!selectedPost} onClose={() => setSelectedPost(null)} post={selectedPost} />
    </div>
  )
}