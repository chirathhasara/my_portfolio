import { Check, Copy, ExternalLink, Mail, MapPin } from 'lucide-react'
import { useState } from 'react'
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { SpotlightCard } from '../components/SpotlightCard'
import { profile } from '../data/profile'

export function Contact() {
  const [copied, setCopied] = useState(false)

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="06 / Connect"
            title="Get in Touch"
            subtitle="Open to software engineering opportunities, technical collaborations, and academic research discussions."
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Direct Email */}
          <Reveal>
            <SpotlightCard className="h-full p-6">
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="inline-flex rounded-xl bg-cyan-primary/15 p-2.5 text-cyan-bright">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-text-primary">
                    Direct Email
                  </h3>
                  <p className="mt-1 break-all text-base text-text-secondary">
                    {profile.email}
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-primary px-4 py-2.5 text-sm font-semibold text-ocean-deep transition hover:bg-cyan-bright"
                  >
                    Send Email
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-ocean-border bg-ocean-navy/60 px-4 py-2.5 text-sm font-medium text-text-secondary transition hover:border-cyan-primary/70 hover:text-cyan-bright"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-cyan-bright" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* GitHub */}
          <Reveal delay={0.06}>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="block h-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-primary"
            >
              <SpotlightCard className="group h-full p-6">
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="inline-flex rounded-xl bg-cyan-primary/15 p-2.5 text-cyan-bright">
                      <GitHubIcon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-text-primary">
                      GitHub
                    </h3>
                    <p className="mt-1 text-base text-text-secondary">
                      @chirathhasara
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-primary transition group-hover:text-cyan-bright">
                    Explore Repositories
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </SpotlightCard>
            </a>
          </Reveal>

          {/* LinkedIn */}
          <Reveal delay={0.12}>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="block h-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-primary"
            >
              <SpotlightCard className="group h-full p-6">
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="inline-flex rounded-xl bg-cyan-primary/15 p-2.5 text-cyan-bright">
                      <LinkedInIcon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-text-primary">
                      LinkedIn
                    </h3>
                    <p className="mt-1 text-base text-text-secondary">
                      Chirath Hasara
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-primary transition group-hover:text-cyan-bright">
                    Connect on LinkedIn
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </SpotlightCard>
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.16} className="mt-6">
          <div className="flex items-center gap-2.5 rounded-xl border border-ocean-border/60 bg-ocean-navy/40 px-5 py-3.5 text-sm text-text-secondary">
            <MapPin className="h-4 w-4 text-cyan-primary" aria-hidden="true" />
            <span>Based in {profile.location}</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
