import Image from 'next/image'
import { notFound } from 'next/navigation'
import { RichText } from '@/components/ui/RichText'
import { getPayloadClient } from '@/lib/payload'
import { formatDate, getMediaAlt, getMediaUrl } from '@/lib/utils'

export const dynamic = 'force-dynamic'

export default async function EventDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: 'events',
    where: { slug: { equals: slug } },
    limit: 1,
  })

  const event = result.docs[0]
  if (!event) notFound()

  const cover = getMediaUrl(event.coverImage)

  return (
    <article>
      <header className="grain relative bg-charcoal-dark px-6 py-14 sm:px-10 lg:px-14">
        <p className="label-tag">{event.eventType}</p>
        <p className="mt-4 font-ui text-xs font-bold uppercase tracking-widest text-lavender">
          {formatDate(event.eventDate)}
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold text-paper sm:text-5xl">{event.title}</h1>
        {event.location && <p className="mt-4 text-cream/60">{event.location}</p>}
      </header>

      {cover && (
        <div className="relative h-64 w-full sm:h-96">
          <Image src={cover} alt={getMediaAlt(event.coverImage, event.title)} fill className="object-cover" priority />
        </div>
      )}

      <section className="bg-cream px-6 py-12 sm:px-10 lg:px-14">
        <div className="mx-auto max-w-2xl">
          {event.summary && (
            <p className="mb-8 border-l-4 border-bloom pl-6 text-lg leading-relaxed text-ink">{event.summary}</p>
          )}
          {event.content && <RichText content={event.content} />}
        </div>
      </section>

      {event.gallery && event.gallery.length > 0 && (
        <section className="bg-night px-6 py-12 sm:px-10 lg:px-14">
          <p className="label-tag mb-6">Gallery</p>
          <div className="columns-2 gap-3 sm:columns-3 lg:columns-4">
            {event.gallery.map((item, i) => {
              const url = getMediaUrl(item.image)
              if (!url) return null
              return (
                <div key={i} className="mb-3 break-inside-avoid">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={url} alt="" fill className="object-cover" sizes="25vw" />
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      )}
    </article>
  )
}
