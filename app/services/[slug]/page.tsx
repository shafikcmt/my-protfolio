import { optimizedImage } from '@/lib/media'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  CheckCircle2,
  Clock,
  DollarSign,
  MessageCircle,
  Target,
  Users,
} from 'lucide-react'
import FaqList from '@/components/FaqList'
import ProjectPlaceholder from '@/components/ProjectPlaceholder'
import { SITE_NAME, SITE_URL, WHATSAPP_URL, WORK_PROCESS } from '@/lib/constants'
import { getProjects, getService, getServices, getSiteSettings } from '@/lib/data'
import { pricingText } from '@/lib/site'
import { projectCover, projectCoverAlt } from '@/lib/projectProfile'

// Server component: the whole service page (including FAQ answers) is in the initial HTML.
export const revalidate = 300
export const dynamicParams = true

export async function generateStaticParams() {
  const services = await getServices()
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const service = await getService(params.slug)
  if (!service) return { title: `Service not found | ${SITE_NAME}`, robots: { index: false } }
  const title = service.seoTitle || `${service.title} | ${SITE_NAME}`
  const description = service.seoDescription || String(service.description || '').slice(0, 160)
  const url = `/services/${service.slug}`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'website' },
    twitter: { card: 'summary_large_image', title, description },
  }
}

