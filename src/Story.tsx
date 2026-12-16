import { useState, type ReactNode } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Check, Plus, Share2, Sparkles } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { artwork, card } from './content'

export function Painting({ page, eager = false, sizes = '(max-width: 700px) 90vw, 45vw', decorative = false }: {
  page: number
  eager?: boolean
  sizes?: string
  decorative?: boolean
}) {
  const art = artwork[page - 1]
  return <img src={art.small} srcSet={art.small + ' 640w, ' + art.large + ' ' + art.width + 'w'}
    sizes={sizes} width={art.width} height={art.height}
    alt={decorative ? '' : art.alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
}

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion()
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.65, ease: 'easeOut' }}>{children}</motion.div>
}

const reflections = [
  { title: 'Belonging', body: 'We carry something of every place that has held us.', x: 24, y: 33 },
  { title: 'Growth', body: 'Much of what makes us strong happens quietly, out of sight.', x: 42, y: 80 },
  { title: 'Care', body: 'Roots draw water from the earth. We grow, too, when we receive the care we need.', x: 69, y: 72 },
]

export function StoryChapters() {
  const [reflection, setReflection] = useState(0)
  return <>
    <section id="beginning" className="chapter hero-story" aria-labelledby="beginning-heading">
      <div className="wrap story-grid">
        <Reveal className="story-copy">
          <p className="eyebrow"><span /> The Beginning</p>
          <h1 className="hero-title" id="beginning-heading" tabIndex={-1}>Beyond Where <em>I Began</em></h1>
          <p className="story-lead">{card.subtitle}</p>
          <p>A coconut, a wide ocean, and the quiet courage it takes to begin again.</p>
          <div className="story-actions">
            <a className="button button-green" href="#film">Watch the film <ArrowRight size={17} /></a>
            <a className="text-button" href="#roots">Explore the story <ArrowDown size={16} /></a>
          </div>
        </Reveal>
        <figure className="art-frame hero-art"><Painting page={10} eager /></figure>
      </div>
    </section>
    <section id="roots" className="chapter roots" aria-labelledby="roots-heading">
      <div className="wrap story-grid">
        <figure className="art-frame roots-art">
          <Painting page={9} />
          {reflections.map((item, index) =>
            <button key={item.title} className="hotspot" style={{ left: item.x + '%', top: item.y + '%' }}
              aria-pressed={reflection === index} aria-controls="root-reflection" aria-label={item.title}
              onClick={() => setReflection(index)}><Plus size={19} /></button>
          )}
        </figure>
        <Reveal className="story-copy">
          <p className="eyebrow"><span /> The Roots</p>
          <h2 id="roots-heading">What holds <em>us steady.</em></h2>
          <p>Before the palm could reach the sky, it reached into the earth. Explore the points in the painting to find the things that help us grow.</p>
          <div className="reflection" id="root-reflection" aria-live="polite" aria-atomic="true">
            <h3>{reflections[reflection].title}</h3>
            <p>{reflections[reflection].body}</p>
          </div>
        </Reveal>
      </div>
    </section>
  </>
}

const togetherNotes = [
  { title: 'Kindness', text: 'Let someone know what their kindness meant to you.' },
  { title: 'Patience', text: 'Give someone the time you once needed yourself.' },
  { title: 'Presence', text: 'Make an ordinary moment a little less hurried for someone you love.' },
]

export function LateChapters() {
  const [note, setNote] = useState(0)
  return <>
    <section id="togetherness" className="chapter together" aria-labelledby="together-heading">
      <div className="wrap story-grid">
        <Reveal className="story-copy">
          <p className="eyebrow"><span /> Togetherness</p>
          <h2 id="together-heading">Room to <em>grow together.</em></h2>
          <p>We grow together in ordinary moments. A kind word, a little patience, or simply being there can give someone room to grow.</p>
          <p>May we make that kind of room for one another this season.</p>
          <div className="together-notes">
            <div className="note-options" role="group" aria-label="Choose a note to keep">
              {togetherNotes.map((item, index) => <button key={item.title} type="button"
                aria-controls="together-note" aria-pressed={note === index}
                onClick={() => setNote(index)}>{item.title}</button>)}
            </div>
            <p id="together-note" aria-live="polite" aria-atomic="true">{togetherNotes[note].text}</p>
          </div>
        </Reveal>
        <figure className="art-frame"><Painting page={8} /></figure>
      </div>
    </section>
    <section id="horizons" className="chapter horizons" aria-labelledby="horizons-heading">
      <div className="wrap story-grid">
        <figure className="art-frame"><Painting page={7} /></figure>
        <Reveal className="story-copy">
          <p className="eyebrow"><span /> New Horizons</p>
          <h2 id="horizons-heading">Happy Holidays <em>&amp; a Beautiful New Year</em></h2>
          <p>Wishing you a new year with good people beside you, places that feel like home, and the courage to see what lies beyond familiar shores.</p>
          <details className="new-year-wish">
            <summary><Sparkles size={17} /> Unfold a New Year wish</summary>
            <p>May something you have quietly tended come into bloom this year.</p>
          </details>
          <a className="text-button" href="#calendar">See the calendar <ArrowDown size={17} /></a>
        </Reveal>
      </div>
    </section>
  </>
}

