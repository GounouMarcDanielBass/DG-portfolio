import { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useProfile } from '@/hooks/useProfile'
import { supabase } from '@/lib/supabase'

export default function Settings() {
  const { user } = useAuth()
  const { profile, loading, updateProfile } = useProfile(user?.id)
  const [fullName, setFullName] = useState('')
  const [avatarFile, setAvatarFile] = useState<File | null>(null)
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null)
  const [newPassword, setNewPassword] = useState('')
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setAvatarFile(file)
    setAvatarPreview(URL.createObjectURL(file))
  }

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setMessage('')

    try {
      let avatar_url = profile?.avatar_url || ''

      if (avatarFile) {
        const formData = new FormData()
        formData.append('image', avatarFile)
        const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:4000/api'}/upload`, { method: 'POST', body: formData })
        const data = await res.json()
        avatar_url = data.imageUrl
      }

      if (user?.id) {
        await updateProfile({ full_name: fullName || profile?.full_name || '', avatar_url })
      }
      setMessage('Profile updated successfully!')
    } catch {
      setMessage('Failed to update profile.')
    }
    setSaving(false)
  }

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setMessage('')

    const { error } = await supabase.auth.updateUser({ password: newPassword })
    if (error) {
      setMessage(error.message)
    } else {
      setMessage('Password updated successfully!')
      setNewPassword('')
    }
    setSaving(false)
  }

  if (loading) return <div className="flex justify-center py-20"><span className="loader" /></div>

  return (
    <div className="py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <h1 className="text-3xl font-bold font-serif tracking-tight text-foreground mb-8">Settings</h1>

        {message && (
          <p className={`text-sm mb-4 ${message.includes('success') ? 'text-green-400' : 'text-red-400'}`}>{message}</p>
        )}

        <div className="p-6 rounded-xl border border-border bg-card mb-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Profile</h2>
          <form onSubmit={handleProfileSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-muted-foreground mb-1">Email</label>
              <input value={user?.email || ''} disabled
                className="w-full px-3 py-2 rounded-lg bg-secondary border border-input text-muted-foreground text-sm" />
            </div>
            <div>
              <label className="block text-sm text-muted-foreground mb-1">Full Name</label>
              <input
                value={fullName || profile?.full_name || ''}
                onChange={e => setFullName(e.target.value)}
                placeholder="Your full name"
                className="w-full px-3 py-2 rounded-lg bg-secondary border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label className="block text-sm text-muted-foreground mb-1">Avatar</label>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-secondary overflow-hidden border border-border">
                  {avatarPreview || profile?.avatar_url ? (
                    <img src={avatarPreview || profile?.avatar_url} alt="Avatar" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground text-lg font-bold">
                      {user?.email?.[0].toUpperCase() || '?'}
                    </div>
                  )}
                </div>
                <input type="file" accept="image/*" onChange={handleAvatarChange}
                  className="text-sm text-muted-foreground file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-sm file:bg-primary file:text-primary-foreground hover:file:opacity-90" />
              </div>
            </div>
            <button type="submit" disabled={saving}
              className="px-6 py-2 rounded-lg bg-primary text-primary-foreground text-sm hover:opacity-90 disabled:opacity-50 cursor-pointer">
              {saving ? 'Saving...' : 'Save Profile'}
            </button>
          </form>
        </div>

        <div className="p-6 rounded-xl border border-border bg-card">
          <h2 className="text-lg font-semibold text-foreground mb-4">Password</h2>
          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-muted-foreground mb-1">New Password</label>
              <input
                type="password"
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                className="w-full px-3 py-2 rounded-lg bg-secondary border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <button type="submit" disabled={saving || !newPassword}
              className="px-6 py-2 rounded-lg bg-primary text-primary-foreground text-sm hover:opacity-90 disabled:opacity-50 cursor-pointer">
              {saving ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}