import Link from 'next/link'
import type { SiteSetting } from '@/payload-types'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { getNavItems } from '@/lib/nav'
import { getMediaUrl } from '@/lib/utils'
import { MobileNav } from './MobileNav'

export function SiteTopBar({ settings }: { settings: SiteSetting | null }) {
  const logoUrl = getMediaUrl(settings?.logo) || '/logo.svg'
  const navItems = getNavItems(settings)

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between border-b border-cream/10 bg-night/95 px-4 py-3 backdrop-blur-md lg:hidden">
      <Link href="/" aria-label="Home">
        <BrandLogo
          src={logoUrl}
          alt={settings?.siteName || 'Let Us Bloom Together'}
          className="h-9 w-auto brightness-0 invert"
          priority
        />
      </Link>
      <MobileNav items={navItems} />
    </header>
  )
}
