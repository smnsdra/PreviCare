import { useState, useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Link,
  useLocation
} from 'react-router-dom'

import { nav, contact } from './data'
import { Home, About, Posts, Join, Contact } from './pages'
import HealthTrack from './HealthTrack'
import './styles.css'
import { Rings, Wave } from './brand'

function App() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
    scrollTo(0, 0)
  }, [pathname])

  const closer = useRef()
  const opener = useRef()

  const close = () => {
    setOpen(false)
    opener.current.focus()
  }

  useEffect(() => {
    if (!open) return

    const wide = matchMedia('(min-width: 1024px)')
    const shut = () => wide.matches && setOpen(false)
    const key = e => e.key === 'Escape' && close()

    document.body.style.overflow = 'hidden'
    closer.current.focus()

    addEventListener('keydown', key)
    wide.addEventListener('change', shut)

    return () => {
      document.body.style.overflow = ''
      removeEventListener('keydown', key)
      wide.removeEventListener('change', shut)
    }
  }, [open])

  const logoUrl = 'https://smnsdra.github.io/PreviCare/frontend/public/assets/logos/logo.svg'

  const links = nav.map(([to, n]) => (
    <NavLink
      key={to}
      to={to}
      className={({ isActive }) =>
        'rounded-full px-3 py-1.5 transition hover:bg-ice ' +
        (isActive ? 'bg-mist font-semibold' : '')
      }
    >
      {n}
    </NavLink>
  ))

  return (
    <>
      {/* Header */}
      <header className="sticky top-0 z-20 bg-sand/90 backdrop-blur-lg">
        <div className="wrap flex flex-wrap items-center gap-2 py-2">

          <Link to="/" className="mr-auto">
            <img
              src={logoUrl}
              alt="PreviCare home"
              className="h-14 w-auto object-contain"
            />
          </Link>

          <nav className="hidden text-base lg:flex lg:gap-2 xl:gap-6">
            {links}
          </nav>

          <Link
            to="/healthtrack"
            className="btn hidden sm:inline-flex"
          >
            Open HealthTrack
          </Link>

          <button
            ref={opener}
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="drawer"
            onClick={() => setOpen(true)}
            className="grid size-11 cursor-pointer place-items-center rounded-full border border-white bg-white/50 shadow-md shadow-action/10 lg:hidden"
          >
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="size-6"
              stroke="#12343B"
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              <path d="M4 7h16M9 12h11M4 17h16" />
            </svg>
          </button>

        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        id="drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={
          'fixed inset-0 z-30 transition-[visibility] duration-500 lg:hidden ' +
          (open ? 'visible' : 'invisible')
        }
      >
        <div
          onClick={close}
          className={
            'absolute inset-0 bg-ink/20 transition-opacity duration-500 ' +
            (open ? 'opacity-100' : 'opacity-0')
          }
        />

        <div
          className={
            'absolute inset-y-0 right-0 isolate flex w-[min(20rem,85vw)] flex-col gap-2 overflow-y-auto rounded-l-[2.5rem] border-l border-white/70 bg-white/40 p-5 shadow-2xl backdrop-blur-2xl transition-transform duration-500 ease-out ' +
            (open ? 'translate-x-0' : 'translate-x-full')
          }
        >
          <Rings c="-z-10 -bottom-16 -right-16 w-64 opacity-30" />

          <button
            ref={closer}
            type="button"
            aria-label="Close menu"
            onClick={close}
            className="mb-4 grid size-11 cursor-pointer place-items-center self-end rounded-full border border-white bg-white/60"
          >
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="size-6"
              stroke="#12343B"
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          <nav
            className="flex flex-col gap-1 font-display text-xl"
            onClick={() => setOpen(false)}
          >
            {links}
          </nav>

          <Link
            to="/healthtrack"
            onClick={() => setOpen(false)}
            className="btn mt-4 justify-center"
          >
            Open HealthTrack
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/healthtrack" element={<HealthTrack />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/join" element={<Join />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="mt-16">
        <Wave />

        <div className="relative isolate overflow-hidden bg-[#D6F1FA] py-8">
          <Rings c="-z-10 -right-[120px] -bottom-[140px] w-[380px] opacity-35" />

          <div className="wrap flex flex-wrap items-center justify-between gap-8">

            <img
              src={logoUrl}
              alt="PreviCare"
              className="h-auto w-[150px] object-contain"
            />

            <div className="glass !rounded-[60px_20px_60px_20px] !px-8">
              <h3>Your next small step</h3>
              <p className="my-2">
                General health information, not medical advice.
              </p>
              <Link className="btn" to="/healthtrack">
                Start check-in
              </Link>
            </div>

            <nav
              aria-label="Footer"
              className="flex w-full flex-wrap gap-6"
            >
              {nav.map(([to, n]) => (
                <Link className="hover:underline" key={to} to={to}>
                  {n}
                </Link>
              ))}
            </nav>

            <p className="flex w-full flex-wrap gap-6 text-base">
              <a href={'mailto:' + contact.email}>
                {contact.email}
              </a>

              {contact.social.map(([n, u]) => (
                <a key={n} href={u}>
                  {n}
                </a>
              ))}

              <span>© {new Date().getFullYear()} PreviCare</span>
            </p>

            <p className="w-full text-xs opacity-80">
              PreviCare initiative idea &amp; project lead: Celine Diab
              · Web development &amp; graphic design: Sedra Samman
            </p>

          </div>
        </div>
      </footer>
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
