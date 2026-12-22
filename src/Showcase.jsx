import React, { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { projects } from './content'
import './showcase.css'

export function Work() {
  return (
    <section id="work" className="block wrap">
      <h2>
        Selected work<span>.</span>
      </h2>
      <div className="work-focus">
        <article>
          <small>AI applications · Computer vision</small>
          <h3>Urdu Sign Language Translator</h3>
          <p>
            One of several AI apps I’ve worked on, this web app uses machine
            learning to recognize individual Urdu letters from photos of hand
            signs. My team and I designed it so the next step could be
            recognizing whole words.
          </p>
        </article>
        <article>
          <small>Graphic design · UI/UX</small>
          <h3>Brand identities & interfaces</h3>
          <p>
            I design logos, posters, campaign emails and mobile interfaces. I
            use Illustrator for the artwork and Figma to test how the same
            colors, type and layouts work across screens.
          </p>
        </article>
      </div>
      <div className="client-work">
        <h3>
          Client websites<span>.</span>
        </h3>
        <ol>
          {projects.map(([title, domain, industry, description], i) => (
            <li key={domain}>
              <div className="client-name">
                <span className="serial">0{i + 1}</span>
                <div>
                  <small>{industry}</small>
                  <h4>{title}</h4>
                </div>
              </div>
              <p>{description}</p>
              <a
                href={'https://' + domain + '/'}
                rel="noreferrer"
                target="_blank"
              >
                {domain} <ArrowUpRight size={17} />
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
function Words({ children }) {
  return children.split(' ').map((word, i) => (
    <React.Fragment key={i}>
      {i > 0 ? ' ' : ''}
      <span data-word="">{word}</span>
    </React.Fragment>
  ))
}

export function About() {
  const story = useRef(null)
  const [expanded, setExpanded] = useState(false)
  useEffect(() => {
    const section = story.current
    const words = Array.from(section.querySelectorAll('[data-word]'))
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let frame
    function update() {
      frame = null
      const rect = section.getBoundingClientRect()
      const travel = rect.height - innerHeight
      const tall =
        section.querySelector('.story-scene').offsetHeight > innerHeight + 8
      const t =
        motion.matches || tall || travel < 90
          ? 1
          : Math.max(0, Math.min(1, (-rect.top / travel) * 1.25))
      const cursor = (0.25 + t * 0.75) * words.length
      section.style.setProperty('--progress', t)
      words.forEach((word, i) => {
        word.style.setProperty(
          '--light',
          Math.max(0.3, Math.min(1, cursor - i + 0.4)),
        )
      })
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        update()
        window.addEventListener('scroll', queue, { passive: true })
      } else window.removeEventListener('scroll', queue)
    })
    observer.observe(section)
    update()
    window.addEventListener('resize', queue)
    motion.addEventListener('change', queue)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
      motion.removeEventListener('change', queue)
    }
  }, [])
  return (
    <section
      id="about"
      ref={story}
      aria-labelledby="about-title"
      onKeyDown={(e) => {
        if (e.key === 'Escape') setExpanded(false)
      }}
    >
      <div className="story-scene">
        <div className="story-ink" />
        <div className="story-content wrap">
          <h2 id="about-title" className="script">
            A little about me
          </h2>
          <p>
            <Words>I’m Asad</Words>{' '}
            <button
              className="snapshot"
              aria-label="Enlarge my portrait"
              aria-pressed={expanded}
              onClick={() => setExpanded(!expanded)}
              onBlur={() => setExpanded(false)}
            >
              <img src="/asad.webp" alt="Asad Riaz" loading="lazy" />
            </button>
            <Words>, a web developer and project manager from</Words>{' '}
            <em data-word="">Karachi.</em>{' '}
            <Words>I started in graphic design. Over</Words>{' '}
            <b data-word="">3 years</b>{' '}
            <Words>
              I’ve designed brand identities, email campaigns and mobile
              interfaces. I like showing clients a few directions early, while a
              sketch is still easy to change.
            </Words>
          </p>
          <p>
            <Words>For</Words> <b data-word="">2+ years</b>{' '}
            <Words>I’ve freelanced across industries, taking ideas from</Words>{' '}
            <em data-word="">Figma</em> <Words>to working</Words>{' '}
            <code data-word="">React</code>{' '}
            <Words>
              sites. I’ve also built AI apps, including a team project that
              recognizes Urdu letters from hand signs.
            </Words>
          </p>
          <p>
            <Words>
              At California Chemical, I bring the people who report software
              problems and the people who fix them into the same conversation.
            </Words>
          </p>
          <div className="reading-track" aria-hidden="true">
            <span />
          </div>
        </div>
      </div>
    </section>
  )
}
