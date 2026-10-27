import { intro, introFacts } from '../data/content'
import Reveal from './Reveal'

const Intro = () => (
  <section id="intro" className="pt-20 pb-24 md:pt-[110px] md:pb-[130px]">
    <Reveal className="max-w-page mx-auto px-6 md:text-center">
      <p className="mx-auto max-w-[920px] text-[clamp(24px,2.7vw,33px)] leading-[1.38] tracking-[-0.012em] text-ink/90">
        {intro.map((s, i) =>
          s.href ? (
            <a key={i} href={s.href} className="grad">
              {s.text}
            </a>
          ) : (
            <span key={i}>{s.text}</span>
          ),
        )}
      </p>
      <ul className="mt-[30px] flex flex-col md:flex-row md:justify-center flex-wrap gap-x-7 gap-y-2.5 text-[15px] text-body">
        {introFacts.map((f) => (
          <li key={f} className="flex items-center gap-2.5">
            <span className="dot" aria-hidden />
            {f}
          </li>
        ))}
      </ul>
    </Reveal>
  </section>
)

export default Intro
