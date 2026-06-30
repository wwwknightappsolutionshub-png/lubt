import Image from 'next/image'
import Link from 'next/link'
import type { Event, Page, SiteSetting } from '@/payload-types'
import { formatDate, getMediaAlt, getMediaUrl } from '@/lib/utils'
import { getPageHero } from '@/lib/pages'

const heroDefaults = {
  eyebrow: 'Events',
  title: 'Community gatherings & celebrations',
  subtitle:
    'Workshops, meetups and community moments that bring people together across Liverpool and beyond.',
  variant: 'dark' as const,
}

const archiveDefaults = {
  eyebrow: 'Archive',
  title: 'Past events',
  subtitle: 'Browse highlights from previous workshops, celebrations and community programmes.',
}

function formatEventMeta(date?: string | null, location?: string | null) {
  const parts = []
  if (date) parts.push(formatDate(date))
  if (location) parts.push(location)
  return parts.join(' · ')
}

function EventImage({
  imageUrl,
  alt,
  accent,
  badge,
}: {
  imageUrl: string
  alt: string
  accent: 'bloom' | 'lavender'
  badge?: string
}) {
  const frame = accent === 'bloom' ? 'border-bloom' : 'border-lavender'
  const orb = accent === 'bloom' ? 'bg-bloom/20' : 'bg-lavender/25'

  return (
    <div className="relative overflow-hidden bg-charcoal-dark/5 p-6 sm:p-8">
      <div
        className={`service-orb pointer-events-none absolute -right-4 top-4 h-32 w-32 rounded-full blur-2xl ${orb}`}
        aria-hidden
      />
      <div className="group relative mx-auto w-full max-w-xl">
        <div className="relative aspect-[16/10] overflow-hidden shadow-[0_20px_50px_-12px_rgba(0,0,0,0.3)]">
          <Image
            src={imageUrl}
            alt={alt}
            fill
            className="object-cover transition duration-700 group-hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/60 via-transparent to-transparent" />
          <div className="absolute inset-0 border-4 border-paper" />
          {badge && (
            <span className="absolute left-4 top-4 bg-bloom px-3 py-1 font-ui text-[0.6rem] font-bold uppercase tracking-widest text-paper">
              {badge}
            </span>
          )}
        </div>
        <div className={`pointer-events-none absolute -bottom-2 -left-2 h-full w-full border-2 ${frame}`} aria-hidden />
      </div>
    </div>
  )
}

