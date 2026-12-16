'use client'

import { useEffect, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { CheckmarkCircle02Icon, Copy01Icon } from '@hugeicons/core-free-icons'
import { site } from '@/content/site'

const ROW =
  'group relative flex w-full items-center justify-between gap-3 py-1.5 text-left text-[17px] leading-6 text-fg transition-colors duration-150 hover:text-accent'

function Popover({ children }: { children: string }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute bottom-full left-0 z-20 mb-2 w-max max-w-64 rounded-xl bg-fg px-3 py-2 text-[13px] leading-5 text-page opacity-0 shadow-lg transition-[opacity,transform] duration-200 group-hover:-translate-y-0.5 group-hover:opacity-100 group-focus-visible:opacity-100"
    >
      {children}
    </span>
  )
}

/**
 * Elsewhere links pinned to the bottom of the sticky left column on
 * desktop; a plain list under the intro on mobile. Email copies on click.
 */
export function Elsewhere() {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current)
  }, [])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email)
    } catch {
      // Clipboard can be unavailable (permissions/insecure context);
      // fall back to opening the mail client so the click still works.
      window.location.href = `mailto:${site.email}`
      return
    }
    setCopied(true)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }

  return (
    <nav
      aria-label="Elsewhere"
      className="elsewhere fade-up mt-10 lg:mt-auto"
      style={{ '--stagger': 2 } as React.CSSProperties}
    >
      <ul>
        <li>
          <button type="button" onClick={copyEmail} className={ROW} aria-live="polite">
            <span className="truncate">{copied ? 'Copied ✓' : site.email}</span>
            <HugeiconsIcon
              icon={copied ? CheckmarkCircle02Icon : Copy01Icon}
              size={15}
              aria-hidden
              className="shrink-0 text-muted transition-colors duration-150 group-hover:text-accent"
            />
            <Popover>{copied ? 'Email copied to clipboard' : 'Click to copy my email'}</Popover>
          </button>
        </li>
        {site.links.map((link) => (
          <li key={link.label}>
            <a href={link.href} target="_blank" rel="noopener noreferrer" className={ROW}>
              <span>{link.label}</span>
              <span aria-hidden className="text-muted transition-colors duration-150 group-hover:text-accent">
                ↗
              </span>
              <Popover>{link.detail}</Popover>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
