'use client'

import { useEffect, useRef } from 'react'

/**
 * Interactive pet trio: Zenitsu, Meliodas and Elizabeth wander the
 * viewport on their own and react to Jake:
 *  - tap/click one -> immediate reaction + speech bubble, every time
 *    (Zenitsu panics with a lightning bolt, Meliodas spins and grins,
 *    Elizabeth hearts + heal sparkles)
 *  - drag one anywhere; on release they resume wandering
 *  - they interact with each other: Meliodas + Elizabeth meeting pops
 *    hearts, Zenitsu meeting anyone gets startled and hops away
 *  - Elizabeth drifts toward Meliodas; cursor proximity turns the
 *    nearest one's head (desktop)
 * Only the ~48px pet hit areas take pointer events; the rest of the
 * page is untouched. Hidden in plain-text mode; static (but still
 * tappable for bubbles) under prefers-reduced-motion.
 *
 * Sprites: Zenitsu is the public "zenitsu" Codex pet by 2001luo via
 * CodexPetHub (https://codexpethub.com/pets/zenitsu), no licence
 * declared there, credited here. No usable public animated sheet
 * exists for Meliodas/Elizabeth (CodexPetHub has neither; Disgaea
 * RPG rips exist on Spriters Resource but downloads are blocked;
 * LINE Grand Cross stickers are watercolour with text), so theirs
 * are AI-generated fan-art pose sheets made with Zenitsu's sprite
 * as the style reference, processed by scripts/build-pet-sheets.py.
 * All three sheets share the HD pipeline:
 * 144x156 cells, Lanczos + unsharp, DOM/CSS background-position steps
 * so phone GPUs do only a mild final scale of a crisp image.
 */

const CELL_W = 144
const CELL_H = 156
const ROWS = {
  idle: { row: 0, frames: 6 },
  runRight: { row: 1, frames: 8 },
  runLeft: { row: 2, frames: 8 },
  jump: { row: 3, frames: 5 },
  react: { row: 4, frames: 6 },
} as const

type CharId = 'zenitsu' | 'meliodas' | 'elizabeth'
type Mode = 'idle' | 'walk' | 'dash' | 'jump' | 'react' | 'meet' | 'drag'
type Frame = { row: number; col: number }

const CHARS: {
  id: CharId
  name: string
  sheet: string
  speed: number
  runFps: number
  start: [number, number]
  tapLines: string[]
  meetLine: string
  bubbleLift: number
}[] = [
  {
    id: 'zenitsu',
    name: 'Zenitsu',
    sheet: '/pet/zenitsu-hd2.webp',
    speed: 68,
    runFps: 11,
    start: [0.78, 0.96],
    tapLines: ['AHH!', 'W-what was that?!', "I'm gonna die!", 'Nezuko-chaaan!'],
    meetLine: 'AHH! Who—?!',
    bubbleLift: 0,
  },
  {
    id: 'meliodas',
    name: 'Meliodas',
    sheet: '/pet/meliodas-hd3.webp',
    speed: 60,
    runFps: 10,
    start: [0.16, 0.96],
    tapLines: ['Yo.', 'Sate sate sate…', 'Full Counter!', 'Want a drink?'],
    meetLine: 'Yo, Elizabeth.',
    bubbleLift: 0,
  },
  {
    id: 'elizabeth',
    name: 'Elizabeth',
    sheet: '/pet/elizabeth-hd3.webp',
    speed: 52,
    runFps: 8.5,
    start: [0.45, 0.96],
    tapLines: ['Meliodas-sama!', 'Ah!', 'Please be careful…', 'I’ll heal you!'],
    meetLine: 'Meliodas-sama!',
    bubbleLift: 30,
  },
]

