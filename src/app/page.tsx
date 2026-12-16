import { site } from '@/content/site'
import { JsonLd } from '@/components/json-ld'
import { SiteHeader } from '@/components/site-header'
import { Intro } from '@/components/home/intro'
import { Elsewhere } from '@/components/home/elsewhere'
import { ProjectGrid } from '@/components/home/project-grid'
import { Writing } from '@/components/home/writing'

// Work history returns when Jake sends that content; the component is
// parked in the repo (see README). Writing links out to his X articles.
export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: site.name,
          jobTitle: site.role,
          url: site.url,
          email: `mailto:${site.email}`,
          sameAs: site.links.map((link) => link.href),
        }}
      />
      <main id="main" tabIndex={-1} className="home-shell mx-auto w-full max-w-[1154px] px-5 pt-24 pb-16 outline-none sm:px-8 lg:px-10 lg:pt-0">
        <div className="home-left">
          <SiteHeader />
          <Intro />
          <Elsewhere />
        </div>
        <div className="home-right">
          <ProjectGrid />
          <Writing />
        </div>
      </main>
    </>
  )
}
