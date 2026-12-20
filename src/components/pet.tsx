'use client'

import { useEffect, useRef } from 'react'

/**
 * Zenitsu pet: a little pixel swordsman who wanders the viewport on his
 * own — walks around, pauses to idle (bob + blink), occasionally jumps,
 * and now and then lightning-dashes to a new spot with a yellow trail.
 * He never follows the cursor and never blocks clicks
 * (pointer-events: none). Hidden in plain-text mode; static under
 * prefers-reduced-motion.
 *
 * Sprite is an original pixel map drawn in code (28x30): choppy blond
 * hair with orange tips, yellow-to-orange haori with white triangles,
 * dark uniform, katana at the hip.
 */

const PALETTE: Record<string, string> = {
  K: '#2a1c10', H: '#f7c948', h: '#e8930c', L: '#ffe08a',
  S: '#ffd9b3', s: '#f0b98a', E: '#3a2410', W: '#ffffff',
  B: '#ff9d8a', M: '#a0503c', Y: '#f5b921', O: '#e67e22',
  T: '#fff3d6', D: '#2e3440', d: '#1f242e', G: '#f0f0f0',
  R: '#7a4a21', g: '#b4bec8', N: '#5a3c1e',
}

const BODY = [
  '......K......KK......K......',
  '.....KHK....KHHK....KHK.....',
  '....KHHHK..KHHHHK..KHHHK....',
  '....KHLHHKKHHHHHHKKHHhHK....',
  '...KHLHHHHHHHHHHHHHHHhHK....',
  '...KHHHHHHHHHHHHHHHHHHhK....',
  '...KHhHHHHHHHHHHHHHHHhhK....',
  '....KhOOOSSSSSSSOOOhhK......',
  '.....KOSSSSSSSSSSSSOK.......',
  '.....KSSKKSSSSSSKKSSK.......',
  '.....KSSEWSSSSSSWESSK.......',
  '.....KSSEESSSSSEESSK........',
  '.....KBBSSSSSSSSSSBBK.......',
  '......KSSSSMMSSSSK..........',
  '.......KKSSSSSSKK...........',
  '....KKKYYDDDDDDYYKKK........',
  '...KYYYKYDDDDDDYKYYYK.......',
  '..KYYOTYKDDDDDDKYTOYYK......',
  '..KYOTYYKDDDDDDKYYTOYK......',
  '..KOYTYYKDDDDDDKYYTYOKKRRK..',
  '..KOYTOYKDDDDDDKOYTYOKgKK...',
  '..KOOYOOKGGGGGGKOOYOOKKRK...',
  '...KSSSKDDDDDDDDKSSSK.KRK...',
  '...KKKKKDDDDDDDDKKKKK..KK...',
]

const LEGS: Record<string, string[]> = {
  idle: [
    '.......KDDDK..KDDDK.........',
    '.......KDDDK..KDDDK.........',
    '.......KdddK..KdddK.........',
    '......KNNNK....KNNNK........',
    '......KNNNK....KNNNK........',
    '.......KKK......KKK.........',
  ],
  walk1: [
    '......KDDDK...KDDDK.........',
    '.....KDDDK.....KDDDK........',
    '.....KdddK......KdddK.......',
    '....KNNNK........KNNNK......',
    '....KNNNK.........KNNNK.....',
    '.....KKK...........KKK......',
  ],
  walk2: [
    '.......KDDDKKDDDK...........',
    '.......KDDDDDDDDK...........',
    '........KddddddK............',
    '.......KNNNKNNNK............',
    '.......KNNNKNNNK............',
    '........KKK.KKK.............',
  ],
  jump: [
    '......KDDDK..KDDDK..........',
    '.....KDDDK....KDDDK.........',
    '.....KNNNK....KNNNK.........',
    '......KKK......KKK..........',
    '............................',
    '............................',
  ],
  walk3: [
    '.........KDDDK...KDDDK......',
    '........KDDDK.....KDDDK.....',
    '.......KdddK......KdddK.....',
    '......KNNNK........KNNNK....',
    '.....KNNNK.........KNNNK....',
    '......KKK...........KKK.....',
  ],
}

const SPRITE_W = 28
const SPRITE_H = 30

type FrameName = 'idle' | 'walk1' | 'walk2' | 'walk3' | 'jump'

