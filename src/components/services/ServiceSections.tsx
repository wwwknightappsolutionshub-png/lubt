import Image from 'next/image'
import Link from 'next/link'
import type { Service } from '@/payload-types'
import { RichText } from '@/components/ui/RichText'
import { getMediaAlt, getMediaUrl } from '@/lib/utils'

const imageAccents = [
  { orb: 'bg-bloom/20', frame: 'border-bloom' },
  { orb: 'bg-lavender/25', frame: 'border-lavender' },
  { orb: 'bg-lavender-deep/20', frame: 'border-lavender-deep' },
  { orb: 'bg-bloom/15', frame: 'border-bloom' },
] as const

export function ServiceSections({ services }: { services: Service[] }) {
  return (
    <section className="bg-cream">
      {services.map((service, index) => {
        const imageUrl = getMediaUrl(service.image)
        const isEven = index % 2 === 0
        const accent = imageAccents[index % imageAccents.length]

        return (
          <article
            key={service.id}
            id={service.slug}
            className={`service-card scroll-mt-24 grid border-b border-charcoal/10 lg:grid-cols-2 ${
              isEven ? '' : 'lg:[direction:rtl]'
            }`}
          >
            {imageUrl && (
              <div
                className={`relative overflow-hidden bg-charcoal-dark/5 px-6 py-10 sm:px-10 sm:py-12 lg:px-12 ${
                  isEven ? '' : 'lg:[direction:ltr]'
                }`}
              >
                <div
                  className={`service-orb pointer-events-none absolute ${isEven ? '-left-8 top-8' : '-right-8 top-8'} h-40 w-40 rounded-full blur-3xl ${accent.orb}`}
                  aria-hidden
                />
                <div
                  className={`service-orb-delay pointer-events-none absolute ${isEven ? '-right-6 bottom-6' : '-left-6 bottom-6'} h-32 w-32 rounded-full blur-2xl ${accent.orb}`}
                  aria-hidden
                />

                <div className="group relative mx-auto w-full max-w-lg">
                  <div className="relative aspect-[4/3] overflow-hidden shadow-[0_20px_50px_-12px_rgba(94,90,95,0.35)]">
                    <Image
                      src={imageUrl}
                      alt={getMediaAlt(service.image, service.title)}
                      fill
                      className="object-cover transition duration-700 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/50 via-transparent to-transparent" />
                    <div className="absolute inset-0 border-4 border-paper" />
                  </div>
                  <div
                    className={`pointer-events-none absolute -bottom-3 h-full w-full border-2 ${accent.frame} ${
                      isEven ? '-left-3' : '-right-3'
                    }`}
                    aria-hidden
                  />
                </div>
              </div>
            )}

            <div
              className={`flex flex-col justify-center px-6 py-12 sm:px-10 lg:px-14 ${isEven ? '' : 'lg:[direction:ltr]'}`}
            >
              <span className="font-display text-6xl font-bold text-lavender/50">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold text-charcoal-dark">{service.title}</h2>
              <p className="mt-4 text-base leading-relaxed text-ink/80">{service.summary}</p>
              {service.description && (
                <div className="mt-6">
                  <RichText content={service.description} />
                </div>
              )}

              <div className="mt-8 flex flex-wrap gap-4 border-t border-charcoal/10 pt-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-bloom px-6 py-3 font-ui text-xs font-bold uppercase tracking-widest text-paper transition hover:bg-bloom-light"
                >
                  Enquire about {service.title} <span aria-hidden>→</span>
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center gap-2 border border-charcoal/20 px-6 py-3 font-ui text-xs font-bold uppercase tracking-widest text-charcoal-dark transition hover:border-bloom hover:text-bloom"
                >
                  About us
                </Link>
              </div>
            </div>
          </article>
        )
      })}
    </section>
  )
}
