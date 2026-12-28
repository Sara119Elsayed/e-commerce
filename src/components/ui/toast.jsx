'use client'
import React, { useEffect } from 'react'

export default function Toast({ message, type = 'info', visible = true, onClose, autoHide = 3000 }) {
  useEffect(() => {
    if (!visible) return
    if (autoHide && onClose) {
      const id = setTimeout(onClose, autoHide)
      return () => clearTimeout(id)
    }
  }, [visible, autoHide, onClose])

  if (!visible) return null

  const tone = type === 'success'
    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
    : type === 'error'
      ? 'border-rose-200 bg-rose-50 text-rose-900'
      : 'border-sky-200 bg-sky-50 text-sky-900';

  return (
    <div className={`flex items-center justify-between gap-4 rounded-xl border p-4 shadow-lg ${tone}`} role="status">
      <div>{message}</div>
      <button className="rounded-md px-2 py-1 text-lg leading-none opacity-70 hover:bg-black/5 hover:opacity-100" onClick={onClose} aria-label="close">
        ×
      </button>
    </div>
  )
}
