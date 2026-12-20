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
 * here (idle / running-right / running-left / jumping / running) at
 * the original full 192x208 cell resolution in
 * public/pet/zenitsu.webp, displayed small (~45px cell) so he
 * stays HD-crisp on retina screens.
 */

const CELL_W = 192
const CELL_H = 208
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
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const sheet = new Image()
    sheet.src = '/pet/zenitsu.webp'
    let sheetReady = false
    sheet.onload = () => { sheetReady = true }

    let vw = window.innerWidth
    let vh = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 3)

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

    // cell display size; the character is ~198/208 of the cell height,
    // so this puts him at ~46px tall on desktop, ~39px on mobile
    const petW = () => (vw < 640 ? 38 : 45)
    const petH = () => (petW() * CELL_H) / CELL_W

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

    const drawFrame = (frame: Frame, cx: number, feetY: number, flip: boolean) => {
      if (!sheetReady) return
      // snap to whole device pixels so the downscale stays crisp
      const sx = Math.round(cx * dpr) / dpr
      const sy = Math.round(feetY * dpr) / dpr
      ctx.save()
      ctx.translate(sx, sy)
      if (flip) ctx.scale(-1, 1)
      ctx.drawImage(
        sheet,
        frame.col * CELL_W, frame.row * CELL_H, CELL_W, CELL_H,
        -petW() / 2, -petH(), petW(), petH(),
      )
      ctx.restore()
    }

    const draw = (now: number, frame: Frame, bob: number) => {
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
        ctx.save()
        ctx.globalAlpha = (1 - age / 260) * 0.35
        drawFrame(trail[i].frame, trail[i].x, trail[i].y, facing < 0)
        ctx.restore()
      }

      ctx.save()
      ctx.fillStyle = 'rgba(0,0,0,0.28)'
      ctx.beginPath()
      ctx.ellipse(x, y + 2, petW() * 0.22, 3, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()

      // run rows already face their direction; idle/jump/dash face front
      // or right, so flip those when heading left
      const flip = mode !== 'walk' && facing < 0
      drawFrame(frame, x, y + bob, flip)

      canvas.dataset.x = String(Math.round(x))
      canvas.dataset.y = String(Math.round(y))
      canvas.dataset.mode = mode
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      const drawStatic = () => {
        x = vw - 70
        y = vh - 24
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        draw(performance.now(), { row: ROWS.idle.row, col: 0 }, 0)
      }
      sheet.onload = () => { sheetReady = true; drawStatic() }
      if (sheetReady) drawStatic()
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
      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'high'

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
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-pet=""
      className="pet-canvas pointer-events-none fixed inset-0 z-40"
    />
  )
}
