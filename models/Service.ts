import mongoose from 'mongoose'

const ServiceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a service title'],
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide a service description'],
    },
    icon: String,
    price: Number,
    startingPrice: String,
    duration: String,
    features: [String],
    technologies: [String],

    // ── Optional landing-page fields (all may be empty) ──────────────────────
    /** Draft services are hidden everywhere (pages, sitemap, lists). Missing = published. */
    published: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
    seoTitle: String,
    seoDescription: String,
    audience: String, // who it is for
    problem: String, // the problem it solves
    process: [{ _id: false, title: String, text: String }],
    relatedProjects: [String], // project slugs
    faqs: [{ _id: false, question: String, answer: String }],
    ctaText: String,
  },
  {
    timestamps: true,
  }
)

export default mongoose.models.Service || mongoose.model('Service', ServiceSchema)
