import { Link } from 'react-router-dom'
import { useProjects } from '@/hooks/useProjects'
import { Badge } from '@/components/ui/badge'

export function ProjectsSection({ onOpenProject }: { onOpenProject: (project: Record<string, unknown>) => void }) {
  const { projects, loading, error } = useProjects()
  const latest = projects.slice(0, 3)

  return (
    <section id="portfolio" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">Recent Work</p>
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
              Showcasing My Projects
            </span>
          </h2>
        </div>

        {loading && <div className="flex justify-center"><span className="loader" /></div>}
        {error && <p className="text-center text-red-400">Could not load. Ensure API is running.</p>}

        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latest.map(project => (
              <div
                key={project.id}
                onClick={() => onOpenProject(project as unknown as Record<string, unknown>)}
                className="group relative overflow-hidden rounded-xl border border-border bg-card transition-all duration-500 hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/5 cursor-pointer"
              >
                <div className="aspect-video bg-gradient-to-br from-primary/10 to-blue-500/10 flex items-center justify-center overflow-hidden">
                  {project.image_url && project.image_url !== '#' ? (
                    <img src={project.image_url} alt={project.title} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-muted-foreground text-sm">No image</span>
                  )}
                </div>
                <div className="p-4">
                  <Badge variant="secondary" className="mb-2">{project.category}</Badge>
                  <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech_stack?.split(',').map((tech: string) => (
                      <span key={tech.trim()} className="text-xs px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">
                        {tech.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="text-center mt-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-primary hover:underline text-sm"
          >
            View All Projects &rarr;
          </Link>
        </div>
      </div>
    </section>
  )
}