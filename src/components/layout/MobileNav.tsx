'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

export function MobileNav({
  items,
}: {
  items: Array<{ href: string; label: string; num?: string }>
}) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 border border-cream/20"
        aria-label="Open menu"
      >
        <span className="block h-0.5 w-5 bg-cream" />
        <span className="block h-0.5 w-5 bg-cream" />
      </button>

      {open && (
        <div className="fixed inset-0 z-[100] bg-night grain">
          <div className="flex items-center justify-between border-b border-cream/10 px-5 py-4">
            <span className="font-ui text-xs font-bold uppercase tracking-[0.3em] text-lavender">Menu</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="font-ui text-xs font-bold uppercase tracking-widest text-cream"
              aria-label="Close menu"
            >
              Close
            </button>
          </div>
          <nav className="flex flex-col px-5 py-8" aria-label="Mobile navigation">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="group border-b border-cream/10 py-5"
              >
                <span className="font-ui text-[0.65rem] font-bold text-bloom">{item.num}</span>
                <span className="mt-1 block font-display text-3xl font-bold text-paper transition group-hover:text-lavender">
                  {item.label}
                </span>
              </Link>
            ))}
          </nav>
          <div className="absolute bottom-0 left-0 right-0 border-t border-cream/10 p-5">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="block bg-bloom py-4 text-center font-ui text-xs font-bold uppercase tracking-widest text-paper"
            >
              Get support now
            </Link>
          </div>
        </div>
      )}
    </>
  )
}
