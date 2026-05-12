import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useProjects } from '@/hooks/useProjects'
import { useSpecializations } from '@/hooks/useSpecializations'
import { ProjectModal } from '@/components/shared/ProjectModal'
import { Badge } from '@/components/ui/badge'
import { Home } from 'lucide-react'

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
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <Home className="w-3.5 h-3.5" />
            <span>/</span>
            <span className="text-foreground">Portfolio</span>
          </div>
          <div className="flex items-center gap-4">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">Project Archive</h1>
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
                  <div
                    key={project.id}
                    onClick={() => setSelectedProject(project as unknown as Record<string, unknown>)}
                    className="group relative overflow-hidden rounded-xl border border-border bg-card transition-all duration-500 hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/5 cursor-pointer"
                  >
                    <div className="aspect-video bg-gradient-to-br from-primary/10 to-blue-500/10">
                      {project.image_url && project.image_url !== '#' ? (
                        <img src={project.image_url} alt={project.title} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-muted-foreground text-sm">No image</div>
                      )}
                    </div>
                    <div className="p-4">
                      <Badge variant="secondary" className="mb-2">{project.category}</Badge>
                      <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech_stack?.split(',').map((tech: string) => (
                          <span key={tech.trim()} className="text-xs px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">{tech.trim()}</span>
                        ))}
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

      <ProjectModal open={!!selectedProject} onClose={() => setSelectedProject(null)} project={selectedProject} />
    </div>
  )
}