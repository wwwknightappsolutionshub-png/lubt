import { GalleryPageView } from '@/components/gallery/GalleryPageView'
import { buildEventGalleryCategories } from '@/lib/gallery'
import { getPageBySlug } from '@/lib/pages'
import { getPayloadClient } from '@/lib/payload'

export const dynamic = 'force-dynamic'

export default async function GalleryPage() {
  const payload = await getPayloadClient()

  const [events, settings, page] = await Promise.all([
    payload.find({
      collection: 'events',
      where: { status: { equals: 'published' } },
      sort: '-eventDate',
      limit: 50,
      depth: 2,
    }),
    payload.findGlobal({ slug: 'site-settings' }),
    getPageBySlug('gallery'),
  ])

  const categories = buildEventGalleryCategories(events.docs)

  return <GalleryPageView categories={categories} settings={settings} page={page} />
}
