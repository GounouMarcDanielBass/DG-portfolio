import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { usePosts } from '@/hooks/usePosts'
import { useSpecializations } from '@/hooks/useSpecializations'
import { BlogModal } from '@/components/shared/BlogModal'
import { Badge } from '@/components/ui/badge'
import { Heart, Home, MessageCircle, MoveRight } from 'lucide-react'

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
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <Home className="w-3.5 h-3.5" />
            <span>/</span>
            <span className="text-foreground">Blog</span>
          </div>
          <div className="flex items-center gap-4">
            <h1 className="text-3xl md:text-4xl font-bold font-serif tracking-tight bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">Blog Archive</h1>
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
                    style={{ backgroundImage: `url(${post.image_url || ''})` }}
                    onClick={() => setSelectedPost(post as unknown as Record<string, unknown>)}
                    className={`group relative flex cursor-pointer flex-col justify-end overflow-hidden rounded-[20px] bg-cover bg-center bg-no-repeat p-5 text-white transition-all duration-300 hover:scale-[0.98] h-[320px]
                      ${!post.image_url || post.image_url === '#' ? 'bg-gradient-to-br from-primary/20 to-blue-500/20' : ''}`}
                  >
                    <div className="absolute inset-0 -z-0 h-[130%] w-full bg-gradient-to-t from-black/80 to-transparent transition-all duration-500 group-hover:h-full" />

                    <article className="relative z-0 flex items-end">
                      <div className="flex flex-1 flex-col gap-2">
                        <h3 className="text-xl font-semibold">{post.title}</h3>
                        <div className="flex flex-col gap-1.5">
                          <span className="text-xs capitalize py-px px-2 rounded-md bg-white/40 w-fit text-white backdrop-blur-md">
                            {post.category}
                          </span>
                          <div className="flex items-center gap-3 text-sm text-white/80">
                            <span className="flex items-center gap-1"><Heart className="w-3.5 h-3.5" fill="currentColor" /> {post.likes_count || 0}</span>
                            <span className="flex items-center gap-1"><MessageCircle className="w-3.5 h-3.5" /> {0}</span>
                          </div>
                        </div>
                      </div>
                      <MoveRight className="transition-all duration-300 group-hover:translate-x-2 flex-shrink-0 ml-3" color="white" width={28} height={28} strokeWidth={1.25} />
                    </article>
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