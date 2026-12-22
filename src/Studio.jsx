import React, { useEffect, useRef, useState } from 'react'
import { ArrowRight, Download, Shuffle } from 'lucide-react'

const letters = [
  ['ب', 'Bay'],
  ['پ', 'Pay'],
  ['ت', 'Tay'],
  ['ج', 'Jeem'],
  ['ش', 'Sheen'],
  ['م', 'Meem'],
]

// Illustrate the output alphabet. No camera, uploaded images or simulated predictions.
function LetterArt() {
  const ref = useRef(null)
  const [index, setIndex] = useState(0)
  const [glyph, name] = letters[index]
  useEffect(() => {
    const canvas = ref.current,
      c = canvas.getContext('2d')
    const mask = document.createElement('canvas')
    mask.width = 360
    mask.height = 240
    const ink = mask.getContext('2d')
    ink.font = 'bold 162px "Segoe UI",Arial,sans-serif'
    const m = ink.measureText(glyph)
    const scale = Math.min(
      201 / (m.actualBoundingBoxLeft + m.actualBoundingBoxRight),
      145 / (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent),
    )
    ink.translate(180, 119)
    ink.scale(scale, scale)
    ink.fillText(
      glyph,
      (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2,
      (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2,
    )
    const alpha = ink.getImageData(0, 0, 360, 240).data
    const points = []
    let seed = 459
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    for (let y = 0; y < 240; y += 2)
      for (let x = 0; x < 360; x += 2) {
        if (alpha[4 * (y * 360 + x) + 3] < 110) continue
        const spread = Math.pow(random(), 10) * 68
        points.push([
          x + (random() - 0.5) * spread,
          y + (random() - 0.5) * spread,
          random() * 6.28,
          0.4 + random() * 0.72,
          spread,
        ])
      }
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0,
      start,
      visible = false,
      mouse = null
    const colors = ['#fff9fc', '#e0dbff', '#b5abfc', '#99b7ff', '#feafce']
    function render(now) {
      if (!start) start = now
      const time = now - start
      const spread = motion.matches ? 0 : Math.max(0, 1 - time / 780) ** 3
      c.setTransform(4, 0, 0, 4, 0, 0)
      c.clearRect(0, 0, 360, 240)
      points.forEach(([x, y, a, r, f], i) => {
        let px = x + Math.cos(a) * spread * 138,
          py = y + Math.sin(a) * spread * 90
        if (mouse) {
          const dx = px - mouse.x,
            dy = py - mouse.y,
            d = Math.hypot(dx, dy)
          if (d < 33) {
            const push = (33 - d) ** 2 / (45 * (d + 1))
            px += dx * push
            py += dy * push
          }
        }
        c.fillStyle = colors[i % colors.length]
        c.globalAlpha =
          (1 - f / 77) * (0.85 + 0.15 * Math.sin(a + time * 0.002))
        c.beginPath()
        c.arc(px, py, r, 0, 6.29)
        c.fill()
      })
      if (!motion.matches && visible && (time < 900 || mouse))
        frame = requestAnimationFrame(render)
      else frame = 0
    }
    function paint() {
      if (!frame && visible) frame = requestAnimationFrame(render)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) paint()
      else {
        cancelAnimationFrame(frame)
        frame = 0
      }
    })
    observer.observe(canvas)
    function move(e) {
      if (motion.matches || e.pointerType === 'touch') return
      const rect = canvas.getBoundingClientRect()
      mouse = {
        x: ((e.clientX - rect.left) * 360) / rect.width,
        y: ((e.clientY - rect.top) * 240) / rect.height,
      }
      paint()
    }
    function leave() {
      mouse = null
      paint()
    }
    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerleave', leave)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerleave', leave)
    }
  }, [glyph])
  return (
    <div className="letter-art artwork">
      <canvas ref={ref} width="1440" height="960" aria-hidden="true" />
      <span className="art-label">
        URDU <i /> 0{index + 1} / 06
      </span>
      <span className="letter-name" aria-live="polite">
        {name} <span lang="ur">{glyph}</span>
      </span>
      <button
        className="art-button"
        onClick={() => setIndex((index + 1) % letters.length)}
      >
        Next letter <ArrowRight size={16} />
      </button>
    </div>
  )
}

const palettes = [
  ['#ff6129', '#26191b', '#ffeacb'],
  ['#ccc5ff', '#17132e', '#edf9b3'],
  ['#124b3f', '#e4ff77', '#faf4da'],
  ['#201a39', '#ff96b9', '#ffa95b'],
]

