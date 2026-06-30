import { EventsPageView } from '@/components/events/EventsPageView'
import { getPageBySlug } from '@/lib/pages'
import { getPayloadClient } from '@/lib/payload'

export const dynamic = 'force-dynamic'

export default async function EventsPage() {
  const payload = await getPayloadClient()

  const [upcoming, past, settings, page] = await Promise.all([
    payload.find({
      collection: 'events',
      where: {
        and: [{ status: { equals: 'published' } }, { eventType: { equals: 'upcoming' } }],
      },
      sort: 'eventDate',
      limit: 20,
      depth: 2,
    }),
    payload.find({
      collection: 'events',
      where: {
        and: [{ status: { equals: 'published' } }, { eventType: { equals: 'past' } }],
      },
      sort: '-eventDate',
      limit: 20,
      depth: 2,
    }),
    payload.findGlobal({ slug: 'site-settings' }),
    getPageBySlug('events'),
  ])

  return <EventsPageView upcoming={upcoming.docs} past={past.docs} settings={settings} page={page} />
}
