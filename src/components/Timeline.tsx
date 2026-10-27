import { timeline } from '../data/content'
import { useInView } from '../hooks/useInView'
import Reveal from './Reveal'

/** Experience as the January site's gradient timeline; the line draws itself the first time it's seen and the entries follow it. */
const Timeline = () => {
  const { ref, inView } = useInView<HTMLOListElement>()

  return (
    <section id="experience" className="pb-[140px]">
      <div className="max-w-page mx-auto px-6">
        <Reveal>
          <h2 className="title">Experience</h2>
        </Reveal>
        <ol
          ref={ref}
          className={`timeline ${inView ? 'in' : ''} mt-11 md:mt-16 grid gap-[34px] md:grid-cols-5 md:gap-7`}
        >
          {timeline.map((t, i) => (
            <li
              key={t.org}
              className={`tl-item relative pl-9 md:pl-0 md:pt-[38px] ${t.future ? 'tl-future' : ''}`}
              style={{ transitionDelay: `${250 + i * 180}ms` }}
            >
              <span className="tl-dot" aria-hidden />
              <p className="font-mono text-[13px] text-muted">{t.when}</p>
              <h3 className="mt-2 text-[19px] font-semibold tracking-[-0.015em] leading-[1.25] text-ink">{t.org}</h3>
              <p className="mt-1 text-[14.5px] leading-[1.4] text-ink/80">{t.role}</p>
              <p className="mt-3.5 text-[14px] leading-[1.45] text-body">
                {t.stat && <b className="block font-mono font-medium text-[22px] tracking-[-0.02em] text-ink">{t.stat}</b>}
                {t.statLabel}
              </p>
              {t.project && (
                <a href={`#/work/${t.project}`} className="inline-block mt-3 text-[14px] text-ink border-b border-sky-400/60 transition-colors hover:border-sky-400">
                  Project
                </a>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Timeline
