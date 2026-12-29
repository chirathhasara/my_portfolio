import { Check, Copy, ExternalLink, Mail, MapPin, Send } from 'lucide-react'
import { type FormEvent, useState } from 'react'
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { SpotlightCard } from '../components/SpotlightCard'
import { profile } from '../data/profile'

export function Contact() {
  const [copied, setCopied] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`)
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSubmitted(true)
    window.setTimeout(() => setSubmitted(false), 4000)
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

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Direct Channels */}
          <div className="space-y-4 lg:col-span-5">
            <Reveal>
              <SpotlightCard className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="inline-flex rounded-xl bg-cyan-primary/15 p-2.5 text-cyan-bright">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-text-primary">
                      Direct Email
                    </h3>
                    <p className="mt-1 break-all text-sm text-text-secondary">
                      {profile.email}
                    </p>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-primary px-4 py-2 text-xs font-semibold text-ocean-deep transition hover:bg-cyan-bright"
                  >
                    Open Mail App
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-ocean-border bg-ocean-navy/60 px-4 py-2 text-xs font-medium text-text-secondary transition hover:border-cyan-primary/70 hover:text-cyan-bright"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-cyan-bright" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy Address
                      </>
                    )}
                  </button>
                </div>
              </SpotlightCard>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2">
              <Reveal delay={0.06}>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-primary"
                >
                  <SpotlightCard className="group flex h-full flex-col justify-between p-5">
                    <div>
                      <div className="inline-flex rounded-xl bg-cyan-primary/15 p-2.5 text-cyan-bright">
                        <GitHubIcon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-3 text-sm font-bold text-text-primary">
                        GitHub
                      </h3>
                      <p className="mt-0.5 text-xs text-text-secondary">
                        @chirathhasara
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-cyan-primary transition group-hover:text-cyan-bright">
                      Explore
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </SpotlightCard>
                </a>
              </Reveal>

              <Reveal delay={0.1}>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-primary"
                >
                  <SpotlightCard className="group flex h-full flex-col justify-between p-5">
                    <div>
                      <div className="inline-flex rounded-xl bg-cyan-primary/15 p-2.5 text-cyan-bright">
                        <LinkedInIcon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-3 text-sm font-bold text-text-primary">
                        LinkedIn
                      </h3>
                      <p className="mt-0.5 text-xs text-text-secondary">
                        Chirath Hasara
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-cyan-primary transition group-hover:text-cyan-bright">
                      Connect
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </SpotlightCard>
                </a>
              </Reveal>
            </div>

            <Reveal delay={0.14}>
              <div className="flex items-center gap-2.5 rounded-xl border border-ocean-border/60 bg-ocean-navy/40 px-4 py-3 text-xs text-text-secondary">
                <MapPin className="h-4 w-4 text-cyan-primary" aria-hidden="true" />
                <span>Based in {profile.location}</span>
              </div>
            </Reveal>
          </div>

          {/* Right Quick Message Composer */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <SpotlightCard className="h-full p-6 sm:p-8">
              <h3 className="text-lg font-bold text-text-primary">
                Send a Quick Message
              </h3>
              <p className="mt-1 text-xs text-text-secondary">
                Fill out the form to draft an email directly to {profile.email}.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-text-secondary"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-xl border border-ocean-border bg-ocean-deep/80 px-4 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/50 focus:border-cyan-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-text-secondary"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-ocean-border bg-ocean-deep/80 px-4 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/50 focus:border-cyan-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-text-secondary"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the role, project, or research topic..."
                    className="mt-1.5 w-full resize-none rounded-xl border border-ocean-border bg-ocean-deep/80 px-4 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/50 focus:border-cyan-primary focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-cyan-primary px-6 py-2.5 text-sm font-semibold text-ocean-deep shadow-[0_0_20px_rgba(6,182,212,0.3)] transition hover:bg-cyan-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-bright"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Draft Email
                  </button>

                  {submitted && (
                    <span className="text-xs font-medium text-cyan-bright">
                      Opening your email client…
                    </span>
                  )}
                </div>
              </form>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
