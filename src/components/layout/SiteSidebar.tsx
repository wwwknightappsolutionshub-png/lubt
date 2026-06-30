import Link from 'next/link'
import type { SiteSetting } from '@/payload-types'
import { getNavItems } from '@/lib/nav'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { getMediaUrl } from '@/lib/utils'

export { allNavItems as navItems } from '@/lib/nav'

export function SiteSidebar({ settings }: { settings: SiteSetting | null }) {
  const logoUrl = getMediaUrl(settings?.logo) || '/logo.svg'
  const navItems = getNavItems(settings)

  return (
    <aside
      className="fixed inset-y-0 left-0 z-50 hidden w-[var(--sidebar-w)] flex-col border-r border-cream/10 bg-charcoal-dark lg:flex"
      aria-label="Site navigation"
    >
      <div className="border-b border-cream/10 px-6 py-8">
        <Link href="/" className="block">
          <BrandLogo
            src={logoUrl}
            alt={settings?.siteName || 'Let Us Bloom Together'}
            className="h-11 w-auto brightness-0 invert"
            priority
          />
        </Link>
        <p className="mt-4 font-ui text-[0.6rem] font-medium uppercase tracking-[0.25em] text-lavender/80">
          Liverpool · CIC
        </p>
      </div>

      <nav className="flex flex-1 flex-col gap-1 px-4 py-6">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex items-center gap-3 border-l-2 border-transparent px-3 py-2.5 transition hover:border-bloom hover:bg-cream/5"
          >
            <span className="font-ui text-[0.6rem] font-bold text-lavender/50 transition group-hover:text-bloom">
              {item.num}
            </span>
            <span className="font-display text-sm font-semibold text-cream/90 transition group-hover:text-paper">
              {item.label}
            </span>
          </Link>
        ))}
      </nav>

      <div className="border-t border-cream/10 p-6">
        <p className="font-ui text-[0.6rem] uppercase tracking-widest text-lavender/60">Need support?</p>
        <Link
          href="/contact"
          className="mt-3 block bg-bloom px-4 py-3 text-center font-ui text-xs font-bold uppercase tracking-widest text-paper transition hover:bg-bloom-light"
        >
          Reach out
        </Link>
        {settings?.contact?.phonePrimary && (
          <a
            href={`tel:${settings.contact.phonePrimary.replace(/\s/g, '')}`}
            className="mt-4 block font-ui text-xs text-cream/60 transition hover:text-lavender"
          >
            {settings.contact.phonePrimary}
          </a>
        )}
      </div>
    </aside>
  )
}
