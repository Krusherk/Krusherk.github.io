'use client'

import { useEffect, useRef } from 'react'

/**
 * Zenitsu pet: a little chibi swordsman who wanders the viewport on his
 * own — runs around, pauses to idle, occasionally jumps, and now and
 * then lightning-dashes to a new spot with a yellow trail. He never
 * follows the cursor and never blocks clicks (pointer-events: none).
 * Hidden in plain-text mode; static under prefers-reduced-motion.
 *
 * Sprite: public "zenitsu" Codex pet by 2001luo via CodexPetHub
 * (https://codexpethub.com/pets/zenitsu), trimmed to the rows used
 * here (idle / running-right / running-left / jumping / running).
 *
 * HD on mobile: the sheet (public/pet/zenitsu-hd2.webp) is
 * pre-downscaled to 144x156 cells with Lanczos + unsharp masking, and
 * the pet himself is a DOM div with CSS background-position steps, so
 * the phone GPU does only a mild final scale of an already-crisp
 * image. The previous version drew the full 192x208 sheet through a
 * fullscreen canvas every frame; mobile canvas downscaling (Safari
 * ignores imageSmoothingQuality) made him look soft, and the asset
 * URL never changed, so phones could keep serving the old blurry
 * sheet from cache. The canvas now only draws the bolt, shadow and
 * dash trail ghosts, where softness does not matter.
 */

const CELL_W = 144
const CELL_H = 156
const SHEET = '/pet/zenitsu-hd2.webp'
const ROWS = {
  idle: { row: 0, frames: 6 },
  runRight: { row: 1, frames: 8 },
  runLeft: { row: 2, frames: 8 },
  jump: { row: 3, frames: 5 },
  dash: { row: 4, frames: 6 },
} as const

type Mode = 'idle' | 'walk' | 'dash' | 'jump'
type Frame = { row: number; col: number }

