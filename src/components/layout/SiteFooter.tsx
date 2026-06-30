import Link from 'next/link'
import type { SiteSetting } from '@/payload-types'
import { getNavItems } from '@/lib/nav'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { getMediaUrl } from '@/lib/utils'

export function SiteFooter({ settings }: { settings: SiteSetting | null }) {
  const year = new Date().getFullYear()
  const logoUrl = getMediaUrl(settings?.logo) || '/logo.svg'
  const siteName = settings?.siteName || 'Let Us Bloom Together'
  const footerLinks = getNavItems(settings).filter((item) => item.href !== '/')

  return (
    <footer className="mt-auto">
      <section className="relative overflow-hidden bg-charcoal-dark px-6 py-14 sm:px-10 sm:py-16 lg:px-14">
        <div
          className="pointer-events-none absolute -right-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-lavender/10 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -left-16 bottom-0 h-48 w-48 rounded-full bg-bloom/10 blur-3xl"
          aria-hidden
        />

        <div className="grain relative grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-block">
              <BrandLogo
                src={logoUrl}
                alt={siteName}
                className="h-10 w-auto brightness-0 invert sm:h-11"
              />
            </Link>
            <p className="mt-6 font-display text-2xl font-bold text-paper sm:text-3xl">{siteName}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream/65">
              {settings?.tagline || 'Bridging the emotional divides . . .'}
            </p>

            {(settings?.contact?.address || settings?.contact?.phonePrimary) && (
              <div className="mt-6 space-y-2 border-l-2 border-lavender/40 pl-4 text-sm text-cream/55">
                {settings.contact.address && <p className="whitespace-pre-line">{settings.contact.address}</p>}
                {settings.contact.phonePrimary && (
                  <p>
                    <a href={`tel:${settings.contact.phonePrimary}`} className="transition hover:text-lavender">
                      {settings.contact.phonePrimary}
                    </a>
                  </p>
                )}
              </div>
            )}

            <p className="mt-6 font-ui text-[0.6rem] font-bold uppercase tracking-[0.25em] text-lavender/70">
              Liverpool · Community Interest Company
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="label-tag text-lavender">Explore</p>
            <ul className="mt-5 space-y-1">
              {footerLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex items-center gap-3 py-2 font-ui text-sm text-cream/75 transition hover:text-paper"
                  >
                    <span className="text-[0.6rem] font-bold tabular-nums text-bloom/80 transition group-hover:text-bloom">
                      {item.num}
                    </span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="label-tag text-lavender">Connect</p>
            <ul className="mt-5 space-y-3 text-sm text-cream/75">
              {settings?.contact?.email && (
                <li>
                  <a
                    href={`mailto:${settings.contact.email}`}
                    className="inline-block border-b border-transparent transition hover:border-lavender hover:text-lavender"
                  >
                    {settings.contact.email}
                  </a>
                </li>
              )}
              {settings?.contact?.whatsapp && (
                <li>
                  <a
                    href={`https://wa.me/${settings.contact.whatsapp.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-lavender"
                  >
                    WhatsApp
                  </a>
                </li>
              )}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {settings?.social?.instagram && (
                <a
                  href={settings.social.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex border border-cream/15 px-4 py-2 font-ui text-[0.65rem] font-bold uppercase tracking-widest text-cream/70 transition hover:border-lavender hover:text-lavender"
                >
                  Instagram
                </a>
              )}
              {settings?.social?.facebook && (
                <a
                  href={settings.social.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex border border-cream/15 px-4 py-2 font-ui text-[0.65rem] font-bold uppercase tracking-widest text-cream/70 transition hover:border-lavender hover:text-lavender"
                >
                  Facebook
                </a>
              )}
              {settings?.social?.twitter && (
                <a
                  href={settings.social.twitter}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex border border-cream/15 px-4 py-2 font-ui text-[0.65rem] font-bold uppercase tracking-widest text-cream/70 transition hover:border-lavender hover:text-lavender"
                >
                  Twitter
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="relative mt-12 flex flex-col gap-4 border-t border-cream/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-ui text-[0.65rem] uppercase tracking-widest text-cream/40">
            © {year} {siteName} CIC
          </p>
          <p className="font-ui text-[0.65rem] uppercase tracking-widest text-cream/30">
            Registered Community Interest Company
          </p>
        </div>
      </section>

      <div className="h-1.5 bg-gradient-to-r from-bloom via-lavender to-lavender-deep" aria-hidden />
    </footer>
  )
}
