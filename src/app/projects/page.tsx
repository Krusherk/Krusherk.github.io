import type { Metadata } from 'next'
import Link from 'next/link'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft01Icon } from '@hugeicons/core-free-icons'
import { buildMetadata } from '@/lib/metadata'
import { ProjectsBrowser } from '@/components/projects-browser'

export const metadata: Metadata = buildMetadata({
  title: 'Projects',
  description: 'Selected projects by crack — backend, React, Rust and Python.',
  path: '/projects/',
})

export default function ProjectsPage() {
  return (
    <main id="main" tabIndex={-1} className="mx-auto w-full max-w-[880px] px-5 pt-16 pb-24 outline-none sm:px-8 lg:pt-20">
      <Link
        href="/"
        className="fade-up inline-flex items-center gap-1.5 text-[15px] leading-6 text-muted transition-colors duration-150 hover:text-accent"
      >
        <HugeiconsIcon icon={ArrowLeft01Icon} size={15} aria-hidden />
        crack
      </Link>
      <div className="fade-up mt-8" style={{ '--stagger': 1 } as React.CSSProperties}>
        <ProjectsBrowser />
      </div>
    </main>
  )
}
