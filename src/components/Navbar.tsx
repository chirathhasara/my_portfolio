import { Download, Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { profile } from '../data/profile'

const navItems = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'research', label: 'Research', href: '#research' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeId, setActiveId] = useState<string>('home')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 24)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null)

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-ocean-border/70 bg-ocean-deep/85 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-xl'
          : 'border-b border-transparent bg-ocean-deep/40 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
        <a
          href="#home"
          className="group inline-flex items-center gap-1 font-heading text-xl font-bold tracking-tight text-text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-primary"
        >
          <span>CH</span>
          <span className="text-cyan-primary transition-transform duration-300 group-hover:scale-125">
            .
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full border border-ocean-border/70 bg-ocean-navy/60 p-1 backdrop-blur-md md:flex"
        >
          {navItems.map((item) => {
            const isActive = activeId === item.id
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-primary ${
                  isActive
                    ? 'text-text-primary'
                    : 'text-text-secondary hover:text-cyan-bright'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full border border-cyan-primary/40 bg-cyan-primary/15"
                  />
                )}
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="hidden items-center md:flex">
          <a
            href={profile.cvUrl}
            download="Chirath_Hasara_CV.pdf"
            className="inline-flex items-center gap-1.5 rounded-full border border-cyan-primary/60 bg-cyan-primary/10 px-4 py-2 text-sm font-semibold text-cyan-bright transition hover:bg-cyan-primary hover:text-ocean-deep hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-bright"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download CV
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-ocean-border bg-ocean-navy/60 p-2 text-text-secondary transition hover:border-cyan-primary hover:text-cyan-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-primary md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="overflow-hidden border-t border-ocean-border/60 bg-ocean-deep/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {navItems.map((item) => {
                const isActive = activeId === item.id
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                      isActive
                        ? 'bg-cyan-primary/15 text-cyan-bright'
                        : 'text-text-secondary hover:bg-ocean-navy hover:text-text-primary'
                    }`}
                  >
                    {item.label}
                  </a>
                )
              })}
              <a
                href={profile.cvUrl}
                download="Chirath_Hasara_CV.pdf"
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex w-fit items-center gap-2 rounded-full border border-cyan-primary/60 bg-cyan-primary/10 px-4 py-2 text-sm font-semibold text-cyan-bright transition hover:bg-cyan-primary hover:text-ocean-deep"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download CV
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
