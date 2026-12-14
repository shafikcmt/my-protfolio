import { Layers } from 'lucide-react'

/**
 * Tidy placeholder used wherever a project has no cover image.
 * Shows the project title (and a few tech tags) instead of a fake browser mockup.
 */
export default function ProjectPlaceholder({
  title,
  tags,
  className = '',
}: {
  title: string
  tags?: string[]
  className?: string
}) {
  return (
    <div
      role="img"
      aria-label={`${title} — project preview coming soon`}
      className={`relative flex h-full w-full flex-col items-center justify-center gap-3 overflow-hidden bg-gradient-to-br from-slate-900 via-[#0d1f2d] to-teal-950 px-5 text-center ${className}`}
    >
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-teal-500/15 blur-2xl" />
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/15 text-teal-300 ring-1 ring-teal-400/30">
        <Layers className="h-5 w-5" />
      </div>
      <p className="line-clamp-3 max-w-[90%] text-sm font-extrabold leading-snug text-white sm:text-base">{title}</p>
      {tags && tags.length > 0 && (
        <div className="flex flex-wrap justify-center gap-1.5">
          {tags.slice(0, 3).map((t) => (
            <span key={t} className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] font-bold text-teal-300 ring-1 ring-white/10">
              {t}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
