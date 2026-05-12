import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Navbar } from './Navbar'
import { SideNav } from './SideNav'
import { Footer } from './Footer'
import { AuthModal } from '@/components/shared/AuthModal'

export function Layout() {
  const [authOpen, setAuthOpen] = useState(false)

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onOpenAuth={() => setAuthOpen(true)} />
      <SideNav />
      <main className="flex-1 pt-16">
        <Outlet />
      </main>
      <Footer />
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  )
}