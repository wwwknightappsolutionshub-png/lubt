import { PageHero } from '@/components/ui/PageHero'
import { getPageBySlug, getPageHero } from '@/lib/pages'
import { getPayloadClient } from '@/lib/payload'

export const dynamic = 'force-dynamic'

const defaults = {
  eyebrow: 'FAQ',
  title: 'Common questions',
  subtitle: 'Answers about our work, who we support, and how to get involved.',
  variant: 'lavender' as const,
}

export default async function FAQPage() {
  const payload = await getPayloadClient()

  const [page, faqs] = await Promise.all([
    getPageBySlug('faq'),
    payload.find({
      collection: 'faqs',
      sort: 'order',
      limit: 50,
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
        <div className="mx-auto max-w-2xl divide-y divide-charcoal/15">
          {faqs.docs.map((faq, i) => (
            <details key={faq.id} className="group py-6">
              <summary className="flex cursor-pointer list-none items-start gap-4 marker:content-none">
                <span className="mt-1 font-ui text-xs font-bold text-bloom">{String(i + 1).padStart(2, '0')}</span>
                <span className="flex-1 font-display text-lg font-semibold text-charcoal-dark group-open:text-bloom">
                  {faq.question}
                </span>
                <span className="font-ui text-lg text-charcoal/30 transition group-open:rotate-45">+</span>
              </summary>
              <p className="ml-10 mt-4 text-sm leading-relaxed text-ink/80">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  )
}
