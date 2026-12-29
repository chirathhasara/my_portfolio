import { useEffect, useState } from 'react'

interface TypingTextProps {
  text: string
  speedMs?: number
  startDelayMs?: number
  className?: string
}

export function TypingText({
  text,
  speedMs = 65,
  startDelayMs = 200,
  className = '',
}: TypingTextProps) {
  const [displayedLength, setDisplayedLength] = useState(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return text.length
    }
    return 0
  })

  useEffect(() => {
    if (displayedLength >= text.length) return

    const delay = displayedLength === 0 ? startDelayMs : speedMs
    const timer = window.setTimeout(() => {
      setDisplayedLength((prev) => Math.min(prev + 1, text.length))
    }, delay)

    return () => window.clearTimeout(timer)
  }, [displayedLength, speedMs, startDelayMs, text.length])

  const isComplete = displayedLength >= text.length

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden="true">{text.slice(0, displayedLength)}</span>
      <span
        aria-hidden="true"
        className={`ml-0.5 inline-block h-[0.9em] w-[3px] translate-y-[0.08em] bg-cyan-primary align-baseline ${
          isComplete ? 'animate-pulse' : ''
        }`}
      />
    </span>
  )
}
