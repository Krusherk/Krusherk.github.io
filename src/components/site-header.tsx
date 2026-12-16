'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { site } from '@/content/site'

const STACK = ['Backend', 'Rust', 'Python', 'React', 'Frontend']

type Reveal = 'software' | 'engineer' | null

/**
 * Stacked header: name on its own line, role below it. Each role word is a
 * button with a dashed underline (green / blue) opening an original reveal.
 * Photo appears inline next to the name once Jake sends one (site.avatar).
 */
export function SiteHeader() {
  const [open, setOpen] = useState<Reveal>(null)
  const [firstWord, secondWord] = site.role.split(' ')

  function toggle(which: Exclude<Reveal, null>) {
    setOpen((current) => (current === which ? null : which))
  }

  return (
    <header className="fade-up" style={{ '--stagger': 0 } as React.CSSProperties}>
      <h1 className="leading-none tracking-tight">
        <span className="flex items-center gap-3">
          {site.avatar && (
            <Image
              src={site.avatar}
              alt={site.name}
              width={36}
              height={36}
              className="size-9 rounded-full object-cover ring-1 ring-line"
            />
          )}
          <Link
            href="/"
            className="text-[32px] font-semibold text-fg sm:text-[34px] lg:text-[30px]"
          >
            {site.name}
          </Link>
        </span>
        <span className="mt-2 block text-[28px] font-normal text-muted sm:text-[30px] lg:text-[27px]">
          <button
            type="button"
            onClick={() => toggle('software')}
            aria-expanded={open === 'software'}
            className="cursor-pointer underline decoration-dashed decoration-green-500 decoration-2 underline-offset-[7px] transition-colors duration-150 hover:text-fg"
          >
            {firstWord}
          </button>{' '}
          <button
            type="button"
            onClick={() => toggle('engineer')}
            aria-expanded={open === 'engineer'}
            className="cursor-pointer underline decoration-dashed decoration-blue-500 decoration-2 underline-offset-[7px] transition-colors duration-150 hover:text-fg"
          >
            {secondWord}
          </button>
        </span>
      </h1>

      <div
        aria-hidden={open === null}
        className={`grid transition-[grid-template-rows,opacity] duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="mt-4 rounded-2xl bg-surface p-4 ring-1 ring-line">
            {open === 'software' && (
              <>
                <p className="text-sm leading-6 text-muted">
                  Mostly backend, some frontend. The tools I reach for:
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
              </>
            )}
            {open === 'engineer' && (
              <p className="text-sm leading-6 text-muted">
                I care about systems that stay simple to reason about —
                clear boundaries, honest errors, and products that feel
                finished rather than almost done.
              </p>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
