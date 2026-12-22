import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  Download,
  Globe2,
  Mail,
  Linkedin,
  Menu,
  X,
  Plus,
  Copy,
  Check,
  ArrowRight,
} from 'lucide-react'
import '@fontsource-variable/dm-sans'
import '@fontsource/caveat/latin-600.css'
import { projects, jobs, email, linkedin } from './content'
import Sound, { useSound } from './Sound'
import Player from './Player'
import Companion from './Companion'
import Portrait from './Portrait'
import './style.css'
import './stage.css'

function Logo() {
  return (
    <a href="#home" className="logo" aria-label="Asad Riaz home">
      AR<span>.</span>
    </a>
  )
}

function Header({ sound }) {
  const [open, setOpen] = useState(false)
  const nav = useRef(null)
  const trigger = useRef(null)
  useEffect(() => {
    if (!open) return
    nav.current.querySelector('a').focus()
    function outside(e) {
      if (
        !nav.current.contains(e.target) &&
        !trigger.current.contains(e.target)
      )
        setOpen(false)
    }
    function escape(e) {
      if (e.key === 'Escape') {
        setOpen(false)
        trigger.current.focus()
      }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    document.addEventListener('focusin', outside)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
      document.removeEventListener('focusin', outside)
    }
  }, [open])
  return (
    <header className="wide">
      <Logo />
      <nav
        id="main-nav"
        ref={nav}
        className={open ? 'open' : ''}
        aria-label="Main navigation"
      >
        {['Home', 'Work', 'Experience', 'About'].map((label) => (
          <a
            key={label}
            href={'#' + label.toLowerCase()}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>
      <div className="actions">
        <Sound {...sound} />
        <a className="pill dark talk" href="#contact">
          Let’s talk <ArrowUpRight size={18} />
        </a>
        <button
          className="menu circle"
          ref={trigger}
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}

const localTime = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Karachi',
  hour: '2-digit',
  minute: '2-digit',
  hour12: true,
})

function Location() {
  const [time, setTime] = useState(() => localTime.format(new Date()))
  useEffect(() => {
    const timer = setInterval(() => setTime(localTime.format(new Date())), 1000)
    return () => clearInterval(timer)
  }, [])
  return (
    <div className="location">
      <Globe2 size={19} strokeWidth={1.65} /> Karachi, PK <i /> {time}
    </div>
  )
}

function Underline({ children, visible }) {
  return (
    <span className="role">
      {children}
      <svg viewBox="0 0 230 16" preserveAspectRatio="none" aria-hidden="true">
        <path
          className={visible ? 'draw' : ''}
          pathLength="1"
          d="M3 12Q107 -3 227 7"
        />
      </svg>
    </span>
  )
}

function Character({ manager, onChange }) {
  return (
    <button
      className="character"
      onClick={onChange}
      aria-label={
        manager ? 'Switch to web developer' : 'Switch to project manager'
      }
    >
      <Portrait manager={manager} />
      <span className="hint script" aria-hidden="true">
        Click me!
        <svg
          viewBox="0 0 104 66"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 3C-2 48 68 51 58 25C50 6 17 44 63 55C78 59 88 55 99 49m-13-5 14 4-7 14" />
        </svg>
      </span>
      <svg
        className="rays"
        aria-hidden="true"
        viewBox="0 0 84 80"
        fill="currentColor"
      >
        <path d="M5 41C4 36 10 11 13 6C16 1 24 4 22 11L9 41Q6 45 5 41M25 51C25 46 53 14 60 10C66 7 73 14 65 21L30 53Q24 57 25 51M43 68Q66 57 76 57C84 57 84 67 76 68L45 73Q37 73 43 68" />
      </svg>
    </button>
  )
}

function Home() {
  const [manager, setManager] = useState(false)
  const sound = useSound()
  return (
    <section id="home">
      <Header sound={sound} />
      <div className="hero wrap">
        <div className="intro">
          <div className="script hello">
            <span aria-hidden="true">👋</span> Hey, I’m
          </div>
          <h1>
            Asad Riaz<span>.</span>
          </h1>
          <div className="roles">
            <Underline visible={!manager}>Web Developer</Underline>{' '}
            <em>&amp;</em>{' '}
            <Underline visible={manager}>Project Manager</Underline>
          </div>
          <p aria-live="polite" className="pitch">
            {manager
              ? 'I turn requests into clear tasks, flag risks and keep teams on track for launch.'
              : 'I build responsive websites with React and lead projects from the first idea to launch.'}
          </p>
          <div className="buttons">
            <a className="pill dark" href="#work">
              View my work <ArrowDown size={19} />
            </a>
            <a
              className="pill outline"
              href="/Asad-Riaz.pdf"
              download="Asad-Riaz.pdf"
            >
              Résumé <Download size={18} />
            </a>
          </div>
        </div>
        <Companion>
          <Character manager={manager} onChange={() => setManager(!manager)} />
        </Companion>
        <Player sound={sound} />
      </div>
      <div className="hero-base wide">
        <Location />
        <a className="scroll" href="#work">
          <span className="mouse" />
          Scroll to explore
        </a>
        <div className="social">
          <a
            href={linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin size={21} />
          </a>
          <a href={'mailto:' + email} aria-label="Email Asad">
            <Mail size={23} />
          </a>
        </div>
      </div>
    </section>
  )
}

function ProjectImage({ project }) {
  return (
    <div className="cover" style={{ backgroundColor: project.color }}>
      <img loading="lazy" src={project.image} alt="" />
    </div>
  )
}

function Details({ index, setIndex }) {
  const modal = useRef(null)
  const project = projects[index]
  useEffect(() => {
    const dialog = modal.current
    dialog.showModal()
    return () => dialog.close()
  }, [])
  useEffect(() => {
    modal.current.scrollTop = 0
  }, [index])
  return (
    <dialog
      ref={modal}
      aria-labelledby="project-name"
      onClose={() => setIndex(null)}
      onClick={(e) => {
        if (e.target === modal.current) modal.current.close()
      }}
    >
      <article>
        <button
          className="circle close"
          aria-label="Close details"
          onClick={() => modal.current.close()}
        >
          <X />
        </button>
        <ProjectImage project={project} />
        <div className="detail-text">
          <small>{project.context}</small>
          <h3 id="project-name" aria-live="polite">
            {project.title}
          </h3>
          <p>{project.summary}</p>
          <p>{project.detail}</p>
          <div className="tags">
            {project.tags.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          {project.links?.map(([name, url]) => (
            <a
              className="external"
              key={name}
              href={url}
              target="_blank"
              rel="noreferrer"
            >
              {name} <ArrowUpRight size={16} />
            </a>
          ))}
          <button
            className="next"
            onClick={() => setIndex((index + 1) % projects.length)}
          >
            Next project <ArrowRight size={18} />
          </button>
        </div>
      </article>
    </dialog>
  )
}

function Work() {
  const [index, setIndex] = useState(null)
  return (
    <section id="work" className="block wrap">
      <h2>
        Selected work<span>.</span>
      </h2>
      <div className="projects">
        {projects.map((project, i) => (
          <button
            className="project"
            key={project.title}
            onClick={() => setIndex(i)}
            aria-haspopup="dialog"
          >
            <ProjectImage project={project} />
            <div className="caption">
              <div>
                <small>{project.category}</small>
                <h3>{project.title}</h3>
              </div>
              <span className="circle">
                <ArrowUpRight />
              </span>
            </div>
          </button>
        ))}
      </div>
      {index !== null && <Details index={index} setIndex={setIndex} />}
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="block wrap">
      <h2>
        Experience<span>.</span>
      </h2>
      {jobs.map(([role, company, date, details]) => (
        <details key={role}>
          <summary>
            <div>
              <h3>{role}</h3>
              <p>{company}</p>
            </div>
            <time>{date}</time>
            <span className="circle">
              <Plus />
            </span>
          </summary>
          <p>{details}</p>
        </details>
      ))}
    </section>
  )
}

function About() {
  return (
    <section id="about" className="block wrap">
      <div className="bio-art">
        <img loading="lazy" src="/manager.webp" alt="" />
      </div>
      <div>
        <h2>
          About me<span>.</span>
        </h2>
        <p>
          I’m Asad, a web developer and project manager based in Karachi,
          Pakistan. I started in graphic design, moved into frontend development
          and now coordinate projects at California Chemical.
        </p>
        <p>
          Working in supply chain taught me how a small software issue can hold
          up an entire order. Today I work with the people reporting those
          problems and the developers fixing them.
        </p>
        <p>
          I graduated from Bahria University in January 2026 with a BS in
          Computer Science. I speak English and Urdu.
        </p>
        <div className="tags">
          {[
            'JavaScript',
            'React',
            'Next.js',
            'Tailwind CSS',
            'Figma',
            'NetSuite',
            'Trello',
            'Notion',
          ].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [status, setStatus] = useState('')
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('Copied!')
    } catch {
      setStatus('Select the address to copy it manually.')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setStatus(''), 3000)
  }
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="script">Have a project in mind?</div>
        <h2>
          Let’s talk<span>.</span>
        </h2>
        <div className="contact-links">
          <a href={'mailto:' + email}>{email}</a>
          <button
            className="circle"
            onClick={copy}
            aria-label="Copy email address"
          >
            {status === 'Copied!' ? <Check /> : <Copy />}
          </button>
          <a
            href={linkedin}
            className="profile"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn <ArrowUpRight />
          </a>
        </div>
        <div role="status">{status}</div>
        <div className="bottom">
          <Logo />
          <span>© {new Date().getFullYear()} Asad Riaz</span>
          <a href="#home">
            Back to top <ArrowUp size={17} />
          </a>
        </div>
      </div>
    </footer>
  )
}

function App() {
  return (
    <>
      <main>
        <Home />
        <Work />
        <Experience />
        <About />
      </main>
      <Contact />
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
