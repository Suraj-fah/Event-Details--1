import { useEffect, useRef, useState } from 'react'

type CountdownParts = {
  days: number
  hours: number
  minutes: number
  seconds: number
  started: boolean
}

const EVENT_START = new Date('2027-02-19T09:00:00+05:30').getTime()

function getCountdown(): CountdownParts {
  const remaining = Math.max(0, EVENT_START - Date.now())
  return {
    days: Math.floor(remaining / 86_400_000),
    hours: Math.floor((remaining % 86_400_000) / 3_600_000),
    minutes: Math.floor((remaining % 3_600_000) / 60_000),
    seconds: Math.floor((remaining % 60_000) / 1_000),
    started: Date.now() >= EVENT_START,
  }
}

type Ember = {
  x: number
  y: number
  speed: number
  size: number
  alpha: number
  silver: boolean
  phase: number
}

export function GlobalBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d', { alpha: true })
    if (!canvas || !context) return

    const ctx = context
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let width = 0
    let height = 0
    let dpr = 1
    let frame = 0
    let lastTime = 0
    let elapsed = 0
    let motionScale = reducedMotion.matches ? 0.2 : 1
    let pointerX = 0
    let pointerY = 0
    let smoothX = 0
    let smoothY = 0
    let visible = !document.hidden

    const embers: Ember[] = Array.from({ length: 58 }, (_, index) => ({
      x: Math.random(),
      y: Math.random(),
      speed: 8 + Math.random() * 18,
      size: 0.6 + Math.random() * 1.5,
      alpha: 0.18 + Math.random() * 0.55,
      silver: index % 5 === 0,
      phase: Math.random() * Math.PI * 2,
    }))

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = width + 'px'
      canvas.style.height = height + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const onPointerMove = (event: PointerEvent) => {
      pointerX = (event.clientX / Math.max(width, 1) - 0.5) * 2
      pointerY = (event.clientY / Math.max(height, 1) - 0.5) * 2
    }

    const drawWaves = (time: number) => {
      const waveColors = [
        'rgba(107, 8, 23, 0.15)',
        'rgba(181, 18, 42, 0.11)',
        'rgba(216, 210, 197, 0.045)',
      ]
      for (let layer = 0; layer < 3; layer += 1) {
        const baseY = height * (0.35 + layer * 0.16)
        ctx.beginPath()
        for (let x = -20; x <= width + 20; x += 12) {
          const primary = Math.sin(x * (0.0032 + layer * 0.00035) + time * (0.18 + layer * 0.035)) * (30 + layer * 12)
          const secondary = Math.sin(x * 0.008 + time * 0.13 + layer) * 10
          const tertiary = Math.sin(x * 0.0017 - time * 0.1 + layer * 2) * 22
          const y = baseY + primary + secondary + tertiary
          if (x === -20) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.lineTo(width + 20, height + 30)
        ctx.lineTo(-20, height + 30)
        ctx.closePath()
        const gradient = ctx.createLinearGradient(0, baseY - 80, 0, height)
        gradient.addColorStop(0, waveColors[layer])
        gradient.addColorStop(1, 'rgba(5, 5, 6, 0)')
        ctx.fillStyle = gradient
        ctx.fill()
        ctx.beginPath()
        for (let x = -20; x <= width + 20; x += 12) {
          const y = baseY + Math.sin(x * 0.0035 + time * 0.19 + layer) * (32 + layer * 10)
            + Math.sin(x * 0.008 + time * 0.12) * 9
          if (x === -20) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.strokeStyle = layer === 2 ? 'rgba(216,210,197,0.12)' : 'rgba(225,29,56,0.16)'
        ctx.lineWidth = layer === 2 ? 0.8 : 1.1
        ctx.stroke()
      }
    }

    const drawFog = (time: number) => {
      for (let index = 0; index < 4; index += 1) {
        const x = width * (0.16 + index * 0.25) + Math.sin(time * 0.045 + index * 2) * 65
        const y = height * (0.22 + (index % 2) * 0.46) + Math.cos(time * 0.035 + index) * 35
        const radius = Math.max(width, height) * (0.22 + (index % 2) * 0.06)
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius)
        gradient.addColorStop(0, index % 2 === 0 ? 'rgba(88, 12, 27, 0.13)' : 'rgba(53, 12, 19, 0.16)')
        gradient.addColorStop(0.55, 'rgba(49, 10, 18, 0.055)')
        gradient.addColorStop(1, 'rgba(5, 5, 6, 0)')
        ctx.fillStyle = gradient
        ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2)
      }
    }

    const drawRibbons = (time: number) => {
      for (let ribbon = 0; ribbon < 3; ribbon += 1) {
        const centerY = height * (0.26 + ribbon * 0.24)
        ctx.beginPath()
        for (let x = -30; x <= width + 30; x += 10) {
          const y = centerY
            + Math.sin(x * 0.004 + time * (0.22 + ribbon * 0.025) + ribbon) * (34 + ribbon * 12)
            + Math.sin(x * 0.0018 - time * 0.11) * 42
          if (x === -30) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        const gradient = ctx.createLinearGradient(0, centerY - 60, width, centerY + 60)
        gradient.addColorStop(0, 'rgba(107,8,23,0)')
        gradient.addColorStop(0.45, 'rgba(225,29,56,0.19)')
        gradient.addColorStop(0.72, 'rgba(216,210,197,0.13)')
        gradient.addColorStop(1, 'rgba(107,8,23,0)')
        ctx.strokeStyle = gradient
        ctx.lineWidth = ribbon === 1 ? 2.2 : 1.25
        ctx.shadowColor = 'rgba(181,18,42,0.28)'
        ctx.shadowBlur = 12
        ctx.stroke()
        ctx.shadowBlur = 0
      }
    }

    const drawEmbers = (delta: number, time: number) => {
      for (const ember of embers) {
        ember.y -= (ember.speed * delta * motionScale) / Math.max(height, 1)
        ember.x += Math.sin(time * 0.18 + ember.phase) * 0.000035 * motionScale
        if (ember.y < -0.02) {
          ember.y = 1.02
          ember.x = Math.random()
        }
        const x = ember.x * width
        const y = ember.y * height
        ctx.beginPath()
        ctx.arc(x, y, ember.size, 0, Math.PI * 2)
        ctx.fillStyle = ember.silver
          ? `rgba(216,210,197,${ember.alpha * 0.7})`
          : `rgba(225,29,56,${ember.alpha})`
        ctx.fill()
      }
    }

    const drawVignette = () => {
      const radius = Math.max(width, height) * 0.78
      const gradient = ctx.createRadialGradient(width * 0.5, height * 0.45, radius * 0.12, width * 0.5, height * 0.45, radius)
      gradient.addColorStop(0, 'rgba(5,5,6,0)')
      gradient.addColorStop(1, 'rgba(0,0,0,0.58)')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, width, height)
    }

    const render = (timestamp: number) => {
      if (!visible) return
      const delta = lastTime ? Math.min((timestamp - lastTime) / 1000, 0.05) : 0
      lastTime = timestamp
      elapsed += delta * motionScale
      smoothX += (pointerX * 12 - smoothX) * Math.min(1, delta * 2.2)
      smoothY += (pointerY * 9 - smoothY) * Math.min(1, delta * 2.2)

      ctx.clearRect(0, 0, width, height)
      ctx.save()
      ctx.translate(smoothX, smoothY)
      drawFog(elapsed)
      drawWaves(elapsed)
      drawRibbons(elapsed)
      drawEmbers(delta, elapsed)
      ctx.restore()
      drawVignette()
      frame = window.requestAnimationFrame(render)
    }

    const start = () => {
      if (!visible || frame) return
      lastTime = 0
      frame = window.requestAnimationFrame(render)
    }

    const stop = () => {
      if (frame) window.cancelAnimationFrame(frame)
      frame = 0
      lastTime = 0
    }

    const onVisibilityChange = () => {
      visible = !document.hidden
      if (visible) start()
      else stop()
    }

    const onMotionPreferenceChange = (event: MediaQueryListEvent) => {
      motionScale = event.matches ? 0.2 : 1
    }

    resize()
    start()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('visibilitychange', onVisibilityChange)
    reducedMotion.addEventListener('change', onMotionPreferenceChange)

    return () => {
      stop()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      reducedMotion.removeEventListener('change', onMotionPreferenceChange)
    }
  }, [])

  return <canvas ref={canvasRef} className="global-background" aria-hidden="true" />
}

export function EventCountdown() {
  const [countdown, setCountdown] = useState<CountdownParts>(getCountdown)

  useEffect(() => {
    const timer = window.setInterval(() => setCountdown(getCountdown()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <aside className="event-countdown" aria-label="Countdown to HACKUTSAV 27" aria-live="off">
      <div className="countdown-heading">
        <span className="countdown-pulse" />
        <span>{countdown.started ? 'EVENT STATUS' : 'HACKATHON BEGINS IN'}</span>
      </div>
      {countdown.started ? (
        <div className="countdown-live">EVENT STARTED</div>
      ) : (
        <div className="countdown-units">
          <div><strong>{String(countdown.days).padStart(3, '0')}</strong><span>DAYS</span></div>
          <i>:</i>
          <div><strong>{String(countdown.hours).padStart(2, '0')}</strong><span>HRS</span></div>
          <i>:</i>
          <div><strong>{String(countdown.minutes).padStart(2, '0')}</strong><span>MIN</span></div>
          <i>:</i>
          <div><strong>{String(countdown.seconds).padStart(2, '0')}</strong><span>SEC</span></div>
        </div>
      )}
      <div className="countdown-footer">19 FEB 2027 <span>·</span> 09:00 IST</div>
    </aside>
  )
}
