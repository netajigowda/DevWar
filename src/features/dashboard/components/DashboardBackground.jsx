import { GradientOrbs } from '@/components/landing/GradientOrbs'

export function DashboardBackground() {
  return (
    <>
      <GradientOrbs />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,240,255,0.04)_0%,transparent_50%)]" />
    </>
  )
}
