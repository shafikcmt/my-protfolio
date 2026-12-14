import type { Metadata } from 'next'
import HomeClient from '@/components/home/HomeClient'
import { AUTHOR_EMAIL, AUTHOR_NAME, SITE_URL } from '@/lib/constants'
import { getProjects, getSiteSettings } from '@/lib/data'
import { pricingText } from '@/lib/site'

// Server component: project data is fetched here and rendered into the initial HTML.
// Refreshed at most every 5 minutes (and immediately when saved in the admin).
export const revalidate = 300

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: AUTHOR_NAME,
    url: SITE_URL,
    locale: 'en_US',
    title: 'Md Shafiqul Islam | Full Stack Developer — Garments ERP & Web Apps',
    description:
      'Laravel · Next.js · MERN developer building Garments & Apparel ERP and business web apps. Open to remote work and client projects.',
  },
}

const HOME_PROJECTS = 4

export default async function HomePage() {
  const [allProjects, settings] = await Promise.all([getProjects(), getSiteSettings()])
  // Featured projects first (sorted by sortOrder); if none are flagged, show the first few.
  const featured = allProjects.filter((p) => p.featured)
  const projects = (featured.length > 0 ? featured : allProjects).slice(0, HOME_PROJECTS)

  const sameAs = [
    settings.github || 'https://github.com/shafikcmt',
    settings.linkedin || 'https://www.linkedin.com/in/shafikcmt',
  ]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: AUTHOR_NAME,
        url: SITE_URL,
        email: AUTHOR_EMAIL,
        jobTitle: 'Full Stack Developer',
        description: 'Full Stack Developer (Laravel, Next.js, MERN) specialising in Garments & Apparel ERP systems.',
        address: { '@type': 'PostalAddress', addressCountry: 'BD' },
        knowsAbout: ['Laravel', 'Next.js', 'React', 'Node.js', 'MongoDB', 'MySQL', 'ERP systems', 'Garments software'],
        sameAs,
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: AUTHOR_NAME,
        publisher: { '@id': `${SITE_URL}/#person` },
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${SITE_URL}/#service`,
        name: `${AUTHOR_NAME} — Web & ERP Development`,
        url: SITE_URL,
        founder: { '@id': `${SITE_URL}/#person` },
        provider: { '@id': `${SITE_URL}/#person` },
        email: AUTHOR_EMAIL,
        sameAs,
        areaServed: [{ '@type': 'Country', name: 'Bangladesh' }, 'Worldwide'],
        serviceType: ['Web application development', 'ERP development', 'Laravel development', 'Next.js development'],
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HomeClient
        projects={projects}
        pricingNote={settings.pricingMessage ? pricingText(settings, 'home') : undefined}
      />
    </>
  )
}