function makeFrame(legs: string[], blink: boolean): HTMLCanvasElement {
  const scale = 4
  const c = document.createElement('canvas')
  c.width = SPRITE_W * scale
  c.height = SPRITE_H * scale
  const ctx = c.getContext('2d')!
  const rows = [...BODY, ...legs]
  for (let y = 0; y < rows.length; y++) {
    for (let x = 0; x < SPRITE_W; x++) {
      let ch = rows[y][x]
      if (blink && (ch === 'E' || ch === 'W') && y >= 10 && y <= 11) ch = 'S'
      const color = PALETTE[ch]
      if (!color) continue
      ctx.fillStyle = color
      ctx.fillRect(x * scale, y * scale, scale, scale)
    }
  }
  if (blink) {
    // closed-eye lines
    ctx.fillStyle = PALETTE.E
    ctx.fillRect(7 * scale, 11 * scale, 2 * scale, scale)
    ctx.fillRect(17 * scale, 11 * scale, 2 * scale, scale)
  }
  return c
}

type Mode = 'idle' | 'walk' | 'dash' | 'jump'

export function Pet() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const frames: Record<FrameName, HTMLCanvasElement> = {
      idle: makeFrame(LEGS.idle, false),
      walk1: makeFrame(LEGS.walk1, false),
      walk2: makeFrame(LEGS.walk2, false),
      walk3: makeFrame(LEGS.walk3, false),
      jump: makeFrame(LEGS.jump, false),
    }
    const blinkFrame = makeFrame(LEGS.idle, true)

    let vw = window.innerWidth
    let vh = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      vw = window.innerWidth
      vh = window.innerHeight
      canvas.width = Math.round(vw * dpr)
      canvas.height = Math.round(vh * dpr)
      canvas.style.width = `${vw}px`
      canvas.style.height = `${vh}px`
    }
    resize()
    window.addEventListener('resize', resize)

    const petW = () => (vw < 640 ? 52 : 66)
    const petH = () => (petW() * SPRITE_H) / SPRITE_W

    // position = feet centre
    let x = vw * 0.72
    let y = vh - 26
    let tx = x
    let ty = y
    let facing = -1
    let mode: Mode = 'idle'
    let modeUntil = performance.now() + 1400
    let jumpStart = 0
    let jumpFrom = { x, y }
    let walkPhase = 0
    const trail: { x: number; y: number; facing: number; t: number }[] = []
    const bolts: { pts: [number, number][]; t: number }[] = []

    const pickTarget = () => {
      const m = 46
      const r = Math.random()
      if (r < 0.5) {
        // stroll along the bottom
        tx = m + Math.random() * Math.max(1, vw - m * 2)
        ty = vh - 18 - Math.random() * 70
      } else if (r < 0.75) {
        // wander an edge
        tx = Math.random() < 0.5 ? m + Math.random() * 60 : vw - m - Math.random() * 60
        ty = vh * 0.25 + Math.random() * vh * 0.65
      } else {
        // anywhere open
        tx = m + Math.random() * Math.max(1, vw - m * 2)
        ty = vh * 0.2 + Math.random() * vh * 0.72
      }
      ty = Math.min(Math.max(ty, petH() + 30), vh - 14)
    }

    const nextMode = (now: number) => {
      const r = Math.random()
      pickTarget()
      if (Math.abs(tx - x) > 4) facing = tx > x ? 1 : -1
      if (r < 0.16) {
        mode = 'dash'
        // lightning bolt along the dash path
        const pts: [number, number][] = []
        const steps = 9
        for (let i = 0; i <= steps; i++) {
          const t = i / steps
          const jitter = i === 0 || i === steps ? 0 : (Math.random() - 0.5) * 34
          pts.push([
            x + (tx - x) * t + jitter,
            y - petH() / 2 + (ty - y) * t + (Math.random() - 0.5) * 22,
          ])
        }
        bolts.push({ pts, t: now })
      } else if (r < 0.3) {
        mode = 'jump'
        jumpStart = now
        jumpFrom = { x, y }
        // short hop toward the target
        tx = x + Math.max(-170, Math.min(170, tx - x))
        ty = Math.min(Math.max(y + (Math.random() - 0.5) * 90, petH() + 30), vh - 14)
        if (Math.abs(tx - x) > 4) facing = tx > x ? 1 : -1
      } else {
        mode = 'walk'
      }
    }

    const draw = (now: number, frame: HTMLCanvasElement, bob: number, tilt: number) => {
      ctx.clearRect(0, 0, vw, vh)

      // lightning bolts
      for (let i = bolts.length - 1; i >= 0; i--) {
        const age = now - bolts[i].t
        if (age > 320) { bolts.splice(i, 1); continue }
        const a = 1 - age / 320
        ctx.save()
        ctx.globalAlpha = a * 0.9
        ctx.strokeStyle = '#ffd83d'
        ctx.lineWidth = 2.4
        ctx.shadowColor = '#ffbe0b'
        ctx.shadowBlur = 9
        ctx.beginPath()
        bolts[i].pts.forEach(([px, py], j) => (j === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)))
        ctx.stroke()
        ctx.restore()
      }

      // dash afterimages
      for (let i = trail.length - 1; i >= 0; i--) {
        const age = now - trail[i].t
        if (age > 260) { trail.splice(i, 1); continue }
        ctx.save()
        ctx.globalAlpha = (1 - age / 260) * 0.35
        ctx.translate(trail[i].x, trail[i].y)
        ctx.scale(trail[i].facing, 1)
        ctx.drawImage(frames.walk1, -petW() / 2, -petH(), petW(), petH())
        ctx.restore()
      }

      // soft shadow
      ctx.save()
      ctx.fillStyle = 'rgba(0,0,0,0.28)'
      ctx.beginPath()
      ctx.ellipse(x, y + 3, petW() * 0.32, 5, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()

      ctx.save()
      ctx.translate(x, y + bob)
      ctx.rotate(tilt)
      ctx.scale(facing, 1)
      ctx.drawImage(frame, -petW() / 2, -petH(), petW(), petH())
      ctx.restore()

      canvas.dataset.x = String(Math.round(x))
      canvas.dataset.y = String(Math.round(y))
      canvas.dataset.mode = mode
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      x = vw - 70
      y = vh - 24
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.imageSmoothingEnabled = false
      draw(performance.now(), frames.idle, 0, 0)
      const onResizeStatic = () => {
        x = vw - 70
        y = vh - 24
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        ctx.imageSmoothingEnabled = false
        draw(performance.now(), frames.idle, 0, 0)
      }
      window.addEventListener('resize', onResizeStatic)
      return () => {
        window.removeEventListener('resize', resize)
        window.removeEventListener('resize', onResizeStatic)
      }
    }

    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.imageSmoothingEnabled = false

      let frame: HTMLCanvasElement = frames.idle
      let bob = 0
      let tilt = 0

      if (mode === 'idle') {
        bob = Math.sin(now / 380) * 1.6
        if (now % 3400 < 140) frame = blinkFrame
        if (now >= modeUntil) nextMode(now)
      } else if (mode === 'walk' || mode === 'dash') {
        const dx = tx - x
        const dy = ty - y
        const dist = Math.hypot(dx, dy)
        const speed = mode === 'dash' ? 980 : 72
        if (dist < 6) {
          x = tx; y = ty
          mode = 'idle'
          modeUntil = now + 1600 + Math.random() * 2800
        } else {
          const step = Math.min(dist, speed * dt)
          x += (dx / dist) * step
          y += (dy / dist) * step
          if (Math.abs(dx) > 4) facing = dx > 0 ? 1 : -1
          if (mode === 'dash') {
            trail.push({ x, y, facing, t: now })
            tilt = facing * 0.16
            frame = frames.walk1
          } else {
            walkPhase += dt * 7
            const cycle = [frames.walk1, frames.walk2, frames.walk3, frames.walk2]
            frame = cycle[Math.floor(walkPhase) % 4]
            bob = -Math.abs(Math.sin(walkPhase * Math.PI)) * 2.2
            tilt = Math.sin(walkPhase * Math.PI) * 0.03
          }
        }
      } else if (mode === 'jump') {
        const t = (now - jumpStart) / 620
        if (t >= 1) {
          x = tx; y = ty
          mode = 'idle'
          modeUntil = now + 1400 + Math.random() * 2400
        } else {
          x = jumpFrom.x + (tx - jumpFrom.x) * t
          y = jumpFrom.y + (ty - jumpFrom.y) * t
          bob = -Math.sin(t * Math.PI) * 46
          frame = frames.jump
          tilt = facing * Math.sin(t * Math.PI) * 0.1
        }
      }

      draw(now, frame, bob, tilt)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-pet=""
      className="pet-canvas pointer-events-none fixed inset-0 z-40"
    />
  )
}