function Poster() {
  const surface = useRef(null)
  const [title, setTitle] = useState('Karachi')
  const [theme, setTheme] = useState(0)
  const [pattern, setPattern] = useState(0)
  const word = title.trim() || 'Karachi'
  useEffect(() => {
    const canvas = surface.current
    const [paper, ink, accent] = palettes[theme]
    function draw() {
      const c = canvas.getContext('2d')
      c.setTransform(2, 0, 0, 2, 0, 0)
      c.fillStyle = paper
      c.fillRect(0, 0, 720, 480)
      c.fillStyle = ink
      c.font = '900 135px "DM Sans Variable",Arial,sans-serif'
      c.letterSpacing = '-8px'
      const text = word.toUpperCase()
      const m = c.measureText(text)
      c.save()
      c.translate(33, 128)
      c.scale(Math.min(1.95, 645 / m.width), 1)
      c.fillText(text, 0, 0)
      c.restore()
      c.letterSpacing = '0px'
      c.save()
      c.beginPath()
      c.rect(35, 151, 650, 270)
      c.clip()
      c.fillStyle = accent
      c.beginPath()
      c.arc([540, 260, 480][pattern], 256, 98, 0, 7)
      c.fill()
      for (let i = 0; i < 50; i++) {
        const t = i / 49
        c.beginPath()
        for (let x = 34; x < 690; x += 2) {
          const u = x / 650,
            phase = 2 * Math.PI * (u + 0.21 * t + 0.16 * pattern)
          const wave = Math.cos(phase) * 54 + Math.sin(phase * 1.9 + 3 * t) * 22
          const y =
            222 +
            t * 200 +
            (1 - t * 0.78) * wave +
            25 * Math.sin(6 * u + pattern)
          if (x === 34) c.moveTo(x, y)
          else c.lineTo(x, y)
        }
        c.strokeStyle = ink
        c.lineWidth = 1.9 + t * 1.95
        c.stroke()
      }
      c.restore()
      c.font = '600 14px "DM Sans Variable",Arial,sans-serif'
      c.fillStyle = ink
      c.fillText('ASAD RIAZ     /     POSTER SERIES', 35, 454)
      c.textAlign = 'right'
      c.fillText('NO. 0' + (theme + 1) + ' — 0' + (pattern + 1), 685, 454)
      c.textAlign = 'left'
    }
    draw()
    let live = true
    document.fonts.ready.then(() => {
      if (live) draw()
    })
    return () => {
      live = false
    }
  }, [word, theme, pattern])
  function save() {
    surface.current.toBlob((blob) => {
      if (!blob) return
      const link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download = 'Asad-Riaz-Poster.png'
      link.click()
      setTimeout(() => URL.revokeObjectURL(link.href), 30000)
    })
  }
  return (
    <>
      <div className="poster artwork">
        <canvas
          ref={surface}
          width="1440"
          height="960"
          aria-label={'Custom ' + word + ' poster'}
          role="img"
        />
      </div>
      <div className="poster-controls">
        <input
          aria-label="Poster title"
          maxLength={16}
          value={title}
          placeholder="Karachi"
          onChange={(e) => setTitle(e.target.value)}
          onFocus={(e) => e.target.select()}
        />
        <div className="colors">
          {palettes.map(([color], i) => (
            <button
              key={color}
              style={{ backgroundColor: color }}
              aria-label={
                ['Orange', 'Lavender', 'Green', 'Midnight'][i] + ' palette'
              }
              aria-pressed={i === theme}
              onClick={() => setTheme(i)}
            />
          ))}
        </div>
        <button
          className="remix"
          aria-label="Change pattern"
          title="Change pattern"
          onClick={() => setPattern((pattern + 1) % 3)}
        >
          <Shuffle size={18} />
        </button>
        <button className="save" onClick={save} aria-label="Save poster as PNG">
          <Download size={16} /> PNG
        </button>
      </div>
    </>
  )
}

export default function Studio() {
  return (
    <div className="studio">
      <article>
        <LetterArt />
        <div className="studio-text">
          <small>AI applications · Computer vision</small>
          <h3>Urdu Sign Language Translator</h3>
          <p>
            My team and I built a web app that recognizes individual letters of
            the Urdu alphabet from images of hand signs. The letter animation
            above lets you explore six of those characters.
          </p>
        </div>
      </article>
      <article>
        <Poster />
        <div className="studio-text">
          <small>Graphic design · Typography</small>
          <h3>Make a poster</h3>
          <p>
            My graphic design work spans brand identities, campaign graphics and
            posters. Try your own headline, switch the palette and save a print
            of your design.
          </p>
        </div>
      </article>
    </div>
  )
}
