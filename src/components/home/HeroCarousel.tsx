'use client'

import Image from 'next/image'
import { useCallback, useEffect, useState } from 'react'

export type HeroSlide = {
  image: string
  alt: string
  label: string
  headline: string
  description?: string
}

export function HeroCarousel({ slides }: { slides: HeroSlide[] }) {
  const [active, setActive] = useState(0)
  const [textVisible, setTextVisible] = useState(true)
  const count = slides.length

  const goTo = useCallback(
    (index: number) => {
      if (count <= 1) return
      setTextVisible(false)
      window.setTimeout(() => {
        setActive((index + count) % count)
        setTextVisible(true)
      }, 300)
    },
    [count],
  )

  const next = useCallback(() => goTo(active + 1), [active, goTo])

  useEffect(() => {
    if (count <= 1) return
    const timer = window.setInterval(next, 5500)
    return () => window.clearInterval(timer)
  }, [count, next])

  if (!count) {
    return <div className="absolute inset-0 bg-gradient-to-br from-lavender/30 to-charcoal" />
  }

  const slide = slides[active]

  return (
    <>
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="flex h-full transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${active * 100}%)` }}
        >
          {slides.map((item, i) => (
            <div key={item.image} className="relative h-full min-w-full flex-[0_0_100%]">
              <Image
                src={item.image}
                alt={item.alt}
                fill
                className="object-cover"
                priority={i === 0}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-night/70 via-night/20 to-transparent lg:bg-gradient-to-l lg:from-charcoal-dark/85 lg:via-night/30 lg:to-transparent" />

      <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 sm:right-10">
        <div
          className={`border border-paper/20 bg-night/70 p-5 backdrop-blur-md transition-all duration-500 sm:max-w-md ${
            textVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
          <p className="font-ui text-[0.6rem] font-bold uppercase tracking-[0.25em] text-bloom">{slide.label}</p>
          <p className="mt-2 font-display text-lg font-bold leading-snug text-paper sm:text-xl">{slide.headline}</p>
          {slide.description && (
            <p className="mt-2 text-sm leading-relaxed text-cream/75">{slide.description}</p>
          )}
        </div>

        {count > 1 && (
          <div className="mt-5 flex items-center gap-3">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show slide ${i + 1}`}
                aria-current={i === active ? 'true' : undefined}
                className={`h-1.5 transition-all duration-300 ${
                  i === active ? 'w-10 bg-bloom' : 'w-4 bg-paper/40 hover:bg-paper/70'
                }`}
              />
            ))}
            <span className="ml-auto font-ui text-[0.6rem] font-bold tabular-nums text-cream/50">
              {String(active + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </span>
          </div>
        )}
      </div>
    </>
  )
}
