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
          <p className="font-mono text-xs text-muted-foreground/50 tracking-wider mb-3 transition-all duration-300 hover:text-primary hover:drop-shadow-[0_0_6px_var(--primary)] cursor-default">
            {'//'} about_me
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold">
            <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
              I craft intelligent software that solves real problems&nbsp;&mdash; from code to clean air.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-border bg-card">
              <div className="w-full h-full bg-gradient-to-br from-primary/10 to-primary/10 flex items-center justify-center text-muted-foreground">
                <span className="text-sm">Image placeholder</span>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 px-4 py-2 rounded-xl border border-border bg-card shadow-lg">
              <p className="text-2xl font-bold font-display text-primary">4+</p>
              <p className="text-xs text-muted-foreground">Years Exp</p>
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-muted-foreground leading-relaxed text-base">
              I&apos;m a Software Engineering graduate from Cameroon, specialized in AI and mobile development.
              My work bridges the gap between cutting-edge AI and everyday human needs &mdash; whether building
              real-time air quality systems or cross-platform mobile experiences.
            </p>

            <p className="text-muted-foreground leading-relaxed text-base">
              I speak Flutter, React, Node.js, Python, and AI/ML &mdash; but I care more about what they build
              than the tools themselves. My current focus is using AI to tackle environmental challenges in Africa.
            </p>

            <p className="text-muted-foreground leading-relaxed text-base">
              What drives me? Clean code that ships. Interfaces that feel intuitive.
              And technology that serves people who actually need it &mdash; not just those who can afford it.
              I&apos;m currently pursuing a Master&apos;s in Artificial Intelligence to deepen that mission.
            </p>

            <p className="text-muted-foreground leading-relaxed text-base">
              When I&apos;m not training models or debugging state, I&apos;m making music as a professional musician.
              I believe creativity and logic are the same thing &mdash; just in different languages.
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
