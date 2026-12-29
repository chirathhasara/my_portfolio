import { BrainCircuit, Code2, Database, Layout, Server, Wrench } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { SpotlightCard } from '../components/SpotlightCard'
import { skillCategories } from '../data/skills'

const categoryIcons = [Code2, Layout, Server, Database, Wrench, BrainCircuit] as const

export function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-ocean-border/50 bg-ocean-navy/35 py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="05 / Toolkit"
            title="Technical Skills"
            subtitle="Languages, frameworks, databases, infrastructure tools, and engineering concepts."
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((group, idx) => {
            const Icon = categoryIcons[idx % categoryIcons.length]
            return (
              <Reveal key={group.category} delay={idx * 0.05}>
                <SpotlightCard className="h-full p-6">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex rounded-xl bg-cyan-primary/15 p-2.5 text-cyan-bright">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-sm font-bold tracking-wide text-text-primary">
                      {group.category}
                    </h3>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-ocean-border/80 bg-ocean-navy/80 px-2.5 py-1 text-xs font-medium text-text-primary/90 transition hover:border-cyan-primary/70 hover:bg-cyan-primary/10 hover:text-cyan-bright"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
