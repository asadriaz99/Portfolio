import React, { useLayoutEffect, useRef } from 'react'
import { X } from 'lucide-react'

// Keep the same video mounted as it moves between the hero and the corner.
export default function Companion({ children }) {
  const slot = useRef(null)
  const floating = useRef(null)
  useLayoutEffect(() => {
    const anchor = slot.current
    const card = floating.current
    const footer = document.querySelector('footer .bottom')
    const controls = document.querySelectorAll(
      '.client-work a, .poster-controls, .art-button, .contact-links button',
    )
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    function position() {
      frame = 0
      const rect = anchor.getBoundingClientRect()
      const width = document.documentElement.clientWidth
      const gap = width < 760 ? 12 : 18
      const size = Math.min(106, Math.max(70, width * 0.071))
      const right = width - gap - size
      let bottom =
        Math.min(innerHeight, footer.getBoundingClientRect().top) - gap - size
      // Keep the character off the controls on small screens.
      if (width <= 1100) {
        for (const control of controls) {
          const box = control.getBoundingClientRect()
          if (
            box.right > right &&
            box.bottom > bottom - gap &&
            box.top < bottom + size + gap
          ) {
            bottom = Math.max(gap, box.top - size - gap)
          }
        }
      }
      const distance = rect.top + scrollY + rect.height * 0.34
      const start = Math.max(30, distance - Math.min(440, innerHeight * 0.56))
      const t = Math.min(
        1,
        Math.max(0, (scrollY - start) / Math.max(1, distance - start)),
      )
      const p = motion.matches ? Number(t > 0.7) : t * t * (3 - 2 * t)
      if (p === 0) card.hidden = false
      card.classList.toggle('small', p === 1)
      card.style.setProperty('--shrink', p)
      card.style.width = rect.width * (1 - p) + size * p + 'px'
      card.style.left = rect.left * (1 - p) + right * p + 'px'
      card.style.top = rect.top * (1 - p) + bottom * p + 'px'
    }
    function update() {
      if (!frame) frame = requestAnimationFrame(position)
    }
    position()
    const resize = new ResizeObserver(update)
    resize.observe(anchor)
    resize.observe(document.body)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    motion.addEventListener('change', update)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      motion.removeEventListener('change', update)
    }
  }, [])
  return (
    <div className="character-slot" ref={slot}>
      <div ref={floating} className="companion">
        {children}
        <button
          className="dismiss"
          aria-label="Hide floating character"
          onClick={() => (floating.current.hidden = true)}
        >
          <X size={15} />
        </button>
      </div>
    </div>
  )
}
