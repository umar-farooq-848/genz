import React from 'react'
import { Toaster } from 'react-hot-toast'

const Toast = () => {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 4000,
        style: {
          background: 'var(--card-bg)',
          color: 'var(--fg)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '16px',
          backdropFilter: 'blur(8px)',
          boxShadow: '0 8px 32px rgba(31, 38, 135, 0.37)'
        },
        success: {
          iconTheme: {
            primary: '#00FFA3',
            secondary: '#fff'
          }
        },
        error: {
          iconTheme: {
            primary: '#FF006E',
            secondary: '#fff'
          }
        }
      }}
    />
  )
}

export default Toast
