import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Navbar } from './Navbar'
import { SideNav } from './SideNav'
import { Footer } from './Footer'
import { AuthModal } from '@/components/shared/AuthModal'
import { ParticleWave } from '@/components/shared/ParticleWave'
import { CustomCursor } from '@/components/shared/CustomCursor'

export function Layout() {
  const [authOpen, setAuthOpen] = useState(false)

  return (
    <div className="min-h-screen flex flex-col relative">
      <ParticleWave />
      <CustomCursor />
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar onOpenAuth={() => setAuthOpen(true)} />
        <SideNav />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  )
}