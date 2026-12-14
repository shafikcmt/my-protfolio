import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ProjectDetailClient from '@/components/projects/ProjectDetailClient'
import { getProject, getProjects, getSiteSettings } from '@/lib/data'
import { buildCaseStudy, projectCover, projectCoverAlt } from '@/lib/projectProfile'
import { SITE_NAME, SITE_URL } from '@/lib/constants'
import { absoluteUrl, pricingText } from '@/lib/site'

// Server component: the full case study is rendered into the initial HTML.
// Pages are pre-built for every published project and refreshed at most every 5 minutes
// (and immediately when saved in the admin). New projects render on first request.
export const revalidate = 300
export const dynamicParams = true

export async function generateStaticParams() {
  const projects = await getProjects()
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const project = await getProject(params.slug)
  if (!project) return { title: `Project not found | ${SITE_NAME}`, robots: { index: false } }

  const study = buildCaseStudy(project)
  const title = study?.seoTitle || `${project.title} | ${SITE_NAME}`
  const description = study?.seoDescription || String(project.shortDescription || project.description || '').slice(0, 160)
  const cover = projectCover(project)
  const image = cover ? absoluteUrl(cover) : undefined
  const url = `/projects/${params.slug}`

  return {
    title,
    description,
    keywords: study?.seoKeywords?.length ? study.seoKeywords : [...(project.technologies || []), project.category].filter(Boolean),
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: 'article',
      images: image ? [{ url: image, alt: projectCoverAlt(project) }] : undefined,
    },
    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title,
      description,
      images: image ? [image] : undefined,
    },
  }
}

export default async function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const [project, settings] = await Promise.all([getProject(params.slug), getSiteSettings()])
  if (!project) notFound()

  const study = buildCaseStudy(project)
  const pageUrl = `${SITE_URL}/projects/${params.slug}`
  const cover = projectCover(project)
  const description = study?.seoDescription || String(project.shortDescription || project.description || '').slice(0, 300)

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'SoftwareApplication',
      '@id': `${pageUrl}#software`,
      name: project.title,
      url: pageUrl,
      description,
      applicationCategory: 'BusinessApplication',
      ...(project.category ? { applicationSubCategory: project.category } : {}),
      operatingSystem: 'Web',
      ...(cover ? { image: absoluteUrl(cover) } : {}),
      ...(project.technologies?.length ? { keywords: project.technologies.join(', ') } : {}),
      ...(project.updatedAt ? { dateModified: project.updatedAt } : {}),
      author: { '@id': `${SITE_URL}/#person` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_URL}/projects` },
        { '@type': 'ListItem', position: 3, name: project.title, item: pageUrl },
      ],
    },
  ]
  // FAQPage only because every FAQ answer is rendered (visible/expandable) on the page.
  if (study && study.faq.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: study.faq.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    })
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }}
      />
      <ProjectDetailClient project={project as any} study={study} pricingNote={pricingText(settings, 'project')} />
    </>
  )
}