export default async function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const [service, allProjects, settings] = await Promise.all([getService(params.slug), getProjects(), getSiteSettings()])
  if (!service) notFound()

  const pageUrl = `${SITE_URL}/services/${service.slug}`
  const displayPrice: string | null =
    service.startingPrice || (service.price !== undefined && service.price !== null ? `$${service.price}` : null)
  const priceNote = settings.pricingMessage ? pricingText(settings, 'services') : ''
  const timeline: string | null = service.duration || null

  // Related projects: the slugs chosen in the admin, otherwise the featured / first projects.
  const chosen: string[] = Array.isArray(service.relatedProjects) ? service.relatedProjects : []
  const picked = chosen.map((slug) => allProjects.find((p) => p.slug === slug)).filter(Boolean) as typeof allProjects
  const fallback = (allProjects.filter((p) => p.featured).length ? allProjects.filter((p) => p.featured) : allProjects).slice(0, 3)
  const relatedProjects = (picked.length > 0 ? picked : fallback).slice(0, 3)

  const steps: { title: string; text: string }[] =
    Array.isArray(service.process) && service.process.length > 0
      ? service.process
      : WORK_PROCESS.slice(0, 4).map((w) => ({ title: w.title, text: w.description }))
  const faqs: { question: string; answer: string }[] = (service.faqs || []).filter((f: any) => f?.question && f?.answer)
  const features: string[] = service.features || []
  const technologies: string[] = service.technologies || []

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Service',
      '@id': `${pageUrl}#service`,
      name: service.title,
      description: service.description,
      url: pageUrl,
      serviceType: service.title,
      provider: { '@id': `${SITE_URL}/#person` },
      areaServed: [{ '@type': 'Country', name: 'Bangladesh' }, 'Worldwide'],
      ...(displayPrice ? { offers: { '@type': 'Offer', description: displayPrice } } : {}),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
        { '@type': 'ListItem', position: 3, name: service.title, item: pageUrl },
      ],
    },
  ]
  if (faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    })
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }}
      />

      <div className="border-b border-slate-100 bg-white">
        <div className="container-custom py-3.5">
          <Link href="/services" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-teal-600">
            <ArrowLeft className="h-4 w-4" /> Back to Services
          </Link>
        </div>
      </div>

      <div className="container-custom py-12 lg:py-16">
        {/* Header */}
        <div className="mb-10">
          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-bold uppercase tracking-widest text-teal-700">
            <BadgeCheck className="h-3.5 w-3.5" /> Service
          </span>
          <h1 className="mb-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">{service.title}</h1>
          <p className="max-w-2xl text-base leading-relaxed text-slate-600">{service.description}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/book-consultation" className="btn-primary gap-2">
              Book a free consultation <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-700 transition hover:border-teal-300 hover:text-teal-700"
            >
              <MessageCircle className="h-4 w-4" /> Ask on WhatsApp
            </a>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            {/* Who it is for + problem */}
            {(service.audience || service.problem) && (
              <div className="grid gap-4 sm:grid-cols-2">
                {service.audience && (
                  <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-slate-900">
                      <Users className="h-4 w-4 text-teal-600" /> Who it is for
                    </h2>
                    <p className="whitespace-pre-line text-sm leading-7 text-slate-600">{service.audience}</p>
                  </section>
                )}
                {service.problem && (
                  <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-slate-900">
                      <Target className="h-4 w-4 text-rose-500" /> The problem it solves
                    </h2>
                    <p className="whitespace-pre-line text-sm leading-7 text-slate-600">{service.problem}</p>
                  </section>
                )}
              </div>
            )}

            {/* Key features */}
            {features.length > 0 ? (
              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="mb-5 text-lg font-bold text-slate-900">Key features</h2>
                <ul className="space-y-3">
                  {features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-teal-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </section>
            ) : (
              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="mb-4 text-lg font-bold text-slate-900">This Service Includes</h2>
                <ul className="space-y-2.5">
                  {[
                    'Requirement analysis and project scoping',
                    'Clean, well-structured code following best practices',
                    'Responsive design for all screen sizes',
                    'Testing across browsers and devices',
                    'Documentation and deployment support',
                    'Post-delivery bug fixing support',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-teal-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {technologies.length > 0 && (
              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="mb-4 text-lg font-bold text-slate-900">Technologies Used</h2>
                <div className="flex flex-wrap gap-2">
                  {technologies.map((tech) => (
                    <span key={tech} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700">
                      {tech}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* Work process */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-5 text-lg font-bold text-slate-900">Work process</h2>
              <ol className="grid gap-4 sm:grid-cols-2">
                {steps.map((step, i) => (
                  <li key={`${step.title}-${i}`} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                    <span className="text-xs font-black text-teal-600">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="mt-1 text-sm font-bold text-slate-900">{step.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">{step.text}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Related projects */}
            {relatedProjects.length > 0 && (
              <section>
                <h2 className="mb-4 text-lg font-bold text-slate-900">Related projects</h2>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {relatedProjects.map((p) => {
                    const cover = projectCover(p)
                    return (
                      <Link
                        key={p.slug}
                        href={`/projects/${p.slug}`}
                        className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-teal-200 hover:shadow-md"
                      >
                        <div className="aspect-video overflow-hidden bg-slate-100">
                          {cover ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={optimizedImage(cover, 800)} alt={projectCoverAlt(p)} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                          ) : (
                            <ProjectPlaceholder title={p.title} tags={p.technologies} />
                          )}
                        </div>
                        <div className="p-4">
                          <h3 className="text-sm font-bold text-slate-900 group-hover:text-teal-700">{p.title}</h3>
                          <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">{p.shortDescription || p.description}</p>
                        </div>
                      </Link>
                    )
                  })}
                </div>
              </section>
            )}

            {/* FAQ: every answer is in the HTML */}
            {faqs.length > 0 && (
              <section>
                <h2 className="mb-4 text-lg font-bold text-slate-900">Frequently asked questions</h2>
                <FaqList items={faqs} defaultOpen={0} idPrefix="service-faq" />
              </section>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-5 lg:sticky lg:top-24 lg:h-fit">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="mb-5 text-base font-bold text-slate-900">Service Overview</h3>
              <div className="space-y-4">
                {(priceNote || displayPrice) && (
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                      <DollarSign className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{priceNote ? 'Pricing' : 'Typical price'}</p>
                      <p className={`mt-0.5 font-black text-teal-700 ${priceNote ? 'text-sm' : 'text-xl'}`}>{priceNote || displayPrice}</p>
                    </div>
                  </div>
                )}
                {timeline && (
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                      <Clock className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Typical timeline</p>
                      <p className="mt-0.5 text-sm font-semibold text-slate-800">{timeline}</p>
                    </div>
                  </div>
                )}
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <BadgeCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Support</p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-800">Post-delivery support included</p>
                  </div>
                </div>
              </div>
              <div className="mt-6 space-y-3 border-t border-slate-100 pt-5">
                <Link href="/book-consultation" className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-teal-500">
                  <CalendarCheck className="h-4 w-4" /> Book a free consultation
                </Link>
                <Link href="/contact" className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-teal-200 hover:bg-teal-50 hover:text-teal-700">
                  Start This Project <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <section className="bg-teal-600">
        <div className="container-custom py-14 text-center">
          <p className="mb-2 text-xs font-black uppercase tracking-[0.32em] text-teal-200">Ready to get started?</p>
          <h2 className="mb-4 text-2xl font-black tracking-tight text-white sm:text-3xl">Let&apos;s Build This Together</h2>
          <p className="mx-auto mb-8 max-w-md text-sm leading-7 text-teal-100">
            {service.ctaText || 'Tell me about your project in a free consultation and I will send a plan and a proposal within 24 hours.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/book-consultation" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-teal-700 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              Book a free consultation <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/order-project" className="inline-flex items-center gap-2 rounded-full border border-green-500 bg-transparent px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:border-white">
              Order Project
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
