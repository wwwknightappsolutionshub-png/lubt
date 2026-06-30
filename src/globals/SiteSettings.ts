import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'siteName',
      type: 'text',
      required: true,
      defaultValue: 'Let Us Bloom Together',
    },
    {
      name: 'tagline',
      type: 'text',
      defaultValue: 'Bridging the emotional divides . . .',
    },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'contact',
      type: 'group',
      fields: [
        { name: 'email', type: 'email' },
        { name: 'phonePrimary', type: 'text' },
        { name: 'phoneSecondary', type: 'text' },
        {
          name: 'address',
          type: 'textarea',
        },
        { name: 'whatsapp', type: 'text' },
      ],
    },
    {
      name: 'social',
      type: 'group',
      fields: [
        { name: 'facebook', type: 'text' },
        { name: 'twitter', type: 'text' },
        { name: 'instagram', type: 'text' },
      ],
    },
    {
      name: 'partners',
      type: 'array',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'logo', type: 'upload', relationTo: 'media' },
        { name: 'url', type: 'text' },
      ],
    },
    {
      name: 'homepage',
      type: 'group',
      label: 'Homepage',
      fields: [
        { name: 'heroEyebrow', type: 'text' },
        { name: 'heroTitle', type: 'text' },
        { name: 'heroSubtitle', type: 'textarea' },
        { name: 'heroImage', type: 'upload', relationTo: 'media' },
        { name: 'missionTitle', type: 'text' },
        { name: 'missionBody', type: 'textarea' },
        { name: 'servicesTitle', type: 'text' },
        { name: 'servicesSubtitle', type: 'textarea' },
        { name: 'eventsTitle', type: 'text' },
        { name: 'eventsSubtitle', type: 'textarea' },
        { name: 'galleryEyebrow', type: 'text', label: 'Gallery eyebrow' },
        { name: 'galleryTitle', type: 'text', label: 'Gallery title' },
        { name: 'gallerySubtitle', type: 'textarea', label: 'Gallery subtitle' },
      ],
    },
    {
      name: 'seo',
      type: 'group',
      fields: [
        { name: 'defaultTitle', type: 'text' },
        { name: 'defaultDescription', type: 'textarea' },
        { name: 'ogImage', type: 'upload', relationTo: 'media' },
      ],
    },
    {
      name: 'features',
      type: 'group',
      label: 'Site features',
      admin: {
        description: 'Control which sections are visible on the public website. Admin access only.',
      },
      access: {
        read: () => true,
        update: ({ req }) => req.user?.role === 'admin',
      },
      fields: [
        {
          name: 'blogEnabled',
          type: 'checkbox',
          defaultValue: false,
          label: 'Show blog on website',
          admin: {
            description:
              'When enabled, the Blog page appears in navigation and published posts are publicly accessible. Posts can still be managed here when disabled.',
          },
        },
      ],
    },
  ],
}
