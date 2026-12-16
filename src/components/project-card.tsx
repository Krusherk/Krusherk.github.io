import Image from 'next/image'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowUpRight01Icon } from '@hugeicons/core-free-icons'
import type { Project } from '@/content/projects'

/**
 * Large tinted card: mark tile centred in the upper area, screenshot inset
 * from the sides and flush with the card's bottom edge. Whole card links
 * out; hover turns the name accent, shows a circular arrow, lifts the shot.
 */
export function ProjectCard({ project, priority }: { project: Project; priority?: boolean }) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="project-card group block"
      aria-label={`${project.name} — ${project.summary} (opens live site)`}
    >
      <div
        className="project-visual relative overflow-hidden rounded-3xl"
        style={{ '--tint': project.tint } as React.CSSProperties}
      >
        <span
          aria-hidden
          className="project-arrow absolute top-4 right-4 z-10 grid size-9 place-items-center rounded-full bg-white text-zinc-900 shadow-md ring-1 ring-black/5"
        >
          <HugeiconsIcon icon={ArrowUpRight01Icon} size={16} aria-hidden />
        </span>
        <div className="flex justify-center pt-10 pb-8 sm:pt-12">
          <span
            aria-hidden
            className="grid size-14 place-items-center rounded-2xl bg-white/85 text-lg font-semibold tracking-tight text-zinc-900 shadow-sm ring-1 ring-black/5 backdrop-blur dark:bg-white/10 dark:text-white dark:ring-white/10"
          >
            {project.mark}
          </span>
        </div>
        <div className="px-6 sm:px-10">
          <Image
            src={project.image}
            alt={`${project.name} screenshot`}
            width={1600}
            height={900}
            sizes="(min-width: 1024px) 592px, calc(100vw - 88px)"
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            className="project-shot h-[180px] w-full rounded-t-xl object-cover object-top shadow-lg ring-1 ring-black/10 sm:h-[214px]"
          />
        </div>
      </div>
      <h3 className="project-name mt-4 text-[17px] leading-6 font-medium text-fg">
        {project.name}
      </h3>
      <p className="mt-0.5 text-base leading-6 text-pretty text-muted">{project.summary}</p>
    </a>
  )
}
