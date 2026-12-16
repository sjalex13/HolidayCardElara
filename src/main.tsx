import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUpRight, Volume2, VolumeX } from 'lucide-react'
import { MotionConfig } from 'motion/react'
import '@fontsource-variable/cormorant-garamond/wght.css'
import '@fontsource-variable/cormorant-garamond/wght-italic.css'
import '@fontsource-variable/dm-sans/wght.css'
import { Calendar, Footer, JourneyIcon, LateChapters, StoryChapters } from './Story'
import { Film } from './Film'
import { asset, card } from './content'
import './styles.css'
import './watercolor.css'

const chapters = [
  ['beginning', 'The Beginning'],
  ['roots', 'The Roots'],
  ['film', 'The Film'],
  ['togetherness', 'Togetherness'],
  ['horizons', 'New Horizons'],
  ['calendar', 'A Year of Growth'],
] as const
function App() {
  const [current, setCurrent] = useState(0)
  const [sound, setSound] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [audioMessage, setAudioMessage] = useState('')
  const audio = useRef<HTMLAudioElement>(null)
  useEffect(() => {
    if (!location.hash) return
    const frame = requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' }))
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    const sections = chapters.map(([id]) => document.getElementById(id))
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        let nearest = 0
        const readingLine = window.innerHeight * 0.38
        sections.forEach((section, index) => {
          if (section && section.getBoundingClientRect().top <= readingLine) nearest = index
        })
        setCurrent(nearest)
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    const player = audio.current
    if (!player) return
    if (sound && !playing) {
      let active = true
      player.volume = 0.3
      player.play().catch(error => {
        if (active && error instanceof DOMException && error.name !== 'AbortError') {
          setSound(false)
          setAudioMessage('Ambient sound could not play.')
        }
      })
      return () => { active = false }
    }
    player.pause()
  }, [sound, playing])

  return <MotionConfig reducedMotion="user">
    <a className="skip-link" href="#beginning">Skip to the story</a>
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="wordmark" href="#beginning"><JourneyIcon stage={current} /><span>{card.title}</span></a>
        <nav aria-label="Card navigation">
          <a href="#beginning" aria-current={chapters[current][0] === 'beginning' ? 'location' : undefined}>The story</a>
          <a href="#film" aria-current={chapters[current][0] === 'film' ? 'location' : undefined}>The film <ArrowUpRight size={14} /></a>
          <a className="header-calendar" href="#calendar" aria-current={chapters[current][0] === 'calendar' ? 'location' : undefined}>2027 Calendar</a>
        </nav>
        {card.ambient && <>
          <button className="icon-button audio-toggle" aria-label="Ambient sound" aria-pressed={sound}
            onClick={() => {
              setAudioMessage('')
              if (!sound && !playing && audio.current) {
                audio.current.volume = 0.3
                void audio.current.play().catch(() => {})
              }
              setSound(!sound)
            }}>{sound ? <Volume2 size={19} /> : <VolumeX size={19} />}</button>
          <audio ref={audio} src={asset(card.ambient)} loop preload="none" />
          <span className="sr-only" role="status">{audioMessage || (sound && playing ? 'Ambient sound paused during the film.' : '')}</span>
        </>}
      </div>
    </header>
    <main>
      <StoryChapters />
      <Film onPlaying={setPlaying} />
      <LateChapters />
      <Calendar />
    </main>
    <Footer />
    <nav className="journey" aria-label="Journey progress">
      <JourneyIcon stage={current} />
      <div className="journey-body">
        <span className="journey-label">{chapters[current][1]}</span>
        <div className="journey-steps">
          {chapters.map(([id, title], index) => <a key={id} href={'#' + id} aria-label={title}
            aria-current={index === current ? 'step' : undefined} title={title}><span /></a>)}
        </div>
      </div>
    </nav>
  </MotionConfig>
}

createRoot(document.getElementById('root')!).render(<App />)
