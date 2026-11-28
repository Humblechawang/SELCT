'use client'

import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

type ButtonProps = {
  href?: string
  onClick?: () => void
  children: ReactNode
  variant?: 'solid' | 'outline' | 'signal' | 'ghost-dark'
  className?: string
  type?: 'button' | 'submit'
  disabled?: boolean
}

const VARIANTS = {
  solid: 'bg-ink text-paper hover:bg-ink-2',
  outline: 'border border-ink/25 text-ink hover:border-ink hover:bg-ink/5',
  signal: 'bg-signal text-ink hover:brightness-95',
  'ghost-dark':
    'border border-paper/25 text-paper hover:border-paper hover:bg-paper/10',
} as const

export function SiteButton({
  href,
  onClick,
  children,
  variant = 'solid',
  className,
  type = 'button',
  disabled,
}: ButtonProps) {
  const classes = cn(
    'inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 text-[0.95rem] font-medium active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50',
    VARIANTS[variant],
    className,
  )
  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    )
  }
  return (
    <button type={type} onClick={onClick} className={classes} disabled={disabled}>
      {children}
    </button>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  tone = 'light',
  className,
}: {
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
  tone?: 'light' | 'dark'
  className?: string
}) {
  return (
    <div className={cn('max-w-3xl', className)}>
      <p
        className={cn(
          'eyebrow mb-5 flex items-center gap-2',
          tone === 'dark' ? 'text-signal' : 'text-mute',
        )}
      >
        <span
          aria-hidden
          className={cn(
            'inline-block size-1.5 rounded-full',
            tone === 'dark' ? 'bg-signal' : 'bg-ink',
          )}
        />
        {eyebrow}
      </p>
      <h2
        className={cn(
          'display text-balance text-[clamp(2.1rem,5.5vw,4rem)]',
          tone === 'dark' ? 'text-paper' : 'text-ink',
        )}
      >
        {title}
      </h2>
      {lead && (
        <p
          className={cn(
            'mt-6 max-w-2xl text-pretty text-[1.05rem] leading-relaxed md:text-lg',
            tone === 'dark' ? 'text-mute-dark' : 'text-mute',
          )}
        >
          {lead}
        </p>
      )}
    </div>
  )
}

export function Tag({
  children,
  tone = 'light',
}: {
  children: ReactNode
  tone?: 'light' | 'dark' | 'signal'
}) {
  return (
    <span
      className={cn(
        'eyebrow inline-flex items-center rounded-full px-3 py-1.5',
        tone === 'light' && 'border border-ink/20 text-ink',
        tone === 'dark' && 'border border-paper/25 text-paper',
        tone === 'signal' && 'bg-signal text-ink',
      )}
    >
      {children}
    </span>
  )
}
