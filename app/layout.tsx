import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import ClientLayout from '@/components/ClientLayout'
import { AUTHOR_NAME, SITE_URL } from '@/lib/constants'
import { getSiteSettings, hasPublishedBlogs } from '@/lib/data'

// Layout data (settings, blog nav flag) is refreshed at most every 5 minutes.
export const revalidate = 300

export const metadata: Metadata = {
  title: 'Md Shafiqul Islam | Full Stack Developer — Garments ERP & Web Apps',
  description:
    'Md Shafiqul Islam — Full Stack Developer (Laravel, Next.js, MERN) building Garments & Apparel ERP, merchandising, production and business web apps. Open to remote work and client projects.',
  keywords:
    'Md Shafiqul Islam, full stack developer, remote developer, Laravel developer, Next.js, MERN, garments ERP, apparel software, merchandising software, Bangladesh',
  authors: [{ name: 'Md Shafiqul Islam' }],
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: 'website',
    siteName: AUTHOR_NAME,
    url: SITE_URL,
    locale: 'en_US',
    title: 'Md Shafiqul Islam | Full Stack Developer — Garments ERP & Web Apps',
    description:
      'Laravel · Next.js · MERN developer building Garments & Apparel ERP and business web apps. Open to remote work and client projects.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Md Shafiqul Islam | Full Stack Developer — Garments ERP & Web Apps',
    description:
      'Laravel · Next.js · MERN developer building Garments & Apparel ERP and business web apps. Open to remote work and client projects.',
  },
  robots: { index: true, follow: true },
  // Optional Google Search Console verification: only output when the variable is set.
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [settings, showBlog] = await Promise.all([getSiteSettings(), hasPublishedBlogs()])
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-slate-50 text-slate-900">
        {/* Run before React hydration: disable browser scroll restoration so reloading
            localhost:3000 does not spring back to the last saved scroll position */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if ('scrollRestoration' in history) { history.scrollRestoration = 'manual'; }`,
          }}
        />
        <ClientLayout
          showBlog={showBlog}
          settings={{
            github: settings.github,
            linkedin: settings.linkedin,
            facebook: settings.facebook,
            privacyUrl: settings.privacyUrl,
            termsUrl: settings.termsUrl,
          }}
        >
          {children}
        </ClientLayout>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
