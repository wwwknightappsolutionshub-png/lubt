import type { SiteSetting } from '@/payload-types'

export function isBlogEnabled(settings: SiteSetting | null | undefined): boolean {
  return settings?.features?.blogEnabled === true
}
