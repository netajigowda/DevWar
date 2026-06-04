import { RouterProvider } from 'react-router-dom'
import { router } from '@/routes'
import { AppProvider } from '@/store'
import { AuthProvider } from '@/features/auth'

export default function App() {
  return (
    <AppProvider>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </AppProvider>
  )
}
