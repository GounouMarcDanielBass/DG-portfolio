import { useNavigate } from 'react-router-dom'
import { useSpecializations } from '@/hooks/useSpecializations'
import { Code, Cpu, Database, Cloud, Globe, Shield, Smartphone, Palette } from 'lucide-react'
import { useThemeContext } from '@/contexts/ThemeContext'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  'code': Code, 'cpu': Cpu, 'database': Database, 'cloud': Cloud,
  'globe': Globe, 'shield': Shield, 'smartphone': Smartphone, 'palette': Palette,
}

function getIcon(iconName?: string) {
  if (!iconName) return <Code className="w-5 h-5" />
  const Icon = iconMap[iconName.toLowerCase()] || Code
  return <Icon className="w-5 h-5" />
}

export function Specializations() {
  const { specs, loading, error } = useSpecializations(true)
  const { theme } = useThemeContext()
  const navigate = useNavigate()
  const isDark = theme === 'dark'

  return (
    <section id="services" className="py-16 relative z-10">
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 max-w-6xl mx-auto">
            {specs.map((spec) => (
              <div
                key={spec.id}
                onClick={() => navigate(`/projects?category=${spec.slug}`)}
                className="group relative w-full h-[270px] transition-all duration-500 cursor-pointer"
              >
                <span
                  className="absolute top-0 left-[30px] w-1/2 h-full rounded-lg transform skew-x-[15deg] transition-all duration-500 group-hover:skew-x-0 group-hover:left-[12px] group-hover:w-[calc(100%-60px)]"
                  style={{
                    background: isDark
                      ? 'linear-gradient(315deg, rgba(255,255,255,0.12), rgba(255,255,255,0.04))'
                      : 'linear-gradient(315deg, rgba(0,0,0,0.10), rgba(0,0,0,0.03))'
                  }}
                />
                <span
                  className="absolute top-0 left-[30px] w-1/2 h-full rounded-lg transform skew-x-[15deg] blur-[20px] transition-all duration-500 group-hover:skew-x-0 group-hover:left-[12px] group-hover:w-[calc(100%-60px)]"
                  style={{
                    background: isDark
                      ? 'linear-gradient(315deg, rgba(255,255,255,0.08), transparent)'
                      : 'linear-gradient(315deg, rgba(0,0,0,0.06), transparent)'
                  }}
                />

                <span className="pointer-events-none absolute inset-0 z-10">
                  <span
                    className="absolute top-0 left-0 w-0 h-0 rounded-lg opacity-0 backdrop-blur-[10px] transition-all duration-500 animate-blob group-hover:top-[-30px] group-hover:left-[30px] group-hover:w-[80px] group-hover:h-[80px] group-hover:opacity-100"
                    style={{ background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)' }}
                  />
                  <span
                    className="absolute bottom-0 right-0 w-0 h-0 rounded-lg opacity-0 backdrop-blur-[10px] transition-all duration-500 animate-blob animation-delay-1000 group-hover:bottom-[-30px] group-hover:right-[30px] group-hover:w-[80px] group-hover:h-[80px] group-hover:opacity-100"
                    style={{ background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)' }}
                  />
                </span>

                <div
                  className="relative z-20 left-0 p-[16px_24px] backdrop-blur-[10px] shadow-lg rounded-lg transition-all duration-500 group-hover:left-[-16px] group-hover:p-[30px_24px] h-full flex flex-col justify-center"
                  style={{
                    background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)',
                    color: isDark ? 'white' : '#0a0a0a',
                  }}
                >
                  <div className="mb-3" style={{ color: isDark ? 'rgba(255,255,255,0.8)' : 'rgba(0,0,0,0.7)' }}>
                    {getIcon(spec.icon)}
                  </div>
                  <h3 className="text-lg font-bold mb-1">{spec.title}</h3>
                  <p className="text-xs leading-relaxed" style={{ color: isDark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.65)' }}>
                    {spec.description}
                  </p>
                  {spec.project_count !== undefined && spec.project_count > 0 && (
                    <span
                      className="inline-block mt-3 text-[10px] font-bold px-2.5 py-1 rounded-full w-fit"
                      style={{
                        background: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.1)',
                        color: isDark ? 'white' : '#0a0a0a',
                      }}
                    >
                      {spec.project_count} {spec.project_count === 1 ? 'Project' : 'Projects'}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translateY(8px); }
          50% { transform: translate(-8px); }
        }
        .animate-blob { animation: blob 2s ease-in-out infinite; }
        .animation-delay-1000 { animation-delay: -1s; }
      `}</style>
    </section>
  )
}