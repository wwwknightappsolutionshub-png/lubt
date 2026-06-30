import Image from 'next/image'
import Link from 'next/link'
import type { Page, Service, SiteSetting } from '@/payload-types'
import { RichText } from '@/components/ui/RichText'
import { getMediaUrl, lexicalToParagraphs } from '@/lib/utils'

const valueThemes = [
  { bg: 'bg-lavender', text: 'text-charcoal-dark', number: 'text-charcoal/20', orb: 'bg-bloom/25' },
  { bg: 'bg-bloom', text: 'text-paper', number: 'text-paper/25', orb: 'bg-paper/20' },
  { bg: 'bg-lavender-deep', text: 'text-paper', number: 'text-paper/25', orb: 'bg-lavender/30' },
  { bg: 'bg-charcoal-dark', text: 'text-paper', number: 'text-lavender/30', orb: 'bg-lavender/20' },
] as const

export function AboutPageView({
  page,
  settings,
  services,
}: {
  page: Page
  settings: SiteSetting | null
  services: Service[]
}) {
  const heroImage = getMediaUrl(page.heroImage)
  const title = page.heroTitle || page.title
  const titleWords = title.split(/\s+/).filter(Boolean)
  const paragraphs = lexicalToParagraphs(page.content)
  const leadParagraph = paragraphs[0] || settings?.homepage?.missionBody || ''
  const bodyParagraphs = paragraphs.slice(1)
  const missionTitle = settings?.homepage?.missionTitle || 'Foster change that enriches all'

  return (
    <article>
      <section className="grid lg:grid-cols-2">
        <div className="grain relative flex flex-col justify-center bg-charcoal-dark px-6 py-10 pt-24 sm:px-10 sm:py-12 sm:pt-28 lg:px-14 lg:py-14">
          <p className="label-tag">{page.heroEyebrow || 'About us'}</p>
          <h1 className="mt-4 font-display text-[clamp(2rem,5vw,3.25rem)] font-bold leading-[0.95] text-paper">
            {titleWords.map((word, i) => (
              <span key={`${word}-${i}`} className={i % 2 === 1 ? 'text-lavender' : ''}>
                {word}{' '}
              </span>
            ))}
          </h1>
          {(page.heroSubtitle || settings?.tagline) && (
            <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/70 sm:text-base">
              {page.heroSubtitle || settings?.tagline}
            </p>
          )}
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="bg-bloom px-6 py-3 font-ui text-xs font-bold uppercase tracking-widest text-paper transition hover:bg-bloom-light"
            >
              Get in touch
            </Link>
            <Link
              href="/services"
              className="border border-cream/30 px-6 py-3 font-ui text-xs font-bold uppercase tracking-widest text-cream transition hover:border-lavender hover:text-lavender"
            >
              Our programmes
            </Link>
          </div>
        </div>

        <div className="relative min-h-[220px] sm:min-h-[260px] lg:min-h-0">
          {heroImage ? (
            <>
              <Image src={heroImage} alt="" fill className="object-cover" priority sizes="(max-width: 1024px) 100vw, 50vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-night/60 via-transparent to-charcoal-dark/30 lg:bg-gradient-to-l lg:from-charcoal-dark/50 lg:via-transparent lg:to-transparent" />
            </>
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-lavender/30 via-charcoal to-night" />
          )}
        </div>
      </section>

      <section className="relative overflow-hidden bg-paper px-6 py-16 sm:px-10 sm:py-20 lg:px-14">
        <div
          className="pointer-events-none absolute -left-16 top-1/2 h-56 w-56 -translate-y-1/2 rounded-full bg-lavender/30 blur-3xl"
          aria-hidden
        />
        <div className="relative mx-auto max-w-4xl text-center">
          <p className="label-tag justify-center text-charcoal">Our mission</p>
          <blockquote className="mt-5 font-display text-3xl font-bold leading-tight text-charcoal-dark sm:text-4xl lg:text-5xl">
            {missionTitle}
          </blockquote>
          {leadParagraph && (
            <p className="mx-auto mt-8 max-w-2xl text-base leading-[1.85] text-ink/80 sm:text-lg">{leadParagraph}</p>
          )}
        </div>
      </section>

      <section className="bg-cream px-6 py-10 sm:px-10 sm:py-12 lg:px-14">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="label-tag text-charcoal">Who we are</p>
            <h2 className="mt-3 font-display text-2xl font-bold text-charcoal-dark sm:text-3xl">
              A community built on belonging
            </h2>

            {bodyParagraphs.length > 0 ? (
              <div className="mt-5 space-y-4">
                {bodyParagraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)} className="text-sm leading-relaxed text-ink/85 sm:text-base">
                    {paragraph}
                  </p>
                ))}
              </div>
            ) : (
              page.content && (
                <div className="mt-5">
                  <RichText content={page.content} />
                </div>
              )
            )}

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                { value: 'CIC', label: 'Community interest company' },
                { value: 'L7', label: 'Liverpool home' },
                { value: '4+', label: 'Core programmes' },
              ].map((stat) => (
                <div key={stat.label} className="border border-charcoal/10 bg-paper px-4 py-3">
                  <p className="font-display text-2xl font-bold text-bloom">{stat.value}</p>
                  <p className="mt-1 font-ui text-[0.55rem] font-bold uppercase tracking-widest text-charcoal/55">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {heroImage && (
            <div className="lg:col-span-5">
              <div className="relative h-52 overflow-hidden sm:h-60 lg:h-64">
                <Image src={heroImage} alt="" fill className="object-cover" sizes="40vw" />
                <div className="absolute inset-0 border-4 border-paper" />
                <div className="absolute -bottom-2 -left-2 h-full w-full border-2 border-bloom" aria-hidden />
              </div>
              <p className="mt-4 max-w-sm text-xs leading-relaxed text-ink/65 sm:text-sm">
                Supporting asylum seekers, refugees and migrants to flourish, thrive and reach their potential.
              </p>
            </div>
          )}
        </div>
      </section>

      {services.length > 0 && (
        <section className="relative overflow-hidden bg-night px-6 py-16 sm:px-10 sm:py-20 lg:px-14">
          <div
            className="service-orb pointer-events-none absolute -left-20 top-1/4 h-72 w-72 rounded-full bg-bloom/15 blur-3xl"
            aria-hidden
          />
          <div
            className="service-orb-delay pointer-events-none absolute -right-16 bottom-1/4 h-64 w-64 rounded-full bg-lavender/15 blur-3xl"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-lavender/30 to-transparent"
            aria-hidden
          />

          <div className="grain relative">
            <div className="about-support-intro mb-10 max-w-2xl">
              <p className="label-tag">What we do</p>
              <h2 className="mt-3 font-display text-3xl font-bold text-paper sm:text-4xl">How we support you</h2>
              <p className="mt-4 text-sm leading-relaxed text-cream/65 sm:text-base">
                Peer learning, mentoring, coaching and practice support — an ecosystem designed to help people bloom.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
              {services.slice(0, 4).map((service, index) => {
                const theme = valueThemes[index % valueThemes.length]
                return (
                  <Link
                    key={service.id}
                    href={`/services#${service.slug}`}
                    className={`service-card group relative overflow-hidden p-6 sm:p-8 ${theme.bg} transition duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_-12px_rgba(0,0,0,0.35)]`}
                  >
                    <div
                      className={`service-orb pointer-events-none absolute -right-6 -top-6 h-32 w-32 rounded-full blur-2xl ${theme.orb}`}
                      aria-hidden
                    />
                    <div
                      className={`service-orb-delay pointer-events-none absolute -bottom-8 -left-4 h-24 w-24 rounded-full blur-2xl ${theme.orb}`}
                      aria-hidden
                    />

                    <div className="grain relative">
                      <span className={`font-display text-5xl font-bold leading-none ${theme.number}`}>
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <h3 className={`mt-4 font-display text-xl font-bold sm:text-2xl ${theme.text}`}>
                        {service.title}
                      </h3>
                      <p className={`mt-3 text-sm leading-relaxed ${theme.text} opacity-80`}>{service.summary}</p>
                      <span
                        className={`mt-5 inline-flex items-center gap-2 font-ui text-xs font-bold uppercase tracking-widest ${theme.text} opacity-90 transition group-hover:gap-3`}
                      >
                        Learn more <span aria-hidden>→</span>
                      </span>
                    </div>

                    <div
                      className="pointer-events-none absolute inset-0 overflow-hidden opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      aria-hidden
                    >
                      <div className="absolute inset-0 w-1/2 -skew-x-12 bg-white/10 animate-[service-shimmer_1.2s_ease-in-out]" />
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      )}

      <section className="border-y border-charcoal/10 bg-lavender px-6 py-14 sm:px-10 sm:py-16 lg:px-14">
        <div className="grid gap-10 lg:grid-cols-3 lg:gap-12">
          <div>
            <p className="font-ui text-[0.65rem] font-bold uppercase tracking-[0.3em] text-charcoal/55">Based in</p>
            <p className="mt-3 font-display text-3xl font-bold text-charcoal-dark">Liverpool</p>
            <p className="mt-2 whitespace-pre-line text-sm text-charcoal-dark/70">
              {settings?.contact?.address || 'Laurel Business Centre · L7'}
            </p>
          </div>

          <div>
            <p className="font-ui text-[0.65rem] font-bold uppercase tracking-[0.3em] text-charcoal/55">We work with</p>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-charcoal-dark/80">
              <li>Asylum seekers, refugees and migrants</li>
              <li>Social ventures and community groups</li>
              <li>Public sector and infrastructure partners</li>
            </ul>
          </div>

          <div>
            <p className="font-ui text-[0.65rem] font-bold uppercase tracking-[0.3em] text-charcoal/55">Get in touch</p>
            {settings?.contact?.email && (
              <a
                href={`mailto:${settings.contact.email}`}
                className="mt-4 block font-display text-lg font-semibold text-charcoal-dark transition hover:text-bloom"
              >
                {settings.contact.email}
              </a>
            )}
            {settings?.contact?.phonePrimary && (
              <a
                href={`tel:${settings.contact.phonePrimary}`}
                className="mt-2 block text-sm text-charcoal-dark/75 transition hover:text-bloom"
              >
                {settings.contact.phonePrimary}
              </a>
            )}
          </div>
        </div>
      </section>
    </article>
  )
}
