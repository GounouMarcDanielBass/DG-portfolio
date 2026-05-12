const skills = [
  { name: 'Mobile Development (Flutter & Dart)', level: 95 },
  { name: 'Full-Stack Development (React, Node.js, MySQL)', level: 90 },
  { name: 'AI & Machine Learning (Python)', level: 85 },
]

export function About() {
  return (
    <section id="about" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">About Me</p>
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
              I develop software that helps people
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-border bg-card">
              <div className="w-full h-full bg-gradient-to-br from-primary/10 to-blue-500/10 flex items-center justify-center text-muted-foreground">
                <span className="text-sm">Image placeholder</span>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 px-4 py-2 rounded-xl border border-border bg-card shadow-lg">
              <p className="text-2xl font-bold text-primary">4+</p>
              <p className="text-xs text-muted-foreground">Years Exp</p>
            </div>
          </div>

          <div className="space-y-8">
            <p className="text-muted-foreground leading-relaxed">
              Motivated Software Engineering graduate with strong experience in AI, mobile development,
              and environmental projects. Passionate about using technology to solve air pollution
              problems in Africa. I built AERIS, a real air quality system that helps families breathe
              safer air. I am ready to learn Artificial Intelligence at Master level and create useful
              solutions for my country.
            </p>

            <div className="p-4 rounded-xl border border-border bg-card">
              <h3 className="text-sm font-semibold text-foreground mb-3">Biography</h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><span className="text-muted-foreground">Name:</span> <span className="text-foreground">Gounou Marc Daniel</span></div>
                <div><span className="text-muted-foreground">Email:</span> <span className="text-foreground">gounounoubissiemarcdaniel@gmail.com</span></div>
                <div><span className="text-muted-foreground">Phone:</span> <span className="text-foreground">+237 695 469 798</span></div>
                <div><span className="text-muted-foreground">Interest:</span> <span className="text-foreground">Professional Musician</span></div>
              </div>
            </div>

            <div className="p-4 rounded-xl border border-border bg-card">
              <h3 className="text-sm font-semibold text-foreground mb-3">Skills</h3>
              <div className="space-y-4">
                {skills.map(skill => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">{skill.name}</span>
                      <span className="text-primary">{skill.level}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-secondary overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-primary to-blue-400 transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}