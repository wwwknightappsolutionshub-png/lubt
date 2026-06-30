'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useMemo, useState } from 'react'
import { GalleryLightbox } from '@/components/gallery/GalleryLightbox'
import type { GalleryCategory } from '@/lib/gallery'
import { flattenGalleryImages } from '@/lib/gallery'
import { formatDate } from '@/lib/utils'

export function GalleryExplorer({ categories }: { categories: GalleryCategory[] }) {
  const [activeSlug, setActiveSlug] = useState<'all' | string>('all')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const activeCategory = useMemo(
    () => (activeSlug === 'all' ? null : categories.find((c) => c.slug === activeSlug) ?? null),
    [activeSlug, categories],
  )

  const allImages = useMemo(() => flattenGalleryImages(categories), [categories])

  const visibleImages = useMemo(() => {
    if (activeSlug === 'all') return allImages
    return allImages.filter((image) => image.category.slug === activeSlug)
  }, [activeSlug, allImages])

  const lightboxImages = visibleImages

  const openLightbox = useCallback(
    (imageId: string) => {
      const index = lightboxImages.findIndex((image) => image.id === imageId)
      if (index >= 0) setLightboxIndex(index)
    },
    [lightboxImages],
  )

  const closeLightbox = useCallback(() => setLightboxIndex(null), [])

  const navigateLightbox = useCallback(
    (direction: -1 | 1) => {
      setLightboxIndex((current) => {
        if (current === null) return null
        const next = current + direction
        if (next < 0 || next >= lightboxImages.length) return current
        return next
      })
    },
    [lightboxImages.length],
  )

  const totalPhotos = allImages.length

  if (!categories.length) {
    return (
      <section className="bg-night px-6 py-16 sm:px-10 lg:px-14">
        <div className="mx-auto max-w-xl text-center">
          <p className="font-display text-2xl font-bold text-paper">No gallery photos yet</p>
          <p className="mt-3 text-sm leading-relaxed text-cream/65">
            Photos from our events and programmes will appear here once they are published.
          </p>
          <Link href="/events" className="link-arrow mt-6 inline-flex text-lavender">
            View events <span aria-hidden>→</span>
          </Link>
        </div>
      </section>
    )
  }

  return (
    <>
      <section className="sticky top-0 z-20 border-b border-charcoal/10 bg-cream/95 px-6 py-4 backdrop-blur-sm sm:px-10 lg:px-14">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <p className="font-ui text-[0.65rem] font-bold uppercase tracking-widest text-charcoal/55">
            {totalPhotos} photos · {categories.length} {categories.length === 1 ? 'event' : 'events'}
          </p>
          <div className="flex gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => {
                setActiveSlug('all')
                setLightboxIndex(null)
              }}
              className={`shrink-0 px-4 py-2 font-ui text-[0.65rem] font-bold uppercase tracking-widest transition ${
                activeSlug === 'all'
                  ? 'bg-bloom text-paper'
                  : 'border border-charcoal/15 bg-paper text-charcoal-dark hover:border-bloom hover:text-bloom'
              }`}
            >
              All photos
            </button>
            {categories.map((category) => (
              <button
                key={category.slug}
                type="button"
                onClick={() => {
                  setActiveSlug(category.slug)
                  setLightboxIndex(null)
                }}
                className={`shrink-0 px-4 py-2 font-ui text-[0.65rem] font-bold uppercase tracking-widest transition ${
                  activeSlug === category.slug
                    ? 'bg-bloom text-paper'
                    : 'border border-charcoal/15 bg-paper text-charcoal-dark hover:border-bloom hover:text-bloom'
                }`}
              >
                {category.title} ({category.images.length})
              </button>
            ))}
          </div>
        </div>
      </section>

      {activeCategory && (
        <section className="border-b border-charcoal/10 bg-paper px-6 py-8 sm:px-10 lg:px-14">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="font-ui text-[0.65rem] font-bold uppercase tracking-widest text-bloom">
                {activeCategory.eventType === 'past' ? 'Past event' : 'Upcoming event'}
                {activeCategory.eventDate ? ` · ${formatDate(activeCategory.eventDate)}` : ''}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-charcoal-dark sm:text-3xl">
                {activeCategory.title}
              </h2>
              {activeCategory.summary && (
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/75">{activeCategory.summary}</p>
              )}
            </div>
            <Link
              href={activeCategory.href}
              className="inline-flex shrink-0 items-center gap-2 border border-charcoal/15 px-5 py-3 font-ui text-xs font-bold uppercase tracking-widest text-charcoal-dark transition hover:border-bloom hover:text-bloom"
            >
              View event <span aria-hidden>→</span>
            </Link>
          </div>
        </section>
      )}

      <section className="relative overflow-hidden bg-night px-3 py-8 sm:px-6 sm:py-10 lg:px-14">
        <div
          className="service-orb pointer-events-none absolute -left-16 top-20 h-64 w-64 rounded-full bg-lavender/10 blur-3xl"
          aria-hidden
        />
        <div
          className="service-orb-delay pointer-events-none absolute -right-12 bottom-10 h-56 w-56 rounded-full bg-bloom/10 blur-3xl"
          aria-hidden
        />

        {activeSlug === 'all' ? (
          <div className="relative space-y-14">
            {categories.map((category) => (
              <div key={category.slug}>
                <div className="mb-5 flex flex-col gap-3 px-3 sm:flex-row sm:items-end sm:justify-between sm:px-0">
                  <div>
                    <p className="font-ui text-[0.6rem] font-bold uppercase tracking-widest text-lavender/70">
                      {category.eventType === 'past' ? 'Past event' : 'Upcoming'}
                      {category.eventDate ? ` · ${formatDate(category.eventDate)}` : ''}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-paper">{category.title}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveSlug(category.slug)}
                    className="self-start font-ui text-[0.65rem] font-bold uppercase tracking-widest text-bloom transition hover:text-bloom-light sm:self-auto"
                  >
                    View only this event →
                  </button>
                </div>
                <GalleryGrid
                  images={category.images.map((image) => ({ ...image, category }))}
                  onOpen={openLightbox}
                />
              </div>
            ))}
          </div>
        ) : (
          <GalleryGrid images={visibleImages} onOpen={openLightbox} />
        )}
      </section>

      {lightboxIndex !== null && (
        <GalleryLightbox
          images={lightboxImages}
          index={lightboxIndex}
          onClose={closeLightbox}
          onNavigate={navigateLightbox}
        />
      )}
    </>
  )
}

