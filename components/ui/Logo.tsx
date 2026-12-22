import React from 'react'

interface LogoProps {
  className?: string
  iconOnly?: boolean
  light?: boolean
}

export default function Logo({ className = '', iconOnly = false }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span
        aria-hidden="true"
        className="w-[22px] h-[22px] rounded-md border border-[var(--border-strong)] grid place-items-center font-mono text-[11px] font-semibold text-foreground"
      >
        W
      </span>
      {!iconOnly && (
        <span className="text-[15px] font-semibold tracking-[-0.02em] text-foreground">
          WebToolkit Pro
        </span>
      )}
    </span>
  )
}
