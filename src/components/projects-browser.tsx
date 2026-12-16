'use client'

import { useState } from 'react'
import Image from 'next/image'
import { HugeiconsIcon } from '@hugeicons/react'
import { GridViewIcon, ListViewIcon } from '@hugeicons/core-free-icons'
import { projects } from '@/content/projects'
import { ProjectCard } from '@/components/project-card'

type View = 'grid' | 'list'

/** /projects body: grid of smaller cards, or list rows that peek a screenshot on hover. */
export function ProjectsBrowser() {
  const [view, setView] = useState<View>('grid')

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-xl leading-7 font-semibold tracking-tight text-fg">Projects</h1>
        <div
          role="group"
          aria-label="Project view"
          className="flex items-center gap-1 rounded-full p-1 ring-1 ring-line"
        >
          {(
            [
              { value: 'grid', label: 'Grid view', icon: GridViewIcon },
              { value: 'list', label: 'List view', icon: ListViewIcon },
            ] as const
          ).map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setView(option.value)}
              aria-pressed={view === option.value}
              aria-label={option.label}
              title={option.label}
              className={`grid size-8 place-items-center rounded-full transition-colors duration-150 ${
                view === option.value
                  ? 'bg-fg text-page'
                  : 'text-muted hover:text-fg'
              }`}
            >
              <HugeiconsIcon icon={option.icon} size={15} aria-hidden />
            </button>
          ))}
        </div>
      </div>

      {view === 'grid' ? (
        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} priority={index === 0} />
          ))}
        </div>
      ) : (
        <ul className="mt-6 divide-y divide-line">
          {projects.map((project) => (
            <li key={project.slug}>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block py-5"
                aria-label={`${project.name} — ${project.summary} (opens live site)`}
              >
                <span className="flex items-center gap-4">
                  <span
                    aria-hidden
                    className="project-visual grid size-11 shrink-0 place-items-center rounded-xl text-sm font-semibold text-zinc-900 dark:text-white"
                    style={{ '--tint': project.tint } as React.CSSProperties}
                  >
                    {project.mark}
                  </span>
                  <span className="min-w-0">
                    <span className="project-name block text-[17px] leading-6 font-medium text-fg">
                      {project.name}
                    </span>
                    <span className="block truncate text-base leading-6 text-muted">
                      {project.summary}
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className="ml-auto shrink-0 text-muted transition-colors duration-150 group-hover:text-accent"
                  >
                    ↗
                  </span>
                </span>
                <span className="list-thumb grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100 motion-reduce:transition-none">
                  <span className="overflow-hidden">
                    <Image
                      src={project.image}
                      alt=""
                      width={1600}
                      height={900}
                      sizes="(min-width: 1024px) 672px, calc(100vw - 40px)"
                      loading="lazy"
                      className="mt-4 aspect-video w-full rounded-2xl object-cover object-top ring-1 ring-line"
                    />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
