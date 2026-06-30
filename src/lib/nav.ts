import type { SiteSetting } from '@/payload-types'
import { isBlogEnabled } from '@/lib/features'

export const allNavItems = [
  { href: '/', label: 'Home', num: '01' },
  { href: '/about', label: 'About', num: '02' },
  { href: '/services', label: 'Services', num: '03' },
  { href: '/events', label: 'Events', num: '04' },
  { href: '/gallery', label: 'Gallery', num: '05' },
  { href: '/blog', label: 'Blog', num: '06' },
  { href: '/contact', label: 'Contact', num: '07' },
] as const

export type NavItem = {
  href: string
  label: string
  num: string
}

export function getNavItems(settings: SiteSetting | null): NavItem[] {
  const items = isBlogEnabled(settings)
    ? [...allNavItems]
    : allNavItems.filter((item) => item.href !== '/blog')

  return items.map((item, index) => ({
    ...item,
    num: String(index + 1).padStart(2, '0'),
  }))
}