function UpcomingEventCard({ event, featured = false }: { event: Event; featured?: boolean }) {
  const imageUrl = getMediaUrl(event.coverImage)

  return (
    <article
      className={`service-card overflow-hidden border border-charcoal/10 bg-paper ${
        featured ? 'grid lg:grid-cols-2' : 'flex flex-col'
      }`}
    >
      {imageUrl && (
        <EventImage
          imageUrl={imageUrl}
          alt={getMediaAlt(event.coverImage, event.title)}
          accent="bloom"
          badge="Upcoming"
        />
      )}

      <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
        <p className="font-ui text-[0.65rem] font-bold uppercase tracking-widest text-bloom">Upcoming event</p>
        <h3 className={`mt-3 font-display font-bold text-charcoal-dark ${featured ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>
          {event.title}
        </h3>

        {formatEventMeta(event.eventDate, event.location) && (
          <p className="mt-3 font-ui text-xs font-bold uppercase tracking-widest text-lavender-deep">
            {formatEventMeta(event.eventDate, event.location)}
          </p>
        )}

        {event.summary && (
          <p className="mt-4 text-sm leading-relaxed text-ink/80 sm:text-base">{event.summary}</p>
        )}

        <div className="mt-6 space-y-3 border-t border-charcoal/10 pt-6 text-sm text-ink/70">
          <p>
            <span className="font-ui text-[0.6rem] font-bold uppercase tracking-widest text-charcoal/45">What to expect</span>
            <span className="mt-1 block">
              A welcoming space to connect, learn and share experiences with others in the community.
            </span>
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href={`/events/${event.slug}`}
            className="inline-flex items-center gap-2 bg-bloom px-5 py-3 font-ui text-xs font-bold uppercase tracking-widest text-paper transition hover:bg-bloom-light"
          >
            Event details <span aria-hidden>→</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 border border-charcoal/20 px-5 py-3 font-ui text-xs font-bold uppercase tracking-widest text-charcoal-dark transition hover:border-bloom hover:text-bloom"
          >
            Register interest
          </Link>
        </div>
      </div>
    </article>
  )
}

function PastEventCard({ event }: { event: Event }) {
  const imageUrl = getMediaUrl(event.coverImage)
  const galleryCount = event.gallery?.length ?? 0

  return (
    <Link
      href={`/events/${event.slug}`}
      className="gallery-tile group relative flex flex-col overflow-hidden bg-charcoal-dark transition duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.4)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={getMediaAlt(event.coverImage, event.title)}
            fill
            className="object-cover transition duration-700 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-lavender/30 to-charcoal-dark" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/30 to-transparent" />
        <span className="absolute left-4 top-4 border border-cream/20 bg-night/70 px-3 py-1 font-ui text-[0.6rem] font-bold uppercase tracking-widest text-cream/80 backdrop-blur-sm">
          Past
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {event.eventDate && (
          <p className="font-ui text-[0.6rem] font-bold uppercase tracking-widest text-lavender/70">
            {formatDate(event.eventDate)}
          </p>
        )}
        <h3 className="mt-2 font-display text-lg font-bold text-paper transition group-hover:text-lavender">
          {event.title}
        </h3>
        {event.summary && (
          <p className="mt-2 flex-1 text-sm leading-relaxed text-cream/65 line-clamp-3">{event.summary}</p>
        )}
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-cream/10 pt-4">
          <span className="font-ui text-[0.6rem] font-bold uppercase tracking-widest text-bloom">
            View recap <span aria-hidden>→</span>
          </span>
          {galleryCount > 0 && (
            <span className="font-ui text-[0.6rem] font-bold uppercase tracking-widest text-cream/40">
              {galleryCount} photos
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}

export function EventsPageView({
  upcoming,
  past,
  settings,
  page,
}: {
  upcoming: Event[]
  past: Event[]
  settings: SiteSetting | null
  page: Page | null
}) {
  const [featuredUpcoming, ...moreUpcoming] = upcoming
  const hero = getPageHero(page, {
    ...heroDefaults,
    title:
      page?.heroTitle?.trim() ||
      settings?.homepage?.eventsTitle?.trim() ||
      heroDefaults.title,
    subtitle:
      page?.heroSubtitle?.trim() ||
      settings?.homepage?.eventsSubtitle?.trim() ||
      heroDefaults.subtitle,
  })
  const archiveSection = {
    eyebrow: page?.secondarySection?.eyebrow?.trim() || archiveDefaults.eyebrow,
    title: page?.secondarySection?.title?.trim() || archiveDefaults.title,
    subtitle: page?.secondarySection?.subtitle?.trim() || archiveDefaults.subtitle,
  }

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
              { value: String(upcoming.length), label: 'Upcoming' },
              { value: String(past.length), label: 'Past events' },
              { value: 'L7', label: 'Liverpool base' },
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
          <div className="service-orb absolute inset-0 bg-gradient-to-br from-bloom/20 via-lavender/10 to-charcoal-dark" />
          <div className="grain relative flex h-full flex-col justify-center px-6 py-10 sm:px-10 lg:px-14">
            <p className="font-ui text-[0.65rem] font-bold uppercase tracking-[0.3em] text-lavender/80">Why we gather</p>
            <ul className="mt-5 space-y-4 text-sm leading-relaxed text-cream/75">
              <li className="border-l-2 border-bloom pl-4">
                Create safe spaces for peer learning, conversation and mutual support.
              </li>
              <li className="border-l-2 border-lavender pl-4">
                Celebrate community achievements and share practical skills.
              </li>
              <li className="border-l-2 border-bloom pl-4">
                Connect migrants, refugees and local partners around shared goals.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-cream px-6 py-12 sm:px-10 sm:py-14 lg:px-14">
        <p className="label-tag text-charcoal">What to expect</p>
        <h2 className="mt-3 font-display text-2xl font-bold text-charcoal-dark sm:text-3xl">
          Events designed for connection and growth
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            {
              title: 'Workshops & learning',
              body: 'Practical sessions on wellbeing, skills development and navigating life in the UK.',
            },
            {
              title: 'Community meetups',
              body: 'Informal gatherings to build friendships, share stories and access support networks.',
            },
            {
              title: 'Celebrations & showcases',
              body: 'Moments to recognise progress, culture and the achievements of our community members.',
            },
          ].map((item, i) => (
            <div key={item.title} className="border border-charcoal/10 bg-paper p-5 sm:p-6">
              <span className="font-ui text-[0.6rem] font-bold text-bloom">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 font-display text-lg font-bold text-charcoal-dark">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-paper px-6 py-12 sm:px-10 sm:py-16 lg:px-14">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="label-tag text-charcoal">On the horizon</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-charcoal-dark">Upcoming events</h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/70">
              Join us at our next gatherings. Register your interest if you&apos;d like to attend or need more
              information.
            </p>
          </div>
        </div>

        {upcoming.length === 0 ? (
          <div className="border border-charcoal/10 bg-cream px-6 py-10 sm:px-8">
            <p className="font-display text-xl font-bold text-charcoal-dark">No upcoming events right now</p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/75">
              We&apos;re planning new workshops and community sessions. Get in touch to hear about the next dates, or
              follow us on social media for announcements.
            </p>
            <Link href="/contact" className="link-arrow mt-6 inline-flex">
              Contact us for updates <span aria-hidden>→</span>
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {featuredUpcoming && <UpcomingEventCard event={featuredUpcoming} featured />}
            {moreUpcoming.length > 0 && (
              <div className="grid gap-6 lg:grid-cols-2">
                {moreUpcoming.map((event) => (
                  <UpcomingEventCard key={event.id} event={event} />
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      <section className="relative overflow-hidden bg-night px-6 py-12 sm:px-10 sm:py-16 lg:px-14">
        <div
          className="service-orb pointer-events-none absolute -left-16 top-1/4 h-64 w-64 rounded-full bg-lavender/10 blur-3xl"
          aria-hidden
        />
        <div
          className="service-orb-delay pointer-events-none absolute -right-12 bottom-1/4 h-56 w-56 rounded-full bg-bloom/10 blur-3xl"
          aria-hidden
        />

        <div className="grain relative">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="label-tag">{archiveSection.eyebrow}</p>
              <h2 className="mt-3 font-display text-3xl font-bold text-paper">{archiveSection.title}</h2>
              {archiveSection.subtitle && (
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-cream/65">{archiveSection.subtitle}</p>
              )}
            </div>
            <Link href="/gallery" className="link-arrow">
              View photo gallery <span aria-hidden>→</span>
            </Link>
          </div>

          {past.length === 0 ? (
            <p className="text-sm text-cream/50">Past event recaps will appear here once published.</p>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {past.map((event) => (
                <PastEventCard key={event.id} event={event} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="border-y border-charcoal/10 bg-lavender px-6 py-12 sm:px-10 sm:py-14 lg:px-14">
        <div className="grid gap-10 lg:grid-cols-3 lg:gap-12">
          <div>
            <p className="font-ui text-[0.65rem] font-bold uppercase tracking-[0.3em] text-charcoal/55">Location</p>
            <p className="mt-3 font-display text-2xl font-bold text-charcoal-dark">Laurel Business Centre</p>
            <p className="mt-2 whitespace-pre-line text-sm text-charcoal-dark/75">
              {settings?.contact?.address || 'Office 6, Laurel Business Centre\nLiverpool L7'}
            </p>
          </div>

          <div>
            <p className="font-ui text-[0.65rem] font-bold uppercase tracking-[0.3em] text-charcoal/55">
              Before you attend
            </p>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-charcoal-dark/80">
              <li>Events are free and open to our community members</li>
              <li>Please contact us if you need travel or accessibility support</li>
              <li>Bring an open mind — everyone is welcome here</li>
            </ul>
          </div>

          <div>
            <p className="font-ui text-[0.65rem] font-bold uppercase tracking-[0.3em] text-charcoal/55">
              Stay informed
            </p>
            <p className="mt-4 text-sm leading-relaxed text-charcoal-dark/80">
              Want to host a session, volunteer at an event, or partner with us? We&apos;d love to hear from you.
            </p>
            {settings?.contact?.email && (
              <a
                href={`mailto:${settings.contact.email}`}
                className="mt-4 inline-block font-display text-lg font-semibold text-charcoal-dark transition hover:text-bloom"
              >
                {settings.contact.email}
              </a>
            )}
            <Link
              href="/contact"
              className="mt-4 inline-flex items-center gap-2 font-ui text-xs font-bold uppercase tracking-widest text-bloom transition hover:text-bloom-light"
            >
              Get in touch <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>
    </article>
  )
}
