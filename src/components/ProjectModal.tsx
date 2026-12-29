import { ExternalLink, Lock, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect } from 'react'
import type { Project } from '../data/projects'
import { GitHubIcon } from './BrandIcons'

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ocean-deep/80 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-ocean-border bg-ocean-card shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-ocean-border bg-ocean-deep">
              <img
                src={project.image}
                alt={project.imageAlt}
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ocean-card via-transparent to-transparent"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute right-4 top-4 inline-flex cursor-pointer items-center justify-center rounded-full border border-ocean-border bg-ocean-deep/85 p-2 text-text-secondary backdrop-blur-md transition hover:border-cyan-primary hover:text-cyan-bright focus-visible:outline-2 focus-visible:outline-cyan-primary"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold tracking-wider text-cyan-primary uppercase">
                  {project.category}
                </span>
                <span className="text-ocean-border">·</span>
                <span className="rounded-full border border-cyan-primary/40 bg-cyan-primary/10 px-2.5 py-0.5 font-medium text-cyan-bright">
                  {project.status}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 text-2xl font-bold text-text-primary"
              >
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                {project.summary}
              </p>

              <div className="mt-6">
                <h4 className="text-xs font-semibold tracking-wider text-cyan-primary uppercase">
                  Key Highlights & Scope
                </h4>
                <ul className="mt-3 space-y-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-text-primary/90"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="text-xs font-semibold tracking-wider text-cyan-primary uppercase">
                  Technology Stack
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-ocean-border bg-ocean-navy px-2.5 py-1 text-xs font-medium text-text-primary/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ocean-border/60 pt-5">
                <div className="flex flex-wrap items-center gap-4 text-sm">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-cyan-primary px-4 py-2 text-xs font-semibold text-ocean-deep transition hover:bg-cyan-bright"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      View Source
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-cyan-primary/60 px-4 py-2 text-xs font-semibold text-cyan-bright transition hover:bg-cyan-primary/15"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      Live Demo
                    </a>
                  )}
                  {project.note && !project.githubUrl && !project.liveUrl && (
                    <span className="inline-flex items-center gap-1.5 text-xs text-text-secondary">
                      <Lock className="h-3.5 w-3.5 text-cyan-primary" aria-hidden="true" />
                      {project.note}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="cursor-pointer rounded-lg border border-ocean-border px-4 py-2 text-xs font-medium text-text-secondary transition hover:border-cyan-primary hover:text-text-primary"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