const monthLabel = new Intl.DateTimeFormat('en', { month: 'long', timeZone: 'UTC' })
const weeks = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const years = Object.keys(card.calendars).map(Number).sort((a, b) => a - b)

export function Calendar() {
  const [year, setYear] = useState(years[0])
  const [month, setMonth] = useState(0)
  const calendar = card.calendars[year]
  const first = new Date(Date.UTC(year, month, 1))
  const monthName = monthLabel.format(first)
  const days = new Date(Date.UTC(year, month + 1, 0)).getUTCDate()
  const cells = Array.from({ length: 42 }, (_, index) => {
    const day = index - first.getUTCDay() + 1
    return day > 0 && day <= days ? day : ''
  })
  return <section id="calendar" className="chapter calendar" aria-labelledby="calendar-heading">
    <div className="wrap">
      <Reveal className="calendar-intro">
        <p className="eyebrow"><span /> Calendar preview</p>
        <h2 id="calendar-heading">A Year <em>of Growth</em></h2>
        <p>Take a little of the story into {year}. Each month has a reflection to carry with you.</p>
      </Reveal>
      <div className="calendar-layout">
        <div className="calendar-art">
          <Painting page={calendar.art} sizes="(max-width: 700px) 260px, 380px" />
        </div>
        <div className="calendar-sheet">
          <div className="calendar-tools">
            {years.length > 1 ? <label>Year <select value={year} onChange={event => setYear(Number(event.target.value))}>
              {years.map(value => <option key={value}>{value}</option>)}
            </select></label> : <span className="eyebrow">{year}</span>}
            <div className="flex items-center gap-2">
              <button className="icon-button" aria-label="Previous month" onClick={() => setMonth((month + 11) % 12)}><ArrowLeft size={19} /></button>
              <button className="icon-button" aria-label="Next month" onClick={() => setMonth((month + 1) % 12)}><ArrowRight size={19} /></button>
            </div>
          </div>
          <h3 aria-live="polite">{monthName} <span className="sr-only">{year}</span></h3>
          <table className="month-grid" aria-label={monthName + ' ' + year}>
            <thead><tr>{weeks.map(day => <th key={day} scope="col">{day}</th>)}</tr></thead>
            <tbody>{Array.from({ length: 6 }, (_, week) => <tr key={week}>
              {cells.slice(week * 7, week * 7 + 7).map((day, index) => <td key={index}>{day}</td>)}
            </tr>)}</tbody>
          </table>
          <p className="calendar-note" aria-live="polite">{calendar.notes[month]}</p>
          <label className="month-select">Jump to month <select value={month} onChange={event => setMonth(Number(event.target.value))}>
            {Array.from({ length: 12 }, (_, index) =>
              <option key={index} value={index}>{monthLabel.format(new Date(Date.UTC(year, index, 1)))}</option>)}
          </select></label>
        </div>
      </div>
    </div>
  </section>
}

export function Footer() {
  const [shareState, setShareState] = useState('')
  const url = new URL(window.location.pathname + window.location.search, window.location.origin).href

  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ title: card.title, text: card.subtitle, url })
        return
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return
      }
    }
    try {
      await navigator.clipboard.writeText(url)
      setShareState('Link copied')
    } catch {
      setShareState('Copy the link below.')
    }
  }

  return <footer className="footer">
    <div className="wrap footer-inner">
      <p className="footer-signature">With gratitude, from Elara</p>
      <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-1">
        <button className="text-button" onClick={share}>{shareState === 'Link copied' ? <Check size={17} /> : <Share2 size={17} />} Share the card</button>
        <a className="text-button" href="#beginning"><ArrowUp size={17} /> Back to top</a>
      </div>
      <p className="share-status" role="status">{shareState}</p>
      {shareState === 'Copy the link below.' && <input className="share-input" aria-label="Link to the holiday card" readOnly value={url} onFocus={event => event.target.select()} />}
    </div>
  </footer>
}

export function JourneyIcon({ stage }: { stage: number }) {
  return <svg width="28" height="28" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.45"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {stage < 4 && <path d="M6 23c-2-5 2-9 8-9 5 0 10 3 10 7 0 4-4 6-9 6-4 0-8-1-9-4Z M8 23c4 2 9 2 14-1" />}
    {stage > 0 && stage < 4 && <path d="M15 15c0-5 2-8 6-10-1 5-2 7-6 10Z" />}
    {stage > 1 && stage < 4 && <path d="M15 15c-4-1-6-4-7-8 4 1 7 3 7 8Z" />}
    {stage > 2 && stage < 4 && <path d="M15 15c3-4 8-5 12-3-3 3-7 4-12 3Z" />}
    {stage >= 4 && <path d="M13 27c1-8 4-15 6-19m-3 19c0-8 2-14 3-19M8 28h16M19 8c-5-5-12-4-15 2 6-2 10-3 15-2Zm0 0c-6 0-10 4-11 10 3-4 7-7 11-10Zm0 0c5-3 9-2 11 2-4-1-7-2-11-2Zm0 0c6 1 8 6 8 9-3-4-5-7-8-9Zm0 0c0-4-3-6-7-6 3 2 5 4 7 6Z" />}
    {stage >= 5 && <path d="M20 10a1.5 1.5 0 1 0 3 0" />}
    {stage === 5 && <path d="M4 28h2m20 0h3m-9-13 1 2" />}
  </svg>
}
