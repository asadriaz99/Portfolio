import React, { useEffect, useRef } from 'react'

// Coordinates are in the 1000px square crop. The clip covers an arc from
// upper left (frame 37) to the laptop (frame 82), with a blink on each end.
const FPS = 24
const posterUrl = '/hero-poster.webp'
const clamp = (n, min, max) => Math.max(min, Math.min(max, n))
function pose(x, y) {
  const radius = Math.hypot(x, y)
  if (
    radius < 0.115 ||
    x > Math.max(0.16, Math.abs(y) * 0.68) ||
    (x > -0.09 && Math.abs(y) < 0.23)
  )
    return 0
  const angle = Math.atan2(y, Math.max(0.08, -x))
  return Math.round(clamp(56 + 19 * angle + 7 * y, 37, 82))
}

// Frames 15 and 56 are nearly identical side views on different passes.
// Cross there to avoid looking up first when the user points down.
function nextFrame(current, target, step) {
  if (current >= 95) current = 0
  if (current === target) return target
  if (target === 0) {
    if (current >= 69) return Math.min(95, current + step)
    if (current >= 36) {
      if (Math.abs(current - 56) <= step) return 15
      return current + Math.sign(56 - current) * step
    }
    return Math.max(0, current - step)
  }
  if (current > 84) return Math.min(95, current + step)
  if (current < 36 && target >= 48) {
    if (Math.abs(current - 15) <= step) return 56
    return current + Math.sign(15 - current) * step
  }
  return current + clamp(target - current, -step, step)
}

// Preserve the original irises and highlights. Only repaint the visible
// eye openings for the forward-facing video frame.
const eyes = [
  [
    452,
    359,
    17,
    'M421 360 Q423 345 447 343 Q465 341 469 361 Q467 374 444 378 Q421 380 421 360Z',
  ],
  [
    545,
    334,
    17,
    'M519 352 Q515 326 538 319 Q555 313 572 327 Q572 341 552 349 Q537 355 519 352Z',
  ],
]
function drawEyes(ctx, source, dx, dy) {
  ctx.clearRect(0, 0, 240, 160)
  if (Math.hypot(dx, dy) < 0.15) return
  ctx.save()
  ctx.translate(-370, -240)
  for (const [x, y, r, outline] of eyes) {
    ctx.save()
    ctx.clip(new Path2D(outline))
    const white = ctx.createRadialGradient(x, y + 7, 4, x, y, 34)
    white.addColorStop(0, '#fffdf9')
    white.addColorStop(1, '#c9b6a9')
    ctx.fillStyle = white
    ctx.fillRect(x - 40, y - 28, 80, 56)
    ctx.beginPath()
    ctx.arc(x + dx, y + dy, r, 0, Math.PI * 2)
    ctx.clip()
    ctx.drawImage(
      source,
      x - r,
      y - r,
      2 * r,
      2 * r,
      x - r + dx,
      y - r + dy,
      2 * r,
      2 * r,
    )
    ctx.restore()
  }
  ctx.restore()
}

export default function Portrait() {
  const video = useRef(null)
  const forward = useRef(null)
  const gaze = useRef(null)
  const played = useRef(false)

  useEffect(() => {
    const clip = video.current
    const poster = forward.current
    const ctx = gaze.current.getContext('2d')
    const root = document.documentElement
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0,
      visible = true,
      target = 0,
      lastStep = 0
    let x = 0,
      y = 0,
      dx = 0,
      dy = 0
    const frame = () => Math.min(95, Math.floor(clip.currentTime * FPS + 0.01))
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }
    function tick(now) {
      raf = 0
      if (!visible || motion.matches) return
      if (clip.error) return
      if (clip.readyState < 2 || clip.seeking) return // seeked/loadeddata will resume
      const current = frame()
      if (current !== target) {
        poster.hidden = true
        ctx.clearRect(0, 0, 240, 160)
        if (now - lastStep >= 15) {
          const step = Math.min(
            3,
            Math.max(1, Math.round((now - lastStep) / 17)),
          )
          const next = nextFrame(current, target, step)
          lastStep = now
          clip.currentTime = (next + 0.25) / FPS
        } else queue()
        return
      }
      if (current !== 0) return
      // A seek can complete before the compositor displays frame zero.
      // Use the same decoded still for both the face and the eye overlay.
      if (!poster.naturalWidth) return
      poster.hidden = false
      const moveX = clamp(x * 20, -14, 10)
      const moveY = clamp(y * 16, -7, 7)
      dx += (moveX - dx) * 0.28
      dy += (moveY - dy) * 0.28
      drawEyes(ctx, poster, dx, dy)
      if (Math.abs(dx - moveX) + Math.abs(dy - moveY) > 0.08) queue()
    }
    function point(event) {
      if (!visible || motion.matches || event.pointerType === 'touch') return
      const box = clip.getBoundingClientRect()
      const range = Math.max(box.width, Math.min(500, innerWidth * 0.45))
      x = (event.clientX - box.left - box.width * 0.49) / range
      y = (event.clientY - box.top - box.height * 0.345) / range
      target = pose(x, y)
      played.current = true
      clip.pause()
      queue()
    }
    function reset() {
      x = y = target = 0
      clip.pause()
      queue()
    }
    function resume() {
      if (clip.paused && played.current && visible) queue()
    }
    function sync() {
      cancelAnimationFrame(raf)
      raf = 0
      ctx.clearRect(0, 0, 240, 160)
      if (!visible || motion.matches) {
        clip.pause()
        if (clip.readyState && !clip.error) clip.currentTime = 0
        return
      }
      if (!played.current) {
        played.current = true
        clip.play().catch(() => {})
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (visible === entry.isIntersecting && played.current) return
      visible = entry.isIntersecting
      sync()
    })
    observer.observe(clip)
    motion.addEventListener('change', sync)
    root.addEventListener('pointermove', point)
    root.addEventListener('pointerleave', reset)
    window.addEventListener('blur', reset)
    clip.addEventListener('seeked', resume)
    clip.addEventListener('loadeddata', resume)
    poster.addEventListener('load', resume)
    clip.addEventListener('ended', reset)
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', sync)
      root.removeEventListener('pointermove', point)
      root.removeEventListener('pointerleave', reset)
      window.removeEventListener('blur', reset)
      clip.removeEventListener('seeked', resume)
      clip.removeEventListener('loadeddata', resume)
      poster.removeEventListener('load', resume)
      clip.removeEventListener('ended', reset)
      cancelAnimationFrame(raf)
      ctx.clearRect(0, 0, 240, 160)
    }
  }, [])

  return (
    <span className="portrait">
      <video
        ref={video}
        src="/hero.webm"
        poster={posterUrl}
        preload="auto"
        playsInline
        muted
        disablePictureInPicture
        aria-hidden="true"
      />
      <img
        hidden
        ref={forward}
        src={posterUrl}
        alt=""
        style={{ filter: 'brightness(1.035)' }}
      />
      <canvas
        aria-hidden="true"
        ref={gaze}
        width="240"
        height="160"
        style={{ left: '37%', top: '24%', width: '24%', height: '16%' }}
      />
    </span>
  )
}
