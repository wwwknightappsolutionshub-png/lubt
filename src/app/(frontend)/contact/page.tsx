import { ContactPageView } from '@/components/contact/ContactPageView'
import { getTurnstileSiteKey } from '@/lib/captcha'
import { getPageBySlug } from '@/lib/pages'
import { getPayloadClient } from '@/lib/payload'

export const dynamic = 'force-dynamic'

export default async function ContactPage() {
  const payload = await getPayloadClient()

  const [settings, page] = await Promise.all([
    payload.findGlobal({ slug: 'site-settings' }),
    getPageBySlug('contact'),
  ])

  return (
    <ContactPageView
      settings={settings}
      page={page}
      turnstileSiteKey={getTurnstileSiteKey()}
    />
  )
}
