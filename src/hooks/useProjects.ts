import { useState, useEffect } from 'react'
import { api } from '../lib/api'

export interface Project {
  id: string
  title: string
  category: string
  description: string
  image_url: string
  project_url: string
  tech_stack: string
  github_url: string
  created_at: string
}

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    api.getProjects()
      .then(data => { setProjects(data); setLoading(false) })
      .catch(err => { setError(err.message); setLoading(false) })
  }, [])

  return { projects, loading, error }
}