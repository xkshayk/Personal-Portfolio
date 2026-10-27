import { EMAIL, GITHUB, LINKEDIN, RESUME_URL, contactLine } from '../data/content'
import { scrollToTop } from '../hooks/useSmoothLinks'
import Reveal from './Reveal'

/** Closing band in the January site's blue-900 / cyan-900 gradient; shown on every page. */
const Contact = () => (
  <footer id="contact" className="contact-dusk border-t border-rule pt-[120px] pb-10">
    <div className="max-w-page mx-auto px-6">
      <Reveal>
        <h2 className="title">Get in touch</h2>
        <p className="mt-[26px] max-w-[34rem] text-[19px] text-[#cfd3dc]">{contactLine}</p>
        <a
          href={`mailto:${EMAIL}`}
          className="inline-block mt-[30px] pb-1 text-[clamp(20px,3vw,36px)] font-medium tracking-[-0.02em] text-ink border-b-2 border-sky-400/55 transition-colors hover:border-sky-400 [overflow-wrap:anywhere]"
        >
          {EMAIL}
        </a>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="btn">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]" aria-hidden>
              <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
            </svg>
            LinkedIn
          </a>
          <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="btn">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]" aria-hidden>
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.79-.26.79-.58v-2.23c-3.34.73-4.03-1.42-4.03-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.31.76-1.6-2.67-.31-5.47-1.34-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.19.69.8.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
            </svg>
            GitHub
          </a>
          <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Resume
          </a>
        </div>
      </Reveal>
      <div className="mt-[110px] pt-[22px] border-t border-white/10 flex flex-col sm:flex-row gap-2.5 justify-between text-[14px] text-[#8a90a0]">
        <span>© {new Date().getFullYear()} Akshay Kolwalkar</span>
        <button onClick={scrollToTop} className="text-left hover:text-ink transition-colors">
          Back to top ↑
        </button>
      </div>
    </div>
  </footer>
)

export default Contact
