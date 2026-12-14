/**
 * Small pure helpers shared by server and client components.
 * (No database imports here, so it is safe to use anywhere.)
 */
import { SITE_URL } from '@/lib/constants'

/** True for a usable link: not empty and not a "#" placeholder. */
export function isRealUrl(url?: string | null): url is string {
  if (!url) return false
  const u = String(url).trim()
  return u !== '' && u !== '#' && u.toLowerCase() !== 'null' && u.toLowerCase() !== 'undefined'
}

/** Absolute URL on the canonical (www) host. */
export function absoluteUrl(path = ''): string {
  if (/^https?:\/\//i.test(path)) return path
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

/** Public site settings (subset that components read). */
export interface PublicSettings {
  siteName?: string
  email?: string
  phone?: string
  whatsapp?: string
  github?: string
  linkedin?: string
  facebook?: string
  twitter?: string
  youtube?: string
  privacyUrl?: string
  termsUrl?: string
  /** One pricing message used on Services, Contact, Home and project pages. */
  pricingMessage?: string
  [key: string]: any
}

/**
 * Current pricing texts, kept exactly as they were. The `pricingMessage` setting,
 * when filled in, replaces all of them so the whole site says the same thing.
 */
export const PRICING_DEFAULTS = {
  // The "From $900 to $1200" wording is not in the code: it comes from each service's
  // starting-price text in the database. Services therefore have no code default.
  services: '',
  contact: 'Most custom web apps start from $800. Different budget? Choose “Type my own” — I’ll suggest the best option for it.',
  home: 'No fixed price.',
  project: 'No fixed price — send an enquiry with your requirements and get a response within 24 hours.',
} as const

export function pricingText(settings: PublicSettings | undefined | null, context: keyof typeof PRICING_DEFAULTS): string {
  const custom = settings?.pricingMessage
  return custom && String(custom).trim() ? String(custom).trim() : PRICING_DEFAULTS[context]
}
