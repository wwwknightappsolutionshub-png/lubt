'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const dockItems = [
  { href: '/', label: 'Home', icon: '⌂' },
  { href: '/services', label: 'Services', icon: '◈' },
  { href: '/events', label: 'Events', icon: '◎' },
  { href: '/contact', label: 'Contact', icon: '✉' },
]

export function MobileDock() {
  const pathname = usePathname()

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-cream/10 bg-charcoal-dark/95 backdrop-blur-md lg:hidden"
      aria-label="Quick navigation"
    >
      <ul className="grid grid-cols-4">
        {dockItems.map((item) => {
          const active = pathname === item.href
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`flex flex-col items-center gap-0.5 py-3 font-ui text-[0.6rem] font-semibold uppercase tracking-wide transition ${
                  active ? 'text-bloom' : 'text-cream/50 hover:text-lavender'
                }`}
              >
                <span className="text-base leading-none">{item.icon}</span>
                {item.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
