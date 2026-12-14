'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export interface FaqEntry {
  question: string
  answer: string
}

/**
 * Accessible FAQ accordion.
 * Every answer is always present in the HTML (so search engines and the FAQPage
 * markup match what is on the page). Closed answers are only hidden with CSS.
 */
export default function FaqList({
  items,
  defaultOpen = 0,
  idPrefix = 'faq',
  tone = 'light',
}: {
  items: FaqEntry[]
  /** Index opened on load, or null for all closed. */
  defaultOpen?: number | null
  idPrefix?: string
  tone?: 'light' | 'dark'
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen)
  return (
    <div className="space-y-2">
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div
            key={`${item.question}-${i}`}
            className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
              tone === 'dark' ? 'border-white/10 bg-white/5' : isOpen ? 'border-teal-200 bg-white' : 'border-slate-200/80 bg-white'
            }`}
          >
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`${idPrefix}-panel-${i}`}
                id={`${idPrefix}-button-${i}`}
                className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold transition ${
                  tone === 'dark' ? 'text-white hover:bg-white/5' : 'text-slate-900 hover:bg-slate-50'
                }`}
              >
                {item.question}
                <ChevronDown
                  className={`h-4 w-4 flex-shrink-0 text-teal-600 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>
            </h3>
            {/* grid-rows trick: animates height while the text stays in the DOM */}
            <div
              id={`${idPrefix}-panel-${i}`}
              role="region"
              aria-labelledby={`${idPrefix}-button-${i}`}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr] invisible'
              }`}
            >
              <div className="overflow-hidden">
                <p className={`px-5 pb-5 text-sm leading-7 ${tone === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
