import 'dotenv/config'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { getPayload } from 'payload'
import config from '../payload.config'
import { textToLexical } from '../lib/rich-text'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '../..')
const extractedDir = path.join(rootDir, 'extracted')
const mediaFilesDir = path.join(extractedDir, 'media', 'files')
const galleryDir = path.join(extractedDir, 'media', 'gallery')
const manifest = readJsonFile<{
  site: Record<string, unknown>
  homepage: Record<string, unknown>
  services: Array<Record<string, unknown>>
}>(path.join(extractedDir, 'content-manifest.json'))

function readJsonFile<T>(filePath: string): T {
  const raw = fs.readFileSync(filePath, 'utf8').replace(/^\uFEFF/, '')
  return JSON.parse(raw) as T
}

function resolveMediaFile(fileName: string): string | null {
  const candidates = [
    path.join(mediaFilesDir, fileName),
    path.join(galleryDir, fileName),
    path.join(rootDir, 'public', fileName),
  ]
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate
  }

  if (fs.existsSync(mediaFilesDir)) {
    const base = fileName.replace(/-\d+x\d+(?=\.[^.]+$)/, '')
    const files = fs.readdirSync(mediaFilesDir)
    const match =
      files.find((f) => f.toLowerCase() === fileName.toLowerCase()) ||
      files.find((f) => f.toLowerCase() === base.toLowerCase()) ||
      files.find((f) => f.toLowerCase().includes(path.parse(fileName).name.toLowerCase()))
    if (match) return path.join(mediaFilesDir, match)
  }

  return null
}

async function uploadMedia(
  payload: Awaited<ReturnType<typeof getPayload>>,
  fileName: string,
  alt: string,
) {
  const filePath = resolveMediaFile(fileName)
  if (!filePath) {
    console.warn(`Media not found: ${fileName}`)
    return null
  }

  const existing = await payload.find({
    collection: 'media',
    where: { filename: { equals: path.basename(filePath) } },
    limit: 1,
  })
  if (existing.docs[0]) return existing.docs[0]

  const buffer = fs.readFileSync(filePath)
  return payload.create({
    collection: 'media',
    data: { alt },
    file: {
      data: buffer,
      mimetype: fileName.endsWith('.png') ? 'image/png' : 'image/jpeg',
      name: path.basename(filePath),
      size: buffer.length,
    },
  })
}

