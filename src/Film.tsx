import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { ArrowRight, Film as FilmIcon, Play, RotateCcw } from 'lucide-react'
import { asset, card } from './content'
import { Painting, Reveal } from './Story'

export function Film({ onPlaying }: { onPlaying: (playing: boolean) => void }) {
  const video = useRef<HTMLVideoElement>(null)
  const [mounted, setMounted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const [ended, setEnded] = useState(false)
  const [size, setSize] = useState({ width: 16, height: 9 })

  function start() {
    flushSync(() => {
      setMounted(true)
      setLoading(true)
    })
    const player = video.current
    if (!player) return
    player.defaultMuted = false
    player.muted = false
    player.volume = 1
    player.focus({ preventScroll: true })
    player.play().catch(() => {
      setLoading(false)
      if (player.error) setError(true)
    })
  }

  function reportPlaybackError() {
    onPlaying(false)
    setLoading(false)
    setError(true)
  }

  function replay() {
    if (!video.current) return
    video.current.currentTime = 0
    video.current.play().catch(() => setLoading(false))
    video.current.focus()
  }

  return <section id="film" className="chapter film" aria-labelledby="film-heading">
    <div className="wrap">
      <Reveal className="film-intro">
        <p className="eyebrow"><span /> The Film</p>
        <h2 id="film-heading">A little coconut.<br /><em>A world beyond.</em></h2>
        <p>Follow a small seed from familiar branches to an unexpected shore.</p>
      </Reveal>
      <div className={'film-stage' + (!mounted ? ' film-poster' : '')}>
        {!mounted && (card.video.src ? <>
          <div className="film-poster-art"><Painting page={2} sizes="(max-width: 700px) 40vw, 380px" decorative /></div>
          <div className="film-poster-copy">
            <button className="button button-gold" onClick={start}><Play size={18} fill="currentColor" /> Play with sound</button>
          </div>
        </> : <div className="film-unavailable"><FilmIcon size={23} strokeWidth={1.4} /><p>The holiday film is currently unavailable.</p></div>)}
        {mounted && <div className="film-player" style={{ aspectRatio: size.width + ' / ' + size.height, maxWidth: Math.min(980, size.width / size.height * 680) + 'px' }}>
          <video ref={video} controls playsInline preload="metadata" tabIndex={0} aria-label={card.title + ' holiday film'}
            crossOrigin={card.video.captions ? 'anonymous' : undefined}
            poster={card.video.poster.large}
            onLoadedMetadata={event => {
              const { videoWidth, videoHeight } = event.currentTarget
              if (videoWidth && videoHeight) setSize({ width: videoWidth, height: videoHeight })
            }}
            onWaiting={() => setLoading(true)} onCanPlay={() => setLoading(false)}
            onPlay={() => { onPlaying(true); setEnded(false) }}
            onPlaying={() => setLoading(false)}
            onPause={() => { onPlaying(false); setLoading(false) }}
            onEnded={() => { onPlaying(false); setEnded(true) }}
            onError={event => {
              if (event.target === event.currentTarget) reportPlaybackError()
            }}>
            {card.video.webm && <source src={asset(card.video.webm)} type={'video/webm; codecs="vp9, opus"'} />}
            <source src={asset(card.video.src)} onError={reportPlaybackError} />
            {card.video.captions && <track kind="captions" src={asset(card.video.captions)} srcLang="en" label="English" />}
          </video>
          {loading && <p role="status" className="film-feedback">Loading the film…</p>}
          {error && <div role="alert" className="film-feedback film-error">
            <p>The film could not load.</p>
            <button className="button button-gold" onClick={() => {
              setError(false)
              setLoading(true)
              video.current?.load()
              video.current?.play().catch(() => setLoading(false))
            }}>Try again <RotateCcw size={17} /></button>
          </div>}
        </div>}
      </div>
      {ended && <div className="film-next">
        <button className="text-button" onClick={replay}><RotateCcw size={17} /> Replay the film</button>
        <a className="text-button" href="#togetherness">Continue the story <ArrowRight size={17} /></a>
      </div>}
    </div>
  </section>
}
