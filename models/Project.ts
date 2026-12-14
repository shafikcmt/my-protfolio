import mongoose from 'mongoose'

const ProjectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a project title'],
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    shortDescription: String,
    description: {
      type: String,
      required: [true, 'Please provide a project description'],
    },
    image: String,
    screenshots: [String],
    videoUrl: String,
    liveDemoUrl: String,
    githubUrl: String,
    link: String,
    codeLink: String,
    industry: String,
    role: String,
    duration: String,
    results: [String],
    clientProblem: String,
    solution: String,
    technologies: [String],
    features: [String],
    adminFeatures: [String],
    userFeatures: [String],
    category: String,
    featured: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: ['draft', 'published', 'archived'],
      default: 'published',
    },

    // ── Ordering / badges / links ────────────────────────────────────────────
    /** Lower numbers first. Used by the homepage, /projects and the Hire page. */
    sortOrder: { type: Number, default: 0 },
    /** Any of: Featured, Available, In Development, Client Project */
    badges: [String],
    /** Show "Request a demo" instead of a public demo link. */
    demoOnRequest: { type: Boolean, default: false },
    /** Repository is private: never show a "Code" button. */
    privateRepo: { type: Boolean, default: false },

    // ── SEO + hero ───────────────────────────────────────────────────────────
    seoTitle: String,
    seoDescription: String,
    seoKeywords: [String],
    heroTitle: String, // H1
    subtitle: String,
    highlights: [{ _id: false, title: String, text: String }],
    imageAlt: String, // alt text for the cover image

    // ── About ────────────────────────────────────────────────────────────────
    aboutEyebrow: String,
    aboutHeading: String,
    aboutParagraphs: [String],

    // ── Features / benefits ──────────────────────────────────────────────────
    featureCards: [{ _id: false, title: String, description: String, status: String }],
    featuresEyebrow: String,
    featuresHeading: String,
    benefitsHeading: String,
    benefits: [{ _id: false, title: String, text: String }],

    // ── Technical architecture ───────────────────────────────────────────────
    archIntro: String,
    archStack: [String],
    archBullets: [String],
    archNotes: [String],
    archDisclaimer: String,

    // ── Gallery (each image has its own alt text) ────────────────────────────
    gallery: [{ _id: false, url: String, alt: String, kind: { type: String, default: 'screenshot' } }],
    galleryNotice: String,
    videoHeading: String,
    videoCaption: String,

    // ── FAQ + customization CTA ──────────────────────────────────────────────
    faq: [{ _id: false, question: String, answer: String }],
    ctaHeading: String,
    ctaText: String,
    ctaButton: String,
  },
  {
    timestamps: true,
  }
)

export default mongoose.models.Project || mongoose.model('Project', ProjectSchema)