async function seed() {
  const payload = await getPayload({ config })

  const adminEmail = process.env.SEED_ADMIN_EMAIL || 'admin@letusbloomtogether.co.uk'
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || 'ChangeMeNow!2026'

  const existingUsers = await payload.find({
    collection: 'users',
    where: { email: { equals: adminEmail } },
    limit: 1,
  })

  if (!existingUsers.docs.length) {
    await payload.create({
      collection: 'users',
      data: {
        email: adminEmail,
        password: adminPassword,
        name: 'LUBT Admin',
        role: 'admin',
      },
    })
    console.log(`Admin user created: ${adminEmail}`)
  }

  const logoMedia = await uploadMedia(payload, 'logo.svg', 'Let Us Bloom Together logo')
  const heroMedia = await uploadMedia(payload, manifest.homepage.heroImage, 'Community gathering')
  const partnerMedia = await uploadMedia(payload, manifest.homepage.partnerLogo, 'Heritage Fund')

  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      siteName: manifest.site.name,
      tagline: manifest.site.tagline,
      logo: logoMedia?.id,
      contact: {
        email: manifest.site.email,
        phonePrimary: manifest.site.phonePrimary,
        phoneSecondary: manifest.site.phoneSecondary,
        address: manifest.site.address,
      },
      social: manifest.site.social,
      partners: partnerMedia
        ? [{ name: 'Heritage Fund', logo: partnerMedia.id, url: 'https://www.heritagefund.org.uk/' }]
        : [],
      homepage: {
        heroEyebrow: manifest.homepage.heroEyebrow,
        heroTitle: manifest.homepage.heroTitle,
        heroSubtitle: manifest.homepage.heroSubtitle,
        heroImage: heroMedia?.id,
        missionTitle: manifest.homepage.missionTitle,
        missionBody: manifest.homepage.missionBody,
        servicesTitle: 'How we support you',
        servicesSubtitle:
          'We help communities create the change they would like to see happen in their communities through the modules below.',
        eventsTitle: 'Our Events',
        eventsSubtitle: 'Catch up with our latest community moments.',
        galleryEyebrow: 'Catch up with us',
        galleryTitle: 'Gallery',
        gallerySubtitle: 'Highlights from our events, workshops and community programmes.',
      },
      seo: {
        defaultTitle: 'Let Us Bloom Together',
        defaultDescription: manifest.site.tagline,
        ogImage: heroMedia?.id,
      },
    },
  })

  for (const service of manifest.services) {
    const image = await uploadMedia(payload, service.image, service.title)
    const existing = await payload.find({
      collection: 'services',
      where: { slug: { equals: service.slug } },
      limit: 1,
    })

    const data = {
      title: service.title,
      slug: service.slug,
      status: 'published' as const,
      order: service.order,
      summary: service.summary,
      description: textToLexical(service.summary),
      image: image?.id,
      icon: service.icon,
    }

    if (existing.docs[0]) {
      await payload.update({ collection: 'services', id: existing.docs[0].id, data })
    } else {
      await payload.create({ collection: 'services', data })
    }
  }

  const aboutBody = `${manifest.homepage.missionBody}\n\nWe work with individuals, social ventures, infrastructure support, and public sector organizations to help communities create the change they would like to see happen in communities.`

  const pages = [
    {
      title: 'About Us',
      slug: 'about',
      heroEyebrow: 'About us',
      heroTitle: 'Bridging emotional divides together',
      heroSubtitle: String(manifest.homepage.heroSubtitle),
      heroImage: 'Hands-570x406.jpg',
      content: aboutBody,
    },
    {
      title: 'Services',
      slug: 'services',
      heroEyebrow: 'Our services',
      heroTitle: 'Support that helps communities bloom',
      heroSubtitle:
        'We help communities create the change they would like to see through peer learning, mentorship, coaching and practice support.',
      heroVariant: 'dark' as const,
    },
    {
      title: 'Events',
      slug: 'events',
      heroEyebrow: 'Events',
      heroTitle: 'Community gatherings & celebrations',
      heroSubtitle:
        'Workshops, meetups and community moments that bring people together across Liverpool and beyond.',
      secondarySection: {
        eyebrow: 'Archive',
        title: 'Past events',
        subtitle: 'Browse highlights from previous workshops, celebrations and community programmes.',
      },
    },
    {
      title: 'Gallery',
      slug: 'gallery',
      heroEyebrow: 'Gallery',
      heroTitle: 'Moments that matter',
      heroSubtitle:
        'Photographs from our events, workshops and community programmes — organised by event so you can explore each story.',
    },
    {
      title: 'Blog',
      slug: 'blog',
      heroEyebrow: 'Blog',
      heroTitle: 'Stories & updates',
      heroSubtitle: 'News from Let Us Bloom Together and the communities we serve.',
      heroVariant: 'dark' as const,
    },
    {
      title: 'FAQ',
      slug: 'faq',
      heroEyebrow: 'FAQ',
      heroTitle: 'Common questions',
      heroSubtitle: 'Answers about our work, who we support, and how to get involved.',
      heroVariant: 'lavender' as const,
    },
    {
      title: 'Contact',
      slug: 'contact',
      heroEyebrow: 'Contact',
      heroTitle: 'We love to hear from you',
      heroSubtitle:
        'Whether you need support, want to volunteer, partner with us, or ask about an event — reach out by phone, email, or the form below.',
      highlights: [
        'We aim to respond within 2 working days.',
        'All enquiries are handled confidentially.',
      ],
      infoCards: [
        {
          title: 'Support',
          body: 'Ask about programmes, mentoring, coaching or peer learning.',
        },
        {
          title: 'Partnerships',
          body: 'Collaborate with us on community projects, events or research.',
        },
        {
          title: 'General enquiry',
          body: 'Questions about our work, volunteering, or visiting our Liverpool base.',
        },
      ],
      listItems: [
        'Asylum seekers, refugees and migrants',
        'Social ventures and community groups',
        'Public sector and infrastructure partners',
      ],
    },
  ]

  for (const page of pages) {
    const image = page.heroImage ? await uploadMedia(payload, page.heroImage, page.title) : null
    const existing = await payload.find({
      collection: 'pages',
      where: { slug: { equals: page.slug } },
      limit: 1,
    })

    const data = {
      title: page.title,
      slug: page.slug,
      status: 'published' as const,
      heroEyebrow: page.heroEyebrow,
      heroTitle: page.heroTitle,
      heroSubtitle: page.heroSubtitle,
      heroVariant: page.heroVariant,
      heroImage: image?.id,
      highlights: page.highlights?.map((text) => ({ text })),
      infoCards: page.infoCards,
      listItems: page.listItems?.map((text) => ({ text })),
      secondarySection: page.secondarySection,
      content: page.content ? textToLexical(page.content) : undefined,
    }

    if (existing.docs[0]) {
      await payload.update({ collection: 'pages', id: existing.docs[0].id, data })
    } else {
      await payload.create({ collection: 'pages', data })
    }
  }

  const galleryFiles = fs.existsSync(galleryDir)
    ? fs.readdirSync(galleryDir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
    : []

  const galleryMediaIds: number[] = []
  for (const file of galleryFiles) {
    const media = await uploadMedia(payload, file, `Event photo ${file}`)
    if (media?.id) galleryMediaIds.push(media.id as number)
  }

  if (galleryMediaIds.length) {
    const existingEvent = await payload.find({
      collection: 'events',
      where: { slug: { equals: 'community-gallery' } },
      limit: 1,
    })

    const eventData = {
      title: 'Community Gallery',
      slug: 'community-gallery',
      status: 'published' as const,
      eventType: 'past' as const,
      summary: 'Highlights from Let Us Bloom Together events and programmes.',
      coverImage: galleryMediaIds[0],
      gallery: galleryMediaIds.slice(0, 12).map((image) => ({ image })),
    }

    if (existingEvent.docs[0]) {
      await payload.update({ collection: 'events', id: existingEvent.docs[0].id, data: eventData })
    } else {
      await payload.create({ collection: 'events', data: eventData })
    }
  }

  const postsPath = path.join(extractedDir, 'posts', 'all-posts.json')
  if (fs.existsSync(postsPath)) {
    const posts = readJsonFile<Array<{
      title: { rendered: string }
      slug: string
      excerpt: { rendered: string }
      content: { rendered: string }
      date: string
      status: string
    }>>(postsPath)

    for (const post of posts) {
      if (post.status !== 'publish') continue
      const plainExcerpt = post.excerpt.rendered.replace(/<[^>]+>/g, '').trim()
      const plainContent = post.content.rendered.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()

      const existing = await payload.find({
        collection: 'posts',
        where: { slug: { equals: post.slug } },
        limit: 1,
      })

      const data = {
        title: post.title.rendered,
        slug: post.slug,
        status: 'published' as const,
        publishedAt: post.date,
        excerpt: plainExcerpt.slice(0, 300),
        content: textToLexical(plainContent.slice(0, 8000)),
      }

      if (existing.docs[0]) {
        await payload.update({ collection: 'posts', id: existing.docs[0].id, data })
      } else {
        await payload.create({ collection: 'posts', data })
      }
    }
  }

  const faqs = [
    {
      question: 'Who can access your services?',
      answer:
        'We support asylum seekers, refugees, migrants and BAME communities in Liverpool, as well as partners working with those communities.',
      order: 1,
    },
    {
      question: 'How do I get in touch?',
      answer: 'You can call, email or complete the contact form on our website and our team will respond as soon as possible.',
      order: 2,
    },
    {
      question: 'Where are you based?',
      answer: manifest.site.address,
      order: 3,
    },
  ]

  for (const faq of faqs) {
    const existing = await payload.find({
      collection: 'faqs',
      where: { question: { equals: faq.question } },
      limit: 1,
    })
    if (!existing.docs[0]) {
      await payload.create({ collection: 'faqs', data: faq })
    }
  }

  console.log('Seed completed successfully.')
  process.exit(0)
}

seed().catch((error) => {
  console.error('Seed failed:', error)
  process.exit(1)
})
