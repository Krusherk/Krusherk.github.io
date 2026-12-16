'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  GithubIcon,
  Robot01Icon,
  VolumeHighIcon,
  VolumeMute02Icon,
} from '@hugeicons/core-free-icons'
import {
  LAYOUT_STORAGE_KEY,
  PLAIN_STORAGE_KEY,
  SOUND_STORAGE_KEY,
  THEME_COLOR_BLUEPRINT,
  THEME_COLOR_DARK,
  THEME_COLOR_LIGHT,
  THEME_STORAGE_KEY,
  type ThemeName,
} from '@/lib/theme-script'

const THEME_ORDER: ThemeName[] = ['light', 'blueprint', 'dark']
const THEME_LABEL: Record<ThemeName, string> = {
  light: 'Light theme',
  blueprint: 'Blueprint theme',
  dark: 'Dark theme',
}
const THEME_COLOR: Record<ThemeName, string> = {
  light: THEME_COLOR_LIGHT,
  blueprint: THEME_COLOR_BLUEPRINT,
  dark: THEME_COLOR_DARK,
}

function applyTheme(theme: ThemeName) {
  const root = document.documentElement
  root.dataset.theme = theme
  root.classList.toggle('dark', theme === 'dark')
  root.classList.toggle('blueprint', theme === 'blueprint')
  root.style.colorScheme = theme === 'light' ? 'light' : 'dark'
  localStorage.setItem(THEME_STORAGE_KEY, theme)
  document
    .querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
    .forEach((meta) => {
      meta.content = THEME_COLOR[theme]
    })
}

// Bare grey icons, no circles or pills — generous gaps, top-right.
const BTN =
  'control-btn group relative grid place-items-center p-1 text-muted transition-colors duration-150 hover:text-fg'

function Tooltip({ children }: { children: string }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute top-full right-0 mt-2.5 hidden rounded-md bg-fg px-2 py-1 text-xs whitespace-nowrap text-page opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 sm:block"
    >
      {children}
    </span>
  )
}

/**
 * Fixed top-right icon row: GitHub, plain-text robot, sound, theme dot.
 * Keys: T theme, R plain text, L layout (two-column ↔ classic), S sound.
 */
