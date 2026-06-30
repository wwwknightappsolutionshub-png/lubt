'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect } from 'react'
import type { GalleryCategory } from '@/lib/gallery'

export type LightboxImage = {
  id: string
  url: string
  alt: string
  category: GalleryCategory
}

export function GalleryLightbox({
  images,
  index,
  onClose,
  onNavigate,
}: {
  images: LightboxImage[]
  index: number
  onClose: () => void
  onNavigate: (direction: -1 | 1) => void
}) {
  const image = images[index]

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onNavigate(-1)
      if (event.key === 'ArrowRight') onNavigate(1)
    },
    [onClose, onNavigate],
  )

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [handleKeyDown])

  if (!image) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`Photo viewer: ${image.category.title}`}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute inset-0 bg-night/90 backdrop-blur-md animate-[gallery-lightbox-fade_0.25s_ease-out]"
        aria-label="Close photo viewer"
      />

      <div className="relative z-10 flex w-full max-w-6xl flex-col animate-[gallery-lightbox-zoom_0.35s_ease-out]">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="font-ui text-[0.65rem] font-bold uppercase tracking-widest text-lavender/80">
              {image.category.title} · {index + 1} / {images.length}
            </p>
            <p className="mt-1 truncate font-display text-lg font-semibold text-paper">{image.alt}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 border border-cream/20 px-4 py-2 font-ui text-xs font-bold uppercase tracking-widest text-cream transition hover:border-bloom hover:text-bloom"
          >
            Close
          </button>
        </div>

        <div className="relative mx-auto w-full max-h-[75vh] overflow-hidden bg-charcoal shadow-[0_32px_80px_-20px_rgba(0,0,0,0.6)]">
          <div className="relative aspect-[4/3] w-full max-h-[75vh] sm:aspect-auto sm:h-[min(75vh,720px)]">
            <Image
              src={image.url}
              alt={image.alt}
              fill
              className="object-contain"
              sizes="100vw"
              priority
            />
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate(-1)}
            disabled={index === 0}
            className="font-ui text-xs font-bold uppercase tracking-widest text-cream transition hover:text-lavender disabled:opacity-30"
          >
            ← Previous
          </button>
          <Link
            href={image.category.href}
            className="font-ui text-xs font-bold uppercase tracking-widest text-bloom transition hover:text-bloom-light"
            onClick={(e) => e.stopPropagation()}
          >
            View event
          </Link>
          <button
            type="button"
            onClick={() => onNavigate(1)}
            disabled={index === images.length - 1}
            className="font-ui text-xs font-bold uppercase tracking-widest text-cream transition hover:text-lavender disabled:opacity-30"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  )
}