function GalleryGrid({
  images,
  onOpen,
}: {
  images: Array<{ id: string; url: string; alt: string; category: GalleryCategory }>
  onOpen: (imageId: string) => void
}) {
  return (
    <div className="columns-2 gap-3 sm:columns-3 lg:columns-4">
      {images.map((image, i) => {
        const tall = i % 5 === 0
        return (
          <figure
            key={image.id}
            className={`gallery-tile group relative mb-3 break-inside-avoid overflow-hidden bg-charcoal ${
              tall ? 'aspect-[3/4]' : 'aspect-square'
            }`}
          >
            <button
              type="button"
              onClick={() => onOpen(image.id)}
              className="absolute inset-0 z-10 cursor-zoom-in"
              aria-label={`Zoom photo from ${image.category.title}`}
            />
            <Image
              src={image.url}
              alt={image.alt}
              fill
              className="object-cover transition duration-700 group-hover:scale-110"
              sizes="(max-width: 640px) 50vw, 25vw"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/80 via-transparent to-transparent opacity-80" />
            <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 p-3 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <p className="font-ui text-[0.55rem] font-bold uppercase tracking-widest text-lavender/80">
                {image.category.eventType === 'past' ? 'Past' : 'Upcoming'}
              </p>
              <p className="mt-1 font-display text-sm font-semibold text-paper">{image.category.title}</p>
              <span className="mt-2 inline-block font-ui text-[0.55rem] font-bold uppercase tracking-widest text-bloom">
                Click to zoom
              </span>
            </figcaption>
          </figure>
        )
      })}
    </div>
  )
}
