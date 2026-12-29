import { Award, Cloud, Cpu, GraduationCap, Layers, Server, Sparkles } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { SpotlightCard } from '../components/SpotlightCard'
import { activities, certifications, education, profile } from '../data/profile'

const focusIcons = [Server, Layers, Cloud, Cpu] as const

export function About() {
  return (
    <section
      id="about"
      className="relative border-t border-ocean-border/50 bg-ocean-navy/35 py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="01 / Profile"
            title="About Me"
            subtitle="Engineering background, academic foundation, and areas of technical curiosity."
          />
        </Reveal>

        {/* Bento Grid */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Bio & Focus Areas */}
          <Reveal className="lg:col-span-7">
            <SpotlightCard className="h-full p-6 sm:p-8">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-primary/30 bg-cyan-primary/10 px-3 py-1 text-xs font-medium text-cyan-bright">
                Software Engineering & Research
              </div>
              <p className="text-base leading-relaxed text-text-primary/95 sm:text-lg">
                {profile.bio}
              </p>

              <div className="mt-8">
                <h3 className="text-xs font-semibold tracking-widest text-cyan-primary uppercase">
                  Core Engineering Focus
                </h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {profile.focusAreas.map((area, idx) => {
                    const Icon = focusIcons[idx % focusIcons.length]
                    return (
                      <div
                        key={area}
                        className="flex items-center gap-3 rounded-xl border border-ocean-border/70 bg-ocean-navy/60 px-4 py-3 text-sm text-text-primary/90 transition hover:border-cyan-primary/50"
                      >
                        <span className="inline-flex rounded-lg bg-cyan-primary/15 p-2 text-cyan-bright">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="font-medium">{area}</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Education */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <SpotlightCard className="h-full p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-cyan-primary">
                <span className="inline-flex rounded-lg bg-cyan-primary/15 p-2 text-cyan-bright">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-sm font-semibold tracking-wider text-text-primary uppercase">
                  Education
                </h3>
              </div>

              <div className="relative mt-6 space-y-6 border-l border-ocean-border/80 pl-5">
                {education.map((item) => (
                  <div key={item.institution} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-cyan-primary bg-ocean-deep"
                    />
                    <span className="inline-block rounded-md bg-cyan-primary/10 px-2 py-0.5 text-[11px] font-semibold text-cyan-bright">
                      {item.period}
                    </span>
                    <h4 className="mt-2 font-semibold text-text-primary">
                      {item.degree}
                    </h4>
                    <p className="text-sm text-text-secondary">
                      {item.institution}
                    </p>
                    {item.faculty && (
                      <p className="mt-1 text-xs text-text-secondary/80">
                        {item.faculty}
                        {item.location ? ` · ${item.location}` : ''}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Certifications */}
          <Reveal delay={0.12} className="lg:col-span-6">
            <SpotlightCard className="h-full p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex rounded-lg bg-cyan-primary/15 p-2 text-cyan-bright">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-sm font-semibold tracking-wider text-text-primary uppercase">
                  Certifications & Participation
                </h3>
              </div>
              <ul className="mt-5 space-y-4">
                {certifications.map((cert) => (
                  <li
                    key={cert.title}
                    className="rounded-xl border border-ocean-border/60 bg-ocean-navy/50 p-4"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-sm font-semibold text-text-primary">
                        {cert.title}
                      </h4>
                      <span className="text-xs font-medium text-cyan-bright">
                        {cert.organization} · {cert.year}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-text-secondary">
                      {cert.details}
                    </p>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>

          {/* Extracurricular Activities */}
          <Reveal delay={0.16} className="lg:col-span-6">
            <SpotlightCard className="h-full p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex rounded-lg bg-cyan-primary/15 p-2 text-cyan-bright">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-sm font-semibold tracking-wider text-text-primary uppercase">
                  Beyond Code
                </h3>
              </div>
              <ul className="mt-5 space-y-4">
                {activities.map((activity) => (
                  <li
                    key={activity.title}
                    className="rounded-xl border border-ocean-border/60 bg-ocean-navy/50 p-4"
                  >
                    <h4 className="text-sm font-semibold text-text-primary">
                      {activity.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-text-secondary">
                      {activity.details}
                    </p>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
