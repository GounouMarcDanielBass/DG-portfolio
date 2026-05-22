import { useState, useEffect } from 'react'
import { api } from '../lib/api'

export interface Profile {
  id: string
  full_name: string
  avatar_url: string
  username: string
  website: string
  updated_at: string
}

export function useProfile(userId: string | undefined) {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!userId) return
    setLoading(true)
    api.getProfile(userId)
      .then(data => setProfile(data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [userId])

  const updateProfile = async (data: Partial<Profile>) => {
    if (!userId) return
    const updated = await api.updateProfile(userId, data)
    setProfile(updated)
  }

  return { profile, loading, updateProfile }
}