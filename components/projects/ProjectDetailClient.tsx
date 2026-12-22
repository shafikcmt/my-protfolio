'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Briefcase,
  Building2,
  Clock,
  Code2,
  ExternalLink,
  Lightbulb,
  Play,
  Target,
  TrendingUp,
  Star,
  X,
  ZoomIn,
} from 'lucide-react'
import ProjectPlaceholder from '@/components/ProjectPlaceholder'
import { isRealUrl } from '@/lib/site'
import { projectCover, projectCoverAlt, type GalleryItem, type ProjectCaseStudy } from '@/lib/projectProfile'
import { getEmbedUrl, isDirectVideo, optimizedImage } from '@/lib/media'
import { groupFeatures } from '@/lib/features'
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal'
import {
  AboutBusiness,
  Benefits,
  ConceptualNotice,
  EnquiryForm,
  EnquiryLink,
  FaqAccordion,
  FeatureGrid,
  HeroHighlights,
  ImplementationNote,
  PricingCta,
  TechnicalArchitecture,
} from '@/components/projects/MarketingSections'

type ProjectData = {
  title: string
  slug?: string
  shortDescription?: string
  description: string
  image?: string
  screenshots?: string[]
  videoUrl?: string
  liveDemoUrl?: string
  githubUrl?: string
  link?: string
  codeLink?: string
  industry?: string
  role?: string
  duration?: string
  results?: string[]
  clientProblem?: string
  solution?: string
  technologies?: string[]
  features?: string[]
  adminFeatures?: string[]
  userFeatures?: string[]
  featured?: boolean
  category?: string
  status?: string
  badges?: string[]
  demoOnRequest?: boolean
  imageAlt?: string
  gallery?: { url: string; alt?: string; kind?: string }[]
}

function youTubeId(embedUrl: string) {
  const m = embedUrl.match(/youtube\.com\/embed\/([\w-]{6,})/)
  return m ? m[1] : ''
}

function VideoPlayer({ url, title, poster }: { url: string; title: string; poster?: string }) {
  const embed = getEmbedUrl(url)
  const direct = isDirectVideo(url)
  const ytId = embed ? youTubeId(embed) : ''
  const [playing, setPlaying] = useState(false)

  if (!direct && !embed) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-teal-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-teal-500"
      >
        <ExternalLink className="h-4 w-4" /> Watch demo video
      </a>
    )
  }

  return (
    <div className="aspect-video overflow-hidden rounded-xl border border-slate-200 bg-slate-900">
      {direct ? (
        <video src={url} controls preload="none" poster={optimizedImage(poster, 1200) || undefined} playsInline className="h-full w-full" aria-label={`${title} video`} />
      ) : ytId && !playing ? (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${title}`}
          className="group relative block h-full w-full"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={optimizedImage(poster, 1200) || `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-[1.02]"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-slate-950/30">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-500 text-slate-950 shadow-[0_10px_40px_rgba(20,184,166,0.5)] transition group-hover:scale-110">
              <Play className="ml-1 h-6 w-6 fill-current" />
            </span>
          </span>
        </button>
      ) : (
        <iframe
          src={ytId && playing ? `${embed}?autoplay=1` : embed}
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
          loading="lazy"
          title={`${title} video`}
        />
      )}
    </div>
  )
}

function VideoDemo({
  url,
  title,
  heading,
  caption,
  poster,
  id,
}: {
  url: string
  title: string
  heading?: string
  caption?: string
  poster?: string
  id?: string
}) {
  if (heading) {
    return (
      <section id={id} className="scroll-mt-28">
        <Reveal>
          <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-teal-600">
            <span className="h-px w-6 bg-teal-500" />
            Video
          </p>
          <h2 className="mb-4 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">{heading}</h2>
          <VideoPlayer url={url} title={title} poster={poster} />
          {caption && <p className="mt-3 text-xs leading-5 text-slate-500">{caption}</p>}
        </Reveal>
      </section>
    )
  }
  return (
    <Card title="Video Demo">
      <VideoPlayer url={url} title={title} poster={poster} />
    </Card>
  )
}

function TechChip({ tag }: { tag: string }) {
  return (
    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200">
      {tag}
    </span>
  )
}

function FeatureItem({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-2.5 text-sm text-slate-700">
      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-teal-600" />
      {text}
    </li>
  )
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_2px_16px_rgba(15,23,42,0.07)] transition duration-300 hover:shadow-[0_12px_36px_rgba(15,23,42,0.10)]">
        <h3 className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-teal-600">
          <span className="h-px w-6 bg-teal-500" />
          {title}
        </h3>
        {children}
      </div>
    </Reveal>
  )
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 })
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-teal-500 via-cyan-400 to-emerald-400"
    />
  )
}

