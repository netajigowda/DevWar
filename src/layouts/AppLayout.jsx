import { Outlet } from 'react-router-dom'
import { Footer, Header } from '@/components'
import { Toaster } from '@/components/ui/Toaster'

export function AppLayout() {
  return (
    <div className="scan-overlay flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Toaster />
      <Footer />
    </div>
  )
}
