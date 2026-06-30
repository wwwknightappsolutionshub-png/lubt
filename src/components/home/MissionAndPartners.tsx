import Link from 'next/link'
import type { SiteSetting } from '@/payload-types'
import { PartnersCarousel, type PartnerSlide } from '@/components/home/PartnersCarousel'
import { getMediaUrl } from '@/lib/utils'

export function MissionAndPartners({ settings }: { settings: SiteSetting | null }) {
  const partners = settings?.partners ?? []
  const missionTitle = settings?.homepage?.missionTitle || 'Foster change that enriches all'
  const missionBody =
    settings?.homepage?.missionBody ||
    'Let Us Bloom Together CIC is a thriving peer network and community interest company that provides support, investment, learning opportunities, and specialist research and consultancy, to enable BAME people to flourish, thrive and reach their potential.'

  const partnerSlides: PartnerSlide[] = partners
    .map((partner) => {
      const logo = getMediaUrl(partner.logo)
      if (!logo) return null
      return {
        logo,
        name: partner.name,
        url: partner.url,
      }
    })
    .filter((p): p is PartnerSlide => p !== null)

  return (
    <>
      <section className="border-b border-charcoal/10 bg-paper px-6 py-14 sm:px-10 sm:py-16 lg:px-14">
        <div className="mx-auto max-w-3xl text-center">
          <p className="label-tag justify-center text-charcoal">Our mission</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-charcoal-dark sm:text-4xl">{missionTitle}</h2>
          <p className="mt-6 text-base leading-[1.85] text-ink/80">{missionBody}</p>
          <p className="mt-4 text-sm text-ink/60">
            An ecosystem of support through peer learning, mentoring, coaching and practice support.
          </p>
          <Link
            href="/about"
            className="mt-8 inline-block font-ui text-xs font-bold uppercase tracking-widest text-bloom transition hover:text-bloom-light"
          >
            About us →
          </Link>
        </div>
      </section>

      {partnerSlides.length > 0 && (
        <section className="border-y border-charcoal/10 bg-lavender px-6 py-8 sm:px-10 sm:py-10 lg:px-14">
          <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
            <div>
              <p className="label-tag text-charcoal">Our partners</p>
              <h2 className="mt-3 font-display text-3xl font-bold text-charcoal-dark sm:text-4xl">Supported by</h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-charcoal-dark/70">
                Organisations that share our belief in community, inclusion and helping people flourish.
              </p>
            </div>

            <div className="h-20 overflow-hidden sm:h-24">
              <PartnersCarousel partners={partnerSlides} />
            </div>
          </div>
        </section>
      )}
    </>
  )
}
