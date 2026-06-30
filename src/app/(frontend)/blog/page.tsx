import Image from 'next/image'
import Link from 'next/link'
import { PageHero } from '@/components/ui/PageHero'
import { requireBlogEnabled } from '@/lib/blog'
import { getPageBySlug, getPageHero } from '@/lib/pages'
import { formatDate, getMediaAlt, getMediaUrl } from '@/lib/utils'

export const dynamic = 'force-dynamic'

const defaults = {
  eyebrow: 'Blog',
  title: 'Stories & updates',
  subtitle: 'News from Let Us Bloom Together and the communities we serve.',
  variant: 'dark' as const,
}

export default async function BlogPage() {
  const { payload } = await requireBlogEnabled()

  const [page, posts] = await Promise.all([
    getPageBySlug('blog'),
    payload.find({
      collection: 'posts',
      where: { status: { equals: 'published' } },
      sort: '-publishedAt',
      limit: 20,
    }),
  ])

  const hero = getPageHero(page, defaults)

  return (
    <div>
      <PageHero
        label={hero.eyebrow}
        title={hero.title}
        description={hero.subtitle}
        variant={hero.variant}
      />

      <section className="bg-cream px-6 py-14 sm:px-10 lg:px-14">
        <div className="divide-y divide-charcoal/10 border-y border-charcoal/10">
          {posts.docs.map((post, i) => {
            const imageUrl = getMediaUrl(post.coverImage)
            return (
              <article key={post.id} className="grid gap-6 py-8 sm:grid-cols-[3rem_1fr_8rem] sm:items-start">
                <span className="font-ui text-xs font-bold text-bloom">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <p className="font-ui text-[0.6rem] font-bold uppercase tracking-widest text-lavender-deep">
                    {formatDate(post.publishedAt)}
                  </p>
                  <h2 className="mt-2 font-display text-xl font-bold text-charcoal-dark sm:text-2xl">
                    <Link href={`/blog/${post.slug}`} className="transition hover:text-bloom">
                      {post.title}
                    </Link>
                  </h2>
                  {post.excerpt && <p className="mt-2 text-sm leading-relaxed text-ink/70">{post.excerpt}</p>}
                  <Link href={`/blog/${post.slug}`} className="link-arrow mt-4">
                    Read <span aria-hidden>→</span>
                  </Link>
                </div>
                {imageUrl && (
                  <Link href={`/blog/${post.slug}`} className="relative block h-24 w-full overflow-hidden sm:h-28 sm:w-32">
                    <Image
                      src={imageUrl}
                      alt={getMediaAlt(post.coverImage, post.title)}
                      fill
                      className="object-cover transition hover:scale-105"
                      sizes="128px"
                    />
                  </Link>
                )}
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}
