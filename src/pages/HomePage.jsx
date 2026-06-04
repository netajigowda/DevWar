import {
  CTA,
  Features,
  GradientOrbs,
  Hero,
  Leaderboard,
  Particles,
  Stats,
} from '@/components/landing'

export function HomePage() {
  return (
    <div className="relative">
      <Particles />
      <GradientOrbs />
      <Hero />
      <Stats />
      <Features />
      <Leaderboard />
      <CTA />
    </div>
  )
}
