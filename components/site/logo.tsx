'use client'

import Image from 'next/image'
import { useState } from 'react'
import { cn } from '@/lib/utils'

type LogoProps = {
  tone: 'black' | 'white'
  variant?: 'full' | 'symbol'
  className?: string
  priority?: boolean
}

const SIZES = {
  full: { width: 752, height: 443 },
  symbol: { width: 344, height: 443 },
} as const

export function Logo({
  tone,
  variant = 'full',
  className,
  priority,
}: LogoProps) {
  const [unavailable, setUnavailable] = useState(false)
  const { width, height } = SIZES[variant]

  if (unavailable) {
    return (
      <span
        role="img"
        aria-label="SELCT"
        className={cn(
          'inline-flex items-center justify-center whitespace-nowrap text-[clamp(0.7rem,4vw,1.25rem)] font-semibold tracking-[-0.08em] select-none',
          variant === 'full' ? 'aspect-[752/443]' : 'aspect-[344/443]',
          tone === 'black' ? 'text-ink' : 'text-paper',
          className,
        )}
      >
        {variant === 'full' ? 'SELCT' : 'S'}
      </span>
    )
  }

  return (
    <Image
      src={`/brand/selct-${variant === 'full' ? 'logo' : 'symbol'}-${tone}.png`}
      alt="SELCT"
      width={width}
      height={height}
      priority={priority}
      className={cn('h-auto select-none', className)}
      draggable={false}
      onError={() => setUnavailable(true)}
    />
  )
}
