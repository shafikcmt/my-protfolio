import BlogSearchClient from '@/components/BlogSearchClient'
import { SITE_NAME } from '@/lib/constants'

interface BlogPageProps {
  searchParams: { q?: string }
}

export async function generateMetadata({ searchParams }: BlogPageProps) {
  const query = searchParams.q || ''
  const title = query ? `Blog search: ${query}` : `${SITE_NAME} Blog`
  const description = query
    ? `Search results for ${query} on ${SITE_NAME}`
    : `Read the latest articles and tutorials from ${SITE_NAME}`
  return {
    title,
    description,
    // Search result pages all point at the clean /blog URL.
    alternates: { canonical: '/blog' },
    openGraph: { title, description, url: '/blog', type: 'website' as const },
    twitter: { card: 'summary_large_image' as const, title, description },
    ...(query ? { robots: { index: false, follow: true } } : {}),
  }
}

export default function BlogPage({ searchParams }: BlogPageProps) {
  return <BlogSearchClient initialQuery={searchParams.q || ''} />
}
