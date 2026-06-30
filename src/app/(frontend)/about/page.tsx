import { notFound } from 'next/navigation'
import { AboutPageView } from '@/components/about/AboutPageView'
import { getPayloadClient } from '@/lib/payload'

export const dynamic = 'force-dynamic'

export default async function AboutPage() {
  const payload = await getPayloadClient()

  const [pageResult, settings, services] = await Promise.all([
    payload.find({
      collection: 'pages',
      where: { slug: { equals: 'about' } },
      limit: 1,
      depth: 1,
    }),
    payload.findGlobal({ slug: 'site-settings' }),
    payload.find({
      collection: 'services',
      where: { status: { equals: 'published' } },
      sort: 'order',
      limit: 4,
    }),
  ])

  const page = pageResult.docs[0]
  if (!page) notFound()

  return <AboutPageView page={page} settings={settings} services={services.docs} />
}