export function Pet() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const spriteRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    const sprite = spriteRef.current
    if (!wrap || !canvas || !sprite) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // only needed for the dash trail ghosts on the effects canvas
    const sheet = new Image()
    sheet.src = SHEET
    let sheetReady = false
    sheet.onload = () => { sheetReady = true }

    let vw = window.innerWidth
    let vh = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 3)

    // integer CSS cell size: the character is ~198/208 of the cell
    // height, so he stands ~43px tall on mobile, ~47px on desktop
    const petW = () => (vw < 640 ? 42 : 45)
    const petH = () => (vw < 640 ? 45 : 49)

    const resize = () => {
      vw = window.innerWidth
      vh = window.innerHeight
      canvas.width = Math.round(vw * dpr)
      canvas.height = Math.round(vh * dpr)
      canvas.style.width = `${vw}px`
      canvas.style.height = `${vh}px`
      sprite.style.width = `${petW()}px`
      sprite.style.height = `${petH()}px`
      sprite.style.backgroundSize = `${petW() * 8}px ${petH() * 5}px`
    }
    resize()
    window.addEventListener('resize', resize)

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
    let animPhase = 0
    const trail: { x: number; y: number; frame: Frame; t: number }[] = []
    const bolts: { pts: [number, number][]; t: number }[] = []

    const pickTarget = () => {
      const m = 30
      const r = Math.random()
      if (r < 0.5) {
        tx = m + Math.random() * Math.max(1, vw - m * 2)
        ty = vh - 18 - Math.random() * 70
      } else if (r < 0.75) {
        tx = Math.random() < 0.5 ? m + Math.random() * 60 : vw - m - Math.random() * 60
        ty = vh * 0.25 + Math.random() * vh * 0.65
      } else {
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
        tx = x + Math.max(-170, Math.min(170, tx - x))
        ty = Math.min(Math.max(y + (Math.random() - 0.5) * 90, petH() + 30), vh - 14)
        if (Math.abs(tx - x) > 4) facing = tx > x ? 1 : -1
      } else {
        mode = 'walk'
      }
    }

    let lastFrameKey = ''
    const drawSprite = (frame: Frame, bob: number) => {
      // run rows already face their direction; idle/jump/dash face
      // front or right, so flip those when heading left
      const flip = mode !== 'walk' && facing < 0
      // snap to whole CSS pixels: fractional transforms resample the
      // background and soften him on phone screens
      const left = Math.round(x - petW() / 2)
      const top = Math.round(y + bob - petH())
      sprite.style.transform =
        `translate3d(${left}px, ${top}px, 0)` + (flip ? ' scaleX(-1)' : '')
      const key = `${frame.row}:${frame.col}:${petW()}`
      if (key !== lastFrameKey) {
        lastFrameKey = key
        sprite.style.backgroundPosition =
          `${-frame.col * petW()}px ${-frame.row * petH()}px`
      }
    }

    const drawEffects = (now: number) => {
      ctx.clearRect(0, 0, vw, vh)

      for (let i = bolts.length - 1; i >= 0; i--) {
        const age = now - bolts[i].t
        if (age > 320) { bolts.splice(i, 1); continue }
        ctx.save()
        ctx.globalAlpha = (1 - age / 320) * 0.9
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
        if (!sheetReady) continue
        ctx.save()
        ctx.globalAlpha = (1 - age / 260) * 0.35
        ctx.translate(Math.round(trail[i].x), Math.round(trail[i].y))
        if (facing < 0) ctx.scale(-1, 1)
        ctx.drawImage(
          sheet,
          trail[i].frame.col * CELL_W, trail[i].frame.row * CELL_H, CELL_W, CELL_H,
          -petW() / 2, -petH(), petW(), petH(),
        )
        ctx.restore()
      }

      ctx.save()
      ctx.fillStyle = 'rgba(0,0,0,0.28)'
      ctx.beginPath()
      ctx.ellipse(x, y + 2, petW() * 0.22, 3, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }

    const draw = (now: number, frame: Frame, bob: number) => {
      drawEffects(now)
      drawSprite(frame, bob)
      wrap.dataset.x = String(Math.round(x))
      wrap.dataset.y = String(Math.round(y))
      wrap.dataset.mode = mode
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      const drawStatic = () => {
        x = vw - 70
        y = vh - 24
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        draw(performance.now(), { row: ROWS.idle.row, col: 0 }, 0)
      }
      drawStatic()
      window.addEventListener('resize', drawStatic)
      return () => {
        window.removeEventListener('resize', resize)
        window.removeEventListener('resize', drawStatic)
      }
    }

    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      let frame: Frame = { row: ROWS.idle.row, col: 0 }
      let bob = 0

      if (mode === 'idle') {
        animPhase += dt * 5
        frame = { row: ROWS.idle.row, col: Math.floor(animPhase) % ROWS.idle.frames }
        bob = Math.sin(now / 380) * 1.2
        if (now >= modeUntil) nextMode(now)
      } else if (mode === 'walk' || mode === 'dash') {
        const dx = tx - x
        const dy = ty - y
        const dist = Math.hypot(dx, dy)
        const speed = mode === 'dash' ? 900 : 68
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
            animPhase += dt * 14
            frame = { row: ROWS.dash.row, col: Math.floor(animPhase) % ROWS.dash.frames }
            trail.push({ x, y, frame, t: now })
          } else {
            animPhase += dt * 11
            const row = facing > 0 ? ROWS.runRight : ROWS.runLeft
            frame = { row: row.row, col: Math.floor(animPhase) % row.frames }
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
          bob = -Math.sin(t * Math.PI) * 26
          frame = {
            row: ROWS.jump.row,
            col: Math.min(ROWS.jump.frames - 1, Math.floor(t * ROWS.jump.frames)),
          }
        }
      }

      draw(now, frame, bob)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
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
      <div
        ref={spriteRef}
        className="absolute left-0 top-0 bg-no-repeat will-change-transform"
        style={{ backgroundImage: `url(${SHEET})` }}
      />
    </div>
  )
}
