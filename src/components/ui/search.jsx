'use client'
import React from 'react'
import Button from './button'

export default function Search({ value, onChange, onSearch, placeholder = 'Search...', className = '' }) {
  const handleKey = (e) => {
    if (e.key === 'Enter' && onSearch) onSearch()
  }

  return (
    <div className={['flex w-full gap-2', className].filter(Boolean).join(' ')}>
      <input className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" value={value} onChange={onChange} onKeyDown={handleKey} placeholder={placeholder} />
      <Button onClick={onSearch}>Search</Button>
    </div>
  )
}
