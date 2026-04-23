import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Menu, X, ChevronDown, Search } from 'lucide-react'
import { NAV_STRUCTURE } from '../../lib/categories'

function MegaDropdown({ item, onClose }) {
  if (!item.sub || item.sub.length === 0) return null

  return (
    <div className="absolute top-full left-0 w-screen max-w-4xl bg-charcoal border-t border-gold/20 shadow-2xl animate-slide-down z-50 py-8 px-8">
      <div className="grid grid-cols-3 gap-8">
        {item.sub.map((sub) => (
          <div key={sub.slug}>
            <Link
              to={`/category/${sub.slug}`}
              onClick={onClose}
              className="text-gold text-xs tracking-ultra uppercase font-sans font-semibold mb-3 block hover:text-gold-light transition-colors"
            >
              {sub.label}
            </Link>
            {sub.brands && sub.brands.length > 0 && (
              <ul className="space-y-1.5">
                {sub.brands.slice(0, 14).map((brand) => (
                  <li key={brand}>
                    <Link
                      to={`/category/${sub.slug}?brand=${encodeURIComponent(brand)}`}
                      onClick={onClose}
                      className="text-white/60 text-xs font-sans hover:text-white transition-colors"
                    >
                      {brand}
                    </Link>
                  </li>
                ))}
                {sub.brands.length > 14 && (
                  <li className="text-white/30 text-xs font-sans">
                    +{sub.brands.length - 14} more
                  </li>
                )}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState(null)
  const [mobileExpanded, setMobileExpanded] = useState(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()
  const navRef = useRef(null)
  const closeTimer = useRef(null)

  const handleMenuEnter = (slug) => {
    clearTimeout(closeTimer.current)
    setActiveMenu(slug)
  }

  const handleMenuLeave = () => {
    closeTimer.current = setTimeout(() => setActiveMenu(null), 150)
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchOpen(false)
      setSearchQuery('')
    }
  }

  useEffect(() => () => clearTimeout(closeTimer.current), [])

  return (
    <>
      {/* Top bar */}
      <div className="bg-gold text-charcoal text-center py-2 text-xs tracking-widest uppercase font-sans font-semibold">
        Free DM Consultation · WhatsApp Ordering · Premium Authenticty Guaranteed
      </div>

      {/* Main nav */}
      <header ref={navRef} className="sticky top-0 z-50 bg-charcoal shadow-md">
        <nav className="max-w-screen-2xl mx-auto px-4 md:px-8 flex items-center h-16 gap-6">

          {/* Hamburger (mobile) */}
          <button
            className="md:hidden text-white hover:text-gold transition-colors"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>

          {/* Logo */}
          <Link
            to="/"
            className="font-serif text-white tracking-ultra text-lg md:text-xl font-bold flex-shrink-0 hover:text-gold transition-colors"
          >
            MONOPOLY SHOP
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1 flex-1 ml-6 relative">
            {NAV_STRUCTURE.map((item) => (
              <div
                key={item.slug}
                className="relative"
                onMouseEnter={() => handleMenuEnter(item.slug)}
                onMouseLeave={handleMenuLeave}
              >
                {item.sub && item.sub.length > 0 ? (
                  <button className="nav-link flex items-center gap-1 px-3 py-5">
                    {item.label}
                    <ChevronDown
                      size={12}
                      className={`transition-transform duration-200 ${activeMenu === item.slug ? 'rotate-180' : ''}`}
                    />
                  </button>
                ) : (
                  <Link to={`/category/${item.slug}`} className="nav-link px-3 py-5 block">
                    {item.label}
                  </Link>
                )}

                {activeMenu === item.slug && item.sub && item.sub.length > 0 && (
                  <div onMouseEnter={() => handleMenuEnter(item.slug)} onMouseLeave={handleMenuLeave}>
                    <MegaDropdown item={item} onClose={() => setActiveMenu(null)} />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-3 ml-auto">
            {searchOpen ? (
              <form onSubmit={handleSearch} className="flex items-center">
                <input
                  autoFocus
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-white/10 text-white placeholder-white/40 text-sm font-sans px-3 py-1.5 rounded focus:outline-none focus:ring-1 focus:ring-gold w-40 md:w-56"
                />
                <button type="button" onClick={() => setSearchOpen(false)} className="ml-2 text-white/60 hover:text-gold">
                  <X size={16} />
                </button>
              </form>
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                className="text-white/70 hover:text-gold transition-colors"
                aria-label="Search"
              >
                <Search size={18} />
              </button>
            )}
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <>
          <div className="drawer-overlay" onClick={() => setMobileOpen(false)} />
          <aside className="fixed top-0 left-0 h-full w-80 max-w-[85vw] bg-charcoal z-50 animate-slide-in overflow-y-auto">
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
              <span className="font-serif text-white tracking-ultra text-base font-bold">
                MONOPOLY SHOP
              </span>
              <button onClick={() => setMobileOpen(false)} className="text-white/60 hover:text-gold">
                <X size={20} />
              </button>
            </div>

            <nav className="py-4">
              {NAV_STRUCTURE.map((item) => (
                <div key={item.slug}>
                  {item.sub && item.sub.length > 0 ? (
                    <>
                      <button
                        onClick={() => setMobileExpanded(mobileExpanded === item.slug ? null : item.slug)}
                        className="w-full flex items-center justify-between px-6 py-3.5 text-white/80 hover:text-gold text-xs tracking-widest uppercase font-sans transition-colors"
                      >
                        {item.label}
                        <ChevronDown
                          size={14}
                          className={`transition-transform ${mobileExpanded === item.slug ? 'rotate-180' : ''}`}
                        />
                      </button>
                      {mobileExpanded === item.slug && (
                        <div className="bg-white/5 pb-2">
                          {item.sub.map((sub) => (
                            <Link
                              key={sub.slug}
                              to={`/category/${sub.slug}`}
                              onClick={() => setMobileOpen(false)}
                              className="block px-10 py-2.5 text-white/60 hover:text-gold text-xs font-sans tracking-wide transition-colors"
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      to={`/category/${item.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="block px-6 py-3.5 text-white/80 hover:text-gold text-xs tracking-widest uppercase font-sans transition-colors"
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
            </nav>

            <div className="px-6 pt-4 border-t border-white/10 mt-4">
              <p className="text-white/30 text-xs font-sans">© 2024 Monopoly Shop</p>
            </div>
          </aside>
        </>
      )}
    </>
  )
}
