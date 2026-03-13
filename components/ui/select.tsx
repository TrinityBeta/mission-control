'use client'

import * as React from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SelectProps {
  value: string
  onValueChange: (value: string) => void
  children: React.ReactNode
  className?: string
}

interface SelectTriggerProps {
  children: React.ReactNode
  className?: string
}

interface SelectContentProps {
  children: React.ReactNode
  className?: string
}

interface SelectItemProps {
  value: string
  children: React.ReactNode
  className?: string
}

interface SelectValueProps {
  placeholder?: string
}

const SelectContext = React.createContext<{
  value: string
  onChange: (value: string) => void
  open: boolean
  setOpen: (open: boolean) => void
} | null>(null)

export function Select({ value, onValueChange, children, className }: SelectProps) {
  const [open, setOpen] = React.useState(false)
  
  return (
    <SelectContext.Provider value={{ value, onChange: onValueChange, open, setOpen }}>
      <div className={cn('relative', className)}>{children}</div>
    </SelectContext.Provider>
  )
}

export function SelectTrigger({ children, className }: SelectTriggerProps) {
  const ctx = React.useContext(SelectContext)
  if (!ctx) throw new Error('SelectTrigger must be used within Select')
  
  return (
    <button
      type="button"
      onClick={() => ctx.setOpen(!ctx.open)}
      className={cn(
        'flex items-center justify-between w-full px-3 py-2 text-sm border rounded-md bg-black/50 border-cyan-500/30 text-cyan-50 font-mono hover:border-cyan-500/50 focus:outline-none focus:ring-1 focus:ring-cyan-500',
        className
      )}
    >
      {children}
      <ChevronDown className="h-4 w-4 opacity-50" />
    </button>
  )
}

export function SelectValue({ placeholder }: SelectValueProps) {
  const ctx = React.useContext(SelectContext)
  if (!ctx) throw new Error('SelectValue must be used within Select')
  
  return <span>{ctx.value || placeholder}</span>
}

export function SelectContent({ children, className }: SelectContentProps) {
  const ctx = React.useContext(SelectContext)
  if (!ctx) throw new Error('SelectContent must be used within Select')
  
  if (!ctx.open) return null
  
  return (
    <>
      <div className="fixed inset-0 z-40" onClick={() => ctx.setOpen(false)} />
      <div className={cn(
        'absolute z-50 w-full mt-1 border rounded-md shadow-lg bg-black/90 border-cyan-500/30 max-h-60 overflow-auto',
        className
      )}>
        {children}
      </div>
    </>
  )
}

export function SelectItem({ value, children, className }: SelectItemProps) {
  const ctx = React.useContext(SelectContext)
  if (!ctx) throw new Error('SelectItem must be used within Select')
  
  return (
    <div
      onClick={() => {
        ctx.onChange(value)
        ctx.setOpen(false)
      }}
      className={cn(
        'px-3 py-2 text-sm cursor-pointer text-cyan-50 font-mono hover:bg-cyan-500/20',
        ctx.value === value && 'bg-cyan-500/30',
        className
      )}
    >
      {children}
    </div>
  )
}