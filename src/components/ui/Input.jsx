import React from 'react'
import { clsx } from 'clsx'

function Input({ 
  label, 
  error, 
  className, 
  ...props 
}) {
  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-neutral-700">
          {label}
        </label>
      )}
      <input
        className={clsx(
          'w-full px-3 py-2 border rounded-lg transition-colors',
          'focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
          error 
            ? 'border-error' 
            : 'border-neutral-300 hover:border-neutral-400',
          className
        )}
        {...props}
      />
      {error && (
        <p className="text-sm text-error">{error}</p>
      )}
    </div>
  )
}

export default Input