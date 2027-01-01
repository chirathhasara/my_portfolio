import { ArrowUpRight, ExternalLink, Lock } from 'lucide-react'
import type { Project } from '../data/projects'
import { GitHubIcon } from './BrandIcons'
import { SpotlightCard } from './SpotlightCard'

interface ProjectCardProps {
  project: Project
  featured?: boolean
  onInspect: (project: Project) => void
}

const statusStyles: Record<Project['status'], string> = {
  Production: 'border-cyan-primary/60 bg-ocean-deep/85 text-cyan-bright',
  Completed: 'border-emerald-400/50 bg-ocean-deep/85 text-emerald-300',
  'In progress': 'border-amber-400/50 bg-ocean-deep/85 text-amber-300',
  Concept: 'border-ocean-border bg-ocean-deep/85 text-text-secondary',
}

export function ProjectCard({
  project,
  featured = false,
  onInspect,
}: ProjectCardProps) {
  return (
    <SpotlightCard className="group h-full">
      <div
        className={
          featured
            ? 'grid h-full md:grid-cols-12'
            : 'flex h-full flex-col'
        }
      >
        {/* Cover Artwork */}
        <div
          className={`relative overflow-hidden bg-ocean-deep ${
            featured
              ? 'aspect-[16/10] border-b border-ocean-border/70 md:col-span-5 md:aspect-auto md:h-full md:border-r md:border-b-0'
              : 'aspect-[16/9] w-full shrink-0 border-b border-ocean-border/70'
          }`}
        >
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ocean-deep/90 via-ocean-deep/20 to-transparent"
          />
          <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
            <span className="rounded-full border border-ocean-border/80 bg-ocean-deep/80 px-3 py-1 text-xs font-semibold tracking-wide text-cyan-bright backdrop-blur-md">
              {project.category}
            </span>
            <span
              className={`rounded-full border px-3 py-1 text-xs font-medium backdrop-blur-md ${statusStyles[project.status]}`}
            >
              {project.status}
            </span>
          </div>
        </div>

        {/* Card Body */}
        <div
          className={`flex flex-1 flex-col justify-between p-6 ${
            featured ? 'sm:p-8 md:col-span-7' : ''
          }`}
        >
          <div>
            <h3
              className={`font-bold text-text-primary transition group-hover:text-cyan-bright ${
                featured ? 'text-2xl' : 'text-xl'
              }`}
            >
              {project.title}
            </h3>
            <p className="mt-2.5 text-base leading-relaxed text-text-secondary">
              {project.summary}
            </p>

            {featured && (
              <ul className="mt-4 space-y-1.5">
                {project.highlights.slice(0, 2).map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-text-primary/85"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-6">
            <div className="flex flex-wrap gap-2">
              {project.stack.slice(0, featured ? 7 : 5).map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-ocean-border/80 bg-ocean-navy/80 px-2.5 py-1 text-xs font-medium text-text-secondary"
                >
                  {tech}
                </span>
              ))}
              {!featured && project.stack.length > 5 && (
                <span className="rounded-md border border-ocean-border/60 bg-ocean-navy/60 px-2.5 py-1 text-xs font-medium text-cyan-bright">
                  +{project.stack.length - 5}
                </span>
              )}
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-ocean-border/60 pt-4">
              <button
                type="button"
                onClick={() => onInspect(project)}
                className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-cyan-primary transition hover:text-cyan-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-primary"
              >
                Inspect Details
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-3 text-sm">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} source code`}
                    className="text-text-secondary transition hover:text-cyan-bright"
                  >
                    <GitHubIcon className="h-4 w-4" />
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} live demo`}
                    className="text-text-secondary transition hover:text-cyan-bright"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                {project.note && !project.githubUrl && !project.liveUrl && (
                  <span className="inline-flex items-center gap-1 text-xs text-text-secondary/80">
                    <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    Private
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </SpotlightCard>
  )
}
