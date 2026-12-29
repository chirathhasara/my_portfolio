interface SectionHeadingProps {
  eyebrow?: string
  title: string
  subtitle?: string
}

export function SectionHeading({ eyebrow, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-12">
      {eyebrow && (
        <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-cyan-primary uppercase">
          <span className="h-px w-6 bg-cyan-primary/80" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-text-secondary">
          {subtitle}
        </p>
      )}
    </div>
  )
}
