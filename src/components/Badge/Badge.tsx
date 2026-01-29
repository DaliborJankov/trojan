import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/utils'

type BadgeVariant = 'success' | 'error' | 'info' | 'neutral'

interface BadgeProps {
  variant?: BadgeVariant
  children: ReactNode
  className?: string
  copyToClipboard?: string
}

const variantClasses: Record<BadgeVariant, string> = {
  success: 'bg-emerald-100 text-emerald-700',
  error: 'bg-rose-100 text-rose-700',
  info: 'bg-blue-100 text-blue-700',
  neutral: 'bg-gray-100 text-gray-700',
}

const CopyIcon = () => (
  <svg
    className="ml-1 h-3 w-3"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
)

const CheckIcon = () => (
  <svg
    className="ml-1 h-3 w-3"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M20 6 9 17l-5-5" />
  </svg>
)

export const Badge = ({
  variant = 'neutral',
  children,
  className,
  copyToClipboard,
}: BadgeProps) => {
  const [copied, setCopied] = useState(false)
  const resetTimeoutRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (resetTimeoutRef.current !== null) {
        window.clearTimeout(resetTimeoutRef.current)
      }
    }
  }, [])

  const handleClick = async () => {
    if (!copyToClipboard) return

    try {
      await navigator.clipboard.writeText(copyToClipboard)
      setCopied(true)

      if (resetTimeoutRef.current !== null) {
        window.clearTimeout(resetTimeoutRef.current)
      }

      resetTimeoutRef.current = window.setTimeout(() => {
        setCopied(false)
      }, 1500)
    } catch {
      // Ignore clipboard errors (e.g. permission issues)
    }
  }

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium',
        variantClasses[variant],
        copyToClipboard && 'cursor-pointer transition-opacity hover:opacity-80',
        className,
      )}
      onClick={copyToClipboard ? handleClick : undefined}
      title={copyToClipboard ? (copied ? 'Copied' : 'Copy') : undefined}
    >
      {children}
      {copyToClipboard && (copied ? <CheckIcon /> : <CopyIcon />)}
    </span>
  )
}
