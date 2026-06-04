import { Link } from 'react-router-dom'
import { Button } from '@/components'
import { ROUTES } from '@/constants'

export function NotFoundPage() {
  return (
    <section className="container-app flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="font-mono text-6xl font-bold text-neon-cyan/30">404</p>
      <h1 className="heading-display mt-4 text-void-100">Signal Lost</h1>
      <p className="mt-4 max-w-md text-void-300">
        The route you requested does not exist in this sector.
      </p>
      <Link to={ROUTES.HOME} className="mt-8">
        <Button>Return Home</Button>
      </Link>
    </section>
  )
}
