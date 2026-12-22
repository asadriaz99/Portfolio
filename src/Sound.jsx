import React, { useEffect, useRef, useState } from 'react'

// Schedule a soft, looping electric piano pattern entirely in the browser.
function soundtrack() {
  const audio = new AudioContext()
  const volume = audio.createGain()
  volume.gain.value = 0.095
  volume.connect(audio.destination)
  const chords = [
    [48, 55, 59, 64],
    [45, 52, 55, 60],
    [41, 48, 52, 57],
    [43, 50, 55, 59],
  ]
  const tune = [
    76, 0, 79, 0, 0, 74, 72, 0, 0, 72, 76, 0, 79, 0, 76, 0, 72, 0, 69, 0, 0, 72,
    76, 0, 74, 0, 71, 0, 67, 0, 0, 0,
  ]
  let at = audio.currentTime + 0.05
  let beat = 0
  function note(pitch, time, strength, length) {
    const osc = audio.createOscillator()
    const env = audio.createGain()
    osc.frequency.value = 440 * 2 ** ((pitch - 69) / 12)
    env.gain.setValueAtTime(0, time)
    env.gain.linearRampToValueAtTime(strength, time + 0.035)
    env.gain.exponentialRampToValueAtTime(0.0001, time + length)
    osc.connect(env).connect(volume)
    osc.start(time)
    osc.stop(time + length)
  }
  function schedule() {
    if (at < audio.currentTime) at = audio.currentTime + 0.02
    while (at < audio.currentTime + 0.45) {
      if (beat % 8 === 0) {
        chords[beat / 8].forEach((pitch, i) =>
          note(pitch, at + i * 0.045, 0.42, 4.5),
        )
      }
      if (tune[beat]) note(tune[beat], at, 0.32, 1.9)
      beat = (beat + 1) % tune.length
      at += 0.36
    }
  }
  schedule()
  const timer = setInterval(schedule, 150)
  return () => {
    clearInterval(timer)
    volume.gain.setTargetAtTime(0, audio.currentTime, 0.03)
    setTimeout(() => audio.close(), 170)
  }
}

export function useSound() {
  const [playing, setPlaying] = useState(false)
  const stop = useRef(null)
  useEffect(() => () => stop.current?.(), [])
  function toggle() {
    if (!window.AudioContext) return
    if (playing) {
      stop.current()
      stop.current = null
    } else stop.current = soundtrack()
    setPlaying(!playing)
  }
  return { playing, toggle }
}

export default function Sound({ playing, toggle }) {
  if (!window.AudioContext) return null
  return (
    <button
      className="sound circle"
      type="button"
      onClick={toggle}
      aria-label="Background music"
      aria-pressed={playing}
      title={playing ? 'Mute music' : 'Play music'}
    >
      {[7, 14, 21, 12, 7].map((h, i) => (
        <i key={i} style={{ height: h, animationDelay: -(i * 0.32) + 's' }} />
      ))}
    </button>
  )
}
