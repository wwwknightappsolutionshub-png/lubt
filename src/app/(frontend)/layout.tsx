import type { Metadata } from 'next'
import { Anek_Latin, Montserrat } from 'next/font/google'
import { getPayloadClient } from '@/lib/payload'
import { MobileDock } from '@/components/layout/MobileDock'
import { ConditionalFooter } from '@/components/layout/ConditionalFooter'
import { SiteSidebar } from '@/components/layout/SiteSidebar'
import { SiteTopBar } from '@/components/layout/SiteTopBar'
import './globals.css'

const anek = Anek_Latin({
  subsets: ['latin'],
  variable: '--font-anek',
  display: 'swap',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
})

export async function generateMetadata(): Promise<Metadata> {
  try {
    const payload = await getPayloadClient()
    const settings = await payload.findGlobal({ slug: 'site-settings' })
    return {
      title: {
        default: settings.seo?.defaultTitle || settings.siteName || 'Let Us Bloom Together',
        template: `%s | ${settings.siteName || 'Let Us Bloom Together'}`,
      },
      description:
        settings.seo?.defaultDescription ||
        settings.tagline ||
        'Bridging the emotional divides — support for asylum seekers, refugees and migrants in Liverpool.',
    }
  } catch {
    return {
      title: 'Let Us Bloom Together',
      description: 'Bridging the emotional divides',
    }
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  let settings = null
  try {
    const payload = await getPayloadClient()
    settings = await payload.findGlobal({ slug: 'site-settings' })
  } catch {
    settings = null
  }

  return (
    <html lang="en-GB" className={`${anek.variable} ${montserrat.variable}`}>
      <body className="min-h-screen">
        <SiteSidebar settings={settings} />
        <div className="flex min-h-screen flex-col lg:ml-[var(--sidebar-w)]">
          <SiteTopBar settings={settings} />
          <main className="flex-1 pb-20 lg:pb-0">{children}</main>
          <ConditionalFooter settings={settings} />
        </div>
        <MobileDock />
      </body>
    </html>
  )
}
