import type { Media } from '@/payload-types'

export function getMediaUrl(media: number | Media | null | undefined): string | null {
  if (!media || typeof media === 'number') return null
  return media.url ?? null
}

export function getMediaAlt(media: number | Media | null | undefined, fallback = ''): string {
  if (!media || typeof media === 'number') return fallback
  return media.alt || fallback
}

export function formatDate(date?: string | null): string {
  if (!date) return ''
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(date))
}

export function lexicalToPlainText(content: unknown): string {
  if (!content || typeof content !== 'object') return ''
  const root = content as { root?: { children?: Array<{ children?: Array<{ text?: string }> }> } }
  const children = root.root?.children ?? []
  return children
    .flatMap((block) => block.children?.map((child) => child.text ?? '') ?? [])
    .join(' ')
    .trim()
}

export function lexicalToParagraphs(content: unknown): string[] {
  if (!content || typeof content !== 'object') return []
  const root = content as {
    root?: { children?: Array<{ type?: string; children?: Array<{ text?: string }> }> }
  }
  const children = root.root?.children ?? []

  return children
    .filter((block) => block.type === 'paragraph')
    .map((block) => (block.children ?? []).map((child) => child.text ?? '').join('').trim())
    .filter(Boolean)
}
