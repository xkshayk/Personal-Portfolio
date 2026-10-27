import { useEffect, useRef, useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Intro from './components/Intro'
import Projects from './components/Projects'
import Timeline from './components/Timeline'
import About from './components/About'
import Character from './components/Character'
import Contact from './components/Contact'
import ProjectPage from './components/ProjectPage'
import { LightboxProvider } from './components/Lightbox'
import { projects } from './data/content'
import { fadeInPage, sectionFor, useSmoothLinks } from './hooks/useSmoothLinks'

const useHash = () => {
  const [hash, setHash] = useState(() => window.location.hash)
  useEffect(() => {
    const onChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return hash
}

function App() {
  // Project pages live at #/work/<slug>; hash routes need no server rewrites on GitHub Pages
  const hash = useHash()
  const slug = hash.match(/^#\/work\/([\w-]+)/)?.[1]
  const project = slug ? projects.find((p) => p.slug === slug) : undefined
  const lastPage = useRef<string>()
  useSmoothLinks()

  // Links to the old one-page case studies (#case-neoscope etc.) open the new project pages
  useEffect(() => {
    const legacy = hash.match(/^#case-([\w-]+)$/)
    if (legacy) window.location.replace(`#/work/${legacy[1]}`)
  }, [hash])

  useEffect(() => {
    document.title = project ? `Akshay Kolwalkar | ${project.title}` : 'Akshay Kolwalkar | Engineering Portfolio'
    const page = project?.slug ?? 'home'
    const first = lastPage.current === undefined
    // A new page's content only exists after this render, so place it here, before it fades in.
    // Links within a page scroll on their own (useSmoothLinks).
    if (page !== lastPage.current) {
      const section = sectionFor(hash)
      if (project) window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
      else if (section) section.scrollIntoView({ behavior: 'instant' as ScrollBehavior })
      else if (!first) document.getElementById('work')?.scrollIntoView({ behavior: 'instant' as ScrollBehavior })
    }
    if (!first) fadeInPage(page !== lastPage.current)
    lastPage.current = page
  }, [project, hash])

  return (
    <LightboxProvider>
      <a href="#work" className="sr-only focus:not-sr-only focus:absolute focus:z-[70] focus:m-2 focus:px-3 focus:py-2 focus:bg-ink focus:text-paper">
        Skip to content
      </a>
      <Nav solid={!!project} />
      <main>
        {project ? (
          <ProjectPage key={project.slug} project={project} />
        ) : (
          <>
            <Hero />
            <Intro />
            <Projects />
            <Timeline />
            <About />
            <Character />
          </>
        )}
      </main>
      <Contact />
    </LightboxProvider>
  )
}

export default App
