import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { ProjectCard } from '../components/ProjectCard'
import { ProjectModal } from '../components/ProjectModal'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { type Project, type ProjectFilter, projects } from '../data/projects'

const filters: ProjectFilter[] = ['All', 'Enterprise', 'Agentic AI', 'Full-Stack']

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const filtered =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.filterGroup === activeFilter)

  return (
    <section
      id="projects"
      className="border-t border-ocean-border/50 bg-ocean-navy/35 py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="03 / Portfolio"
              title="Featured Projects"
              subtitle="Selected enterprise, Agentic AI, and full-stack software engineering work."
            />
          </Reveal>

          {/* Animated Category Filter Tabs */}
          <Reveal className="mb-12">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap gap-1 rounded-full border border-ocean-border/80 bg-ocean-deep/80 p-1 backdrop-blur-md"
            >
              {filters.map((filter) => {
                const isActive = activeFilter === filter
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter)}
                    className={`relative cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-cyan-primary ${
                      isActive
                        ? 'text-ocean-deep'
                        : 'text-text-secondary hover:text-cyan-bright'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-full bg-cyan-primary shadow-[0_0_16px_rgba(6,182,212,0.45)]"
                      />
                    )}
                    {filter}
                  </button>
                )
              })}
            </div>
          </Reveal>
        </div>

        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => {
              const isFeatured = activeFilter === 'All' && idx === 0
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.28, delay: idx * 0.04 }}
                  className={isFeatured ? 'md:col-span-2' : ''}
                >
                  <ProjectCard
                    project={project}
                    featured={isFeatured}
                    onInspect={setSelectedProject}
                  />
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
