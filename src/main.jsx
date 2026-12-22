import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  Download,
  Globe2,
  Mail,
  Menu,
  X,
  Copy,
  Check,
} from 'lucide-react'
import '@fontsource-variable/dm-sans'
import '@fontsource/caveat/latin-600.css'
import { email } from './content'
import Journey from './Journey'
import Studio from './Studio'
import { Work, About } from './Showcase'
import Sound, { useSound } from './Sound'
import Player from './Player'
import Companion from './Companion'
import Portrait from './Portrait'
import './style.css'
import './stage.css'
import './studio.css'

function Logo() {
  return (
    <a href="#home" className="logo" aria-label="Asad Riaz home">
      AR<span>.</span>
    </a>
  )
}

function Header({ sound }) {
  const [open, setOpen] = useState(false)
  const [playing, setPlaying] = useState(false)
  const playground = useRef(null)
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
        <button
          className="play-link"
          aria-haspopup="dialog"
          onClick={() => {
            if (open) trigger.current.focus()
            setOpen(false)
            setPlaying(true)
            playground.current.showModal()
          }}
        >
          Playground
        </button>
      </nav>
      <dialog
        className="playground"
        ref={playground}
        aria-labelledby="play-title"
        onClose={() => setPlaying(false)}
        onClick={(event) => {
          if (event.target === playground.current) playground.current.close()
        }}
      >
        <div className="play-inner">
          <div className="play-heading">
            <h2 id="play-title">
              Playground<span>.</span>
            </h2>
            <button
              className="circle"
              aria-label="Close playground"
              onClick={() => playground.current.close()}
            >
              <X />
            </button>
          </div>
          {playing && <Studio />}
        </div>
      </dialog>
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
          <a href={'mailto:' + email} aria-label="Email Asad">
            <Mail size={19} /> Email me
          </a>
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
        <Journey />
        <About />
      </main>
      <Contact />
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
