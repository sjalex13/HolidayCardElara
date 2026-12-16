const base = import.meta.env.BASE_URL
export const asset = (path: string) => /^(https?:|\/)/.test(path) ? path : base + path

const descriptions = [
  'A smiling green coconut hangs above a quiet Kerala backwater and a small boat.',
  'A coconut bobs through deep blue waves beneath a stormy sky.',
  'A coconut has washed ashore beside young plants and rocks.',
  'Sun breaks through the rain above a sprouting coconut and its branching roots.',
  'A tiny root reaches into the earth as rain falls on a coconut sprout.',
  'A young palm bends in the storm while its roots hold firm.',
  'A tall coconut palm overlooks a sunlit tropical coastline.',
  'A coconut palm shades a quiet spot by the water, with sunlit homes on the far shore.',
  'A mature palm and its deep roots frame a sunset over the water.',
  'A coconut palm leans over the sea as the sun sets in a peach and gold sky.',
]

export const artwork = descriptions.map((alt, index) => ({
  alt,
  small: asset(`art/page-${index + 1}-640.webp`),
  large: asset(`art/page-${index + 1}-1200.webp`),
  width: index === 9 ? 1033 : 1024,
  height: index === 9 ? 1522 : 1536,
}))

const defaultFilm = 'media/holiday-card.mp4'
const filmSource = import.meta.env.VITE_HOLIDAY_VIDEO ?? defaultFilm

export const card = {
  title: 'Beyond Where I Began',
  subtitle: 'A Season of Growth and Gratitude',
  greeting: 'Happy Holidays & a Beautiful New Year',
  video: {
    src: filmSource,
    webm: filmSource === defaultFilm ? 'media/holiday-card.webm' : '',
    captions: import.meta.env.VITE_HOLIDAY_CAPTIONS || '',
    poster: artwork[1],
  },
  ambient: import.meta.env.VITE_HOLIDAY_AMBIENT || '',
  calendars: {
    2027: {
      art: 1,
      notes: [
        'Every journey begins somewhere.',
        'Even rough waters can carry us forward.',
        'Leave room for unexpected shores.',
        'Growth takes its own good time.',
        'Small beginnings deserve care.',
        'Remember what holds you steady.',
        'Make time for what restores you.',
        'A little shade can mean the world to someone.',
        'Notice what grew while you were looking elsewhere.',
        'Leave room for others to grow beside you.',
        'Tell someone what their kindness meant to you.',
        'Take a little of what you learned into the year ahead.',
      ],
    },
  } as Record<number, { art: number; notes: string[] }>,
}
