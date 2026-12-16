import Image from 'next/image'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowDown01Icon, ArrowUpRight01Icon } from '@hugeicons/core-free-icons'
import { workHistory } from '@/content/work'
import type { WorkItem as WorkItemData } from '@/content/work'
import { Section, staggerStyle } from '@/components/section'
import { TextLink } from '@/components/text-link'

export function WorkHistory() {
  if (workHistory.length === 0) return null

  return (
    <Section title="Work Experience" order={2}>
      <ul className="divide-y divide-line">
        {workHistory.map((item) => (
          <WorkItem key={item.slug} item={item} />
        ))}
      </ul>
    </Section>
  )
}

function WorkItem({ item }: { item: WorkItemData }) {
  return (
    <li>
      <details name="work" className="accordion">
        <summary className="flex w-full items-center gap-3 rounded-lg py-3 text-left">
          <span className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-800">
            {item.logo ? (
              <Image src={item.logo} alt="" width={22} height={22} />
            ) : (
              <span className="text-sm font-medium text-muted">
                {item.company.charAt(0).toUpperCase()}
              </span>
            )}
          </span>
          <h3 className="min-w-0 flex-1 font-normal">
            <span className="block font-medium text-fg">{item.role}</span>
            <span className="block text-sm text-muted">{item.company}</span>
          </h3>
          <span className="whitespace-nowrap text-sm tabular-nums text-muted">
            {item.start}–{item.end}
          </span>
          <HugeiconsIcon
            icon={ArrowDown01Icon}
            size={16}
            aria-hidden
            className="accordion-chevron shrink-0 text-muted"
          />
        </summary>
        <div className="space-y-4 pt-1 pb-5 pl-[52px]">
          <Image
            src={item.image}
            alt={`${item.company} screenshot`}
            width={1600}
            height={1000}
            sizes="(min-width: 640px) 540px, calc(100vw - 84px)"
            loading="lazy"
            className="accordion-reveal block aspect-video w-full rounded-xl object-cover ring-1 ring-zinc-200/60 dark:ring-zinc-800"
            style={staggerStyle(0)}
          />
          <div className="accordion-reveal space-y-2" style={staggerStyle(1)}>
            {item.highlights.map((highlight) => (
              <p key={highlight} className="text-sm text-pretty text-muted">
                {highlight}
              </p>
            ))}
          </div>
          <TextLink
            href={item.url}
            className="accordion-reveal inline-flex items-center gap-1 text-sm"
            style={staggerStyle(2)}
          >
            Visit site
            <HugeiconsIcon icon={ArrowUpRight01Icon} size={16} aria-hidden />
          </TextLink>
        </div>
      </details>
    </li>
  )
}
