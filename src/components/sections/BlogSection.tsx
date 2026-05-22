import { Link } from 'react-router-dom'
import { usePosts } from '../../hooks/usePosts'
import { MoveRight, Heart, MessageCircle } from 'lucide-react'

export function BlogSection({ onOpenPost }: { onOpenPost: (post: Record<string, unknown>) => void }) {
  const { posts, loading, error } = usePosts()
  const latest = posts.slice(0, 3)

  return (
    <section id="blog" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="font-mono text-xs text-muted-foreground/50 tracking-wider mb-3 transition-all duration-300 hover:text-primary hover:drop-shadow-[0_0_6px_var(--primary)] cursor-default">
            {'//'} latest_thoughts
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
              Words &amp; Code
            </span>
          </h2>
        </div>

        {loading && <div className="flex justify-center"><span className="loader" /></div>}
        {error && <p className="text-center text-red-400">Could not load. Ensure API is running.</p>}

        {!loading && !error && latest.length > 0 && (
          <div className="relative">
            <span className="absolute -top-10 left-0 -z-50 select-none text-[180px] font-extrabold leading-[1] text-foreground/[0.025] md:text-[250px] lg:text-[400px]">
              BLOG
            </span>

            <div className="grid h-auto grid-cols-1 gap-6 md:h-[650px] md:grid-cols-2 lg:grid-cols-[1fr_0.5fr]">
              {latest.map((post, index) => {
                const isPrimary = index === 0
                return (
                  <div
                    key={post.id}
                    style={{ backgroundImage: `url(${post.image_url || ''})` }}
                    className={`group relative row-span-1 flex size-full cursor-pointer flex-col justify-end overflow-hidden rounded-2xl bg-cover bg-center bg-no-repeat p-5 text-white transition-all duration-300 hover:scale-[0.98] hover:rotate-[0.3deg]
                      ${isPrimary ? 'col-span-1 row-span-1 md:col-span-2 md:row-span-2 lg:col-span-1' : ''}
                      ${!post.image_url || post.image_url === '#' ? 'bg-gradient-to-br from-primary/20 to-primary/20' : ''}`}
                    onClick={() => onOpenPost(post as unknown as Record<string, unknown>)}
                  >
                    <div className="absolute inset-0 -z-0 h-[130%] w-full bg-gradient-to-t from-black/80 to-transparent transition-all duration-500 group-hover:h-full" />

                    <article className="relative z-0 flex items-end">
                      <div className="flex flex-1 flex-col gap-3">
                        <h1 className={`font-semibold ${isPrimary ? 'text-3xl md:text-4xl' : 'text-2xl'}`}>
                          {post.title}
                        </h1>
                        <div className="flex flex-col gap-2">
                          <span className="text-xs capitalize py-px px-2 rounded-md bg-white/40 w-fit text-white backdrop-blur-md">
                            {post.category}
                          </span>
                          <div className="flex items-center gap-3 text-sm text-white/80">
                            <span className="flex items-center gap-1">
                              <Heart className="w-3.5 h-3.5" fill="currentColor" /> {post.likes_count || 0}
                            </span>
                            <span className="flex items-center gap-1">
                              <MessageCircle className="w-3.5 h-3.5" /> {post.comments_count || 0}
                            </span>
                            {post.read_time && (
                              <span>{post.read_time} min read</span>
                            )}
                          </div>
                        </div>
                      </div>
                      <MoveRight
                        className="transition-all duration-300 group-hover:translate-x-2 flex-shrink-0 ml-4"
                        color="white"
                        width={32}
                        height={32}
                        strokeWidth={1.25}
                      />
                    </article>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        <div className="text-center mt-10">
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