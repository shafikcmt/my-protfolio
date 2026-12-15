/**
 * Adds the six case-study projects from scripts/data/case-studies.json.
 *
 *   npm run seed:case-studies             # adds missing projects as DRAFTS (hidden)
 *   npm run seed:case-studies -- --publish  # adds them as published
 *   npm run seed:case-studies -- --force    # also overwrites these six slugs if they exist
 *
 * Safe by default: a project whose slug already exists is skipped, and no other project
 * is touched. The text contains [bracketed placeholders] (duration, real outcomes) that
 * you should replace in Admin → Projects before publishing.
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

const publish = process.argv.includes('--publish')
const force = process.argv.includes('--force')
const projects = require('./data/case-studies.json')

async function main() {
  await mongoose.connect(MONGODB_URI)
  const col = mongoose.connection.collection('projects')
  const status = publish ? 'published' : 'draft'
  let created = 0
  for (const project of projects) {
    const existing = await col.findOne({ slug: project.slug })
    const now = new Date()
    if (existing && !force) {
      console.log(`skip    ${project.slug} (already exists; use --force to overwrite)`)
      continue
    }
    if (existing) {
      await col.updateOne({ slug: project.slug }, { $set: { ...project, status, updatedAt: now } })
      console.log(`update  ${project.slug} (${status})`)
    } else {
      await col.insertOne({ ...project, status, screenshots: [], createdAt: now, updatedAt: now, __v: 0 })
      console.log(`create  ${project.slug} (${status})`)
      created += 1
    }
  }
  console.log(`Done. ${created} created. ${publish ? 'Published.' : 'Drafts: publish them in Admin → Projects once the [placeholders] are filled.'}`)
  await mongoose.disconnect()
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
