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

export function SignupForm() {
  const location = useLocation()
  const { error, isLoading } = useAuth()
  const { signup, loginWithGoogle, clearError } = useAuthActions()

  const [displayName, setDisplayName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})
  const [oauthLoading, setOauthLoading] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')

  const from = location.state?.from?.pathname ?? ROUTES.DASHBOARD

  const validate = () => {
    const errs = {}
    if (!displayName.trim()) errs.displayName = 'Display name is required'
    if (!email.trim()) errs.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(email)) errs.email = 'Enter a valid email'
    if (!password) errs.password = 'Password is required'
    else if (password.length < 6) errs.password = 'At least 6 characters'
    if (password !== confirmPassword) errs.confirmPassword = 'Passwords do not match'
    setFieldErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    clearError()
    setSuccessMessage('')
    if (!validate()) return

    const result = await signup(
      email.trim(),
      password,
      { full_name: displayName.trim() },
      { redirectTo: from },
    )

    if (result?.needsEmailConfirmation) {
      setSuccessMessage('Check your inbox to confirm your account, then sign in.')
    }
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

      {successMessage && (
        <div className="mb-4 rounded-lg border border-neon-green/40 bg-neon-green/10 px-4 py-3">
          <p className="font-mono text-sm text-neon-green">{successMessage}</p>
        </div>
      )}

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
          label="Display name"
          name="displayName"
          autoComplete="name"
          placeholder="cyber_nova"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          error={fieldErrors.displayName}
          disabled={isLoading}
        />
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
          autoComplete="new-password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={fieldErrors.password}
          hint="Minimum 6 characters"
          disabled={isLoading}
        />
        <Input
          label="Confirm password"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          placeholder="••••••••"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={fieldErrors.confirmPassword}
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
              Creating account…
            </span>
          ) : (
            'Create account'
          )}
        </Button>
      </form>

      <p className="mt-4 text-center font-mono text-[10px] text-void-500 leading-relaxed">
        By signing up you agree to our Terms of Service and Privacy Policy.
      </p>

      <p className="mt-4 text-center font-body text-sm text-void-400">
        Already have an account?{' '}
        <Link
          to={ROUTES.LOGIN}
          state={location.state}
          className="text-neon-cyan hover:text-neon-cyan-dim font-semibold"
        >
          Sign in
        </Link>
      </p>
    </AuthCard>
  )
}
