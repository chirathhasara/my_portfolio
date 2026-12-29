import { Briefcase, Calendar } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { SpotlightCard } from '../components/SpotlightCard'
import { experiences } from '../data/experience'

export function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="02 / Career"
            title="Experience"
            subtitle="Professional software engineering roles across enterprise platforms and full-stack web applications."
          />
        </Reveal>

        <div className="relative space-y-8 before:absolute before:left-[11px] before:top-4 before:bottom-4 before:w-px before:bg-gradient-to-b before:from-cyan-primary before:via-ocean-border before:to-transparent sm:pl-10 sm:before:left-[15px]">
          {experiences.map((exp, idx) => (
            <Reveal key={exp.id} delay={idx * 0.1}>
              <div className="relative pl-8 sm:pl-0">
                {/* Glowing timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute left-[4px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 border-cyan-bright bg-ocean-deep shadow-[0_0_12px_rgba(34,211,238,0.75)] sm:-left-[33px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-bright" />
                </span>

                <SpotlightCard className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ocean-border/60 pb-5">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex rounded-lg bg-cyan-primary/15 p-2 text-cyan-bright">
                        <Briefcase className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-heading text-lg font-bold text-text-primary">
                        {exp.company}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {exp.roles.map((role) => (
                        <span
                          key={`${exp.id}-${role.title}-badge`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-cyan-primary/30 bg-ocean-navy/80 px-3 py-1 text-xs font-medium text-cyan-bright"
                        >
                          <Calendar className="h-3 w-3" aria-hidden="true" />
                          {role.period}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Role Progression */}
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    {exp.roles.map((role, rIdx) => (
                      <div
                        key={`${exp.id}-${role.title}`}
                        className="flex items-center gap-2"
                      >
                        <h3 className="text-base font-bold text-text-primary sm:text-lg">
                          {role.title}
                        </h3>
                        {rIdx < exp.roles.length - 1 && (
                          <span className="text-xs font-medium text-text-secondary">
                            ← promoted from
                          </span>
                        )}
                      </div>
                    ))}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    {exp.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {exp.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-text-primary/90"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-primary" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-ocean-border/80 bg-ocean-navy/80 px-2.5 py-1 text-xs font-medium text-text-secondary transition hover:border-cyan-primary/60 hover:text-cyan-bright"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
