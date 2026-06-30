import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import type { ReactNode } from 'react'

function renderNode(node: Record<string, unknown>, key: number): ReactNode {
  const type = node.type as string

  if (type === 'text') {
    return <span key={key}>{node.text as string}</span>
  }

  if (type === 'paragraph') {
    const children = (node.children as Record<string, unknown>[] | undefined) ?? []
    return (
      <p key={key} className="mb-5 text-base leading-[1.8] text-ink/85">
        {children.map((child, i) => renderNode(child, i))}
      </p>
    )
  }

  if (type === 'heading') {
    const tag = `h${node.tag || 3}` as 'h2' | 'h3' | 'h4'
    const children = (node.children as Record<string, unknown>[] | undefined) ?? []
    const className =
      tag === 'h2'
        ? 'mb-4 mt-8 font-display text-2xl font-bold text-charcoal'
        : 'mb-3 mt-6 font-display text-xl font-semibold text-charcoal'
    const Comp = tag
    return (
      <Comp key={key} className={className}>
        {children.map((child, i) => renderNode(child, i))}
      </Comp>
    )
  }

  if (type === 'list') {
    const ListTag = node.listType === 'number' ? 'ol' : 'ul'
    const children = (node.children as Record<string, unknown>[] | undefined) ?? []
    return (
      <ListTag key={key} className="mb-4 list-disc space-y-2 pl-5 text-ink">
        {children.map((child, i) => renderNode(child, i))}
      </ListTag>
    )
  }

  if (type === 'listitem') {
    const children = (node.children as Record<string, unknown>[] | undefined) ?? []
    return <li key={key}>{children.map((child, i) => renderNode(child, i))}</li>
  }

  const children = (node.children as Record<string, unknown>[] | undefined) ?? []
  if (children.length) {
    return <div key={key}>{children.map((child, i) => renderNode(child, i))}</div>
  }

  return null
}

export function RichText({ content }: { content: SerializedEditorState }) {
  const root = content?.root as Record<string, unknown> | undefined
  const children = (root?.children as Record<string, unknown>[] | undefined) ?? []
  return <div className="rich-text">{children.map((node, i) => renderNode(node, i))}</div>
}
