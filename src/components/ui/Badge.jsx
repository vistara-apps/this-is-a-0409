import React from 'react'
import { clsx } from 'clsx'

const variants = {
  default: 'bg-neutral-100 text-neutral-800',
  primary: 'bg-primary text-white',
  success: 'bg-success text-white',
  warning: 'bg-yellow-100 text-yellow-800',
  error: 'bg-error text-white',
  accent: 'bg-accent text-white'
}

function Badge({ children, variant = 'default', className, ...props }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}

export default Badge