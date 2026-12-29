import { type MouseEvent, type ReactNode, useRef } from 'react'

interface SpotlightCardProps {
  children: ReactNode
  className?: string
  onClick?: () => void
}

export function SpotlightCard({
  children,
  className = '',
  onClick,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`)
    el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`)
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className={`spotlight-card rounded-2xl border border-ocean-border/80 bg-ocean-card/75 backdrop-blur-md transition duration-300 hover:border-cyan-primary/50 hover:shadow-[0_12px_40px_-15px_rgba(6,182,212,0.22)] ${className}`}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}
