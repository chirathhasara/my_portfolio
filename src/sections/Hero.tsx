import { ArrowRight, ChevronDown, Code2, Cpu, MapPin, ShieldCheck } from 'lucide-react'
import { motion } from 'motion/react'
import { SocialLinks } from '../components/SocialLinks'
import { TypingText } from '../components/TypingText'
import { profile } from '../data/profile'

const floatingBadges = [
  { icon: Code2, label: 'Laravel 13 · Next.js 16' },
  { icon: ShieldCheck, label: 'UAE E-Invoicing / PEPPOL' },
  { icon: Cpu, label: 'Agentic AI & Optimization' },
] as const

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden py-20 sm:py-28 lg:py-32"
    >
      {/* Atmospheric Midnight Ocean Grid + Ambient Glows */}
      <div
        aria-hidden="true"
        className="bg-ocean-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)] opacity-60"
      />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.08, 1], opacity: [0.16, 0.24, 0.16] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-36 right-[-10%] h-[28rem] w-[28rem] rounded-full bg-cyan-primary blur-[110px]"
      />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.12, 1], opacity: [0.1, 0.18, 0.1] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="pointer-events-none absolute -bottom-24 left-[-10%] h-[24rem] w-[24rem] rounded-full bg-sky-500 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Content Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex flex-wrap items-center gap-3 text-xs font-medium"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-primary/40 bg-cyan-primary/10 px-3.5 py-1.5 text-cyan-bright backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-bright opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-bright" />
                </span>
                {profile.availability}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-ocean-border/70 bg-ocean-navy/60 px-3 py-1.5 text-text-secondary">
                <MapPin className="h-3.5 w-3.5 text-cyan-primary" aria-hidden="true" />
                {profile.location}
              </span>
            </motion.div>

            <h1 className="mt-7 min-h-[1.2em] text-4xl font-bold tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
              <TypingText text={profile.greeting} />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-4 bg-gradient-to-r from-cyan-bright via-sky-200 to-text-primary bg-clip-text font-heading text-xl font-semibold text-transparent sm:text-2xl"
            >
              {profile.heroHeadline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg"
            >
              {profile.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-cyan-primary px-6 py-3 text-sm font-semibold text-ocean-deep shadow-[0_0_25px_rgba(6,182,212,0.35)] transition hover:bg-cyan-bright hover:shadow-[0_0_32px_rgba(34,211,238,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-bright"
              >
                Explore Projects
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#contact"
                className="rounded-xl border border-ocean-border bg-ocean-navy/50 px-6 py-3 text-sm font-semibold text-text-primary backdrop-blur-sm transition hover:border-cyan-primary hover:bg-ocean-card hover:text-cyan-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-primary"
              >
                Get in Touch
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <SocialLinks showLabels className="mt-8 flex-wrap" />
            </motion.div>
          </div>

          {/* Right Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative rounded-2xl border border-ocean-border/90 bg-ocean-card/70 p-3 shadow-[0_24px_70px_-20px_rgba(6,182,212,0.28)] backdrop-blur-xl"
            >
              <div className="relative overflow-hidden rounded-xl border border-ocean-border/60 bg-gradient-to-b from-ocean-navy via-ocean-deep to-ocean-deep">
                {/* Subtle studio-lit cyan halo behind portrait */}
                <div
                  aria-hidden="true"
                  className="bg-ocean-grid pointer-events-none absolute inset-0 opacity-40"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-primary/25 blur-3xl"
                />

                <img
                  src={`${import.meta.env.BASE_URL}images/profile.png`}
                  alt="Chirath Hasara — Software Engineer"
                  className="relative z-10 mx-auto aspect-[4/4.3] w-full object-contain object-bottom pt-4 drop-shadow-[0_14px_30px_rgba(6,182,212,0.22)]"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-32 bg-gradient-to-t from-ocean-deep via-ocean-deep/75 to-transparent"
                />

                {/* Overlay Floating Stack Chips */}
                <div className="absolute inset-x-3 bottom-3 z-30 flex flex-wrap gap-2">
                  {floatingBadges.map(({ icon: Icon, label }) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-primary/30 bg-ocean-deep/85 px-2.5 py-1.5 text-[11px] font-medium text-text-primary backdrop-blur-md"
                    >
                      <Icon className="h-3.5 w-3.5 text-cyan-bright" aria-hidden="true" />
                      {label}
                    </span>
                  ))}
                </div>
              </div>

              {/* Subtle status footer bar */}
              <div className="mt-3 flex items-center justify-between px-2 py-1 text-[11px] text-text-secondary">
                <span className="font-mono text-cyan-bright/90">
                  system.status = &quot;building&quot;
                </span>
                <span>Full-Stack · AI · Research</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Subtle Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          className="mt-16 hidden justify-center lg:flex"
        >
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="inline-flex flex-col items-center gap-1 text-xs text-text-secondary transition hover:text-cyan-bright"
          >
            <span>Scroll</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="h-4 w-4 text-cyan-primary" aria-hidden="true" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
