import { useEffect, useState } from 'react'
import { RESUME_URL } from '../data/content'

const links = [
  { href: '#work', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

/** Transparent over the hero, solid once it scrolls away; always solid on project pages. */
const Nav = ({ solid }: { solid: boolean }) => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const filled = solid || scrolled || menuOpen

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        filled ? 'bg-paper/85 backdrop-blur-md border-rule' : 'border-transparent'
      }`}
    >
      <nav className="max-w-page mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3 whitespace-nowrap text-[16px] font-semibold tracking-[-0.01em] text-ink">
          <img src="/fighter-jet-logo.png" alt="" className="hidden min-[420px]:block h-[13px] w-auto invert opacity-90" />
          Akshay Kolwalkar
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-[15px] text-ink/70 hover:text-ink transition-colors">
              {l.label}
            </a>
          ))}
          <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary h-[38px] px-4 text-[14px]">
            Resume
          </a>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary h-[38px] px-4 text-[14px]">
            Resume
          </a>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="btn h-[38px] px-3 text-[14px]"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <ul id="mobile-menu" className="md:hidden max-w-page mx-auto px-6 pb-3">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setMenuOpen(false)} className="block py-3 text-[17px] text-ink border-b border-rule">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}

export default Nav
