import type { ReactNode } from 'react'
import { projects, type Project } from '../data/content'
import FigureGrid from './FigureGrid'
import MissionReplay from './MissionReplay'
import ResultBars from './ResultBars'
import Reveal from './Reveal'
import RobotArmViewer from './RobotArmViewer'

// Full class names so Tailwind keeps them
const statCols: Record<number, string> = { 2: 'md:grid-cols-2', 3: 'md:grid-cols-3', 4: 'md:grid-cols-4' }

const ProjectPage = ({ project: p }: { project: Project }) => {
  const next = projects[(projects.indexOf(p) + 1) % projects.length]

  let special: ReactNode = null
  if (p.special === 'adcs-replay') special = <MissionReplay />
  if (p.special === 'f1tenth-results') special = <ResultBars />
  if (p.special === 'robot-arm-3d') special = <RobotArmViewer />

  return (
    <article className="max-w-page mx-auto px-6 pt-16">
      <a
        href="#work"
        className="inline-block mt-14 text-[18px] uppercase tracking-[0.12em] text-ink underline underline-offset-[7px] decoration-1 transition-colors hover:decoration-sky-400"
      >
        ‹&nbsp;&nbsp;Back to projects
      </a>

      {/* The opening arrives in three steps: title, story, numbers */}
      <Reveal className="mt-[72px]">
        <header>
          <p className="text-[13px] uppercase tracking-[0.18em] text-muted">{p.when}</p>
          <h1 className="display mt-3.5 max-w-[15ch] text-[clamp(40px,6vw,76px)]">{p.title}</h1>
          <p className="mt-[18px] text-[18px] text-ink/80">{p.subtitle}</p>
        </header>
      </Reveal>

      <Reveal className="mt-9" delay={100}>
        <p className="max-w-[42rem] text-[17px] leading-[1.7] text-ink/75">{p.body}</p>
      </Reveal>

      <Reveal className="mt-14" delay={200}>
        <dl className={`grid grid-cols-2 ${statCols[p.stats.length] ?? 'md:grid-cols-4'} border-t border-ink/70 border-b border-b-rule`}>
          {p.stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col-reverse justify-end py-[22px] pl-[22px] border-l border-rule first:border-l-0 first:pl-0 max-md:[&:nth-child(3)]:border-l-0 max-md:[&:nth-child(3)]:pl-0 max-md:[&:nth-child(n+3)]:border-t"
            >
              <dt className="mt-1.5 text-[13px] uppercase tracking-[0.12em] text-body">{s.label}</dt>
              <dd className="font-mono text-[30px] font-medium leading-[1.1] text-ink">{s.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      {special && <Reveal className="mt-[72px]">{special}</Reveal>}

      {p.figures.length > 0 && (
        <div className="mt-[72px]">
          <FigureGrid figures={p.figures} columns={p.figureColumns} layout={p.figureLayout} />
        </div>
      )}

      {p.note && (
        <p className="mt-10 max-w-3xl text-[15px] text-ink/80 border-l-2 border-glow pl-4">
          <span className="font-medium text-ink">Still to fix: </span>
          {p.note}
        </p>
      )}

      {p.sub && (
        <div className="mt-14 pt-8 border-t border-dashed border-rule">
          <Reveal>
            <h2 className="text-[19px] font-semibold text-ink">{p.sub.title}</h2>
            <p className="mt-3 max-w-3xl text-ink/80">{p.sub.body}</p>
          </Reveal>
          <div className="mt-6">
            <FigureGrid figures={p.sub.figures} />
          </div>
        </div>
      )}

      <p className="mt-16 text-[15px] text-body">
        <span className="font-semibold text-ink mr-3">Built with</span>
        {p.builtWith}
      </p>

      <Reveal className="mt-[110px]">
        <a href={`#/work/${next.slug}`} className="pt-12 pb-[70px] border-t border-rule flex items-end justify-between gap-6">
          <div>
            <p className="text-[12px] uppercase tracking-[0.18em] text-muted">Next project</p>
            <p className="display mt-2 text-[clamp(26px,3.6vw,42px)] tracking-[-0.02em]">{next.title}</p>
          </div>
          <span className="btn shrink-0">View →</span>
        </a>
      </Reveal>
    </article>
  )
}

export default ProjectPage
