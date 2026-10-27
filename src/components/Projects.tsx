import { projects, type Project } from '../data/content'
import Reveal from './Reveal'

/** Photo tiles of mixed sizes; each opens its project page. */
const Projects = () => (
  <section id="work" className="pb-[140px]">
    <div className="max-w-page mx-auto px-6">
      <Reveal>
        <h2 className="title">Projects</h2>
      </Reveal>
      <div className="mt-12 grid gap-4 grid-cols-1 auto-rows-[minmax(270px,auto)] md:grid-cols-3 md:auto-rows-[300px]">
        {projects.map((p, i) => (
          <ProjectTile key={p.slug} p={p} delay={(i % 3) * 90} />
        ))}
      </div>
    </div>
  </section>
)

const ProjectTile = ({ p, delay }: { p: Project; delay: number }) => {
  const big = p.tile.big
  return (
    <Reveal className={big ? 'md:col-span-2 md:row-span-2' : ''} delay={delay}>
      <a href={`#/work/${p.slug}`} className={`tile ${p.tile.light ? 'tile-light' : ''} ${big ? 'min-h-[380px] md:min-h-0' : ''}`}>
        <img src={p.tile.src} alt="" loading="lazy" decoding="async" style={{ objectPosition: p.tile.position }} />
        <div className="tile-text">
          <p className="text-[13px] text-ink/65">{p.meta}</p>
          <h3
            className={`mt-0.5 font-semibold tracking-[-0.02em] leading-[1.15] text-ink ${
              big ? 'text-[28px] md:text-[38px]' : 'text-[23px]'
            }`}
          >
            {p.title}
          </h3>
          <p className={`mt-1.5 leading-[1.45] text-ink/80 ${big ? 'text-[16px] max-w-[30rem]' : 'text-[14.5px]'}`}>{p.tileResult}</p>
        </div>
        <span className="tile-go" aria-hidden>
          →
        </span>
      </a>
    </Reveal>
  )
}

export default Projects
