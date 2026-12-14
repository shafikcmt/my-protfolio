/**
 * Server-side data access for public pages.
 *
 * Pages call these helpers from server components so the content is in the
 * initial HTML (good for SEO) instead of being fetched in the browser.
 * Every helper returns plain JSON (no Mongoose documents) and falls back to the
 * hard-coded lists in lib/constants.ts only when the database is unreachable.
 */
import { PROJECT_LIST, SERVICE_LIST } from '@/lib/constants'
import { getMarketingProfile } from '@/lib/projectMarketing'

const DB_TIMEOUT_MS = Number(process.env.DB_TIMEOUT_MS || 6000)
let dbDownUntil = 0

/** Run a DB read; on error/timeout return `fallback`. Skips the DB for 60s after a failure. */
async function withDb<T>(read: () => Promise<T>, fallback: T): Promise<T> {
  if (!process.env.MONGODB_URI || Date.now() < dbDownUntil) return fallback
  try {
    const { connectDB } = await import('@/lib/db')
    const result = await Promise.race([
      (async () => {
        await connectDB()
        return read()
      })(),
      new Promise<never>((_, reject) => setTimeout(() => reject(new Error('DB timeout')), DB_TIMEOUT_MS)),
    ])
    return result
  } catch (error) {
    dbDownUntil = Date.now() + 60_000
    console.error('[data] database read failed, using fallback:', (error as Error).message)
    return fallback
  }
}

function plain<T>(value: unknown): T {
  return JSON.parse(JSON.stringify(value)) as T
}

/** Whether the database could be reached on the last call (used by diagnostics only). */
export const dbAvailable = () => Boolean(process.env.MONGODB_URI) && Date.now() >= dbDownUntil

// ───────────────────────────── Settings ─────────────────────────────

export async function getSiteSettings(): Promise<Record<string, any>> {
  return withDb(async () => {
    const { default: Setting } = await import('@/models/Setting')
    const rows = await Setting.find({}).lean()
    const all: Record<string, any> = {}
    for (const row of rows as any[]) all[row.key] = row.value
    return plain<Record<string, any>>({ ...(all.site || {}), ...all })
  }, {})
}

// ───────────────────────────── Projects ─────────────────────────────

export type ProjectDoc = Record<string, any> & { title: string; slug: string }

/** Cards must never show a Code button for private repositories. */
export function normalizeProject<T extends Record<string, any>>(project: T): T {
  const hasProfile = Boolean(getMarketingProfile(project.slug))
  const isPrivate = Boolean(project.privateRepo) || hasProfile // ProTrac's repository is private
  const next: Record<string, any> = isPrivate ? { ...project, githubUrl: undefined, codeLink: undefined } : { ...project }
  // Cover fallback: use the first gallery image when no cover/screenshot is set.
  if (!next.image && !(next.screenshots && next.screenshots.length) && next.gallery?.[0]?.url) {
    next.image = next.gallery[0].url
    next.imageAlt = next.imageAlt || next.gallery[0].alt
  }
  return next as T
}

function sortProjects<T extends Record<string, any>>(items: T[]): T[] {
  return [...items].sort((a, b) => {
    const order = (a.sortOrder ?? 0) - (b.sortOrder ?? 0)
    if (order !== 0) return order
    return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
  })
}

/** All published projects, ordered by sortOrder then newest first. */
export async function getProjects(opts: { featuredOnly?: boolean; limit?: number } = {}): Promise<ProjectDoc[]> {
  const fallback = PROJECT_LIST as unknown as ProjectDoc[]
  let items = await withDb(async () => {
    const { default: Project } = await import('@/models/Project')
    return plain<ProjectDoc[]>(await Project.find({ status: 'published' }).lean())
  }, fallback)
  items = sortProjects(items).map(normalizeProject)
  if (opts.featuredOnly) items = items.filter((p) => p.featured)
  if (opts.limit) items = items.slice(0, opts.limit)
  return items
}

export async function getProject(slug: string): Promise<ProjectDoc | null> {
  const found = await withDb<ProjectDoc | null | undefined>(async () => {
    const { default: Project } = await import('@/models/Project')
    const doc = await Project.findOne({ slug, status: 'published' }).lean()
    return doc ? plain<ProjectDoc>(doc) : null
  }, undefined)
  if (found === undefined) {
    const local = (PROJECT_LIST as unknown as ProjectDoc[]).find((p) => p.slug === slug)
    return local ? normalizeProject(local) : null
  }
  return found ? normalizeProject(found) : null
}

// ───────────────────────────── Services ─────────────────────────────

export type ServiceDoc = Record<string, any> & { title: string; slug: string }

const isPublished = (s: Record<string, any>) => s.published !== false

export async function getServices(): Promise<ServiceDoc[]> {
  const fallback = SERVICE_LIST as unknown as ServiceDoc[]
  const items = await withDb(async () => {
    const { default: Service } = await import('@/models/Service')
    return plain<ServiceDoc[]>(await Service.find({}).lean())
  }, fallback)
  return items
    .filter(isPublished)
    .sort((a, b) => {
      const order = (a.sortOrder ?? 0) - (b.sortOrder ?? 0)
      return order !== 0 ? order : new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    })
}

export async function getService(slug: string): Promise<ServiceDoc | null> {
  const all = await getServices()
  return all.find((s) => s.slug === slug) ?? null
}

// ───────────────────────────── Blog ─────────────────────────────

export interface BlogStub {
  slug: string
  title?: string
  updatedAt?: string
}

export async function getPublishedBlogs(): Promise<BlogStub[]> {
  return withDb(async () => {
    const { default: Blog } = await import('@/models/Blog')
    return plain<BlogStub[]>(await Blog.find({ published: true }).select('slug title updatedAt').lean())
  }, [])
}

export async function hasPublishedBlogs(): Promise<boolean> {
  return withDb(async () => {
    const { default: Blog } = await import('@/models/Blog')
    return (await Blog.countDocuments({ published: true })) > 0
  }, false)
}

// ───────────────────────────── Sitemap helpers ─────────────────────────────

export async function getCourseStubs(): Promise<{ slug: string; updatedAt?: string }[]> {
  return withDb(async () => {
    const { default: Course } = await import('@/models/Course')
    return plain<{ slug: string; updatedAt?: string }[]>(
      await Course.find({ published: true }).select('slug updatedAt').lean()
    )
  }, [])
}

export async function getSettingsUpdatedAt(): Promise<string | undefined> {
  return withDb<string | undefined>(async () => {
    const { default: Setting } = await import('@/models/Setting')
    const row: any = await Setting.findOne({ key: 'site' }).select('updatedAt').lean()
    return row?.updatedAt ? new Date(row.updatedAt).toISOString() : undefined
  }, undefined)
}
