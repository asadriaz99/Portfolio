import React, { useState } from 'react'
import {
  BatteryFull,
  FastForward,
  Rewind,
  ArrowUpRight,
  Volume2,
  VolumeX,
} from 'lucide-react'

const tracks = ['Work', 'Experience', 'About', 'Contact']
export default function Player({ sound }) {
  const [index, setIndex] = useState(0)
  const [menu, setMenu] = useState(false)
  const name = tracks[index]
  const skip = (step) => {
    setIndex((i) => (i + tracks.length + step) % tracks.length)
    setMenu(false)
  }
  return (
    <div
      className="player"
      aria-label="Section player"
      role="group"
      onKeyDown={(e) => {
        if (e.key === 'Escape') setMenu(false)
      }}
    >
      <div className="screen">
        {menu ? (
          <div className="tracklist">
            {tracks.map((track, i) => (
              <a
                key={track}
                href={'#' + track.toLowerCase()}
                onClick={() => {
                  setIndex(i)
                  setMenu(false)
                }}
              >
                {track}
              </a>
            ))}
          </div>
        ) : (
          <>
            <div className="display-head">
              <span>AR — 0{index + 1}</span>
              <BatteryFull size={15} />
            </div>
            <a aria-live="polite" href={'#' + name.toLowerCase()}>
              {name} <ArrowUpRight size={14} />
            </a>
            <div className="meter">
              <i style={{ width: (index + 1) * 25 + '%' }} />
            </div>
          </>
        )}
      </div>
      <div className="wheel">
        <button
          aria-expanded={menu}
          className="list"
          onClick={() => setMenu(!menu)}
        >
          MENU
        </button>
        <button
          className="prev"
          aria-label="Previous section"
          onClick={() => skip(-1)}
        >
          <Rewind />
        </button>
        <button
          className="skip"
          aria-label="Next section"
          onClick={() => skip(1)}
        >
          <FastForward />
        </button>
        <a
          className="go"
          aria-label={'Go to ' + name}
          href={'#' + name.toLowerCase()}
          onClick={() => setMenu(false)}
        >
          <ArrowUpRight />
        </a>
        <button
          className="player-sound"
          aria-label="Toggle player music"
          aria-pressed={sound.playing}
          onClick={sound.toggle}
        >
          {sound.playing ? <Volume2 /> : <VolumeX />}
        </button>
      </div>
    </div>
  )
}
