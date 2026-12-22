import React, { useLayoutEffect, useRef } from 'react'
import { journey } from './content'

// Draw the curve through measured row centers so wrapping lines never detach a marker.
export default function Journey() {
  const track = useRef(null)
  useLayoutEffect(() => {
    const root = track.current
    const route = root.querySelector('.path-base')
    const ink = root.querySelector('.path-ink')
    const tip = root.querySelector('.path-tip')
    const markers = Array.from(root.querySelectorAll('.stop'))
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let frame,
      points = [],
      length = 0
    function measure() {
      const area = root.getBoundingClientRect()
      points = markers.map((marker) => {
        const point = marker.getBoundingClientRect()
        return {
          x: point.left + point.width / 2 - area.left,
          y: point.top + point.height / 2 - area.top,
        }
      })
      let path = 'M ' + points[0].x + ' ' + points[0].y
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1],
          b = points[i],
          mid = (a.y + b.y) / 2
        path += ' C ' + [a.x, mid, b.x, mid, b.x, b.y].join(' ')
      }
      route.setAttribute('d', path)
      ink.setAttribute('d', path)
      length = route.getTotalLength()
      update()
    }
    function update() {
      frame = null
      const y = innerHeight * 0.63 - root.getBoundingClientRect().top
      let start = 0,
        end = length
      if (!reduced.matches) {
        for (let i = 0; i < 11; i++) {
          const mid = (start + end) / 2
          if (route.getPointAtLength(mid).y < y) start = mid
          else end = mid
        }
      }
      const pos = route.getPointAtLength(end)
      tip.setAttribute('cx', pos.x)
      tip.setAttribute('cy', pos.y)
      ink.style.strokeDasharray = end + ' ' + (length + 1)
      markers.forEach((m, i) =>
        m.classList.toggle(
          'passed',
          reduced.matches || i === 0 || points[i].y < y + 3,
        ),
      )
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const resize = new ResizeObserver(measure)
    resize.observe(root)
    for (const item of root.querySelectorAll('li')) resize.observe(item)
    const visible = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        update()
        window.addEventListener('scroll', queue, { passive: true })
      } else window.removeEventListener('scroll', queue)
    })
    measure()
    visible.observe(root)
    reduced.addEventListener('change', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      visible.disconnect()
      resize.disconnect()
      reduced.removeEventListener('change', update)
    }
  }, [])
  return (
    <section id="experience" className="block wrap">
      <h2>
        Experience <em>&amp;</em> education<span>.</span>
      </h2>
      <div className="journey" ref={track}>
        <svg aria-hidden="true" className="road">
          <path className="path-base" />
          <path className="path-ink" />
          <circle className="path-tip" r="6" />
        </svg>
        <ol>
          {journey.map(([date, title, place, copy]) => (
            <li key={title}>
              <div className="stop" aria-hidden="true" />
              <div className="milestone">
                <span>{date}</span>
                <h3>{title}</h3>
                <strong>{place}</strong>
                <p>{copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
