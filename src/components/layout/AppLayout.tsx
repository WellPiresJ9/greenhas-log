import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Toaster } from '@/components/ui/sonner'

export function AppLayout() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="p-4 md:p-6">
        <Outlet />
      </main>
      <Toaster richColors position="top-right" />
    </div>
  )
}
