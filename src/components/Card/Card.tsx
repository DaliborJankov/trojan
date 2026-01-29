import type { ReactNode } from 'react'
import { cn } from '@/utils'

type CardVariant = 'default' | 'bordered' | 'elevated'

interface CardProps {
  variant?: CardVariant
  header?: ReactNode
  footer?: ReactNode
  children: ReactNode
  className?: string
}

const variantClasses: Record<CardVariant, string> = {
  default: 'bg-black',
  bordered: 'bg-black border border-gray-700',
  elevated: 'bg-black shadow-sm border border-gray-700',
}

export const Card = ({ variant = 'bordered', header, footer, children, className }: CardProps) => {
  return (
    <div
      className={cn(
        'rounded-lg p-4',
        variantClasses[variant],
        className
      )}
    >
      {header ? <div className="mb-3 text-sm font-semibold text-gray-200">{header}</div> : null}
      <div className="text-sm text-gray-200">{children}</div>
      {footer ? <div className="mt-3 text-xs text-gray-400">{footer}</div> : null}
    </div>
  )
}
