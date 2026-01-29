import { cn } from '@/utils'

interface SkeletonProps {
  variant?: 'text' | 'circular' | 'rectangular'
  width?: number | string
  height?: number | string
  className?: string
}

export const Skeleton = ({
  variant = 'text',
  width = '100%',
  height = '1em',
  className,
}: SkeletonProps) => {
  const shapeClasses =
    variant === 'circular'
      ? 'rounded-full'
      : variant === 'rectangular'
        ? 'rounded-md'
        : 'rounded'

  return (
    <span
      className={cn(
        'inline-block animate-pulse bg-gray-200',
        shapeClasses,
        className
      )}
      style={{ width, height }}
    />
  )
}
