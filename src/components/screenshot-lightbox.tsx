'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { HugeiconsIcon } from '@hugeicons/react'
import { Cancel01Icon } from '@hugeicons/core-free-icons'

type ScreenshotLightboxProps = {
  src: string
  alt: string
  priority?: boolean
}

export function ScreenshotLightbox({ src, alt, priority }: ScreenshotLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`Open ${alt} screenshot`}
        className="block w-full cursor-zoom-in rounded-xl transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98] motion-reduce:transition-none"
        onClick={() => dialogRef.current?.showModal()}
      >
        <Image
          src={src}
          alt={alt}
          width={1600}
          height={1000}
          sizes="(min-width: 640px) 290px, calc(100vw - 40px)"
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          className="aspect-video w-full rounded-xl object-cover ring-1 ring-zinc-200/60 dark:ring-zinc-800"
        />
      </button>
      <dialog
        ref={dialogRef}
        className="lightbox m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-transparent"
        aria-label={`${alt} screenshot`}
        {...{ closedby: 'any' }}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
      >
        <div className="relative rounded-2xl bg-zinc-50 p-1 ring-1 ring-zinc-200/50 ring-inset dark:bg-zinc-950 dark:ring-zinc-800/50">
          <Image
            src={src}
            alt={alt}
            width={1600}
            height={1000}
            sizes="90vw"
            loading="lazy"
            className="max-h-[80vh] w-auto max-w-[90vw] rounded-xl object-contain"
          />
        </div>
        <form method="dialog">
          <button
            type="submit"
            autoFocus
            className="fixed top-6 right-6 inline-flex size-9 items-center justify-center rounded-xl [corner-shape:squircle] bg-white text-muted ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800"
            aria-label="Close"
          >
            <HugeiconsIcon icon={Cancel01Icon} size={16} aria-hidden />
          </button>
        </form>
      </dialog>
    </>
  )
}
