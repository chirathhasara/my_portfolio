import { BookOpen, Calendar, ExternalLink, FlaskConical } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { SpotlightCard } from '../components/SpotlightCard'
import { researchItems } from '../data/research'

export function Research() {
  return (
    <section id="research" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="04 / Academia"
            title="Research & Publications"
            subtitle="Academic research in adaptive data structures, mathematical modelling, and Bayesian Optimization."
          />
        </Reveal>

        <div className="space-y-8">
          {researchItems.map((item) => (
            <Reveal key={item.id}>
              <SpotlightCard className="overflow-hidden">
                <div className="grid lg:grid-cols-12">
                  {/* Visual Panel */}
                  <div className="relative border-b border-ocean-border/70 bg-ocean-deep lg:col-span-5 lg:border-r lg:border-b-0">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      className="h-full min-h-[240px] w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ocean-deep/85 via-transparent to-transparent"
                    />
                    <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-primary/40 bg-ocean-deep/85 px-3 py-1 text-[11px] font-medium text-cyan-bright backdrop-blur-md">
                        <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                        Predictive Resizing Model
                      </span>
                      <span className="rounded-full border border-amber-400/50 bg-ocean-deep/85 px-2.5 py-1 text-[11px] font-medium text-amber-300 backdrop-blur-md">
                        {item.status}
                      </span>
                    </div>
                  </div>

                  {/* Content Panel */}
                  <div className="p-6 sm:p-8 lg:col-span-7">
                    <h3 className="text-xl font-bold text-text-primary sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                      {item.summary}
                    </p>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <div className="rounded-xl border border-ocean-border/70 bg-ocean-navy/55 p-4">
                        <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-cyan-primary uppercase">
                          <BookOpen className="h-4 w-4" aria-hidden="true" />
                          <span>Methodology</span>
                        </div>
                        <ul className="mt-3 space-y-1.5">
                          {item.topics.map((topic) => (
                            <li
                              key={topic}
                              className="flex items-start gap-2 text-xs text-text-primary/90"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-primary" />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-xl border border-ocean-border/70 bg-ocean-navy/55 p-4">
                        <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-cyan-primary uppercase">
                          <Calendar className="h-4 w-4" aria-hidden="true" />
                          <span>Conference Involvement</span>
                        </div>
                        <ul className="mt-3 space-y-3">
                          {item.conferences.map((conf) => (
                            <li
                              key={conf.acronym}
                              className="rounded-lg border border-ocean-border/60 bg-ocean-deep/60 p-3 text-xs"
                            >
                              <p className="font-semibold text-cyan-bright">
                                {conf.acronym}
                              </p>
                              <p className="mt-0.5 text-text-secondary">
                                {conf.name}
                              </p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-ocean-border/60 pt-5">
                      <div className="flex flex-wrap gap-2">
                        {item.tools.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-lg border border-ocean-border/80 bg-ocean-navy/80 px-2.5 py-1 text-xs font-medium text-text-secondary"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>

                      {item.url && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-primary transition hover:text-cyan-bright"
                        >
                          View Paper
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
