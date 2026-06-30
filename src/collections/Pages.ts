import type { CollectionConfig } from 'payload'
import { lexicalEditor } from '@payloadcms/richtext-lexical'

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'status', 'updatedAt'],
    group: 'Content',
  },
  access: {
    read: ({ req }) => {
      if (req.user) return true
      return { status: { equals: 'published' } }
    },
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        description:
          'Must match the site route: about, services, events, gallery, blog, contact, faq',
      },
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'draft',
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Published', value: 'published' },
      ],
      required: true,
    },
    {
      name: 'heroEyebrow',
      type: 'text',
      label: 'Hero eyebrow',
    },
    {
      name: 'heroTitle',
      type: 'text',
      label: 'Hero title',
    },
    {
      name: 'heroSubtitle',
      type: 'textarea',
      label: 'Hero subtitle',
    },
    {
      name: 'heroImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'heroVariant',
      type: 'select',
      label: 'Hero style',
      defaultValue: 'dark',
      options: [
        { label: 'Dark', value: 'dark' },
        { label: 'Lavender', value: 'lavender' },
        { label: 'Cream', value: 'cream' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'highlights',
      type: 'array',
      label: 'Highlight lines',
      admin: {
        description: 'Short callout lines shown below the hero (e.g. on the Contact page).',
      },
      fields: [{ name: 'text', type: 'text', required: true }],
    },
    {
      name: 'infoCards',
      type: 'array',
      label: 'Info cards',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'body', type: 'textarea', required: true },
      ],
    },
    {
      name: 'listItems',
      type: 'array',
      label: 'Bullet list',
      admin: {
        description: 'Simple list items for sidebar or footer sections (e.g. who you work with).',
      },
      fields: [{ name: 'text', type: 'text', required: true }],
    },
    {
      name: 'secondarySection',
      type: 'group',
      label: 'Secondary section',
      admin: {
        description: 'Optional lower-page section heading (e.g. Past events on the Events page).',
      },
      fields: [
        { name: 'eyebrow', type: 'text' },
        { name: 'title', type: 'text' },
        { name: 'subtitle', type: 'textarea' },
      ],
    },
    {
      name: 'content',
      type: 'richText',
      editor: lexicalEditor(),
    },
    {
      name: 'seo',
      type: 'group',
      fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea' },
        { name: 'ogImage', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
}
