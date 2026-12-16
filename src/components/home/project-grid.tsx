import Link from 'next/link'
import { projects } from '@/content/projects'
import { ProjectCard } from '@/components/project-card'
import { Reveal } from '@/components/reveal'

/**
 * Right column: sticky translucent pill bar, then a single-column stack of
 * large project cards, then a centred "See more" pill to /projects.
 */
export function ProjectGrid() {
  return (
    <section aria-labelledby="projects-heading">
      <div className="pill-bar sticky top-4 z-30 -mx-2 px-2 py-2 backdrop-blur-md sm:top-6">
        <h2 id="projects-heading" className="inline-flex">
          <span className="rounded-full bg-fg px-3.5 py-1.5 text-sm leading-5 font-medium text-page">
            Projects
          </span>
        </h2>
      </div>

      <div className="mt-6 space-y-12">
        {projects.map((project, index) => (
          <Reveal key={project.slug}>
            <ProjectCard project={project} priority={index === 0} />
          </Reveal>
        ))}
      </div>

      <div className="mt-14 flex justify-center">
        <Link
          href="/projects/"
          className="rounded-full px-5 py-2.5 text-[15px] leading-6 font-medium text-fg ring-1 ring-line transition-colors duration-150 hover:text-accent hover:ring-accent/40"
        >
          See more <span aria-hidden>→</span>
        </Link>
      </div>
    </section>
  )
}
