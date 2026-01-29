import type { InputHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/utils'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  suffix?: ReactNode
}

export const Input = ({ label, error, prefix, suffix, className, ...rest }: InputProps) => {
  return (
    <label className="flex w-full flex-col gap-1 text-sm text-gray-700">
      {label ? <span className="font-medium text-gray-800">{label}</span> : null}
      <span
        className={cn(
          'flex items-center gap-2 rounded-md border px-3 py-2',
          error ? 'border-red-500' : 'border-gray-700',
          'bg-black focus-within:ring-2 focus-within:ring-violet-500'
        )}
      >
        {prefix}
        <input
          className={cn(
            'w-full bg-transparent text-sm text-gray-200 placeholder:text-gray-400 focus:outline-none',
            className
          )}
          {...rest}
        />
        {suffix}
      </span>
      {error ? <span className="text-xs text-red-500">{error}</span> : null}
    </label>
  )
}