/** One paragraph, or bullets when the admin entered several lines. */
function Lines({ text }: { text: string }) {
  const lines = text.split(/\n+/).map((l) => l.trim()).filter(Boolean)
  if (lines.length <= 1) return <p className="text-sm leading-7 text-slate-600">{text}</p>
  return (
    <ul className="space-y-2.5">
      {lines.map((l) => (
        <FeatureItem key={l} text={l} />
      ))}
    </ul>
  )
}

function CaseStudy({ problem, solution, results }: { problem?: string; solution?: string; results?: string[] }) {
  const steps = [
    problem && { icon: Target, label: 'The Problem', tone: 'bg-rose-50 text-rose-600 ring-rose-100', body: <Lines text={problem} /> },
    solution && { icon: Lightbulb, label: 'The Solution', tone: 'bg-teal-50 text-teal-600 ring-teal-100', body: <Lines text={solution} /> },
    results && results.length > 0 && {
      icon: TrendingUp,
      label: 'The Result',
      tone: 'bg-emerald-50 text-emerald-600 ring-emerald-100',
      body: (
        <ul className="space-y-2.5">
          {results.map((r) => (
            <FeatureItem key={r} text={r} />
          ))}
        </ul>
      ),
    },
  ].filter(Boolean) as { icon: typeof Target; label: string; tone: string; body: React.ReactNode }[]

  if (steps.length === 0) return null

  return (
    <div>
      <Reveal>
        <h3 className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-teal-600">
          <span className="h-px w-6 bg-teal-500" />
          Case Study
        </h3>
      </Reveal>
      <Stagger className="space-y-4" stagger={0.12}>
        {steps.map((step, i) => (
          <StaggerItem key={step.label}>
            <div className="relative flex gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_2px_16px_rgba(15,23,42,0.07)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_36px_rgba(15,23,42,0.10)]">
              <div className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl ring-1 ${step.tone}`}>
                <step.icon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="mb-2 text-[11px] font-black uppercase tracking-[0.2em] text-slate-400">
                  <span className="text-slate-300">0{i + 1}</span> · {step.label}
                </p>
                {step.body}
              </div>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  )
}

function ScreenshotGallery({
  items,
  title,
}: {
  items: GalleryItem[]
  title: string
}) {
  const screenshots = items.map((g) => g.url)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const prev = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i - 1 + screenshots.length) % screenshots.length))
  }, [screenshots.length])

  const next = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i + 1) % screenshots.length))
  }, [screenshots.length])

  useEffect(() => {
    if (lightboxIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null)
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightboxIndex, prev, next])

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {items.map((item, i) => (
          <motion.button
            key={i}
            onClick={() => setLightboxIndex(i)}
            aria-label={`Enlarge image: ${item.alt}`}
            className={`group relative overflow-hidden rounded-xl border border-slate-200 bg-slate-100 ${
              i === 0 && screenshots.length > 2 ? 'col-span-2 row-span-2 aspect-video sm:aspect-auto sm:min-h-[260px]' : 'aspect-video'
            }`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: Math.min(i, 5) * 0.06 }}
            whileHover={{ y: -3 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={optimizedImage(item.url, 800)}
              alt={item.alt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />
            {item.kind === 'illustration' && (
              <span className="absolute left-2 top-2 rounded-full bg-slate-950/70 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur">
                Illustration
              </span>
            )}
            <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition group-hover:bg-black/20">
              <ZoomIn className="h-5 w-5 text-white opacity-0 transition group-hover:opacity-100" />
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.92 }}
              className="relative max-h-[90vh] max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={optimizedImage(items[lightboxIndex].url, 1600)}
                alt={items[lightboxIndex].alt}
                className="max-h-[85vh] rounded-xl object-contain shadow-2xl"
              />
              <button
                onClick={() => setLightboxIndex(null)}
                aria-label="Close image"
                className="absolute -right-4 -top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
              {screenshots.length > 1 && (
                <>
                  <button
                    onClick={prev}
                    aria-label="Previous image"
                    className="absolute left-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur hover:bg-white/20"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={next}
                    aria-label="Next image"
                    className="absolute right-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur hover:bg-white/20"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                  <p className="mt-2 text-center text-xs text-white/60">
                    {lightboxIndex + 1} / {screenshots.length}
                    {items[lightboxIndex].kind === 'illustration' ? ' · Conceptual illustration' : ' · Real screenshot'}
                  </p>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default function ProjectDetailClient({
  project,
  study: profile,
  pricingNote,
}: {
  project: ProjectData
  /** Case-study content (database fields, with ProTrac defaults) or null for a simple project. */
  study: ProjectCaseStudy | null
  /** Pricing message (from site settings) shown for projects without a case-study profile. */
  pricingNote: string
}) {
  const [imgError, setImgError] = useState(false)
  const slug = project.slug || ''
  void slug
  const shortName = project.title.split(/\s[—–:|-]\s/)[0].trim() || project.title

  const dbFeatureCards = (
    <>
      {[
    ...groupFeatures(project.features).map((g) => ({ ...g, heading: g.heading || 'Key Features' })),
    ...(project.adminFeatures?.length ? [{ heading: 'Admin Features', items: project.adminFeatures }] : []),
    ...(project.userFeatures?.length ? [{ heading: 'User / Client Features', items: project.userFeatures }] : []),
  ].map((group, i) => (
    <Card key={`${group.heading}-${i}`} title={group.heading}>
      <ul className="grid gap-3 sm:grid-cols-2">
        {group.items.map((f) => (
          <FeatureItem key={f} text={f} />
        ))}
      </ul>
    </Card>
  ))}
    </>
  )

  const demoUrl = [project.liveDemoUrl, project.link].find(isRealUrl)
  // "View Code" only appears when a real code URL is set (private repos are stripped upstream).
  const repoUrl = [project.githubUrl, project.codeLink].find(isRealUrl)
  const bannerImage = projectCover(project)
  const bannerAlt = projectCoverAlt(project)
  const hasLiveDemo = isRealUrl(project.liveDemoUrl)
  const coverIsIllustration = Boolean(
    profile && profile.gallery.length > 0 && profile.gallery[0].kind === 'illustration' && bannerImage === profile.gallery[0].url
  )
  const hasImage = Boolean(bannerImage) && !imgError
  const enquiryHref = `/order-project?project=${encodeURIComponent(project.title)}`
  const demoEnquiryHref = `/order-project?project=${encodeURIComponent(project.title)}&type=demo`

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24 lg:pb-20">
      <ScrollProgress />
      <section className="relative overflow-hidden bg-slate-950">
        <div className="pointer-events-none absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full bg-teal-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-[380px] w-[380px] rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="container-custom relative z-10 py-10 lg:py-16">

        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-sm text-slate-400">
          <Link href="/" className="transition hover:text-teal-300">Home</Link>
          <span>/</span>
          <Link href="/projects" className="transition hover:text-teal-300">Projects</Link>
          <span>/</span>
          <span className="max-w-[240px] truncate text-slate-200">{project.title}</span>
        </nav>

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-4 flex flex-wrap gap-2">
            {(project.featured || project.badges?.includes('Featured')) && (
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 text-xs font-bold text-amber-300">
                <Star className="h-3 w-3" />
                Featured
              </span>
            )}
            {project.category && (
              <span className="inline-flex items-center rounded-full border border-teal-400/40 bg-teal-400/10 px-3 py-1 text-xs font-bold text-teal-300">
                {project.category}
              </span>
            )}
            {(project.badges && project.badges.length > 0
              ? project.badges.filter((b) => b !== 'Featured')
              : ['Available']
            ).map((b) => (
              <span
                key={b}
                className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold ${
                  b === 'Available'
                    ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-300'
                    : b === 'In Development'
                      ? 'border-sky-400/40 bg-sky-400/10 text-sky-300'
                      : 'border-violet-400/40 bg-violet-400/10 text-violet-300'
                }`}
              >
                {b}
              </span>
            ))}
          </div>

          <h1 className="bg-gradient-to-r from-white via-white to-teal-200 bg-clip-text pb-1 text-3xl font-black leading-[1.15] tracking-tight text-transparent lg:text-4xl xl:text-[2.75rem]">
            {profile?.heroTitle || project.title}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
            {profile?.heroSubtitle ||
              project.shortDescription ||
              (project.description.length > 200
                ? project.description.slice(0, 200) + '…'
                : project.description)}
          </p>

          {project.technologies && project.technologies.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <span key={t} className="rounded-full bg-white/5 px-2.5 py-1 text-xs font-semibold text-slate-200 ring-1 ring-white/15 backdrop-blur">
                  {t}
                </span>
              ))}
            </div>
          )}

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {profile ? (
              <>
                <EnquiryLink
                  interest="demo"
                  className="inline-flex items-center gap-2 rounded-full bg-teal-500 px-6 py-2.5 text-sm font-bold text-slate-950 shadow-[0_10px_30px_rgba(20,184,166,0.35)] transition hover:-translate-y-0.5 hover:bg-teal-400"
                >
                  Request a Live Demo
                </EnquiryLink>
                {(project.videoUrl || profile.walkthroughUrl) && (
                  <a
                    href={profile.walkthroughUrl ? '#walkthrough' : '#video'}
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-2.5 text-sm font-bold text-white transition hover:border-teal-300 hover:text-teal-200"
                  >
                    <Play className="h-4 w-4" /> Watch {shortName} in Action
                  </a>
                )}
                <EnquiryLink
                  interest="requirements"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-300 transition hover:text-teal-300"
                >
                  {profile.isLegacyProfile ? 'Discuss Your Factory Requirements' : 'Discuss Your Requirements'} <ArrowUpRight className="h-3.5 w-3.5" />
                </EnquiryLink>
              </>
            ) : (
              <>
                <Link
                  href={enquiryHref}
                  className="inline-flex items-center gap-2 rounded-full bg-teal-500 px-6 py-2.5 text-sm font-bold text-slate-950 shadow-[0_10px_30px_rgba(20,184,166,0.35)] transition hover:-translate-y-0.5 hover:bg-teal-400"
                >
                  Send Enquiry
                </Link>
                <Link
                  href={demoEnquiryHref}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-2.5 text-sm font-bold text-white transition hover:border-teal-300 hover:text-teal-200"
                >
                  Request Demo <ArrowUpRight className="h-4 w-4" />
                </Link>
              </>
            )}
            {demoUrl && (
              <a
                href={demoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-300 transition hover:text-teal-300"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Live Demo
              </a>
            )}
          </div>

          {profile && profile.highlights.length > 0 && <HeroHighlights items={profile.highlights} />}

          {(project.industry || project.role || project.duration) && (
            <Stagger className="mt-9 grid max-w-3xl gap-3 sm:grid-cols-3" stagger={0.1} delayChildren={0.2}>
              {[
                { icon: Building2, k: 'Industry', v: project.industry },
                { icon: Briefcase, k: 'My Role', v: project.role },
                { icon: Clock, k: 'Duration', v: project.duration },
              ]
                .filter((i) => i.v)
                .map(({ icon: Icon, k, v }) => (
                  <StaggerItem key={k}>
                    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
                      <Icon className="h-4 w-4 flex-shrink-0 text-teal-300" />
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">{k}</p>
                        <p className="truncate text-sm font-semibold text-white">{v}</p>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
            </Stagger>
          )}
        </motion.div>
        </div>
      </section>

      <div className="container-custom py-10 lg:py-14">
        {/* Content grid */}
        <div className="grid gap-6 lg:grid-cols-[1fr_320px] xl:grid-cols-[1fr_360px]">

          {/* Left column */}
          <div className="space-y-6">

            {/* Banner */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative overflow-hidden rounded-2xl border border-slate-200 shadow-[0_18px_50px_rgba(15,23,42,0.12)]"
              style={{ minHeight: '260px' }}
            >
              {hasLiveDemo ? (
                <div className="flex h-64 flex-col lg:h-80">
                  <div className="flex flex-shrink-0 items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
                    <div className="flex gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
                    </div>
                    <div className="mx-2 flex min-w-0 flex-1 items-center gap-1.5 rounded-md bg-slate-200 px-2 py-1">
                      <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-teal-500" />
                      <span className="truncate text-[10px] text-slate-500">{project.liveDemoUrl}</span>
                    </div>
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex flex-shrink-0 items-center gap-1 rounded-full bg-teal-600 px-2.5 py-1 text-[10px] font-bold text-white transition hover:bg-teal-500"
                    >
                      <ExternalLink className="h-2.5 w-2.5" />
                      Open
                    </a>
                  </div>
                  <div className="relative flex-1 overflow-hidden bg-slate-100">
                    <iframe
                      src={project.liveDemoUrl}
                      title={`${project.title} live demo`}
                      className="h-full w-full border-0"
                      sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                      allowFullScreen
                    />
                  </div>
                </div>
              ) : hasImage ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={optimizedImage(bannerImage, 1200)}
                  alt={bannerAlt}
                  className="aspect-video w-full object-cover transition duration-700 hover:scale-[1.03]"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="h-64 lg:h-80">
                  <ProjectPlaceholder title={project.title} tags={project.technologies} />
                </div>
              )}
              {coverIsIllustration && hasImage && !hasLiveDemo && (
                <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-slate-950/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur">
                  Conceptual illustration
                </span>
              )}
            </motion.div>

            {/* Video demo — shown right after the banner so visitors see it first */}
            {profile?.walkthroughUrl && (
              <VideoDemo
                id="walkthrough"
                url={profile.walkthroughUrl}
                title={`${project.title} software walkthrough`}
                heading={`${shortName} Software Walkthrough`}
                caption={`A walkthrough of the actual ${shortName} interface.`}
              />
            )}
            {project.videoUrl && (
              <VideoDemo
                url={project.videoUrl}
                title={project.title}
                {...(profile
                  ? { id: 'video', heading: profile.videoHeading, caption: profile.videoCaption, poster: bannerImage }
                  : {})}
              />
            )}

            {/* About */}
            {profile ? (
              <>
                {profile.aboutParagraphs.length > 0 ? (
                  <AboutBusiness eyebrow={profile.aboutEyebrow} heading={profile.aboutHeading} paragraphs={profile.aboutParagraphs} />
                ) : (
                  <Card title="About This Project">
                    <p className="text-sm leading-7 text-slate-600">{project.description}</p>
                  </Card>
                )}
                {profile.features.length > 0 && (
                  <FeatureGrid features={profile.features} eyebrow={profile.featuresEyebrow} heading={profile.featuresHeading} />
                )}
                {profile.benefits.length > 0 && <Benefits heading={profile.benefitsHeading} items={profile.benefits} />}
              </>
            ) : (
              <Card title="About This Project">
                <p className="text-sm leading-7 text-slate-600">{project.description}</p>
              </Card>
            )}

            {(!profile || profile.features.length === 0) && dbFeatureCards}

            {/* Case study: problem -> solution -> result */}
            {profile?.exampleImplementation && (project.clientProblem || project.solution || (project.results && project.results.length > 0)) && (
              <ImplementationNote example={profile.exampleImplementation} flexibility={profile.productFlexibility} />
            )}
            <CaseStudy problem={project.clientProblem} solution={project.solution} results={project.results} />

            {/* Gallery — every image carries its own alt text and an illustration/screenshot label */}
            {(profile ? profile.gallery.length > 0 : project.screenshots && project.screenshots.length > 0) && (
              <Card title={profile?.gallery.some((g) => g.kind === 'illustration') ? 'Gallery · Illustrations' : 'Screenshots'}>
                {profile?.galleryNotice && <ConceptualNotice text={profile.galleryNotice} />}
                <ScreenshotGallery
                  title={project.title}
                  items={
                    profile
                      ? profile.gallery
                      : (project.screenshots || []).map((url) => ({
                          url,
                          alt: `${project.title} — screenshot`,
                          kind: 'screenshot' as const,
                        }))
                  }
                />
              </Card>
            )}

            {profile && (
              <>
                {profile.features.length > 0 && dbFeatureCards}
                {(profile.technical.intro || profile.technical.deployment.length > 0 || profile.implementationNotes) && (
                  <TechnicalArchitecture technical={profile.technical} description={profile.implementationNotes} />
                )}
                <PricingCta pricing={profile.pricing} />
                {profile.faq.length > 0 && <FaqAccordion items={profile.faq} />}
                <EnquiryForm projectTitle={project.title} />
              </>
            )}

          </div>

          {/* Sidebar */}
          <aside className={`space-y-5 lg:sticky lg:top-24 lg:h-fit ${profile ? 'lg:max-h-[calc(100vh-11rem)] lg:overflow-y-auto' : ''}`}>

            {/* Enquiry CTA */}
            <div className="rounded-2xl border border-teal-100 bg-gradient-to-br from-teal-50 to-white p-6 shadow-[0_2px_16px_rgba(15,23,42,0.07)]">
              <p className="mb-1 text-sm font-bold text-slate-900">{profile ? `Interested in ${shortName}?` : 'Interested in this project?'}</p>
              <p className="mb-5 text-xs leading-5 text-slate-500">
                {profile
                  ? `${profile?.isLegacyProfile ? 'Configured to your factory. ' : ''}Request a demo or a custom quotation and I will reply after reviewing your requirements.`
                  : pricingNote}
              </p>
              <div className="space-y-3">
                {profile && (
                  <>
                    <EnquiryLink
                      interest="demo"
                      className="flex w-full items-center justify-center rounded-full bg-teal-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-teal-500"
                    >
                      Request a Live Demo
                    </EnquiryLink>
                    <EnquiryLink
                      interest="quotation"
                      className="flex w-full items-center justify-center rounded-full border border-teal-300 px-5 py-2.5 text-sm font-bold text-teal-700 transition hover:bg-teal-50"
                    >
                      Request a Custom Quotation
                    </EnquiryLink>
                    <EnquiryLink
                      interest="requirements"
                      className="flex w-full items-center justify-center rounded-full border border-slate-300 px-5 py-2.5 text-sm font-bold text-slate-700 transition hover:border-teal-400 hover:text-teal-700"
                    >
                      {profile?.isLegacyProfile ? 'Discuss Your Factory Requirements' : 'Discuss Your Requirements'}
                    </EnquiryLink>
                  </>
                )}
                <Link
                  href={enquiryHref}
                  className={
                    profile
                      ? 'flex w-full items-center justify-center rounded-full border border-slate-200 px-5 py-2.5 text-sm font-bold text-slate-600 transition hover:bg-slate-50'
                      : 'flex w-full items-center justify-center rounded-full bg-teal-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-teal-500'
                  }
                >
                  Send Enquiry
                </Link>
                {!profile && (
                  <Link
                    href={demoEnquiryHref}
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-slate-300 px-5 py-2.5 text-sm font-bold text-slate-700 transition hover:border-teal-400 hover:text-teal-700"
                  >
                    Request Demo <ArrowUpRight className="h-4 w-4" />
                  </Link>
                )}
                {demoUrl && (
                  <a
                    href={demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-teal-200 px-5 py-2.5 text-sm font-bold text-teal-700 transition hover:bg-teal-50"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                )}
                {repoUrl && (
                  <a
                    href={repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-slate-200 px-5 py-2.5 text-sm font-bold text-slate-600 transition hover:bg-slate-50"
                  >
                    <Code2 className="h-4 w-4" />
                    View Code
                  </a>
                )}
              </div>
            </div>

            {/* Project snapshot */}
            {(project.industry || project.role || project.duration) && (
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_2px_16px_rgba(15,23,42,0.07)]">
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Project Snapshot</p>
                <dl className="space-y-3 text-sm">
                  {[
                    ['Industry', project.industry],
                    ['My Role', project.role],
                    ['Duration', project.duration],
                  ]
                    .filter(([, v]) => v)
                    .map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-4">
                        <dt className="text-slate-400">{k}</dt>
                        <dd className="text-right font-semibold text-slate-800">{v}</dd>
                      </div>
                    ))}
                </dl>
              </div>
            )}

            {/* Tech Stack */}
            {project.technologies && project.technologies.length > 0 && (
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_2px_16px_rgba(15,23,42,0.07)]">
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
                  Tech Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((t) => (
                    <TechChip key={t} tag={t} />
                  ))}
                </div>
              </div>
            )}

            {/* Customization note */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_16px_rgba(15,23,42,0.07)]">
              <p className="mb-1 text-sm font-bold text-slate-900">Need customization?</p>
              <p className="text-xs leading-5 text-slate-500">
                All projects can be tailored to your business — branding, features, integrations, and deployment.
              </p>
            </div>

            {/* Back link */}
            <Link
              href="/projects"
              className="flex items-center gap-2 rounded-2xl border border-slate-200/80 bg-white p-5 text-sm font-semibold text-slate-500 transition hover:bg-slate-50 hover:text-slate-800"
            >
              <ArrowLeft className="h-4 w-4" />
              All Projects
            </Link>
          </aside>
        </div>
      </div>

      {/* Mobile sticky CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/90 p-3 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-md gap-2 pr-20">
          {profile ? (
            <>
              <EnquiryLink interest="demo" className="flex flex-1 items-center justify-center rounded-full bg-teal-600 px-4 py-2.5 text-sm font-bold text-white">
                Request a Demo
              </EnquiryLink>
              <EnquiryLink interest="quotation" className="flex flex-1 items-center justify-center rounded-full border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-700">
                Get Quotation
              </EnquiryLink>
            </>
          ) : (
            <>
              <Link href={enquiryHref} className="flex flex-1 items-center justify-center rounded-full bg-teal-600 px-4 py-2.5 text-sm font-bold text-white">
                Send Enquiry
              </Link>
              <Link href={demoEnquiryHref} className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-700">
                Request Demo <ArrowUpRight className="h-4 w-4" />
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
