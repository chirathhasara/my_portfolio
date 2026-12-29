import { Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

interface SocialLinksProps {
  showLabels?: boolean
  className?: string
}

const links = [
  {
    label: 'GitHub',
    href: profile.github,
    icon: GitHubIcon,
    external: true,
  },
  {
    label: 'LinkedIn',
    href: profile.linkedin,
    icon: LinkedInIcon,
    external: true,
  },
  {
    label: 'Email',
    href: `mailto:${profile.email}`,
    icon: Mail,
    external: false,
  },
] as const

export function SocialLinks({ showLabels = false, className = '' }: SocialLinksProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {links.map(({ label, href, icon: Icon, external }) => (
        <a
          key={label}
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          aria-label={label}
          className="inline-flex items-center gap-2 rounded-lg border border-ocean-border bg-ocean-card/60 px-3 py-2 text-sm text-text-secondary transition hover:border-cyan-primary/70 hover:text-cyan-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-primary"
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
          {showLabels && <span>{label}</span>}
        </a>
      ))}
    </div>
  )
}
