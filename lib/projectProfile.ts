/**
 * Builds the case-study view of a project.
 *
 * Everything is editable in the admin "Projects" form. For ProTrac, the copy that
 * used to live only in lib/projectMarketing.ts is used as the default for any
 * field left empty in the database, so nothing disappears.
 */
import { SITE_NAME } from '@/lib/constants'
import { getMarketingProfile, type ProjectMarketingProfile } from '@/lib/projectMarketing'

export interface GalleryItem {
  url: string
  alt: string
  kind: 'illustration' | 'screenshot'
}

export interface ProjectCaseStudy extends ProjectMarketingProfile {
  aboutEyebrow: string
  aboutHeading: string
  featuresEyebrow: string
  featuresHeading: string
  /** Free-text implementation notes shown inside the technical architecture block. */
  implementationNotes?: string
  gallery: GalleryItem[]
  /** True when this project's own copy is the ProTrac default profile. */
  isLegacyProfile: boolean
}

const has = (a: unknown): a is any[] => Array.isArray(a) && a.length > 0
const text = (v: unknown) => (typeof v === 'string' && v.trim() ? v.trim() : undefined)

const CASE_FIELDS = [
  'heroTitle', 'subtitle', 'highlights', 'aboutParagraphs', 'featureCards', 'benefits',
  'archIntro', 'archStack', 'archBullets', 'archNotes', 'faq', 'gallery', 'ctaHeading',
]

/** Cover image used on cards and the detail page. */
export function projectCover(p: Record<string, any>): string | undefined {
  return p.screenshots?.[0] || p.image || p.gallery?.[0]?.url || undefined
}

export function projectCoverAlt(p: Record<string, any>): string {
  return text(p.imageAlt) || `${p.title} — project cover`
}

export function buildCaseStudy(project: Record<string, any>): ProjectCaseStudy | null {
  const base = getMarketingProfile(project.slug)
  const hasDbCaseStudy = CASE_FIELDS.some((k) => (Array.isArray(project[k]) ? project[k].length > 0 : Boolean(text(project[k]))))
  if (!base && !hasDbCaseStudy) return null

  const title: string = project.title

  // Gallery: explicit gallery items first (each with its own alt text); otherwise the
  // legacy screenshot list. Fallback alt text describes the project, never "image 1, 2".
  const defaultKind: GalleryItem['kind'] = base ? 'illustration' : 'screenshot'
  const gallery: GalleryItem[] = has(project.gallery)
    ? project.gallery
        .filter((g: any) => g?.url)
        .map((g: any) => ({
          url: g.url,
          alt: text(g.alt) || `${title} — ${g.kind === 'illustration' ? 'conceptual illustration' : 'screenshot'}`,
          kind: g.kind === 'illustration' ? 'illustration' : 'screenshot',
        }))
    : (project.screenshots || []).map((url: string) => ({
        url,
        alt: `${title} — ${defaultKind === 'illustration' ? 'conceptual illustration' : 'screenshot'}`,
        kind: defaultKind,
      }))

  return {
    seoTitle: text(project.seoTitle) || base?.seoTitle || `${title} | ${SITE_NAME}`,
    seoDescription:
      text(project.seoDescription) ||
      base?.seoDescription ||
      String(project.shortDescription || project.description || '').slice(0, 160),
    seoKeywords: has(project.seoKeywords) ? project.seoKeywords : base?.seoKeywords || project.technologies || [],
    heroTitle: text(project.heroTitle) || base?.heroTitle || title,
    heroSubtitle: text(project.subtitle) || base?.heroSubtitle || String(project.shortDescription || ''),
    highlights: has(project.highlights) ? project.highlights : base?.highlights || [],
    videoHeading: text(project.videoHeading) || base?.videoHeading || `${title} — video`,
    videoCaption: text(project.videoCaption) || base?.videoCaption || '',
    walkthroughUrl: base?.walkthroughUrl,
    aboutEyebrow: text(project.aboutEyebrow) || (base ? 'About ProTrac' : 'About this project'),
    aboutHeading: text(project.aboutHeading) || (base ? 'Production visibility from cutting to finishing' : title),
    aboutParagraphs: has(project.aboutParagraphs) ? project.aboutParagraphs : base?.aboutParagraphs || [],
    featuresEyebrow: text(project.featuresEyebrow) || 'Features',
    featuresHeading: text(project.featuresHeading) || (base ? 'What ProTrac does for your production floor' : 'Key features'),
    features: has(project.featureCards)
      ? project.featureCards.map((f: any) => ({ title: f.title, description: f.description, status: f.status === 'custom' ? 'custom' : 'available' }))
      : base?.features || [],
    benefitsHeading: text(project.benefitsHeading) || base?.benefitsHeading || 'Benefits',
    benefits: has(project.benefits) ? project.benefits : base?.benefits || [],
    exampleImplementation: base?.exampleImplementation as any,
    productFlexibility: base?.productFlexibility as any,
    galleryNotice:
      text(project.galleryNotice) ||
      base?.galleryNotice ||
      '',
    technical: {
      intro: text(project.archIntro) || base?.technical.intro || '',
      stack: has(project.archStack) ? project.archStack : base?.technical.stack || project.technologies || [],
      deployment: has(project.archBullets) ? project.archBullets : base?.technical.deployment || [],
      notClaimed: text(project.archDisclaimer) || base?.technical.notClaimed || '',
    },
    implementationNotes: has(project.archNotes) ? project.archNotes.join('\n\n') : base ? project.description : undefined,
    pricing: {
      heading: text(project.ctaHeading) || base?.pricing.heading || 'Need this customized for your business?',
      text:
        text(project.ctaText) ||
        base?.pricing.text ||
        'Tell me about your requirements and I will reply with a plan and a quotation.',
      cta: text(project.ctaButton) || base?.pricing.cta || 'Request a Custom Quotation',
    },
    faq: has(project.faq) ? project.faq.filter((f: any) => f?.question && f?.answer) : base?.faq || [],
    gallery,
    isLegacyProfile: Boolean(base),
  }
}
