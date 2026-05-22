import { useState } from 'react'
import { Hero } from '../components/sections/Hero'
import { Specializations } from '../components/sections/Specializations'
import { About } from '../components/sections/About'
import { ProjectsSection } from '../components/sections/ProjectsSection'
import { Testimonials } from '../components/sections/Testimonials'
import { TechStack } from '../components/sections/TechStack'
import { BlogSection } from '../components/sections/BlogSection'
import { Contact } from '../components/sections/Contact'
import { ProjectModal } from '../components/shared/ProjectModal'
import { BlogModal } from '../components/shared/BlogModal'

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Record<string, unknown> | null>(null)
  const [selectedPost, setSelectedPost] = useState<Record<string, unknown> | null>(null)

  return (
    <>
      <Hero />
      <Specializations />
      <About />
      <ProjectsSection onOpenProject={setSelectedProject} />
      <Testimonials />
      <TechStack />
      <BlogSection onOpenPost={setSelectedPost} />
      <Contact />

      <ProjectModal
        open={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        project={selectedProject}
      />
      <BlogModal
        open={!!selectedPost}
        onClose={() => setSelectedPost(null)}
        post={selectedPost}
      />
    </>
  )
}