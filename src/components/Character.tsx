import { useEffect, useRef, useState } from 'react'
import { testimonials } from '../data/content'
import { prefersReducedMotion, useInView } from '../hooks/useInView'
import Reveal from './Reveal'

/** One quote at a time, picked by the quality it praises. Advances slowly on its own until someone picks one. */
const Character = () => {
  const [selected, setSelected] = useState(0)
  const [shown, setShown] = useState(0)
  const [auto, setAuto] = useState(true)
  const selectedRef = useRef(0)
  const fadeRef = useRef<number>()
  const { ref, inView } = useInView<HTMLDivElement>()

  // Switch the tab at once; swap the quote after the fade-out
  const select = (i: number) => {
    selectedRef.current = i
    setSelected(i)
    window.clearTimeout(fadeRef.current)
    fadeRef.current = window.setTimeout(() => setShown(i), 250)
  }

  useEffect(() => {
    if (!auto || !inView || prefersReducedMotion()) return
    const id = window.setInterval(() => select((selectedRef.current + 1) % testimonials.length), 9000)
    return () => window.clearInterval(id)
    // select only touches refs and state setters, so the first render's copy stays valid
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auto, inView])

  useEffect(() => () => window.clearTimeout(fadeRef.current), [])

  const t = testimonials[shown]

  return (
    <section id="character" className="pb-[150px]">
      <div className="max-w-page mx-auto px-6">
        <Reveal>
          <h2 className="title">Character</h2>
        </Reveal>
        <div ref={ref} className={`reveal ${inView ? 'in' : ''} mt-14 grid md:grid-cols-[4fr_8fr] gap-10 md:gap-16 items-start`}>
          <div role="tablist" aria-label="Qualities" className="qtabs">
            {testimonials.map((q, i) => (
              <button
                key={q.quality}
                role="tab"
                id={`quality-${i}`}
                aria-selected={i === selected}
                aria-controls="quality-quote"
                onClick={() => {
                  setAuto(false)
                  select(i)
                }}
                className="qtab"
              >
                {q.quality}
              </button>
            ))}
          </div>
          <figure
            id="quality-quote"
            role="tabpanel"
            aria-labelledby={`quality-${selected}`}
            className={`md:min-h-[300px] transition-opacity duration-300 ${selected === shown ? 'opacity-100' : 'opacity-0'}`}
          >
            <blockquote className="text-[clamp(21px,2.1vw,27px)] leading-[1.5] tracking-[-0.01em] text-ink/90">“{t.quote}”</blockquote>
            <figcaption className="mt-7 flex flex-col gap-0.5">
              <span className="font-semibold text-ink">{t.name}</span>
              <span className="text-[14.5px] text-body">{t.role}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}

export default Character
