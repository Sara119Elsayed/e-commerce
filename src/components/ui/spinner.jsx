'use client'
import React from 'react'

export default function Spinner({ size = 16, className = '' }) {
  return <div className={['inline-block animate-spin rounded-full border-2 border-emerald-100 border-t-emerald-700', className].filter(Boolean).join(' ')} style={{ width: size, height: size }} aria-hidden="true" />
}
