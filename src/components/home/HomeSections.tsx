import Image from 'next/image'
import Link from 'next/link'
import type { Event, Service, SiteSetting } from '@/payload-types'
import { HeroCarousel, type HeroSlide } from '@/components/home/HeroCarousel'
import { getMediaAlt, getMediaUrl } from '@/lib/utils'

export function buildHeroSlides(settings: SiteSetting | null, services: Service[]): HeroSlide[] {
  const slides: HeroSlide[] = []

  const heroImage = getMediaUrl(settings?.homepage?.heroImage)
  if (heroImage) {
    slides.push({
      image: heroImage,
      alt: 'Community at Let Us Bloom Together',
      label: settings?.homepage?.heroEyebrow || 'Welcome here',
      headline: settings?.homepage?.heroTitle || settings?.siteName || 'Let Us Bloom Together',
      description:
        settings?.homepage?.heroSubtitle ||
        settings?.tagline ||
        'Bridging the emotional divides — support for asylum seekers, refugees and migrants in Liverpool.',
    })
  }

  for (const service of services) {
    const image = getMediaUrl(service.image)
    if (!image) continue
    slides.push({
      image,
      alt: getMediaAlt(service.image, service.title),
      label: 'What we do',
      headline: service.title,
      description: service.summary,
    })
  }

  return slides
}

