import { useEffect } from 'react'
import { prefersReducedMotion } from './useInView'

const root = document.documentElement
let pending: number | undefined

/** The home-page element a # link points at; null for project routes (#/work/...). */
export const sectionFor = (hash: string) =>
  hash.length > 1 && !hash.startsWith('#/') ? document.getElementById(hash.slice(1)) : null

const isFaded = () => root.classList.contains('page-out')

const fadeIn = () => {
  window.clearTimeout(pending)
  root.classList.remove('page-out')
}

/** Fades the content out under the nav (index.css), then runs `swap` while nothing shows. */
const fadeOut = (swap: () => void) => {
  root.classList.add('page-out')
  window.clearTimeout(pending)
  pending = window.setTimeout(() => {
    // Fade back in anyway if no page change arrives to do it
    pending = window.setTimeout(fadeIn, 1000)
    swap()
  }, 180)
}

/**
 * App calls this after every address change. It fades in whatever a link faded out, and gives
 * pages reached with back/forward (which skip the fade-out) the same fade in.
 */
export const fadeInPage = (pageChanged: boolean) => {
  if (!isFaded()) {
    if (!pageChanged) return
    root.classList.add('page-out', 'page-snap')
    void root.offsetHeight // apply the hidden state before fading out of it
    root.classList.remove('page-snap')
  }
  fadeIn()
}

/** Back to the top of whichever page is showing. */
export const scrollToTop = () => {
  if (!prefersReducedMotion()) window.scrollTo({ top: 0, behavior: 'smooth' })
  else
    fadeOut(() => {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
      fadeIn()
    })
}

const onClick = (e: MouseEvent) => {
  // New-tab and modified clicks keep the browser's behaviour
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
  const hash = (e.target as Element).closest?.('a[href^="#"]')?.getAttribute('href')
  if (!hash) return
  const target = location.hash.startsWith('#/') ? null : sectionFor(hash)
  // A section on this page with motion allowed: the browser's smooth scroll (index.css) handles it
  if (target && !prefersReducedMotion()) return
  e.preventDefault()
  fadeOut(() => {
    // A new address reaches App as a hashchange, which fades the content back in
    if (hash !== location.hash) location.hash = hash
    else {
      target?.scrollIntoView({ behavior: 'instant' as ScrollBehavior })
      fadeIn()
    }
  })
}

/**
 * Section links on the home page glide; links to another page (a project, or home from a project)
 * fade the content out and back in. Under reduced motion section links fade too, instead of jumping.
 */
export const useSmoothLinks = () => {
  useEffect(() => {
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
}
