import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useProjects } from '@/hooks/useProjects'
import { useSpecializations } from '@/hooks/useSpecializations'
import { ProjectModal } from '@/components/shared/ProjectModal'
import { Badge } from '@/components/ui/badge'
import { Home, ArrowRight, ExternalLink } from 'lucide-react'
import { motion } from 'framer-motion'

const ITEMS_PER_PAGE = 6

export default function ProjectsArchive() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { projects, loading, error } = useProjects()
  const { specs } = useSpecializations()
  const [selectedProject, setSelectedProject] = useState<Record<string, unknown> | null>(null)

  const activeCategory = searchParams.get('category') || 'all'

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return projects
    return projects.filter(p => p.category?.toLowerCase() === activeCategory.toLowerCase())
  }, [projects, activeCategory])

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
            <span className="text-foreground">Portfolio</span>
          </div>
          <div className="flex items-center gap-4">
            <h1 className="text-3xl md:text-4xl font-bold font-serif tracking-tight bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">Project Archive</h1>
            <Badge className="text-sm">{filtered.length} Projects</Badge>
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
              <p className="text-center text-muted-foreground py-20">No projects found.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {paged.map(project => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                    className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-500 ease-in-out hover:-translate-y-2 hover:shadow-xl"
                    onClick={() => setSelectedProject(project as unknown as Record<string, unknown>)}
                  >
                    <div className="aspect-video overflow-hidden relative">
                      {project.image_url && project.image_url !== '#' ? (
                        <img src={project.image_url} alt={project.title}
                          className="h-full w-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110" />
                      ) : (
                        <div className="h-full w-full bg-gradient-to-br from-primary/10 to-blue-500/10 flex items-center justify-center text-muted-foreground text-sm">No image</div>
                      )}
                      <div className="absolute inset-0 bg-background/60 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="flex gap-3">
                          <span className="bg-white/90 text-gray-900 px-3 py-1.5 rounded-lg font-medium shadow-lg text-sm">View Details</span>
                          {project.project_url && project.project_url !== '#' && (
                            <span className="bg-blue-600 text-white px-3 py-1.5 rounded-lg font-medium shadow-lg text-sm flex items-center gap-1.5">
                              <ExternalLink className="w-3.5 h-3.5" /> Live
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <Badge variant="secondary" className="mb-2 w-fit">{project.category}</Badge>
                      <h3 className="text-lg font-semibold transition-colors duration-300 group-hover:text-primary">{project.title}</h3>
                      <p className="mt-2 flex-1 text-sm text-muted-foreground line-clamp-2">{project.description}</p>
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {project.tech_stack?.split(',').slice(0, 3).map((tech: string) => (
                          <span key={tech.trim()} className="text-xs px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">{tech.trim()}</span>
                        ))}
                        {(project.tech_stack?.split(',').length || 0) > 3 && (
                          <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">+{project.tech_stack.split(',').length - 3}</span>
                        )}
                      </div>
                    </div>
                  </motion.div>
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

      <ProjectModal open={!!selectedProject} onClose={() => setSelectedProject(null)} project={selectedProject} />
    </div>
  )
}