export function HeroSection({
  settings,
  slides,
}: {
  settings: SiteSetting | null
  slides: HeroSlide[]
}) {
  const title = String(settings?.homepage?.heroTitle || settings?.siteName || 'Let Us Bloom Together')
  const titleWords = title.split(/\s+/).filter(Boolean)

  return (
    <section className="relative min-h-[90vh] lg:min-h-screen">
      <div className="grid min-h-[90vh] lg:min-h-screen lg:grid-cols-2">
        <div className="grain relative flex flex-col justify-end bg-charcoal-dark px-6 pb-12 pt-24 sm:px-10 sm:pb-16 lg:px-14 lg:py-20">
          <p className="label-tag">{settings?.homepage?.heroEyebrow || 'Welcome here'}</p>
          <h1 className="mt-6 font-display text-[clamp(2.5rem,8vw,5.5rem)] font-bold leading-[0.95] text-paper">
            {titleWords.map((word, i) => (
              <span key={`${word}-${i}`} className={i % 2 === 1 ? 'text-lavender' : ''}>
                {word}{' '}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-cream/70 sm:text-base">
            {settings?.homepage?.heroSubtitle ||
              settings?.tagline ||
              'Bridging the emotional divides — support for asylum seekers, refugees and migrants in Liverpool.'}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/about"
              className="bg-bloom px-6 py-3 font-ui text-xs font-bold uppercase tracking-widest text-paper transition hover:bg-bloom-light"
            >
              Our story
            </Link>
            <Link
              href="/services"
              className="border border-cream/30 px-6 py-3 font-ui text-xs font-bold uppercase tracking-widest text-cream transition hover:border-lavender hover:text-lavender"
            >
              What we do
            </Link>
          </div>
          <div className="mt-12 hidden items-center gap-8 border-t border-cream/10 pt-8 lg:flex">
            <div>
              <p className="font-display text-3xl font-bold text-lavender">4</p>
              <p className="font-ui text-[0.6rem] uppercase tracking-widest text-cream/50">Core programmes</p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-lavender">L7</p>
              <p className="font-ui text-[0.6rem] uppercase tracking-widest text-cream/50">Liverpool base</p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-lavender">CIC</p>
              <p className="font-ui text-[0.6rem] uppercase tracking-widest text-cream/50">Community interest</p>
            </div>
          </div>
        </div>

        <div className="relative min-h-[50vh] overflow-hidden bg-night lg:min-h-full">
          <HeroCarousel slides={slides} />
        </div>
      </div>
    </section>
  )
}

export function MissionBand({ settings }: { settings: SiteSetting | null }) {
  return (
    <section className="bg-lavender px-6 py-16 sm:px-10 lg:px-14">
      <div className="mx-auto max-w-5xl">
        <blockquote className="relative">
          <span
            className="pointer-events-none absolute -left-2 -top-8 font-display text-[8rem] leading-none text-charcoal/10 sm:-top-12"
            aria-hidden
          >
            &ldquo;
          </span>
          <p className="relative font-display text-2xl font-semibold leading-snug text-charcoal-dark sm:text-3xl lg:text-4xl">
            {settings?.homepage?.missionTitle || 'Foster change that enriches all'}
          </p>
        </blockquote>
        <p className="mt-8 max-w-3xl border-l-4 border-bloom pl-6 text-base leading-relaxed text-charcoal sm:text-lg">
          {settings?.homepage?.missionBody ||
            'Let Us Bloom Together CIC is a thriving peer network and community interest company that provides support, investment, learning opportunities, and specialist research and consultancy, to enable BAME people to flourish, thrive and reach their potential.'}
        </p>
      </div>
    </section>
  )
}

export function ServicesStrip({
  services,
  settings,
}: {
  services: Service[]
  settings: SiteSetting | null
}) {
  const cardThemes = [
    {
      bg: 'bg-lavender',
      text: 'text-charcoal-dark',
      subtext: 'text-charcoal/75',
      number: 'text-charcoal/20',
      link: 'text-bloom hover:text-bloom-light',
      orb: 'bg-bloom/25',
    },
    {
      bg: 'bg-bloom',
      text: 'text-paper',
      subtext: 'text-paper/85',
      number: 'text-paper/25',
      link: 'text-paper hover:text-cream',
      orb: 'bg-paper/20',
    },
    {
      bg: 'bg-lavender-deep',
      text: 'text-paper',
      subtext: 'text-paper/85',
      number: 'text-paper/25',
      link: 'text-paper hover:text-cream',
      orb: 'bg-lavender/30',
    },
    {
      bg: 'bg-charcoal-dark',
      text: 'text-paper',
      subtext: 'text-cream/75',
      number: 'text-lavender/30',
      link: 'text-lavender hover:text-paper',
      orb: 'bg-lavender/20',
    },
  ] as const

  return (
    <section className="bg-cream px-6 py-16 sm:px-10 lg:px-14">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="label-tag text-charcoal">What we do</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-charcoal-dark sm:text-4xl">
            {settings?.homepage?.servicesTitle || 'Programmes'}
          </h2>
          {settings?.homepage?.servicesSubtitle && (
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/75">
              {settings.homepage.servicesSubtitle}
            </p>
          )}
        </div>
        <Link href="/services" className="link-arrow">
          All services <span aria-hidden>→</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
        {services.slice(0, 4).map((service, index) => {
          const theme = cardThemes[index % cardThemes.length]
          const imageUrl = getMediaUrl(service.image)

          return (
            <article
              key={service.id}
              className={`service-card group relative min-h-[280px] overflow-hidden sm:min-h-[320px] ${theme.bg} transition duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_-12px_rgba(0,0,0,0.25)]`}
            >
              <div
                className={`service-orb pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full blur-2xl ${theme.orb}`}
                aria-hidden
              />
              <div
                className={`service-orb-delay pointer-events-none absolute -bottom-10 -left-6 h-32 w-32 rounded-full blur-2xl ${theme.orb}`}
                aria-hidden
              />

              <div className="grain relative grid h-full min-h-[280px] grid-cols-2 sm:min-h-[320px]">
                <div className="flex flex-col justify-between p-5 sm:p-7">
                  <div>
                    <span className={`font-display text-5xl font-bold leading-none sm:text-6xl ${theme.number}`}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className={`mt-4 font-display text-xl font-bold leading-tight sm:text-2xl ${theme.text}`}>
                      {service.title}
                    </h3>
                    <p className={`mt-3 text-sm leading-relaxed ${theme.subtext}`}>{service.summary}</p>
                  </div>

                  <Link
                    href={`/services#${service.slug}`}
                    className={`mt-5 inline-flex items-center gap-2 font-ui text-xs font-bold uppercase tracking-widest transition ${theme.link}`}
                  >
                    More <span aria-hidden>→</span>
                  </Link>
                </div>

                {imageUrl ? (
                  <div className="relative min-h-full overflow-hidden">
                    <Image
                      src={imageUrl}
                      alt={getMediaAlt(service.image, service.title)}
                      fill
                      className="object-cover transition duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 45vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-transparent" />
                  </div>
                ) : (
                  <div className={`relative min-h-full ${theme.orb}`} aria-hidden />
                )}
              </div>

              <div
                className="pointer-events-none absolute inset-0 overflow-hidden opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                aria-hidden
              >
                <div className="absolute inset-0 w-1/2 -skew-x-12 bg-white/10 animate-[service-shimmer_1.2s_ease-in-out]" />
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export function buildGalleryItems(events: Event[]) {
  const items: Array<{
    id: string
    imageUrl: string
    alt: string
    title: string
    tag: string
    href: string
  }> = []

  for (const event of events) {
    const gallery = event.gallery ?? []
    if (gallery.length) {
      for (const entry of gallery) {
        const imageUrl = getMediaUrl(entry.image)
        if (!imageUrl) continue
        items.push({
          id: `${event.id}-${entry.id ?? imageUrl}`,
          imageUrl,
          alt: getMediaAlt(entry.image, event.title),
          title: event.title,
          tag: event.eventType,
          href: `/events/${event.slug}`,
        })
      }
      continue
    }

    const coverUrl = getMediaUrl(event.coverImage)
    if (coverUrl) {
      items.push({
        id: String(event.id),
        imageUrl: coverUrl,
        alt: getMediaAlt(event.coverImage, event.title),
        title: event.title,
        tag: event.eventType,
        href: `/events/${event.slug}`,
      })
    }
  }

  return items
}

export function GalleryPreview({
  events,
  settings,
}: {
  events: Event[]
  settings: SiteSetting | null
}) {
  const items = buildGalleryItems(events).slice(0, 6)
  if (!items.length) return null

  return (
    <section className="bg-night px-6 py-16 sm:px-10 lg:px-14">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="label-tag">
            {settings?.homepage?.galleryEyebrow || 'Catch up with us'}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-paper sm:text-4xl">
            {settings?.homepage?.galleryTitle || 'Gallery'}
          </h2>
          {settings?.homepage?.gallerySubtitle && (
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-cream/65">
              {settings.homepage.gallerySubtitle}
            </p>
          )}
        </div>
        <Link href="/gallery" className="link-arrow">
          View gallery <span aria-hidden>→</span>
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:auto-rows-[minmax(150px,1fr)] sm:gap-4">
        {items.map((item, index) => {
          const featured = index === 0

          return (
            <Link
              key={item.id}
              href={item.href}
              className={`gallery-tile group relative overflow-hidden bg-charcoal ${
                featured
                  ? 'col-span-2 row-span-2 min-h-[260px] sm:min-h-[340px]'
                  : 'min-h-[150px] sm:min-h-[160px]'
              }`}
            >
              <Image
                src={item.imageUrl}
                alt={item.alt}
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
                sizes={featured ? '(max-width: 640px) 100vw, 50vw' : '(max-width: 640px) 50vw, 25vw'}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/20 to-transparent opacity-80 transition duration-500 group-hover:opacity-100" />

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <p className="font-ui text-[0.6rem] font-bold uppercase tracking-widest text-lavender/80">
                  {item.tag}
                </p>
                <p
                  className={`mt-1 font-display font-bold text-paper transition group-hover:text-lavender ${
                    featured ? 'text-xl sm:text-2xl' : 'text-sm sm:text-base'
                  }`}
                >
                  {item.title}
                </p>
              </div>

              <div
                className="pointer-events-none absolute inset-0 border border-paper/0 transition duration-500 group-hover:border-paper/20"
                aria-hidden
              />
            </Link>
          )
        })}
      </div>
    </section>
  )
}

export function PartnersBand({ settings }: { settings: SiteSetting | null }) {
  const partners = settings?.partners ?? []
  if (!partners.length) return null

  return (
    <section className="border-t border-cream/10 bg-charcoal px-6 py-8 sm:px-10 lg:px-14">
      <p className="mb-6 font-ui text-[0.6rem] font-bold uppercase tracking-[0.3em] text-cream/40">Supported by</p>
      <div className="flex flex-wrap items-center gap-10">
        {partners.map((partner, i) => {
          const logo = getMediaUrl(partner.logo)
          if (!logo) return null
          const img = (
            <Image
              key={i}
              src={logo}
              alt={partner.name}
              width={200}
              height={50}
              className="h-8 w-auto object-contain brightness-0 invert opacity-60 sm:h-10"
            />
          )
          return partner.url ? (
            <a key={i} href={partner.url} target="_blank" rel="noreferrer" className="transition hover:opacity-100">
              {img}
            </a>
          ) : (
            <div key={i}>{img}</div>
          )
        })}
      </div>
    </section>
  )
}
