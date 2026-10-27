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
  const wasProject = useRef(false)

  // Links to the old one-page case studies (#case-neoscope etc.) open the new project pages
  useEffect(() => {
    const legacy = hash.match(/^#case-([\w-]+)$/)
    if (legacy) window.location.replace(`#/work/${legacy[1]}`)
  }, [hash])

  useEffect(() => {
    document.title = project ? `Akshay Kolwalkar | ${project.title}` : 'Akshay Kolwalkar | Engineering Portfolio'
    const section = hash.length > 1 && !hash.startsWith('#/') ? document.getElementById(hash.slice(1)) : null
    if (project) window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    // The home sections only exist after this render, so jump to them here
    else if (section) section.scrollIntoView()
    else if (wasProject.current) document.getElementById('work')?.scrollIntoView({ behavior: 'instant' as ScrollBehavior })
    wasProject.current = !!project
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
