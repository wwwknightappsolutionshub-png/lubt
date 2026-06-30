import { PageHero } from '@/components/ui/PageHero'
import { ServiceSections } from '@/components/services/ServiceSections'
import { getPageBySlug, getPageHero } from '@/lib/pages'
import { getPayloadClient } from '@/lib/payload'

export const dynamic = 'force-dynamic'

const defaults = {
  eyebrow: 'Our services',
  title: 'Support that helps communities bloom',
  subtitle:
    'We help communities create the change they would like to see through peer learning, mentorship, coaching and practice support.',
  variant: 'dark' as const,
}

export default async function ServicesPage() {
  const payload = await getPayloadClient()

  const [page, services] = await Promise.all([
    getPageBySlug('services'),
    payload.find({
      collection: 'services',
      where: { status: { equals: 'published' } },
      sort: 'order',
      limit: 20,
      depth: 1,
    }),
  ])

  const hero = getPageHero(page, defaults)

  return (
    <div>
      <PageHero
        label={hero.eyebrow}
        title={hero.title}
        description={hero.subtitle}
        variant={hero.variant}
      />

      <ServiceSections services={services.docs} />
    </div>
  )
}
