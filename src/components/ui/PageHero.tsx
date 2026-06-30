import type { ReactNode } from 'react'

export function PageHero({
  label,
  title,
  description,
  children,
  variant = 'dark',
}: {
  label: string
  title: string
  description?: string
  children?: ReactNode
  variant?: 'dark' | 'lavender' | 'cream'
}) {
  const variants = {
    dark: 'bg-charcoal-dark text-paper',
    lavender: 'bg-lavender text-charcoal-dark',
    cream: 'bg-cream text-charcoal-dark',
  }

  return (
    <section className={`grain relative overflow-hidden px-6 py-14 sm:px-10 sm:py-20 lg:px-14 ${variants[variant]}`}>
      <div className="relative max-w-4xl">
        <p className="label-tag">{label}</p>
        <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">{title}</h1>
        {description && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed opacity-80 sm:text-lg">{description}</p>
        )}
        {children}
      </div>
      <div
        className="pointer-events-none absolute -right-20 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-bloom/20 blur-3xl"
        aria-hidden
      />
    </section>
  )
}
