import type { Figure } from '../data/content'
import { useLightbox } from './Lightbox'
import Reveal from './Reveal'

interface Props {
  figures: Figure[]
  /** 2 keeps two columns on wide screens instead of going three across */
  columns?: 2
  /** first figure large on the left, the next two stacked beside it, the rest full width */
  layout?: 'feature'
}

/** Captioned images that fade up as they're reached; clicking one opens the group in the lightbox. */
const FigureGrid = ({ figures, columns, layout }: Props) => {
  const open = useLightbox()
  const items = figures.map((f) => ({ src: f.src, caption: f.caption }))

  const cell = (f: Figure, i: number, frame: string) => (
    <Reveal key={f.src}>
      <figure>
        <button
          onClick={() => open(items, i)}
          className={`group block w-full ${frame} bg-surface rounded-md overflow-hidden`}
          aria-label={`Enlarge: ${f.caption}`}
        >
          <img
            src={f.src}
            alt={f.caption}
            loading="lazy"
            decoding="async"
            style={{ objectPosition: f.position }}
            className={`w-full h-full transition-opacity group-hover:opacity-90 ${f.fit === 'contain' ? 'object-contain p-1.5' : 'object-cover'}`}
          />
        </button>
        <figcaption className="mt-2.5 text-[14px] leading-snug text-body text-center">{f.caption}</figcaption>
      </figure>
    </Reveal>
  )

  if (layout === 'feature' && figures.length >= 3) {
    const [lead, a, b, ...rest] = figures
    return (
      <div className="space-y-[18px]">
        <div className="grid md:grid-cols-[7fr_5fr] gap-[18px] items-start">
          {cell(lead, 0, 'aspect-[1/0.97]')}
          <div className="grid gap-[18px]">
            {cell(a, 1, 'aspect-[16/10]')}
            {cell(b, 2, 'aspect-[16/10]')}
          </div>
        </div>
        {rest.map((f, k) => cell(f, 3 + k, 'aspect-[21/9]'))}
      </div>
    )
  }

  return (
    <div
      className={`grid gap-x-5 gap-y-7 ${figures.length === 1 ? '' : 'sm:grid-cols-2'} ${
        figures.length >= 3 && columns !== 2 ? 'lg:grid-cols-3' : ''
      }`}
    >
      {figures.map((f, i) => cell(f, i, 'aspect-[16/11]'))}
    </div>
  )
}

export default FigureGrid
