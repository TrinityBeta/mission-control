'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function PlannerPage() {
  const [plan, setPlan] = useState<any>(null)
  const [tasks, setTasks] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/planner-data')
      .then(r => r.json())
      .then(data => {
        setPlan(data.plan)
        setTasks(data.tasks)
        setLoading(false)
      })
  }, [])

  if (loading) return <div className="p-6 text-green-400">Loading planner data...</div>

  return (
    <div className="min-h-screen bg-black p-8 font-mono text-green-400">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tighter">DAILY_PLANNER 📋</h1>
        <p className="text-green-600 text-sm">Agent planning & task tracking system</p>
      </header>

      {/* Command Buttons */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <CommandButton command="/plan today" label="Generate Today's Plan" />
        <CommandButton command="/plan review" label="Review Progress" />
        <CommandButton command="/plan carry" label="Carry Unfinished" />
        <CommandButton command="/plan standup" label="Standup Format" />
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <CommandButton command="/plan week" label="Weekly Summary" />
        <CommandButton command="/plan ship " label="Log Shipped Item" input />
        <CommandButton command="/plan block " label="Log Blocker" input />
        <CommandButton command="/plan priorities " label="Set Priorities" input />
      </div>

      {/* Current Plan */}
      {plan && (
        <div className="border border-green-500/30 bg-green-950/20 p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">Today's Plan</h2>
          <pre className="text-sm text-green-300 whitespace-pre-wrap">{plan}</pre>
        </div>
      )}

      {/* Active Tasks */}
      {tasks && (
        <div className="border border-green-500/30 bg-green-950/20 p-6">
          <h2 className="text-xl font-bold mb-4">Active Tasks</h2>
          <pre className="text-sm text-green-300 whitespace-pre-wrap">{tasks}</pre>
        </div>
      )}
    </div>
  )
}

function CommandButton({ command, label, input }: { command: string, label: string, input?: boolean }) {
  const [value, setValue] = useState('')

  const sendCommand = () => {
    const fullCommand = input ? `${command}${value}` : command
    // Send to Telegram bot via API
    fetch('/api/send-command', {
      method: 'POST',
      body: JSON.stringify({ command: fullCommand })
    })
    alert(`Sent: ${fullCommand}`)
  }

  if (input) {
    return (
      <div className="border border-green-500/30 p-3">
        <div className="text-xs text-green-600 mb-2">{label}</div>
        <div className="flex gap-2">
          <input 
            type="text" 
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Enter details..."
            className="flex-1 bg-green-950/50 border border-green-500/30 px-2 py-1 text-sm text-green-400"
          />
          <button 
            onClick={sendCommand}
            className="px-3 py-1 bg-green-500/20 border border-green-500/50 text-xs hover:bg-green-500/30"
          >
            SEND
          </button>
        </div>
      </div>
    )
  }

  return (
    <button 
      onClick={sendCommand}
      className="p-4 bg-green-500/10 border border-green-500/30 hover:bg-green-500/20 text-left"
    >
      <div className="text-xs text-green-600 mb-1">{command}</div>
      <div className="text-sm font-medium">{label}</div>
    </button>
  )
}
