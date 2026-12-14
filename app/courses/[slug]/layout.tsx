import type { Metadata } from 'next'
import { COURSE_LIST, SITE_NAME } from '@/lib/constants'

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const url = `/courses/${params.slug}`
  let item: { title: string; description?: string; shortDescription?: string } | undefined
  try {
    if (process.env.MONGODB_URI) {
      const { connectDB } = await import('@/lib/db')
      const { default: Course } = await import('@/models/Course')
      await connectDB()
      item = (await Course.findOne({ slug: params.slug, published: true }).select('title description shortDescription').lean()) as any
    }
  } catch (error) {
    console.error('Course metadata error:', error)
  }
  item = item || COURSE_LIST.find((i) => i.slug === params.slug)
  if (!item) return { title: `Course | ${SITE_NAME}`, alternates: { canonical: url } }
  const title = `${item.title} | ${SITE_NAME}`
  const description = String(item.shortDescription || item.description || '').slice(0, 160)
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'website' },
    twitter: { card: 'summary_large_image', title, description },
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
