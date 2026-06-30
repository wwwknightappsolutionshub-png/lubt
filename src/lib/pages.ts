import type { Page } from '@/payload-types'
import { getPayloadClient } from '@/lib/payload'

export type PageHeroVariant = 'dark' | 'lavender' | 'cream'

export type PageHeroContent = {
  eyebrow: string
  title: string
  subtitle?: string
  variant: PageHeroVariant
}

export async function getPageBySlug(slug: string): Promise<Page | null> {
  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: 'pages',
    where: {
      and: [{ slug: { equals: slug } }, { status: { equals: 'published' } }],
    },
    limit: 1,
    depth: 1,
  })

  return result.docs[0] ?? null
}

export function getPageHero(page: Page | null, defaults: PageHeroContent): PageHeroContent {
  const variant = page?.heroVariant
  const resolvedVariant =
    variant === 'dark' || variant === 'lavender' || variant === 'cream' ? variant : defaults.variant

  return {
    eyebrow: page?.heroEyebrow?.trim() || defaults.eyebrow,
    title: page?.heroTitle?.trim() || defaults.title,
    subtitle: page?.heroSubtitle?.trim() || defaults.subtitle,
    variant: resolvedVariant,
  }
}
