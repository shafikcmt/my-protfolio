/**
 * Adds six unpublished DRAFT services (title + slug + TODO text only).
 *
 *   npm run seed:service-drafts
 *
 * Safe to re-run: a draft is only created when its slug does not exist yet, and an
 * existing service is never modified. The drafts stay hidden (published: false) until
 * you write the content in Admin → Services and tick "Published".
 */
const fs = require('fs')
const path = require('path')
const mongoose = require('mongoose')

function loadEnvFile(fileName) {
  const file = path.join(process.cwd(), fileName)
  if (!fs.existsSync(file)) return
  fs.readFileSync(file, 'utf8')
    .split(/\r?\n/)
    .forEach((line) => {
      const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/)
      if (!match || process.env[match[1]]) return
      process.env[match[1]] = match[2].replace(/^["']|["']$/g, '')
    })
}
loadEnvFile('.env.local')
loadEnvFile('.env')

const MONGODB_URI = process.env.MONGODB_URI
if (!MONGODB_URI) {
  console.error('MONGODB_URI is not set (.env.local).')
  process.exit(1)
}

const TODO = (what) => `TODO: ${what}`

const DRAFTS = [
  { title: 'Garments ERP and Production Software', slug: 'garments-erp-production-software' },
  { title: 'Business Management Software (inventory, accounts, HR and payroll)', slug: 'business-management-software' },
  { title: 'E-commerce for Bangladesh (COD, couriers, Bangla UI, Meta Pixel)', slug: 'ecommerce-for-bangladesh' },
  { title: 'SaaS and Multi-tenant Platforms', slug: 'saas-multi-tenant-platforms' },
  { title: 'AI and Document Automation', slug: 'ai-document-automation' },
  { title: 'Online Exam and Education Platforms', slug: 'online-exam-education-platforms' },
]

async function main() {
  await mongoose.connect(MONGODB_URI)
  const Service = mongoose.connection.collection('services')
  let created = 0
  for (const [index, draft] of DRAFTS.entries()) {
    const exists = await Service.findOne({ slug: draft.slug })
    if (exists) {
      console.log(`skip   ${draft.slug} (already exists)`)
      continue
    }
    const now = new Date()
    await Service.insertOne({
      ...draft,
      description: TODO('write a short description of this service.'),
      published: false,
      sortOrder: 100 + index,
      audience: TODO('who this service is for.'),
      problem: TODO('the problem this service solves.'),
      features: [TODO('add key features, one per line.')],
      process: [],
      relatedProjects: [],
      faqs: [],
      seoTitle: TODO('SEO meta title.'),
      seoDescription: TODO('SEO meta description.'),
      createdAt: now,
      updatedAt: now,
      __v: 0,
    })
    created += 1
    console.log(`create ${draft.slug} (unpublished draft)`)
  }
  console.log(`Done. ${created} draft(s) created.`)
  await mongoose.disconnect()
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
