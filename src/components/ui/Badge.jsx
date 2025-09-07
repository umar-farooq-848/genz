import React from 'react'

const Badge = ({ children, variant = 'default', className = '' }) => {
  const variants = {
    default: 'bg-electric-indigo text-white',
    success: 'bg-neon-green text-soft-black',
    warning: 'bg-cyber-yellow text-soft-black',
    danger: 'bg-neon-pink text-white',
    outline: 'border border-electric-indigo text-electric-indigo bg-transparent'
  }

  const classes = `inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${variants[variant]} ${className}`

  return (
    <span className={classes}>
      {children}
    </span>
  )
}

export default Badge
