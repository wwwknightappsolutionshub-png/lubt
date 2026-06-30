import Image from 'next/image'
import { notFound } from 'next/navigation'
import { RichText } from '@/components/ui/RichText'
import { requireBlogEnabled } from '@/lib/blog'
import { formatDate, getMediaUrl } from '@/lib/utils'

export const dynamic = 'force-dynamic'

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const { payload } = await requireBlogEnabled()

  const result = await payload.find({
    collection: 'posts',
    where: { slug: { equals: slug } },
    limit: 1,
  })

  const post = result.docs[0]
  if (!post) notFound()

  const cover = getMediaUrl(post.coverImage)

  return (
    <article>
      <header className="grain bg-lavender px-6 py-14 sm:px-10 lg:px-14">
        <p className="font-ui text-[0.65rem] font-bold uppercase tracking-widest text-charcoal/50">
          {formatDate(post.publishedAt)}
        </p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold text-charcoal-dark sm:text-5xl">{post.title}</h1>
        {post.excerpt && <p className="mt-5 max-w-2xl text-lg text-charcoal/80">{post.excerpt}</p>}
      </header>

      {cover && (
        <div className="relative h-64 w-full sm:h-80">
          <Image src={cover} alt="" fill className="object-cover" priority />
        </div>
      )}

      <section className="bg-cream px-6 py-12 sm:px-10 lg:px-14">
        <div className="mx-auto max-w-2xl">
          {post.content && <RichText content={post.content} />}
        </div>
      </section>
    </article>
  )
}
