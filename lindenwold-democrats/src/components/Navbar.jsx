import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  {
    label: 'Resources',
    to: '/resources',
    children: [
      { label: 'Child & Family Resources', to: '/resources#family' },
      { label: 'Voting Information', to: '/resources#voting' },
      { label: 'Town Council Meetings', to: '/resources#council' },
    ],
  },
  {
    label: 'Community',
    to: '/community',
    children: [
      { label: 'Past Events', to: '/community/events' },
    ],
  },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-navy-950/97 backdrop-blur-md shadow-lg shadow-navy-950/30'
          : 'bg-transparent'
      }`}
    >
      {/* Top accent bar */}
      <div className="h-0.5 bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative flex items-center justify-center w-9 h-9">
              <div className="absolute inset-0 bg-gold-500 rounded-full opacity-20 group-hover:opacity-40 transition-opacity duration-300" />
              <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none">
                <circle cx="18" cy="18" r="17" stroke="#f59e0b" strokeWidth="1.5" />
                <text x="18" y="23" textAnchor="middle" fontSize="16" fill="#f59e0b" fontFamily="serif">★</text>
              </svg>
            </div>
            <div>
              <p className="font-display text-white font-bold text-base leading-tight tracking-wide">
                Lindenwold
              </p>
              <p className="text-gold-400 text-xs tracking-[0.15em] uppercase font-medium leading-tight">
                Democrats
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(item.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button className="nav-link flex items-center gap-1 text-white/80 hover:text-white px-3 py-2 rounded">
                    {item.label}
                    <ChevronDown
                      size={13}
                      className={`transition-transform duration-200 ${activeDropdown === item.label ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {activeDropdown === item.label && (
                    <div className="absolute top-full left-0 mt-1 w-52 bg-navy-900 border border-navy-700 rounded-lg shadow-xl overflow-hidden">
                      {item.children.map((child) => (
                        <NavLink
                          key={child.label}
                          to={child.to}
                          className="block px-4 py-2.5 text-sm text-white/70 hover:text-white hover:bg-navy-800 transition-colors"
                        >
                          {child.label}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `nav-link px-3 py-2 rounded ${isActive ? 'text-gold-400 active' : 'text-white/80 hover:text-white'}`
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}
            <a
              href="https://voter.svrs.nj.gov/register"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-4 px-4 py-2 bg-gold-500 hover:bg-gold-400 text-navy-950 text-sm font-semibold rounded transition-all duration-200 hover:shadow-md hover:shadow-gold-500/30 tracking-wide"
            >
              Register to Vote
            </a>
          </nav>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden bg-navy-950 border-t border-navy-800 px-4 pb-6 pt-2">
          {NAV_ITEMS.map((item) => (
            <div key={item.label}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `block py-3 text-sm border-b border-navy-800/60 ${isActive ? 'text-gold-400' : 'text-white/80'}`
                }
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
              {item.children?.map((child) => (
                <NavLink
                  key={child.label}
                  to={child.to}
                  className="block py-2.5 pl-4 text-sm text-white/50 border-b border-navy-800/40 hover:text-white/80"
                  onClick={() => setOpen(false)}
                >
                  {child.label}
                </NavLink>
              ))}
            </div>
          ))}
          <a
            href="https://voter.svrs.nj.gov/register"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 block text-center px-4 py-2.5 bg-gold-500 text-navy-950 font-semibold rounded text-sm"
          >
            Register to Vote
          </a>
        </div>
      )}
    </header>
  )
}
