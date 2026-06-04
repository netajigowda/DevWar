import { AuthShell, SignupForm } from '@/features/auth/components'

export function SignupPage() {
  return (
    <AuthShell
      title="Join the arena"
      subtitle="Create your account and start your first ranked battle."
    >
      <SignupForm />
    </AuthShell>
  )
}
