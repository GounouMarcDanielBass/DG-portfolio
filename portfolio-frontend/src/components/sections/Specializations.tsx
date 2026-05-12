import { useNavigate } from 'react-router-dom'
import { useSpecializations } from '@/hooks/useSpecializations'
import { Code, Cpu, Database, Cloud, Globe, Shield, Smartphone, Palette } from 'lucide-react'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  'code': Code, 'cpu': Cpu, 'database': Database, 'cloud': Cloud,
  'globe': Globe, 'shield': Shield, 'smartphone': Smartphone, 'palette': Palette,
}

const gradients = [
  { from: '#ffbc00', to: '#ff0058' },
  { from: '#03a9f4', to: '#ff0058' },
  { from: '#4dff03', to: '#00d0ff' },
  { from: '#f472b6', to: '#8b5cf6' },
]

function getIcon(iconName?: string) {
  if (!iconName) return <Code className="w-6 h-6" />
  const Icon = iconMap[iconName.toLowerCase()] || Code
  return <Icon className="w-6 h-6" />
}

export function Specializations() {
  const { specs, loading, error } = useSpecializations(true)
  const navigate = useNavigate()

  return (
    <section id="services" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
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
          <div className="flex justify-center items-center flex-wrap gap-8">
            {specs.map((spec, idx) => {
              const g = gradients[idx % gradients.length]
              return (
                <div
                  key={spec.id}
                  onClick={() => navigate(`/projects?category=${spec.slug}`)}
                  className="group relative w-[280px] h-[340px] transition-all duration-500 cursor-pointer"
                >
                  <span
                    className="absolute top-0 left-[50px] w-1/2 h-full rounded-lg transform skew-x-[15deg] transition-all duration-500 group-hover:skew-x-0 group-hover:left-[20px] group-hover:w-[calc(100%-90px)]"
                    style={{ background: `linear-gradient(315deg, ${g.from}, ${g.to})` }}
                  />
                  <span
                    className="absolute top-0 left-[50px] w-1/2 h-full rounded-lg transform skew-x-[15deg] blur-[30px] transition-all duration-500 group-hover:skew-x-0 group-hover:left-[20px] group-hover:w-[calc(100%-90px)]"
                    style={{ background: `linear-gradient(315deg, ${g.from}, ${g.to})` }}
                  />

                  <span className="pointer-events-none absolute inset-0 z-10">
                    <span className="absolute top-0 left-0 w-0 h-0 rounded-lg opacity-0 bg-[rgba(255,255,255,0.1)] backdrop-blur-[10px] transition-all duration-500 animate-blob group-hover:top-[-50px] group-hover:left-[50px] group-hover:w-[100px] group-hover:h-[100px] group-hover:opacity-100" />
                    <span className="absolute bottom-0 right-0 w-0 h-0 rounded-lg opacity-0 bg-[rgba(255,255,255,0.1)] backdrop-blur-[10px] transition-all duration-500 animate-blob animation-delay-1000 group-hover:bottom-[-50px] group-hover:right-[50px] group-hover:w-[100px] group-hover:h-[100px] group-hover:opacity-100" />
                  </span>

                  <div className="relative z-20 left-0 p-[20px_40px] bg-[rgba(255,255,255,0.05)] backdrop-blur-[10px] shadow-lg rounded-lg text-white transition-all duration-500 group-hover:left-[-25px] group-hover:p-[60px_40px] h-full flex flex-col justify-center">
                    <div className="mb-4 text-white/90">
                      {getIcon(spec.icon)}
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{spec.title}</h3>
                    <p className="text-sm leading-relaxed text-white/80">
                      {spec.description}
                    </p>
                    {spec.project_count !== undefined && spec.project_count > 0 && (
                      <span className="inline-block mt-4 text-xs font-bold text-white bg-white/20 px-3 py-1.5 rounded-full w-fit">
                        {spec.project_count} {spec.project_count === 1 ? 'Project' : 'Projects'}
                      </span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translateY(10px); }
          50% { transform: translate(-10px); }
        }
        .animate-blob { animation: blob 2s ease-in-out infinite; }
        .animation-delay-1000 { animation-delay: -1s; }
      `}</style>
    </section>
  )
}