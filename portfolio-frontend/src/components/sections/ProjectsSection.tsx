import { Link } from 'react-router-dom'
import { useProjects } from '@/hooks/useProjects'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, ExternalLink, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

export function ProjectsSection({ onOpenProject }: { onOpenProject: (project: Record<string, unknown>) => void }) {
  const { projects, loading, error } = useProjects()
  const latest = projects.slice(0, 3)

  return (
    <section id="portfolio" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="font-mono text-xs text-muted-foreground/50 tracking-wider mb-3 transition-all duration-300 hover:text-primary hover:drop-shadow-[0_0_6px_var(--primary)] cursor-default">
            ls ./projects
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
              Featured Work
            </span>
          </h2>
        </div>

        {loading && <div className="flex justify-center"><span className="loader" /></div>}
        {error && <p className="text-center text-red-400">Could not load. Ensure API is running.</p>}

        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latest.map(project => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-sm transition-all duration-500 ease-in-out hover:-translate-y-2 hover:shadow-xl"
                onClick={() => onOpenProject(project as unknown as Record<string, unknown>)}
              >
                <div className="aspect-video overflow-hidden relative">
                  {project.image_url && project.image_url !== '#' ? (
                    <img src={project.image_url} alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110" />
                  ) : (
                    <div className="h-full w-full bg-gradient-to-br from-primary/10 to-primary/10 flex items-center justify-center text-muted-foreground text-sm">
                      No image
                    </div>
                  )}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-0 bg-background/60 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <div className="flex gap-3">
                      <motion.span
                        initial={{ y: -20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        className="bg-background/90 text-foreground px-3 py-1.5 rounded-lg font-medium shadow-lg cursor-pointer text-sm"
                        onClick={(e) => { e.stopPropagation(); onOpenProject(project as unknown as Record<string, unknown>) }}
                      >
                        View Details
                      </motion.span>
                      {project.project_url && project.project_url !== '#' && (
                        <motion.a
                          initial={{ y: -20, opacity: 0 }}
                          whileInView={{ y: 0, opacity: 1 }}
                          href={project.project_url as string}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-primary/90 text-primary-foreground px-3 py-1.5 rounded-lg font-medium shadow-lg text-sm flex items-center gap-1.5"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ExternalLink className="w-3.5 h-3.5" /> Live
                        </motion.a>
                      )}
                    </div>
                  </motion.div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <Badge variant="secondary" className="mb-2 w-fit">{project.category}</Badge>
                  <h3 className="text-lg font-semibold transition-colors duration-300 group-hover:text-primary">
                    {project.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground line-clamp-2">
                    {project.description}
                  </p>

                  <div className="flex items-center justify-between mt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech_stack?.split(',').slice(0, 3).map((tech: string) => (
                        <span key={tech.trim()} className="text-xs px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">
                          {tech.trim()}
                        </span>
                      ))}
                      {(project.tech_stack?.split(',').length || 0) > 3 && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">
                          +{project.tech_stack.split(',').length - 3}
                        </span>
                      )}
                    </div>

                    <span
                      onClick={(e) => { e.stopPropagation(); onOpenProject(project as unknown as Record<string, unknown>) }}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-primary transition-all duration-300 hover:underline cursor-pointer"
                    >
                      View <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        <div className="text-center mt-10">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-primary hover:underline text-sm"
          >
            <Sparkles className="w-4 h-4" /> View All Projects &rarr;
          </Link>
        </div>
      </div>
    </section>
  )
}