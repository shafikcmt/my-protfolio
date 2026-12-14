import type { Metadata } from 'next'
import { SITE_NAME } from '@/lib/constants'
import { absoluteUrl } from '@/lib/site'

// The blog post page is a client component; this layout gives every post its own
// canonical URL, title, description and share image.
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const url = `/blog/${params.slug}`
  try {
    if (process.env.MONGODB_URI) {
      const { connectDB } = await import('@/lib/db')
      const { default: Blog } = await import('@/models/Blog')
      await connectDB()
      const post: any = await Blog.findOne({ slug: params.slug, published: true })
        .select('title excerpt seoTitle seoDescription image')
        .lean()
      if (post) {
        const title = post.seoTitle || `${post.title} | ${SITE_NAME}`
        const description = post.seoDescription || post.excerpt || undefined
        const image = post.image ? absoluteUrl(post.image) : undefined
        return {
          title,
          description,
          alternates: { canonical: url },
          openGraph: { title, description, url, type: 'article', images: image ? [{ url: image }] : undefined },
          twitter: { card: image ? 'summary_large_image' : 'summary', title, description, images: image ? [image] : undefined },
        }
      }
    }
  } catch (error) {
    console.error('Blog metadata error:', error)
  }
  return { title: `Blog | ${SITE_NAME}`, alternates: { canonical: url } }
}

export default function BlogPostLayout({ children }: { children: React.ReactNode }) {
  return children
}
