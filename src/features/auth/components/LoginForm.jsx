import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ROUTES } from '@/constants'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { useAuthActions } from '@/features/auth/hooks/useAuthActions'
import { AuthCard } from './AuthCard'
import { AuthError } from './AuthError'
import { GoogleOAuthButton } from './GoogleOAuthButton'

export function LoginForm() {
  const location = useLocation()
  const { error, isLoading } = useAuth()
  const { login, loginWithGoogle, clearError } = useAuthActions()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})
  const [oauthLoading, setOauthLoading] = useState(false)

  const from = location.state?.from?.pathname ?? ROUTES.DASHBOARD

  const validate = () => {
    const errs = {}
    if (!email.trim()) errs.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(email)) errs.email = 'Enter a valid email'
    if (!password) errs.password = 'Password is required'
    setFieldErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    clearError()
    if (!validate()) return
    await login(email.trim(), password, { redirectTo: from })
  }

  const handleGoogle = async () => {
    clearError()
    setOauthLoading(true)
    try {
      await loginWithGoogle()
    } finally {
      setOauthLoading(false)
    }
  }

  return (
    <AuthCard>
      <AuthError message={error} />

      <GoogleOAuthButton
        onClick={handleGoogle}
        loading={oauthLoading}
        disabled={isLoading}
      />

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border-subtle" />
        </div>
        <div className="relative flex justify-center">
          <span className="bg-void-900 px-3 font-mono text-[10px] uppercase tracking-[0.2em] text-void-500">
            or email
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <Input
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={fieldErrors.email}
          disabled={isLoading}
        />
        <Input
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={fieldErrors.password}
          disabled={isLoading}
        />

        <Button
          type="submit"
          className="glow-btn-cyan w-full"
          size="lg"
          disabled={isLoading || oauthLoading}
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <span className="size-4 animate-spin rounded-full border-2 border-neon-cyan/30 border-t-neon-cyan" />
              Signing in…
            </span>
          ) : (
            'Sign in'
          )}
        </Button>
      </form>

      <p className="mt-6 text-center font-body text-sm text-void-400">
        No account?{' '}
        <Link
          to={ROUTES.SIGNUP}
          state={location.state}
          className="text-neon-cyan hover:text-neon-cyan-dim font-semibold"
        >
          Create one
        </Link>
      </p>
    </AuthCard>
  )
}
