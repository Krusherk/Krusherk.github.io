'use client'

import { useEffect, useRef, useState } from 'react'

const DESKTOP_QUERY = '(min-width: 768px)'
const LOAD_ROOT_MARGIN = '300px 0px'
const DESKTOP_MEDIA = {
  video: '/footer/portfolio-desktop.mp4',
  poster: '/footer/portfolio-poster.webp',
} as const
const MOBILE_MEDIA = {
  video: '/footer/portfolio-mobile.mp4',
  poster: '/footer/portfolio-poster-mobile.webp',
} as const

type NetworkInformationLike = {
  saveData?: boolean
  effectiveType?: string
}

function pickMedia() {
  return window.matchMedia(DESKTOP_QUERY).matches ? DESKTOP_MEDIA : MOBILE_MEDIA
}

function connectionInfo(): NetworkInformationLike | undefined {
  return (navigator as Navigator & { connection?: NetworkInformationLike }).connection
}

function shouldShowPosterOnly() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true
  const connection = connectionInfo()
  if (connection?.saveData) return true
  const effectiveType = connection?.effectiveType
  return effectiveType === 'slow-2g' || effectiveType === '2g'
}

function prepareInlineVideo(video: HTMLVideoElement) {
  video.muted = true
  video.defaultMuted = true
  video.playsInline = true
  video.setAttribute('muted', '')
  video.setAttribute('playsinline', '')
  video.setAttribute('webkit-playsinline', '')
}

/**
 * Full-width looping footer scene. Media stays off the initial page load:
 * the matching poster/video variant is fetched only when the visitor
 * scrolls within ~300px of the footer. Overscroll at the page bottom
 * slides the scene up to reveal the copyright line.
 */
export function FooterScene() {
  const stageRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [revealed, setRevealed] = useState(false)
  const [posterSrc, setPosterSrc] = useState<string | null>(null)
  const [videoSrc, setVideoSrc] = useState<string | null>(null)
  const [posterOnly, setPosterOnly] = useState(false)

  // Overscroll at page bottom slides the scene up to reveal the copyright
  // line beneath it, same as the previous footer.
  useEffect(() => {
    let acc = 0
    let atBottom = false
    let lastWheel = 0
    let lastAcc = 0
    let touchY = 0
    const keys = ['ArrowDown', 'PageDown', 'End', ' ']
    const isBottom = () =>
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 2
    const push = (delta: number, time: number) => {
      if (!isBottom() || delta <= 0) {
        acc = 0
        setRevealed(false)
        return
      }
      if (time - lastAcc > 1000) acc = 0
      lastAcc = time
      acc += delta
      if (acc >= 240) setRevealed(true)
    }
    const onWheel = (ev: WheelEvent) => {
      if (ev.timeStamp - lastWheel > 150) atBottom = isBottom()
      lastWheel = ev.timeStamp
      if (atBottom)
        push(ev.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 * ev.deltaY : ev.deltaY, ev.timeStamp)
    }
    const onTouchStart = (ev: TouchEvent) => {
      atBottom = isBottom()
      touchY = ev.touches[0].clientY
    }
    const onTouchMove = (ev: TouchEvent) => {
      const y = ev.touches[0].clientY
      if (atBottom) push(touchY - y, ev.timeStamp)
      touchY = y
    }
    const onKey = (ev: KeyboardEvent) => {
      if (!ev.repeat && keys.includes(ev.key)) push(120, ev.timeStamp)
    }
    const onScroll = () => {
      if (!isBottom()) {
        acc = 0
        setRevealed(false)
      }
    }
    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    window.addEventListener('keydown', onKey)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    let loaded = false
    const tryLoad = () => {
      if (loaded) return
      const rect = el.getBoundingClientRect()
      const viewportHeight = window.innerHeight
      const near =
        rect.top <= viewportHeight + 300 && rect.bottom >= -300
      if (!near) return
      const visible = rect.top < viewportHeight && rect.bottom > 0
      // Keep media off the initial request waterfall unless the footer is
      // already on screen; otherwise wait until the visitor scrolls.
      if (window.scrollY <= 0 && !visible) return
      loaded = true
      observer.disconnect()
      window.removeEventListener('scroll', tryLoad)
      const media = pickMedia()
      const still = shouldShowPosterOnly()
      setPosterOnly(still)
      setPosterSrc(media.poster)
      if (!still) setVideoSrc(media.video)
    }
    const observer = new IntersectionObserver(() => tryLoad(), {
      rootMargin: LOAD_ROOT_MARGIN,
    })
    observer.observe(el)
    window.addEventListener('scroll', tryLoad, { passive: true })
    tryLoad()
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', tryLoad)
    }
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video || !videoSrc) return

    prepareInlineVideo(video)
    video.src = videoSrc
    video.load()

    const stage = stageRef.current
    let visible = false

    const syncPlayback = () => {
      if (!videoSrc) return
      if (visible && document.visibilityState === 'visible') {
        void video.play().catch(() => {
          // Autoplay can still be blocked; the poster remains visible.
        })
      } else {
        video.pause()
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        syncPlayback()
      },
      { threshold: 0.01 },
    )
    if (stage) observer.observe(stage)

    const onVisibility = () => syncPlayback()
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      video.pause()
      video.removeAttribute('src')
      video.load()
    }
  }, [videoSrc])

  return (
    <footer className="footer-scene w-full">
      <div className="relative w-full">
        <p className="absolute inset-x-0 bottom-0 flex h-8 items-center justify-center text-xs text-[var(--muted)]">
          <span>© 2026 crack. All rights reserved.</span>
        </p>
        <div
          className={`relative bg-[var(--page)] transition-transform duration-700 ease-out motion-reduce:transition-none ${revealed ? '-translate-y-8' : ''}`}
        >
          <div ref={stageRef} className="footer-scene-stage relative w-full overflow-hidden bg-[var(--page)]">
            {posterSrc && (
              // Decorative still; omitted from the document until the footer is near.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={posterSrc}
                alt=""
                aria-hidden="true"
                className="footer-scene-media absolute inset-0 h-full w-full"
              />
            )}
            {videoSrc && !posterOnly && (
              <video
                ref={videoRef}
                className="footer-scene-media absolute inset-0 h-full w-full"
                muted
                loop
                playsInline
                autoPlay
                preload="none"
                poster={posterSrc ?? undefined}
                aria-hidden="true"
                disablePictureInPicture
                disableRemotePlayback
              />
            )}
            <div aria-hidden className="footer-scene-fade footer-scene-fade-top" />
            <div aria-hidden className="footer-scene-fade footer-scene-fade-bottom" />
          </div>
          <div
            aria-hidden
            className={`pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[var(--page)] to-transparent transition-opacity duration-700 motion-reduce:transition-none ${revealed ? 'opacity-100' : 'opacity-0'}`}
          />
        </div>
      </div>
    </footer>
  )
}
