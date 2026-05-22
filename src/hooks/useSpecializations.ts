import { useState, useEffect } from 'react'
import { api } from '../lib/api'

export interface Specialization {
  id: string
  title: string
  slug: string
  description: string
  icon: string
  project_count?: number
}

export function useSpecializations(withStats = false) {
  const [specs, setSpecs] = useState<Specialization[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetcher = withStats ? api.getSpecializationStats() : api.getSpecializations()
    fetcher
      .then(data => { setSpecs(data); setLoading(false) })
      .catch(err => { setError(err.message); setLoading(false) })
  }, [withStats])

  return { specs, loading, error }
}