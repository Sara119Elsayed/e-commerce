'use client'
import React from 'react'

export default function Button({ children, onClick, variant = 'primary', className = '', ...props }) {
  const cls = [
    'inline-flex items-center justify-center rounded-lg px-4 py-2.5 font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 disabled:cursor-not-allowed disabled:opacity-50',
    variant === 'primary'
      ? 'bg-emerald-700 text-white hover:bg-emerald-800'
      : 'bg-slate-100 text-slate-800 hover:bg-slate-200',
    className,
  ].filter(Boolean).join(' ')
  return (
    <button type="button" className={cls} onClick={onClick} {...props}>
      {children}
    </button>
  )
}
