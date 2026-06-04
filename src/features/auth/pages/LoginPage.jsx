import { AuthShell, LoginForm } from '@/features/auth/components'

export function LoginPage() {
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to enter the arena and continue your climb."
    >
      <LoginForm />
    </AuthShell>
  )
}
