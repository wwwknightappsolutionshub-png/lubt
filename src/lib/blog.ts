import { notFound } from 'next/navigation'
import { isBlogEnabled } from '@/lib/features'
import { getPayloadClient } from '@/lib/payload'

export async function requireBlogEnabled() {
  const payload = await getPayloadClient()
  const settings = await payload.findGlobal({ slug: 'site-settings' })

  if (!isBlogEnabled(settings)) {
    notFound()
  }

  return { payload, settings }
}
