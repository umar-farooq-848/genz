import React from 'react'

const Input = ({ 
  type = 'text', 
  placeholder, 
  value, 
  onChange, 
  className = '', 
  error = false,
  ...props 
}) => {
  const baseClasses = 'input-glass w-full'
  const errorClasses = error ? 'border-neon-pink focus:border-neon-pink' : ''
  const classes = `${baseClasses} ${errorClasses} ${className}`

  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={classes}
      {...props}
    />
  )
}

export default Input
