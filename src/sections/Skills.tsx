import {
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Layout,
  Server,
  Sparkles,
  Wrench,
} from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { SpotlightCard } from '../components/SpotlightCard'
import {
  marqueeSkills,
  type SkillItem,
  skillCategories,
} from '../data/skills'

const categoryIconMap: Record<string, typeof Code2> = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  databases: Database,
  devops: Wrench,
  concepts: BrainCircuit,
}

function SkillLogo({ skill }: { skill: SkillItem }) {
  const [imgFailed, setImgFailed] = useState(false)

  if (!skill.iconUrl || imgFailed) {
    return (
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cyan-primary/15 text-cyan-bright">
        {skill.name.includes('AI') ||
        skill.name.includes('LLM') ||
        skill.name.includes('RAG') ? (
          <Sparkles className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Cpu className="h-4 w-4" aria-hidden="true" />
        )}
      </span>
    )
  }

  return (
    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-ocean-deep/80 p-1 ring-1 ring-ocean-border/60 transition group-hover/tile:ring-cyan-primary/60">
      <img
        src={skill.iconUrl}
        alt=""
        loading="lazy"
        onError={() => setImgFailed(true)}
        className={`h-5 w-5 object-contain transition-transform duration-300 group-hover/tile:scale-110 ${
          skill.invertOnDark ? 'brightness-0 invert' : ''
        }`}
      />
    </span>
  )
}

export function Skills() {
  const [activeTab, setActiveTab] = useState<string>('all')

  const visibleCategories =
    activeTab === 'all'
      ? skillCategories
      : skillCategories.filter((group) => group.id === activeTab)

  const marqueeLoop = [...marqueeSkills, ...marqueeSkills]

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-ocean-border/50 bg-ocean-navy/35 py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="05 / Toolkit"
            title="Technical Skills"
            subtitle="Languages, frameworks, databases, infrastructure tools, and AI engineering concepts I build with."
          />
        </Reveal>

        {/* Infinite Tech Logo Marquee Ribbon */}
        <Reveal className="mb-10">
          <div className="relative overflow-hidden rounded-2xl border border-ocean-border/70 bg-ocean-deep/65 py-4 backdrop-blur-md [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="animate-marquee gap-4 pr-4">
              {marqueeLoop.map((skill, idx) => (
                <div
                  key={`${skill.name}-${idx}`}
                  className="group/tile flex items-center gap-2.5 rounded-xl border border-ocean-border/70 bg-ocean-card/70 px-4 py-2.5 text-sm font-medium text-text-primary transition hover:border-cyan-primary/60 hover:bg-ocean-card"
                >
                  <SkillLogo skill={skill} />
                  <span className="whitespace-nowrap">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Animated Category Filter Tabs */}
        <Reveal className="mb-8">
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-ocean-border/80 bg-ocean-deep/80 p-1.5 backdrop-blur-md"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'all'}
              onClick={() => setActiveTab('all')}
              className={`relative cursor-pointer rounded-xl px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-cyan-primary ${
                activeTab === 'all'
                  ? 'text-ocean-deep'
                  : 'text-text-secondary hover:text-cyan-bright'
              }`}
            >
              {activeTab === 'all' && (
                <motion.span
                  layoutId="skills-tab-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 -z-10 rounded-xl bg-cyan-primary shadow-[0_0_16px_rgba(6,182,212,0.45)]"
                />
              )}
              All
            </button>
            {skillCategories.map((group) => {
              const isActive = activeTab === group.id
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(group.id)}
                  className={`relative cursor-pointer rounded-xl px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-cyan-primary ${
                    isActive
                      ? 'text-ocean-deep'
                      : 'text-text-secondary hover:text-cyan-bright'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skills-tab-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-cyan-primary shadow-[0_0_16px_rgba(6,182,212,0.45)]"
                    />
                  )}
                  {group.shortLabel}
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Animated Skill Category Cards */}
        <motion.div
          layout
          className={`grid gap-6 ${
            activeTab === 'all' ? 'md:grid-cols-2' : 'grid-cols-1'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((group, idx) => {
              const Icon = categoryIconMap[group.id] ?? Code2
              return (
                <motion.div
                  key={group.id}
                  layout
                  initial={{ opacity: 0, y: 16, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28, delay: idx * 0.04 }}
                >
                  <SpotlightCard className="h-full p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-3 border-b border-ocean-border/60 pb-4">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex rounded-xl bg-cyan-primary/15 p-2.5 text-cyan-bright">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <h3 className="text-lg font-bold tracking-wide text-text-primary">
                          {group.category}
                        </h3>
                      </div>
                      <span className="rounded-full border border-ocean-border bg-ocean-navy/80 px-2.5 py-0.5 text-xs font-medium text-cyan-bright">
                        {group.items.length}
                      </span>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {group.items.map((skill, sIdx) => (
                        <motion.div
                          key={skill.name}
                          initial={{ opacity: 0, y: 8 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.1 }}
                          transition={{ duration: 0.22, delay: sIdx * 0.025 }}
                          whileHover={{ y: -3, scale: 1.02 }}
                          className="group/tile flex items-center gap-3 rounded-xl border border-ocean-border/80 bg-ocean-navy/75 px-3.5 py-2.5 text-sm font-medium text-text-primary/95 transition-colors hover:border-cyan-primary/70 hover:bg-ocean-navy hover:text-cyan-bright hover:shadow-[0_6px_20px_-8px_rgba(6,182,212,0.45)]"
                        >
                          <SkillLogo skill={skill} />
                          <span className="truncate">{skill.name}</span>
                        </motion.div>
                      ))}
                    </div>
                  </SpotlightCard>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
