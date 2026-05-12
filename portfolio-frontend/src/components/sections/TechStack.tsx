const technologies = [
  { name: 'Flutter', icon: 'flutter' },
  { name: 'React', icon: 'react' },
  { name: 'Node.js', icon: 'nodejs' },
  { name: 'Python', icon: 'python' },
  { name: 'MySQL', icon: 'mysql' },
  { name: 'Supabase', icon: 'supabase' },
  { name: 'Arduino', icon: 'arduino' },
  { name: 'Docker', icon: 'docker' },
  { name: 'Firebase', icon: 'firebase' },
  { name: 'TailwindCSS', icon: 'tailwindcss' },
  { name: 'GitHub', icon: 'github' },
  { name: 'AWS', icon: 'amazonwebservices' },
]

import { SectionHeading } from '@/components/shared/SectionHeading'

const deviconBase = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons'

export function TechStack() {
  return (
    <section className="py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-12">
        <SectionHeading subtitle="Tools I Use" title="My Professional Tech Stack &amp; Tools" />
      </div>

      <div className="relative">
        <div className="flex gap-16 animate-marquee" style={{ width: 'max-content' }}>
          {[...technologies, ...technologies].map((tech, idx) => (
            <div
              key={`${tech.name}-${idx}`}
              className="flex flex-col items-center gap-2 min-w-[100px]"
            >
              <img
                src={`${deviconBase}/${tech.icon}/${tech.icon}-original.svg`}
                alt={tech.name}
                className="w-10 h-10 transition-all duration-300"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
              />
              <span className="text-xs text-muted-foreground whitespace-nowrap">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}