import { useRef } from 'react'
import { LINKEDIN, RESUME_URL, about, photos } from '../data/content'
import { useLightbox } from './Lightbox'
import Reveal from './Reveal'

const About = () => (
  <section id="about" className="pb-[140px]">
    <div className="max-w-page mx-auto px-6 grid md:grid-cols-[5fr_7fr] gap-10 md:gap-20 items-center">
      <Reveal className="portrait-frame max-w-[320px] md:max-w-[420px]">
        <img src="/media/portrait.webp" alt="Akshay looking into an aquarium tank" width={1050} height={1400} />
      </Reveal>
      <Reveal>
        <h2 className="title">About</h2>
        <p className="mt-[30px] text-[21px] leading-[1.55] text-ink/90">{about[0]}</p>
        <p className="mt-[18px] text-[17px] leading-[1.65] text-body">{about[1]}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Resume
          </a>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="btn">
            LinkedIn
          </a>
        </div>
      </Reveal>
    </div>
    <PhotoStrip />
  </section>
)

/** Sideways-scrolling strip that bleeds past the page column; the arrows step through it. */
const PhotoStrip = () => {
  const stripRef = useRef<HTMLDivElement>(null)
  const open = useLightbox()
  const items = photos.map((p) => ({ src: p.src, caption: p.caption }))

  const step = (dir: number) => {
    const el = stripRef.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: 'smooth' })
  }

  return (
    <Reveal className="mt-24">
      <div className="max-w-page mx-auto px-6 flex items-center justify-between">
        <h3 className="text-[20px] font-semibold text-ink">Photos</h3>
        <div className="flex gap-2.5">
          <button onClick={() => step(-1)} className="round-btn" aria-label="Previous photos">
            ‹
          </button>
          <button onClick={() => step(1)} className="round-btn" aria-label="Next photos">
            ›
          </button>
        </div>
      </div>
      <div ref={stripRef} className="photo-strip mt-[22px]">
        {photos.map((p, i) => (
          <figure key={p.src} className="flex-none snap-start">
            <button onClick={() => open(items, i)} className="block" aria-label={`Open photo: ${p.caption}`}>
              <img
                src={p.src}
                alt={p.caption}
                loading="lazy"
                decoding="async"
                className="h-[220px] md:h-[300px] w-auto rounded-xl hover:opacity-90 transition-opacity"
                style={{ aspectRatio: `${p.size[0]} / ${p.size[1]}` }}
              />
            </button>
            <figcaption className="mt-2.5 text-[14px] text-body">{p.caption}</figcaption>
          </figure>
        ))}
      </div>
    </Reveal>
  )
}

export default About