export function Controls() {
  const [theme, setTheme] = useState<ThemeName>('light')
  const [plain, setPlain] = useState(false)
  const [classic, setClassic] = useState(false)
  const [sound, setSound] = useState(false)
  const audioRef = useRef<AudioContext | null>(null)
  const soundRef = useRef(false)
  const lastBlipRef = useRef(0)

  const blip = useCallback((frequency: number, duration = 0.07, gainValue = 0.035) => {
    if (!soundRef.current) return
    const now = performance.now()
    if (now - lastBlipRef.current < 70) return
    lastBlipRef.current = now
    try {
      audioRef.current ??= new AudioContext()
      const ctx = audioRef.current
      if (ctx.state === 'suspended') void ctx.resume()
      const oscillator = ctx.createOscillator()
      const gain = ctx.createGain()
      oscillator.type = 'sine'
      oscillator.frequency.value = frequency
      gain.gain.setValueAtTime(gainValue, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration)
      oscillator.connect(gain).connect(ctx.destination)
      oscillator.start()
      oscillator.stop(ctx.currentTime + duration)
    } catch {
      // Audio is decoration; never break the page for it.
    }
  }, [])

  useEffect(() => {
    const root = document.documentElement
    // Sync once from the pre-paint script's state (external system: the DOM
    // attributes set before React loaded, so server markup stays stable).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme((root.dataset.theme as ThemeName) || 'light')
    setPlain(root.dataset.plain === '1')
    setClassic(root.dataset.layout === 'classic')
    const soundOn = localStorage.getItem(SOUND_STORAGE_KEY) === '1'
    setSound(soundOn)
    soundRef.current = soundOn
    if (soundOn) root.dataset.sound = '1'
  }, [])

  // Soft hover/click blips on interactive elements while sound is on.
  useEffect(() => {
    function isInteractive(target: EventTarget | null) {
      return target instanceof Element && target.closest('a, button')
    }
    function onOver(event: PointerEvent) {
      if (isInteractive(event.target)) blip(1320, 0.05, 0.018)
    }
    function onClick(event: MouseEvent) {
      if (isInteractive(event.target)) blip(880, 0.08, 0.04)
    }
    window.addEventListener('pointerover', onOver)
    window.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('pointerover', onOver)
      window.removeEventListener('click', onClick)
    }
  }, [blip])

  const cycleTheme = useCallback(() => {
    setTheme((current) => {
      const next = THEME_ORDER[(THEME_ORDER.indexOf(current) + 1) % THEME_ORDER.length]
      applyTheme(next)
      return next
    })
  }, [])

  const togglePlain = useCallback(() => {
    setPlain((current) => {
      const next = !current
      const root = document.documentElement
      if (next) root.dataset.plain = '1'
      else delete root.dataset.plain
      localStorage.setItem(PLAIN_STORAGE_KEY, next ? '1' : '0')
      return next
    })
  }, [])

  const toggleLayout = useCallback(() => {
    setClassic((current) => {
      const next = !current
      const root = document.documentElement
      if (next) root.dataset.layout = 'classic'
      else delete root.dataset.layout
      localStorage.setItem(LAYOUT_STORAGE_KEY, next ? 'classic' : 'columns')
      return next
    })
  }, [])

  const toggleSound = useCallback(() => {
    setSound((current) => {
      const next = !current
      soundRef.current = next
      const root = document.documentElement
      if (next) root.dataset.sound = '1'
      else delete root.dataset.sound
      localStorage.setItem(SOUND_STORAGE_KEY, next ? '1' : '0')
      if (next) {
        // Created inside the click gesture so the browser allows playback.
        try {
          audioRef.current ??= new AudioContext()
          void audioRef.current.resume()
        } catch {
          // Ignore — the toggle state still persists.
        }
        requestAnimationFrame(() => blip(1046, 0.1, 0.045))
      }
      return next
    })
  }, [blip])

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target as HTMLElement | null
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) return
      const key = event.key.toLowerCase()
      if (key === 't') cycleTheme()
      else if (key === 'r') togglePlain()
      else if (key === 'l') toggleLayout()
      else if (key === 's') toggleSound()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [cycleTheme, togglePlain, toggleLayout, toggleSound])

  return (
    <div className="fixed top-5 right-5 z-50 flex items-center gap-5 sm:top-7 sm:right-8 sm:gap-6">
      <a
        href="https://github.com/Krusherk"
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub — Krusherk"
        className={BTN}
      >
        <HugeiconsIcon icon={GithubIcon} size={23} strokeWidth={1.6} aria-hidden />
        <Tooltip>GitHub</Tooltip>
      </a>
      <button
        type="button"
        onClick={togglePlain}
        aria-pressed={plain}
        aria-label="Toggle plain text"
        className={`${BTN} ${plain ? 'text-fg' : ''}`}
      >
        <HugeiconsIcon icon={Robot01Icon} size={24} strokeWidth={1.6} aria-hidden />
        <Tooltip>Plain text · R</Tooltip>
      </button>
      <button
        type="button"
        onClick={toggleSound}
        aria-pressed={sound}
        aria-label={sound ? 'Turn sound off' : 'Turn sound on'}
        className={`${BTN} ${sound ? 'text-fg' : ''}`}
      >
        <HugeiconsIcon
          icon={sound ? VolumeHighIcon : VolumeMute02Icon}
          size={23}
          strokeWidth={1.6}
          aria-hidden
        />
        <Tooltip>{sound ? 'Sound on · S' : 'Sound off · S'}</Tooltip>
      </button>
      <button
        type="button"
        onClick={cycleTheme}
        aria-label={`Theme: ${THEME_LABEL[theme]}. Activate for next theme.`}
        className={BTN}
      >
        <span aria-hidden className="block size-[19px] rounded-full bg-fg transition-colors duration-250" />
        <Tooltip>{`${THEME_LABEL[theme]} · T · Layout L`}</Tooltip>
      </button>
      <span className="sr-only" aria-live="polite">
        {classic ? 'Classic layout' : 'Two-column layout'}
      </span>
    </div>
  )
}
