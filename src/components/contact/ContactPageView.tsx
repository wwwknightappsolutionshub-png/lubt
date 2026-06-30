import type { Page, SiteSetting } from '@/payload-types'
import { ContactForm } from '@/components/contact/ContactForm'
import { getPageHero } from '@/lib/pages'

const heroDefaults = {
  eyebrow: 'Contact',
  title: 'We love to hear from you',
  subtitle:
    'Whether you need support, want to volunteer, partner with us, or ask about an event — reach out by phone, email, or the form below.',
  variant: 'dark' as const,
}

const defaultHighlights = [
  'We aim to respond within 2 working days.',
  'All enquiries are handled confidentially.',
]

const defaultInfoCards = [
  {
    title: 'Support',
    body: 'Ask about programmes, mentoring, coaching or peer learning.',
  },
  {
    title: 'Partnerships',
    body: 'Collaborate with us on community projects, events or research.',
  },
  {
    title: 'General enquiry',
    body: 'Questions about our work, volunteering, or visiting our Liverpool base.',
  },
]

const defaultAudienceList = [
  'Asylum seekers, refugees and migrants',
  'Social ventures and community groups',
  'Public sector and infrastructure partners',
]

export function ContactPageView({
  settings,
  page,
  turnstileSiteKey,
}: {
  settings: SiteSetting | null
  page: Page | null
  turnstileSiteKey: string
}) {
  const hero = getPageHero(page, heroDefaults)
  const highlights = page?.highlights?.length
    ? page.highlights.map((item) => item.text).filter(Boolean)
    : defaultHighlights
  const infoCards = page?.infoCards?.length ? page.infoCards : defaultInfoCards
  const audienceList = page?.listItems?.length
    ? page.listItems.map((item) => item.text).filter(Boolean)
    : defaultAudienceList
  const contactBlocks = [
    {
      title: 'Email',
      content: settings?.contact?.email,
      href: settings?.contact?.email ? `mailto:${settings.contact.email}` : undefined,
    },
    {
      title: 'Phone',
      content: [settings?.contact?.phonePrimary, settings?.contact?.phoneSecondary].filter(Boolean).join(' · '),
      href: settings?.contact?.phonePrimary ? `tel:${settings.contact.phonePrimary.replace(/\s/g, '')}` : undefined,
    },
    {
      title: 'Visit',
      content: settings?.contact?.address,
    },
  ]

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

          <div className="mt-8 space-y-3 text-sm text-cream/70">
            {highlights.map((line, index) => (
              <p
                key={`${line}-${index}`}
                className={`border-l-2 pl-4 ${index % 2 === 0 ? 'border-bloom' : 'border-lavender'}`}
              >
                {line}
              </p>
            ))}
          </div>
        </div>

        <div className="relative min-h-[220px] bg-night sm:min-h-[260px] lg:min-h-0">
          <div className="service-orb absolute inset-0 bg-gradient-to-br from-bloom/15 via-lavender/10 to-charcoal-dark" />
          <div className="grain relative flex h-full flex-col justify-center px-6 py-10 sm:px-10 lg:px-14">
            <p className="font-ui text-[0.65rem] font-bold uppercase tracking-[0.3em] text-lavender/80">
              Other ways to connect
            </p>
            <ul className="mt-5 space-y-4">
              {contactBlocks.map((block) => (
                <li key={block.title} className="border-b border-cream/10 pb-4">
                  <p className="font-ui text-[0.6rem] font-bold uppercase tracking-widest text-cream/45">{block.title}</p>
                  {block.href && block.content ? (
                    <a
                      href={block.href}
                      className="mt-2 block font-display text-lg font-semibold text-paper transition hover:text-lavender"
                    >
                      {block.content}
                    </a>
                  ) : (
                    <p className="mt-2 whitespace-pre-line font-display text-lg font-semibold text-paper">
                      {block.content || '—'}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-y border-charcoal/10 bg-lavender px-6 py-10 sm:px-10 sm:py-12 lg:px-14">
        <div className="grid gap-4 sm:grid-cols-3">
          {infoCards.map((item, index) => (
            <div key={item.title} className="border border-charcoal/10 bg-paper p-5">
              <span className="font-ui text-[0.6rem] font-bold text-bloom">{String(index + 1).padStart(2, '0')}</span>
              <h2 className="mt-3 font-display text-lg font-bold text-charcoal-dark">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-night px-6 py-14 sm:px-10 sm:py-16 lg:px-14">
        <div
          className="service-orb pointer-events-none absolute -left-16 top-1/4 h-64 w-64 rounded-full bg-lavender/10 blur-3xl"
          aria-hidden
        />
        <div
          className="service-orb-delay pointer-events-none absolute -right-12 bottom-1/4 h-56 w-56 rounded-full bg-bloom/10 blur-3xl"
          aria-hidden
        />

        <div className="relative mx-auto max-w-3xl">
          <ContactForm siteKey={turnstileSiteKey} />
        </div>
      </section>

      <footer className="border-t border-charcoal/10 bg-lavender px-6 py-14 sm:px-10 sm:py-16 lg:px-14">
        <div className="grid gap-10 lg:grid-cols-3 lg:gap-12">
          <div>
            <p className="font-ui text-[0.65rem] font-bold uppercase tracking-[0.3em] text-charcoal/55">Based in</p>
            <p className="mt-3 font-display text-3xl font-bold text-charcoal-dark">Liverpool</p>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-charcoal-dark/70">
              {settings?.contact?.address || 'Office 6, Laurel Business Centre\n15 Laurel Road, Liverpool, L7 0LJ'}
            </p>
          </div>

          <div>
            <p className="font-ui text-[0.65rem] font-bold uppercase tracking-[0.3em] text-charcoal/55">We work with</p>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-charcoal-dark/80">
              {audienceList.map((item) => (
                <li key={item}>{item}</li>
              ))}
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
                href={`tel:${settings.contact.phonePrimary.replace(/\s/g, '')}`}
                className="mt-2 block text-sm text-charcoal-dark/75 transition hover:text-bloom"
              >
                {settings.contact.phonePrimary}
              </a>
            )}
            {settings?.contact?.phoneSecondary && (
              <a
                href={`tel:${settings.contact.phoneSecondary.replace(/\s/g, '')}`}
                className="mt-1 block text-sm text-charcoal-dark/75 transition hover:text-bloom"
              >
                {settings.contact.phoneSecondary}
              </a>
            )}
          </div>
        </div>
      </footer>
    </article>
  )
}
