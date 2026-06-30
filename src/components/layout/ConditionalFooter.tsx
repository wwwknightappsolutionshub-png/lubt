'use client'

import { usePathname } from 'next/navigation'
import type { SiteSetting } from '@/payload-types'
import { SiteFooter } from '@/components/layout/SiteFooter'

const pathsWithoutFooter = ['/contact']

export function ConditionalFooter({ settings }: { settings: SiteSetting | null }) {
  const pathname = usePathname()

  if (pathsWithoutFooter.includes(pathname)) {
    return null
  }

  return <SiteFooter settings={settings} />
}