type PetState = {
  cfg: (typeof CHARS)[number]
  el: HTMLDivElement
  bg: HTMLDivElement
  bubble: HTMLDivElement
  x: number; y: number; tx: number; ty: number
  facing: number
  mode: Mode
  modeUntil: number
  jumpStart: number
  jumpFrom: { x: number; y: number }
  reactStart: number
  animPhase: number
  lineIdx: number
  bubbleUntil: number
  lastFrameKey: string
  dragOff: { x: number; y: number }
}

export function Pet() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const spriteRefs = useRef<(HTMLDivElement | null)[]>([])
  const bgRefs = useRef<(HTMLDivElement | null)[]>([])
  const bubbleRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let vw = window.innerWidth
    let vh = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 3)
    const petW = () => (vw < 640 ? 42 : 45)
    const petH = () => (vw < 640 ? 45 : 49)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const zenSheet = new Image()
    zenSheet.src = CHARS[0].sheet
    let zenReady = false
    zenSheet.onload = () => { zenReady = true }

    const pets: PetState[] = CHARS.map((cfg, i) => ({
      cfg,
      el: spriteRefs.current[i]!,
      bg: bgRefs.current[i]!,
      bubble: bubbleRefs.current[i]!,
      x: vw * cfg.start[0],
      y: vh - 26,
      tx: vw * cfg.start[0],
      ty: vh - 26,
      facing: i === 0 ? -1 : 1,
      mode: 'idle',
      modeUntil: performance.now() + 900 + i * 700,
      jumpStart: 0,
      jumpFrom: { x: 0, y: 0 },
      reactStart: 0,
      animPhase: Math.random() * 6,
      lineIdx: 0,
      bubbleUntil: 0,
      lastFrameKey: '',
      dragOff: { x: 0, y: 0 },
    }))

    const resize = () => {
      vw = window.innerWidth
      vh = window.innerHeight
      canvas.width = Math.round(vw * dpr)
      canvas.height = Math.round(vh * dpr)
      canvas.style.width = `${vw}px`
      canvas.style.height = `${vh}px`
      for (const p of pets) {
        p.el.style.width = `${petW() + 16}px`
        p.el.style.height = `${petH() + 14}px`
        p.bg.style.width = `${petW()}px`
        p.bg.style.height = `${petH()}px`
        p.bg.style.backgroundSize = `${petW() * 8}px ${petH() * 5}px`
        p.lastFrameKey = ''
        p.x = Math.min(Math.max(p.x, 24), vw - 24)
        p.y = Math.min(Math.max(p.y, petH() + 16), vh - 12)
      }
    }
    resize()
    window.addEventListener('resize', resize)

    // ---------- effects ----------
    const bolts: { pts: [number, number][]; t: number }[] = []
    const trail: { x: number; y: number; frame: Frame; t: number; facing: number }[] = []
    const particles: {
      x: number; y: number; vx: number; vy: number; t: number
      kind: 'heart' | 'sparkle'; size: number
    }[] = []

    const spawnHearts = (x: number, y: number, n = 7) => {
      for (let i = 0; i < n; i++) {
        particles.push({
          x: x + (Math.random() - 0.5) * 44,
          y: y - petH() + Math.random() * 16,
          vx: (Math.random() - 0.5) * 22,
          vy: -34 - Math.random() * 30,
          t: performance.now() + i * 70,
          kind: 'heart',
          size: 4.5 + Math.random() * 3.5,
        })
      }
    }
    const spawnSparkles = (x: number, y: number, n = 9) => {
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2
        particles.push({
          x, y: y - petH() / 2,
          vx: Math.cos(a) * 30,
          vy: Math.sin(a) * 30 - 14,
          t: performance.now(),
          kind: 'sparkle',
          size: 3 + Math.random() * 2.5,
        })
      }
    }
    const spawnBolt = (x: number, y: number, tx: number, ty: number) => {
      const pts: [number, number][] = []
      const steps = 9
      for (let i = 0; i <= steps; i++) {
        const t = i / steps
        const jitter = i === 0 || i === steps ? 0 : (Math.random() - 0.5) * 34
        pts.push([x + (tx - x) * t + jitter, y - petH() / 2 + (ty - y) * t + (Math.random() - 0.5) * 22])
      }
      bolts.push({ pts, t: performance.now() })
    }

    const say = (p: PetState, text: string, now: number, ms = 1700) => {
      p.bubble.textContent = text
      p.bubbleUntil = now + ms
      p.bubble.style.opacity = '1'
      wrap.dataset.lastBubble = `${p.cfg.id}:${text}`
    }

    // ---------- behaviour ----------
    const clampTarget = (p: PetState) => {
      p.tx = Math.min(Math.max(p.tx, 26), vw - 26)
      p.ty = Math.min(Math.max(p.ty, petH() + 34), vh - 14)
    }
    const pickTarget = (p: PetState) => {
      const mel = pets[1]
      if (p.cfg.id === 'elizabeth' && Math.random() < 0.65) {
        // drift toward Meliodas, stopping beside him
        p.tx = mel.x + (Math.random() < 0.5 ? -52 : 52) + (Math.random() - 0.5) * 30
        p.ty = mel.y + (Math.random() - 0.5) * 26
      } else if (p.cfg.id === 'meliodas' && Math.random() < 0.3) {
        const eli = pets[2]
        p.tx = eli.x + (Math.random() < 0.5 ? -54 : 54)
        p.ty = eli.y + (Math.random() - 0.5) * 24
      } else {
        const m = 30
        const r = Math.random()
        if (r < 0.5) {
          p.tx = m + Math.random() * Math.max(1, vw - m * 2)
          p.ty = vh - 18 - Math.random() * 70
        } else if (r < 0.75) {
          p.tx = Math.random() < 0.5 ? m + Math.random() * 60 : vw - m - Math.random() * 60
          p.ty = vh * 0.25 + Math.random() * vh * 0.65
        } else {
          p.tx = m + Math.random() * Math.max(1, vw - m * 2)
          p.ty = vh * 0.2 + Math.random() * vh * 0.72
        }
      }
      clampTarget(p)
    }

    const startJump = (p: PetState, now: number, dx: number, dy: number) => {
      p.mode = 'jump'
      p.jumpStart = now
      p.jumpFrom = { x: p.x, y: p.y }
      p.tx = p.x + dx
      p.ty = p.y + dy
      clampTarget(p)
      if (Math.abs(p.tx - p.x) > 4) p.facing = p.tx > p.x ? 1 : -1
    }

    const nextMode = (p: PetState, now: number) => {
      pickTarget(p)
      if (Math.abs(p.tx - p.x) > 4) p.facing = p.tx > p.x ? 1 : -1
      const r = Math.random()
      if (p.cfg.id === 'zenitsu' && r < 0.16) {
        p.mode = 'dash'
        spawnBolt(p.x, p.y, p.tx, p.ty)
      } else if (r < (p.cfg.id === 'zenitsu' ? 0.3 : 0.14)) {
        startJump(p, now,
          Math.max(-170, Math.min(170, p.tx - p.x)),
          Math.max(-60, Math.min(60, p.ty - p.y)))
      } else {
        p.mode = 'walk'
      }
    }

    const react = (p: PetState, now: number) => {
      const line = p.cfg.tapLines[p.lineIdx % p.cfg.tapLines.length]
      p.lineIdx++
      say(p, line, now)
      wrap.dataset.lastTap = p.cfg.id
      if (reduced) return
      p.mode = 'react'
      p.reactStart = now
      p.modeUntil = now + 950
      if (p.cfg.id === 'zenitsu') {
        spawnBolt(p.x, p.y - petH(), p.x + (Math.random() - 0.5) * 90, p.y)
        spawnSparkles(p.x, p.y, 5)
      } else if (p.cfg.id === 'elizabeth') {
        spawnHearts(p.x, p.y, 6)
        spawnSparkles(p.x, p.y, 8)
      } else {
        spawnSparkles(p.x, p.y, 6)
      }
    }

    // meetings: pair cooldowns so it reads as an event, not a loop
    const pairCooldown = new Map<string, number>()
    const checkMeetings = (now: number) => {
      for (let i = 0; i < pets.length; i++) {
        for (let j = i + 1; j < pets.length; j++) {
          const a = pets[i]
          const b = pets[j]
          if (a.mode === 'drag' || b.mode === 'drag') continue
          if (a.mode === 'meet' || b.mode === 'meet') continue
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist > 74) continue
          const key = `${a.cfg.id}+${b.cfg.id}`
          if (now < (pairCooldown.get(key) ?? 0)) continue
          pairCooldown.set(key, now + 14000)
          wrap.dataset.lastMeet = key
          const ids = [a.cfg.id, b.cfg.id]
          if (ids.includes('meliodas') && ids.includes('elizabeth')) {
            if (dist < 48) {
              const push = (48 - dist) / 2
              const dir = a.x <= b.x ? 1 : -1
              a.x -= dir * push
              b.x += dir * push
            }
            for (const p of [a, b]) {
              p.mode = 'meet'
              p.modeUntil = now + 1900
              p.facing = p === a ? (b.x > a.x ? 1 : -1) : (a.x > b.x ? 1 : -1)
              say(p, p.cfg.meetLine, now, 1900)
            }
            spawnHearts((a.x + b.x) / 2, Math.min(a.y, b.y), 9)
          } else {
            // Zenitsu startles away from whoever he bumped into
            const zen = a.cfg.id === 'zenitsu' ? a : b
            const other = zen === a ? b : a
            say(zen, zen.cfg.meetLine, now, 1500)
            say(other, other.cfg.id === 'meliodas' ? 'Yo.' : 'Ah! Sorry!', now, 1500)
            spawnBolt(zen.x, zen.y - petH(), zen.x + (zen.x > other.x ? 70 : -70), zen.y)
            startJump(zen, now, zen.x > other.x ? 130 : -130, (Math.random() - 0.5) * 40)
            other.mode = 'meet'
            other.modeUntil = now + 1200
            other.facing = zen.x > other.x ? 1 : -1
          }
        }
      }
    }

    // ---------- pointer: tap + drag ----------
    let cursor = { x: -999, y: -999 }
    const onMouseMove = (e: MouseEvent) => { cursor = { x: e.clientX, y: e.clientY } }
    window.addEventListener('mousemove', onMouseMove)

    const cleanups: (() => void)[] = []
    for (const p of pets) {
      let downAt = 0
      let downPos = { x: 0, y: 0 }
      let dragging = false
      const onDown = (e: PointerEvent) => {
        downAt = performance.now()
        downPos = { x: e.clientX, y: e.clientY }
        dragging = false
        p.dragOff = { x: p.x - e.clientX, y: p.y - e.clientY }
        p.el.setPointerCapture(e.pointerId)
      }
      const onMove = (e: PointerEvent) => {
        if (!downAt) return
        if (!dragging && Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 7) {
          dragging = true
          p.mode = 'drag'
          p.el.style.cursor = 'grabbing'
        }
        if (dragging) {
          p.x = Math.min(Math.max(e.clientX + p.dragOff.x, 24), vw - 24)
          p.y = Math.min(Math.max(e.clientY + p.dragOff.y, petH() + 16), vh - 12)
        }
      }
      const onUp = (e: PointerEvent) => {
        const now = performance.now()
        if (dragging) {
          p.mode = 'idle'
          p.modeUntil = now + 700
          p.el.style.cursor = 'grab'
          say(p, p.cfg.id === 'zenitsu' ? 'Put me down!!' : p.cfg.id === 'meliodas' ? 'Heh.' : 'Ah…!', now, 1100)
          // dropped next to someone? let the meeting check fire at once
          for (const key of [...pairCooldown.keys()]) {
            if (key.includes(p.cfg.id)) pairCooldown.delete(key)
          }
        } else if (downAt && now - downAt < 600) {
          react(p, now)
        }
        downAt = 0
        dragging = false
        void e
      }
      p.el.addEventListener('pointerdown', onDown)
      p.el.addEventListener('pointermove', onMove)
      p.el.addEventListener('pointerup', onUp)
      p.el.addEventListener('pointercancel', onUp)
      cleanups.push(() => {
        p.el.removeEventListener('pointerdown', onDown)
        p.el.removeEventListener('pointermove', onMove)
        p.el.removeEventListener('pointerup', onUp)
        p.el.removeEventListener('pointercancel', onUp)
      })
    }

    // ---------- drawing ----------
    const drawPet = (p: PetState, frame: Frame, bob: number, spin = 0) => {
      const flip = p.mode !== 'walk' && p.mode !== 'dash' && p.facing < 0
      const left = Math.round(p.x - petW() / 2 - 8)
      const top = Math.round(p.y + bob - petH() - 7)
      p.el.style.transform =
        `translate3d(${left}px, ${top}px, 0)` +
        (flip ? ' scaleX(-1)' : '') +
        (spin ? ` rotate(${spin}deg)` : '')
      const key = `${frame.row}:${frame.col}:${petW()}`
      if (key !== p.lastFrameKey) {
        p.lastFrameKey = key
        p.bg.style.backgroundPosition = `${-frame.col * petW()}px ${-frame.row * petH()}px`
      }
      // bubble follows, clamped on-screen
      const bw = p.bubble.offsetWidth || 70
      const bx = Math.min(Math.max(p.x - bw / 2, 6), vw - bw - 6)
      p.bubble.style.transform = `translate3d(${Math.round(bx)}px, ${Math.round(p.y + bob - petH() - 30 - p.cfg.bubbleLift)}px, 0)`
      p.el.dataset.mode = p.mode
      p.el.dataset.x = String(Math.round(p.x))
      p.el.dataset.y = String(Math.round(p.y))
    }

    const drawHeart = (x: number, y: number, s: number, alpha: number) => {
      ctx.save()
      ctx.globalAlpha = alpha
      ctx.fillStyle = '#ff6b9d'
      ctx.beginPath()
      ctx.moveTo(x, y + s * 0.9)
      ctx.bezierCurveTo(x - s * 1.5, y - s * 0.2, x - s * 0.7, y - s * 1.3, x, y - s * 0.45)
      ctx.bezierCurveTo(x + s * 0.7, y - s * 1.3, x + s * 1.5, y - s * 0.2, x, y + s * 0.9)
      ctx.fill()
      ctx.restore()
    }

    const drawEffects = (now: number) => {
      ctx.clearRect(0, 0, vw, vh)
      for (const p of pets) {
        ctx.save()
        ctx.fillStyle = 'rgba(0,0,0,0.28)'
        ctx.beginPath()
        ctx.ellipse(p.x, p.y + 2, petW() * 0.22, 3, 0, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }
      for (let i = bolts.length - 1; i >= 0; i--) {
        const age = now - bolts[i].t
        if (age > 340) { bolts.splice(i, 1); continue }
        ctx.save()
        ctx.globalAlpha = (1 - age / 340) * 0.95
        ctx.strokeStyle = '#ffd83d'
        ctx.lineWidth = 2.4
        ctx.shadowColor = '#ffbe0b'
        ctx.shadowBlur = 9
        ctx.beginPath()
        bolts[i].pts.forEach(([px, py], j) => (j === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)))
        ctx.stroke()
        ctx.restore()
      }
      for (let i = trail.length - 1; i >= 0; i--) {
        const age = now - trail[i].t
        if (age > 260) { trail.splice(i, 1); continue }
        if (!zenReady) continue
        ctx.save()
        ctx.globalAlpha = (1 - age / 260) * 0.35
        ctx.translate(Math.round(trail[i].x), Math.round(trail[i].y))
        if (trail[i].facing < 0) ctx.scale(-1, 1)
        ctx.drawImage(zenSheet,
          trail[i].frame.col * CELL_W, trail[i].frame.row * CELL_H, CELL_W, CELL_H,
          -petW() / 2, -petH(), petW(), petH())
        ctx.restore()
      }
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i]
        const age = (now - pt.t) / 1000
        if (age < 0) continue
        if (age > 1.25) { particles.splice(i, 1); continue }
        const x = pt.x + pt.vx * age + Math.sin(age * 7 + pt.size) * 3
        const y = pt.y + pt.vy * age
        const alpha = Math.max(0, 1 - age / 1.25)
        if (pt.kind === 'heart') {
          drawHeart(x, y, pt.size, alpha)
        } else {
          ctx.save()
          ctx.globalAlpha = alpha
          ctx.fillStyle = '#ffe9a8'
          ctx.shadowColor = '#ffcf5c'
          ctx.shadowBlur = 6
          const s = pt.size
          ctx.beginPath()
          ctx.moveTo(x, y - s * 1.6)
          ctx.lineTo(x + s * 0.45, y - s * 0.45)
          ctx.lineTo(x + s * 1.6, y)
          ctx.lineTo(x + s * 0.45, y + s * 0.45)
          ctx.lineTo(x, y + s * 1.6)
          ctx.lineTo(x - s * 0.45, y + s * 0.45)
          ctx.lineTo(x - s * 1.6, y)
          ctx.lineTo(x - s * 0.45, y - s * 0.45)
          ctx.closePath()
          ctx.fill()
          ctx.restore()
        }
      }
    }

    if (reduced) {
      const place = () => {
        pets.forEach((p, i) => {
          p.x = vw - 56 - i * 58
          p.y = vh - 24
          p.facing = -1
        })
      }
      place()
      let raf = 0
      const tickStatic = (now: number) => {
        raf = requestAnimationFrame(tickStatic)
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        drawEffects(now)
        for (const p of pets) {
          if (now > p.bubbleUntil) p.bubble.style.opacity = '0'
          drawPet(p, { row: ROWS.idle.row, col: 0 }, 0)
        }
      }
      raf = requestAnimationFrame(tickStatic)
      const onResizeStatic = () => place()
      window.addEventListener('resize', onResizeStatic)
      return () => {
        cancelAnimationFrame(raf)
        window.removeEventListener('resize', resize)
        window.removeEventListener('resize', onResizeStatic)
        window.removeEventListener('mousemove', onMouseMove)
        cleanups.forEach((fn) => fn())
      }
    }

    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      checkMeetings(now)

      // cursor proximity: nearest idle pet turns to look
      let nearest: PetState | null = null
      let nearestDist = 150
      for (const p of pets) {
        const dist = Math.hypot(cursor.x - p.x, cursor.y - (p.y - petH() / 2))
        if (dist < nearestDist) { nearestDist = dist; nearest = p }
      }

      for (const p of pets) {
        let frame: Frame = { row: ROWS.idle.row, col: 0 }
        let bob = 0
        let spin = 0

        if (now > p.bubbleUntil && p.bubble.style.opacity !== '0') {
          p.bubble.style.opacity = '0'
        }

        if (p.mode === 'drag') {
          p.animPhase += dt * 6
          frame = { row: ROWS.jump.row, col: 2 }
          bob = Math.sin(now / 90) * 2
        } else if (p.mode === 'react' || p.mode === 'meet') {
          p.animPhase += dt * 9
          frame = p.mode === 'meet'
            ? { row: ROWS.react.row, col: [0, 1, 3, 4][Math.floor(p.animPhase) % 4] }
            : { row: ROWS.react.row, col: Math.floor(p.animPhase) % ROWS.react.frames }
          const t = (now - p.reactStart) / 950
          if (p.mode === 'react') {
            bob = -Math.abs(Math.sin(Math.min(t, 1) * Math.PI)) * 14
            if (p.cfg.id === 'meliodas') spin = Math.min(t, 1) * 360
          } else {
            bob = Math.sin(now / 260) * 1.6
          }
          if (now >= p.modeUntil) {
            p.mode = 'idle'
            p.modeUntil = now + 1200 + Math.random() * 2200
          }
        } else if (p.mode === 'idle') {
          p.animPhase += dt * 5
          frame = { row: ROWS.idle.row, col: Math.floor(p.animPhase) % ROWS.idle.frames }
          bob = Math.sin(now / 380 + p.animPhase) * 1.2
          if (p === nearest) p.facing = cursor.x > p.x ? 1 : -1
          if (now >= p.modeUntil) nextMode(p, now)
        } else if (p.mode === 'walk' || p.mode === 'dash') {
          const dx = p.tx - p.x
          const dy = p.ty - p.y
          const dist = Math.hypot(dx, dy)
          const speed = p.mode === 'dash' ? 900 : p.cfg.speed
          if (dist < 6) {
            p.x = p.tx; p.y = p.ty
            p.mode = 'idle'
            p.modeUntil = now + (p.cfg.id === 'meliodas' ? 2200 : 1500) + Math.random() * 2600
          } else {
            const step = Math.min(dist, speed * dt)
            p.x += (dx / dist) * step
            p.y += (dy / dist) * step
            if (Math.abs(dx) > 4) p.facing = dx > 0 ? 1 : -1
            if (p.mode === 'dash') {
              p.animPhase += dt * 14
              frame = { row: ROWS.react.row, col: Math.floor(p.animPhase) % ROWS.react.frames }
              trail.push({ x: p.x, y: p.y, frame, t: now, facing: p.facing })
            } else {
              p.animPhase += dt * p.cfg.runFps
              const row = p.facing > 0 ? ROWS.runRight : ROWS.runLeft
              frame = { row: row.row, col: Math.floor(p.animPhase) % row.frames }
            }
          }
        } else if (p.mode === 'jump') {
          const t = (now - p.jumpStart) / 620
          if (t >= 1) {
            p.x = p.tx; p.y = p.ty
            p.mode = 'idle'
            p.modeUntil = now + 1300 + Math.random() * 2200
          } else {
            p.x = p.jumpFrom.x + (p.tx - p.jumpFrom.x) * t
            p.y = p.jumpFrom.y + (p.ty - p.jumpFrom.y) * t
            bob = -Math.sin(t * Math.PI) * 26
            frame = {
              row: ROWS.jump.row,
              col: Math.min(ROWS.jump.frames - 1, Math.floor(t * ROWS.jump.frames)),
            }
          }
        }

        drawPet(p, frame, bob, spin)
      }
      drawEffects(now)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
      cleanups.forEach((fn) => fn())
    }
  }, [])

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      data-pet=""
      className="pet-canvas pointer-events-none fixed inset-0 z-40"
    >
      <canvas ref={canvasRef} className="absolute inset-0" />
      {CHARS.map((cfg, i) => (
        <div key={cfg.id}>
          <div
            ref={(el) => { spriteRefs.current[i] = el }}
            data-pet-id={cfg.id}
            title={`${cfg.name} — tap me`}
            className="pointer-events-auto absolute left-0 top-0 cursor-grab will-change-transform"
            style={{ touchAction: 'none', width: 61, height: 63 }}
          >
            <div
              ref={(el) => { bgRefs.current[i] = el }}
              className="absolute bg-no-repeat"
              style={{
                backgroundImage: `url(${cfg.sheet})`,
                left: 8,
                top: 7,
                width: 45,
                height: 49,
              }}
            />
          </div>
          <div
            ref={(el) => { bubbleRefs.current[i] = el }}
            data-bubble={cfg.id}
            className="absolute left-0 top-0 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-neutral-800 shadow-md transition-opacity duration-200 will-change-transform"
            style={{ opacity: 0 }}
          />
        </div>
      ))}
    </div>
  )
}
