import { profile } from '../data/profile'
import { SocialLinks } from './SocialLinks'

const currentYear = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-ocean-border/60 bg-ocean-deep py-10 text-sm text-text-secondary">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <div className="flex items-center gap-3">
          <a
            href="#home"
            className="font-heading text-lg font-bold text-text-primary"
          >
            CH<span className="text-cyan-primary">.</span>
          </a>
          <span aria-hidden="true" className="text-ocean-border">|</span>
          <p>&copy; {currentYear} {profile.name}</p>
        </div>
        <SocialLinks />
      </div>
    </footer>
  )
}
