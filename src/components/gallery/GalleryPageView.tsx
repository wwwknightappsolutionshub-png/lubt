import Link from 'next/link'
import type { Page, SiteSetting } from '@/payload-types'
import { GalleryExplorer } from '@/components/gallery/GalleryExplorer'
import type { GalleryCategory } from '@/lib/gallery'
import { getPageHero } from '@/lib/pages'

const heroDefaults = {
  eyebrow: 'Gallery',
  title: 'Moments that matter',
  subtitle:
    'Photographs from our events, workshops and community programmes — organised by event so you can explore each story.',
  variant: 'dark' as const,
}

export function GalleryPageView({
  categories,
  settings,
  page,
}: {
  categories: GalleryCategory[]
  settings: SiteSetting | null
  page: Page | null
}) {
  const totalPhotos = categories.reduce((sum, category) => sum + category.images.length, 0)
  const hero = getPageHero(page, heroDefaults)

  return (
    <article>
      <section className="grid lg:grid-cols-2">
        <div className="grain relative flex flex-col justify-center bg-charcoal-dark px-6 py-10 pt-24 sm:px-10 sm:py-12 sm:pt-28 lg:px-14 lg:py-14">
          <p className="label-tag">{hero.eyebrow}</p>
          <h1 className="mt-4 font-display text-[clamp(2rem,5vw,3.25rem)] font-bold leading-tight text-paper">
            {hero.title}
          </h1>
          {hero.subtitle && (
            <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/70 sm:text-base">{hero.subtitle}</p>
          )}

          <div className="mt-8 grid grid-cols-3 gap-3">
            {[
              { value: String(totalPhotos), label: 'Photos' },
              { value: String(categories.length), label: 'Events' },
              { value: String(categories.filter((c) => c.eventType === 'past').length), label: 'Past' },
            ].map((stat) => (
              <div key={stat.label} className="border border-cream/10 bg-cream/5 px-3 py-3">
                <p className="font-display text-2xl font-bold text-lavender">{stat.value}</p>
                <p className="mt-1 font-ui text-[0.55rem] font-bold uppercase tracking-widest text-cream/50">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative min-h-[220px] bg-night sm:min-h-[260px] lg:min-h-0">
          <div className="service-orb absolute inset-0 bg-gradient-to-br from-lavender/20 via-bloom/10 to-charcoal-dark" />
          <div className="grain relative flex h-full flex-col justify-center px-6 py-10 sm:px-10 lg:px-14">
            <p className="font-ui text-[0.65rem] font-bold uppercase tracking-[0.3em] text-lavender/80">
              Browse by event
            </p>
            <ul className="mt-5 space-y-3">
              {categories.slice(0, 4).map((category) => (
                <li
                  key={category.slug}
                  className="flex items-center justify-between gap-4 border-b border-cream/10 pb-3 text-sm text-cream/75"
                >
                  <span className="font-display font-semibold text-paper">{category.title}</span>
                  <span className="shrink-0 font-ui text-[0.6rem] font-bold uppercase tracking-widest text-bloom">
                    {category.images.length} photos
                  </span>
                </li>
              ))}
              {categories.length === 0 && (
                <li className="text-sm text-cream/50">Event albums will be listed here.</li>
              )}
            </ul>
            <Link href="/events" className="link-arrow mt-6 inline-flex text-lavender">
              View all events <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      <GalleryExplorer categories={categories} />

      <section className="border-t border-charcoal/10 bg-lavender px-6 py-10 sm:px-10 lg:px-14">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-ui text-[0.65rem] font-bold uppercase tracking-[0.3em] text-charcoal/55">
              Share your moments
            </p>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-charcoal-dark/80">
              Attended one of our events? Get in touch if you&apos;d like to contribute photos to a community album.
            </p>
          </div>
          {settings?.contact?.email && (
            <a
              href={`mailto:${settings.contact.email}`}
              className="inline-flex shrink-0 items-center gap-2 bg-charcoal-dark px-6 py-3 font-ui text-xs font-bold uppercase tracking-widest text-paper transition hover:bg-bloom"
            >
              {settings.contact.email}
            </a>
          )}
        </div>
      </section>
    </article>
  )
}
