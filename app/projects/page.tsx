import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, BadgeCheck, Briefcase, Clock, MessageCircle, Users } from 'lucide-react'
import ProjectsExplorer from '@/components/projects/ProjectsExplorer'
import { getProjects } from '@/lib/data'
import { SITE_NAME, SITE_URL } from '@/lib/constants'

// Server component: the project list is rendered into the initial HTML.
export const revalidate = 300

export const metadata: Metadata = {
  title: `Projects | ${SITE_NAME}`,
  description:
    'Case studies of web applications built by Md Shafiqul Islam — Garments & Apparel ERP, merchandising, LMS, eCommerce and business dashboards with Laravel, Next.js and MERN.',
  alternates: { canonical: '/projects' },
  openGraph: {
    title: `Projects | ${SITE_NAME}`,
    description: 'Case studies of web applications built by Md Shafiqul Islam.',
    url: '/projects',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: `Projects | ${SITE_NAME}` },
}

const TRUST_ITEMS = [
  { icon: <Briefcase className="h-4 w-4" />,   label: '100+ Projects Delivered' },
  { icon: <Users     className="h-4 w-4" />,   label: '50+ Happy Clients'        },
  { icon: <Clock     className="h-4 w-4" />,   label: 'Response within 24 hours' },
  { icon: <BadgeCheck className="h-4 w-4" />,  label: '5+ Years Experience'      },
]

export default async function ProjectsPage() {
  const projects = await getProjects()

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Projects & Case Studies',
    url: `${SITE_URL}/projects`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: projects.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${SITE_URL}/projects/${p.slug}`,
        name: p.title,
      })),
    },
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} />

      {/* ═══════════════════════════════════════
          HERO
      ═══════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-slate-950">
        <div className="pointer-events-none absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full bg-teal-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-[380px] w-[380px] rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="container-custom relative z-10 py-16 lg:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-400/40 bg-teal-400/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-teal-300">
              <BadgeCheck className="h-3.5 w-3.5" /> Selected Work
            </span>
            <h1 className="mb-5 text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl">
              Projects &amp;{' '}
              <span className="bg-gradient-to-r from-teal-300 to-cyan-300 bg-clip-text text-transparent">Case Studies</span>
            </h1>
            <p className="mb-8 text-base leading-relaxed text-slate-300 sm:text-lg">
              A collection of real-world web applications — LMS platforms, eCommerce systems,
              enterprise dashboards, and more — built with clean, production-ready code.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/contact" className="btn-primary gap-2">
                Discuss a Project <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/services" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-bold text-white transition hover:border-teal-300 hover:text-teal-200">
                View Services
              </Link>
            </div>
          </div>

          {/* Trust bar */}
          <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3">
            {TRUST_ITEMS.map((item) => (
              <span
                key={item.label}
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 backdrop-blur"
              >
                <span className="text-teal-300">{item.icon}</span>
                {item.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          FILTER + GRID
      ═══════════════════════════════════════ */}
      <section className="container-custom py-14 lg:py-16">

        {/* Section heading */}
        <div className="mb-8">
          <span className="mb-2 inline-block text-xs font-bold uppercase tracking-widest text-teal-600">
            My Work
          </span>
          <h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
            All Projects
          </h2>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-500">
            Browse by category or explore everything — each project is available for
            customization, demo, or purchase.
          </p>
        </div>

        <ProjectsExplorer projects={projects} />
      </section>

      {/* ═══════════════════════════════════════
          CTA
      ═══════════════════════════════════════ */}
      <section className="container-custom pb-20">
        <div className="rounded-2xl bg-teal-600 px-8 py-14 text-center shadow-sm">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-teal-200">
            Let&apos;s Build Together
          </p>
          <h2 className="mb-4 text-3xl font-black tracking-tight text-white sm:text-4xl">
            Have a project in mind?
          </h2>
          <p className="mx-auto mb-8 max-w-lg text-base text-teal-100">
            I build custom web applications from scratch or can adapt any of these
            ready-made projects to fit your exact requirements.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-teal-700 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              Start a Project <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-teal-400 px-6 py-3 text-sm font-bold text-white transition hover:bg-teal-500"
            >
              <MessageCircle className="h-4 w-4" /> Get in Touch
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}
