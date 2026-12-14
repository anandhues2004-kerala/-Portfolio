import { useState, useRef, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const sections = [
  { label: 'Home', path: '/' },
  { label: 'Education', path: '/education' },
  { label: 'Projects', path: '/projects' },
  { label: 'Contact', path: '/contact' },
]

const Header = () => {
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#090d12]/95 text-white backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Brand mark + Wordmark */}
        <Link to="/" className="group flex items-center gap-3"> 
          <span className="text-lg font-extrabold uppercase tracking-[0.18em] text-white">
            Portfolio
          </span>
        </Link>

        {/* Desktop navigation links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 lg:flex">
          {sections.map((item) => {
            const isActive = pathname === item.path
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`text-xs font-bold uppercase tracking-[0.16em] transition-colors ${
                  isActive
                    ? 'text-[#34e08a]'
                    : 'text-slate-300 hover:text-[#34e08a]'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Mint square menu button + Dropdown (hidden on large screens) */}
        <div className="relative lg:hidden" ref={menuRef}>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="flex h-10 w-10 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-sm bg-[#34e08a] text-[#090d12] transition-colors hover:bg-[#28c979] focus:outline-none focus:ring-2 focus:ring-[#34e08a] focus:ring-offset-2 focus:ring-offset-[#090d12]"
          >
            <span
              className={`block h-0.5 w-5 bg-[#090d12] transition-all duration-300 ${
                open ? 'translate-y-2 rotate-45' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-[#090d12] transition-all duration-300 ${
                open ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-[#090d12] transition-all duration-300 ${
                open ? '-translate-y-2 -rotate-45' : ''
              }`}
            />
          </button>

          {open && (
            <ul className="absolute right-0 top-full mt-3 min-w-52 overflow-hidden rounded-md border border-white/10 bg-[#0f1620] py-2 shadow-2xl">
              {sections.map((item) => {
                const isActive = pathname === item.path
                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                        isActive
                          ? 'bg-[#34e08a]/15 text-[#34e08a]'
                          : 'text-slate-200 hover:bg-white/5 hover:text-[#34e08a]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#34e08a]" />
                      )}
                    </Link>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
