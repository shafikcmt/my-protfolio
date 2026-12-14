'use client'

import { useState } from 'react'
import { Layers } from 'lucide-react'
import ProjectCard from '@/components/ProjectCard'

/**
 * Category filter + project grid. The full list is rendered by the server into the
 * initial HTML (activeCategory starts at "All"); only the filtering is client-side.
 */
export default function ProjectsExplorer({ projects }: { projects: Record<string, any>[] }) {
  const [activeCategory, setActiveCategory] = useState('All')

  // Only show category tabs that actually have projects.
  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category).filter(Boolean)))] as string[]
  const filtered = activeCategory === 'All' ? projects : projects.filter((p) => p.category === activeCategory)

  return (
    <>
      {categories.length > 2 && (
        <div className="no-scrollbar mb-8 overflow-x-auto">
          <div className="flex gap-2 pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                  activeCategory === cat
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-teal-300 hover:text-teal-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-4 py-24 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
            <Layers className="h-6 w-6 text-slate-400" />
          </div>
          <p className="text-sm font-semibold text-slate-600">No projects in this category yet.</p>
          <button
            onClick={() => setActiveCategory('All')}
            className="rounded-full border border-teal-200 bg-teal-50 px-5 py-2 text-sm font-bold text-teal-700 transition hover:bg-teal-100"
          >
            View all projects
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, i) => (
            <div key={project.slug || project._id || i} className="h-full">
              <ProjectCard
                title={project.title}
                description={project.description}
                shortDescription={project.shortDescription}
                technologies={project.technologies}
                slug={project.slug}
                image={project.screenshots?.[0] || project.image}
                imageAlt={project.imageAlt}
                category={project.category}
                featured={project.featured}
                liveDemoUrl={project.liveDemoUrl || project.link}
                githubUrl={project.githubUrl || project.codeLink}
              />
            </div>
          ))}
        </div>
      )}
    </>
  )
}
