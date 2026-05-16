import { useState, useEffect } from 'react'

const NAV_LINKS = [
  { label: 'About',    href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact',  href: '#contact' },
]

function SunIcon() {
  return (
    <svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="5"/>
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  )
}

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setMenuOpen(false)

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300
          ${scrolled
            ? 'bg-white/90 dark:bg-navy-900/90 backdrop-blur-md border-b border-gray-200 dark:border-navy-700 shadow-sm'
            : 'bg-transparent border-b border-transparent'
          }`}
      >
        <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Logo */}
          <a
            href="#hero"
            onClick={close}
            className="font-mono text-lg font-semibold text-gray-900 dark:text-white shrink-0"
          >
            <span className="text-blue-600 dark:text-blue-400">&lt;</span>
            HR
            <span className="text-blue-600 dark:text-blue-400">/&gt;</span>
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1 ml-auto">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-slate-400
                             hover:text-gray-900 dark:hover:text-white rounded-lg
                             hover:bg-gray-100 dark:hover:bg-navy-700 transition-all duration-150"
                >
                  {label}
                </a>
              </li>
            ))}
            <li className="ml-2">
              <a
                href="/cv.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-sm font-semibold rounded-lg border
                           text-blue-600 dark:text-blue-400
                           border-blue-600 dark:border-blue-500
                           hover:bg-blue-600 dark:hover:bg-blue-500
                           hover:text-white dark:hover:text-white
                           transition-all duration-150"
              >
                Resume
              </a>
            </li>
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex items-center justify-center w-9 h-9 rounded-lg border
                         border-gray-200 dark:border-navy-600
                         text-gray-500 dark:text-slate-400
                         hover:text-gray-900 dark:hover:text-white
                         hover:bg-gray-100 dark:hover:bg-navy-700
                         transition-all duration-150"
            >
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(o => !o)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              className="md:hidden flex flex-col justify-center gap-1.5 w-9 h-9 rounded-lg border
                         border-gray-200 dark:border-navy-600 px-2
                         hover:bg-gray-100 dark:hover:bg-navy-700 transition-all duration-150"
            >
              <span className={`block h-px bg-gray-600 dark:bg-slate-400 transition-all duration-200 ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
              <span className={`block h-px bg-gray-600 dark:bg-slate-400 transition-all duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-px bg-gray-600 dark:bg-slate-400 transition-all duration-200 ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white dark:bg-navy-900 border-b border-gray-200 dark:border-navy-700">
            <ul className="max-w-6xl mx-auto px-6 py-3 flex flex-col gap-1">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={close}
                    className="block px-4 py-2.5 text-sm font-medium rounded-lg
                               text-gray-700 dark:text-slate-300
                               hover:text-gray-900 dark:hover:text-white
                               hover:bg-gray-100 dark:hover:bg-navy-700 transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li className="pt-2 pb-1">
                <a
                  href="/cv.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                  className="block text-center px-4 py-2.5 text-sm font-semibold rounded-lg
                             bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                >
                  Download Resume
                </a>
              </li>
            </ul>
          </div>
        )}
      </header>
    </>
  )
}
