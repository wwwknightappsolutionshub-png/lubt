import {
  buildHeroSlides,
  GalleryPreview,
  HeroSection,
  ServicesStrip,
} from '@/components/home/HomeSections'
import { MissionAndPartners } from '@/components/home/MissionAndPartners'
import { getPayloadClient } from '@/lib/payload'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const payload = await getPayloadClient()

  const [settings, services, events] = await Promise.all([
    payload.findGlobal({ slug: 'site-settings' }),
    payload.find({
      collection: 'services',
      where: { status: { equals: 'published' } },
      sort: 'order',
      limit: 10,
    }),
    payload.find({
      collection: 'events',
      where: { status: { equals: 'published' } },
      sort: '-eventDate',
      limit: 6,
      depth: 2,
    }),
  ])

  const heroSlides = buildHeroSlides(settings, services.docs)

  return (
    <>
      <HeroSection settings={settings} slides={heroSlides} />
      <MissionAndPartners settings={settings} />
      <ServicesStrip services={services.docs} settings={settings} />
      <GalleryPreview events={events.docs} settings={settings} />
    </>
  )
}
