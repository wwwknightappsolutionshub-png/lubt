import type { Event } from '@/payload-types'
import { getMediaAlt, getMediaUrl } from '@/lib/utils'

export type GalleryImage = {
  id: string
  url: string
  alt: string
}

export type GalleryCategory = {
  id: number
  slug: string
  title: string
  eventType: Event['eventType']
  eventDate?: string | null
  summary?: string | null
  href: string
  coverUrl: string | null
  images: GalleryImage[]
}

export function buildEventGalleryCategories(events: Event[]): GalleryCategory[] {
  const categories: GalleryCategory[] = []

  for (const event of events) {
    const images: GalleryImage[] = []
    const gallery = event.gallery ?? []

    for (const entry of gallery) {
      const url = getMediaUrl(entry.image)
      if (!url) continue
      images.push({
        id: `${event.id}-${entry.id ?? url}`,
        url,
        alt: getMediaAlt(entry.image, event.title),
      })
    }

    if (!images.length) {
      const coverUrl = getMediaUrl(event.coverImage)
      if (coverUrl) {
        images.push({
          id: `${event.id}-cover`,
          url: coverUrl,
          alt: getMediaAlt(event.coverImage, event.title),
        })
      }
    }

    if (!images.length) continue

    categories.push({
      id: event.id,
      slug: event.slug,
      title: event.title,
      eventType: event.eventType,
      eventDate: event.eventDate,
      summary: event.summary,
      href: `/events/${event.slug}`,
      coverUrl: getMediaUrl(event.coverImage),
      images,
    })
  }

  return categories
}

export function flattenGalleryImages(categories: GalleryCategory[]): Array<GalleryImage & { category: GalleryCategory }> {
  return categories.flatMap((category) =>
    category.images.map((image) => ({
      ...image,
      category,
    })),
  )
}
