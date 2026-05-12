import { useNavigate } from 'react-router-dom'
import { useSpecializations } from '@/hooks/useSpecializations'
import { EvervaultCard } from '@/components/shared/EvervaultCard'

export function Specializations() {
  const { specs, loading, error } = useSpecializations(true)
  const navigate = useNavigate()

  return (
    <section id="services" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">What I Do</p>
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
              My Specializations
            </span>
          </h2>
        </div>

        {loading && <div className="flex justify-center"><span className="loader" /></div>}
        {error && <p className="text-center text-red-400">Could not load. Ensure API is running.</p>}

        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {specs.map(spec => (
              <div
                key={spec.id}
                onClick={() => navigate(`/projects?category=${spec.slug}`)}
                className="h-64 rounded-xl border border-border bg-card overflow-hidden hover:border-primary/30 transition-all cursor-pointer"
              >
                <EvervaultCard
                  text={spec.title}
                  description={spec.description}
                  icon={spec.icon}
                  badge={spec.project_count}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}