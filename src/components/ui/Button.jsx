import React from 'react'
import { motion } from 'framer-motion'

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  disabled = false,
  loading = false,
  onClick,
  ...props 
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2'
  
  const variants = {
    primary: 'btn-primary focus:ring-electric-indigo',
    ghost: 'btn-ghost focus:ring-electric-indigo',
    outline: 'border-2 border-electric-indigo text-electric-indigo hover:bg-electric-indigo hover:text-white rounded-2xl',
    danger: 'bg-neon-pink hover:bg-red-600 text-white rounded-2xl shadow-glow-pink'
  }
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  }

  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className} ${
    disabled || loading ? 'opacity-50 cursor-not-allowed' : ''
  }`

  return (
    <motion.button
      whileHover={!disabled && !loading ? { scale: 1.02 } : {}}
      whileTap={!disabled && !loading ? { scale: 0.98 } : {}}
      className={classes}
      disabled={disabled || loading}
      onClick={onClick}
      {...props}
    >
      {loading && (
        <i className="bi bi-arrow-clockwise animate-spin mr-2"></i>
      )}
      {children}
    </motion.button>
  )
}

export default Button
