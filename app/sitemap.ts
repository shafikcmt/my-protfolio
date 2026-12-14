import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/constants'
import { getCourseStubs, getProjects, getPublishedBlogs, getServices, getSettingsUpdatedAt } from '@/lib/data'

export const revalidate = 3600

type Entry = MetadataRoute.Sitemap[number]

const toDate = (value?: string | Date) => {
  if (!value) return undefined
  const d = new Date(value)
  return Number.isNaN(d.getTime()) ? undefined : d
}
const latest = (dates: (Date | undefined)[]) => {
  const valid = dates.filter(Boolean) as Date[]
  return valid.length ? new Date(Math.max(...valid.map((d) => d.getTime()))) : undefined
}

/**
 * Every public page. lastmod comes from the record's updatedAt; list pages use the newest
 * record they show; pages with no database record (about, hire, contact, book-consultation)
 * use the last time the site settings were saved, and no lastmod when that is unknown.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, services, blogs, courses, settingsUpdatedAt] = await Promise.all([
    getProjects(),
    getServices(),
    getPublishedBlogs(),
    getCourseStubs(),
    getSettingsUpdatedAt(),
  ])

  const projectDates = projects.map((p) => toDate(p.updatedAt))
  const serviceDates = services.map((s) => toDate(s.updatedAt))
  const blogDates = blogs.map((b) => toDate(b.updatedAt))
  const courseDates = courses.map((c) => toDate(c.updatedAt))
  const siteDate = toDate(settingsUpdatedAt)

  const entries: Entry[] = [
    { url: SITE_URL, lastModified: latest([...projectDates, ...serviceDates, siteDate]), changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/about`, lastModified: siteDate, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/services`, lastModified: latest(serviceDates), changeFrequency: 'weekly', priority: 0.9 },
    ...services.map((s): Entry => ({
      url: `${SITE_URL}/services/${s.slug}`,
      lastModified: toDate(s.updatedAt),
      changeFrequency: 'monthly',
      priority: 0.8,
    })),
    { url: `${SITE_URL}/projects`, lastModified: latest(projectDates), changeFrequency: 'weekly', priority: 0.9 },
    ...projects.map((p): Entry => ({
      url: `${SITE_URL}/projects/${p.slug}`,
      lastModified: toDate(p.updatedAt),
      changeFrequency: 'monthly',
      priority: 0.8,
    })),
    { url: `${SITE_URL}/courses`, lastModified: latest(courseDates), changeFrequency: 'weekly', priority: 0.7 },
    ...courses.map((c): Entry => ({
      url: `${SITE_URL}/courses/${c.slug}`,
      lastModified: toDate(c.updatedAt),
      changeFrequency: 'monthly',
      priority: 0.6,
    })),
    { url: `${SITE_URL}/blog`, lastModified: latest(blogDates), changeFrequency: 'weekly', priority: 0.6 },
    ...blogs.map((b): Entry => ({
      url: `${SITE_URL}/blog/${b.slug}`,
      lastModified: toDate(b.updatedAt),
      changeFrequency: 'monthly',
      priority: 0.6,
    })),
    { url: `${SITE_URL}/hire`, lastModified: siteDate, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/contact`, lastModified: siteDate, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/book-consultation`, lastModified: siteDate, changeFrequency: 'monthly', priority: 0.7 },
  ]
  return entries
}
