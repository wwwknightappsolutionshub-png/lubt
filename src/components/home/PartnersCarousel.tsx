'use client'

import { useCallback, useEffect, useState } from 'react'
import { BrandLogo } from '@/components/ui/BrandLogo'

export type PartnerSlide = {
  logo: string
  name: string
  url?: string | null
}

export function PartnersCarousel({ partners }: { partners: PartnerSlide[] }) {
  const [active, setActive] = useState(0)
  const count = partners.length

  const next = useCallback(() => {
    if (count <= 1) return
    setActive((i) => (i + 1) % count)
  }, [count])

  useEffect(() => {
    if (count <= 1) return
    const timer = window.setInterval(next, 4000)
    return () => window.clearInterval(timer)
  }, [count, next])

  if (!count) return null

  return (
    <div className="relative h-full w-full overflow-hidden rounded-sm border border-charcoal/10">
      <div
        className="flex h-full transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${active * 100}%)` }}
      >
        {partners.map((partner) => {
          const inner = (
            <div className="flex h-full w-full items-center justify-center bg-paper px-8">
              <BrandLogo
                src={partner.logo}
                alt={partner.name}
                className="h-10 w-auto max-w-[220px] object-contain sm:h-12"
              />
            </div>
          )

          return (
            <div key={partner.logo} className="h-full min-w-full flex-[0_0_100%]">
              {partner.url ? (
                <a
                  href={partner.url}
                  target="_blank"
                  rel="noreferrer"
                  className="block h-full transition hover:opacity-90"
                >
                  {inner}
                </a>
              ) : (
                inner
              )}
            </div>
          )
        })}
      </div>

      {count > 1 && (
        <div className="absolute bottom-1.5 right-2 flex gap-1.5">
          {partners.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show partner ${i + 1}`}
              className={`h-1 rounded-full transition-all ${
                i === active ? 'w-5 bg-bloom' : 'w-1.5 bg-charcoal/25 hover:bg-charcoal/40'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
