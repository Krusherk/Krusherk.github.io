'use client'

import { useState } from 'react'
import { site } from '@/content/site'

const STACK = ['Backend', 'Rust', 'Python', 'React', 'Frontend']

/**
 * Two calm paragraphs. "backend" is a dashed-underline button that reveals
 * a small stack card — Jake's own detail, original treatment.
 */
export function Intro() {
  const [open, setOpen] = useState(false)
  const [first, second] = site.intro
  const [before, after] = first.split('backend')

  return (
    <div
      className="fade-up mt-6 space-y-4 text-lg leading-[30px] text-muted"
      style={{ '--stagger': 1 } as React.CSSProperties}
    >
      <p className="text-pretty">
        {before}
        <span className="whitespace-nowrap">
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            className="cursor-pointer font-medium text-fg underline decoration-dashed decoration-zinc-400 underline-offset-4 transition-colors duration-150 hover:decoration-accent dark:decoration-zinc-600"
          >
            backend
          </button>
          {after.startsWith(',') ? ',' : ''}
        </span>
        {after.startsWith(',') ? after.slice(1) : after}
      </p>

      <div
        aria-hidden={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="rounded-2xl bg-surface p-4 ring-1 ring-line">
            <p className="text-sm leading-6">
              Most of my time goes to the parts users never see — services,
              data and the glue between them. The tools I reach for:
            </p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {STACK.map((item) => (
                <li
                  key={item}
                  className="rounded-full bg-page px-2.5 py-1 text-[13px] leading-5 font-medium text-fg ring-1 ring-line"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <p className="text-pretty">{second}</p>
    </div>
  )
}
