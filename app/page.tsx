'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  LayoutDashboard,
  Palette,
  Store,
  Download,
  Link as LinkIcon,
  Zap,
  AlertTriangle,
  CheckCircle2,
  Circle,
  Shield,
  Plus,
  Brain,
  Database,
  Wrench,
  TrendingUp,
  Clock,
  ExternalLink,
  Apple,
  MessageCircle,
  Send,
  X,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import MatrixRain from '@/components/matrix-rain'
import { incomeStreams, priorityTasks, memoryBanks, activeAutomations, revenueSummary, nutritionSnapshot } from '@/lib/data'

const iconMap: { [key: string]: React.ComponentType<{ className?: string }> } = {
  Palette,
  Store,
  Download,
  Link: LinkIcon,
  Shield,
}

interface Task {
  id: string
  title: string
  project: string
  priority: 'critical' | 'high' | 'medium' | 'low'
  dueDate?: string
  completed: boolean
}

function getStatusColor(status: string) {
  switch (status) {
    case 'active': return 'bg-green-500/20 text-green-400'
    case 'pending': return 'bg-yellow-500/20 text-yellow-400'
    case 'paused': return 'bg-red-500/20 text-red-400'
    default: return 'bg-gray-500/20 text-gray-400'
  }
}

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [newTaskProject, setNewTaskProject] = useState('MISSION_CONTROL')
  const [newTaskPriority, setNewTaskPriority] = useState<Task['priority']>('medium')
  const [editingTask, setEditingTask] = useState<string | null>(null)
  const [editTitle, setEditTitle] = useState('')
  const [taskViewMode, setTaskViewMode] = useState<'list' | 'kanban'>('list')

  // ChatPanel state
  interface ChatMessage {
    id: string
    text: string
    sender: 'user' | 'agent'
    timestamp: string
  }
  const [chatOpen, setChatOpen] = useState(false)
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { id: '1', text: 'Mission Control online. What are we building today?', sender: 'agent', timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
  ])
  const [chatInput, setChatInput] = useState('')

  // Real-time updates simulation
  const [liveIndicator, setLiveIndicator] = useState(true)
  const [lastUpdate, setLastUpdate] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveIndicator(v => !v)
      setLastUpdate(new Date())
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const sendChatMessage = () => {
    if (!chatInput.trim()) return
    const msg: ChatMessage = {
      id: Date.now().toString(),
      text: chatInput.trim(),
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
    setChatMessages([...chatMessages, msg])
    setChatInput('')
    // Simulate agent response
    setTimeout(() => {
      setChatMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        text: 'Acknowledged. Dashboard updated.',
        sender: 'agent',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }])
    }, 800)
  }

  useEffect(() => {
    const saved = localStorage.getItem('mission-control-tasks')
    if (saved) {
      setTasks(JSON.parse(saved))
    } else {
      setTasks(priorityTasks.map(t => ({ ...t, id: String(t.id) })))
    }
  }, [])

  useEffect(() => {
    if (tasks.length > 0) {
      localStorage.setItem('mission-control-tasks', JSON.stringify(tasks))
    }
  }, [tasks])

  const addTask = () => {
    if (!newTaskTitle.trim()) return
    const task: Task = {
      id: Date.now().toString(),
      title: newTaskTitle.trim(),
      project: newTaskProject,
      priority: newTaskPriority,
      completed: false
    }
    setTasks([task, ...tasks])
    setNewTaskTitle('')
  }

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id))
  }

  const startEdit = (task: Task) => {
    setEditingTask(task.id)
    setEditTitle(task.title)
  }

  const saveEdit = (id: string) => {
    if (!editTitle.trim()) return
    setTasks(tasks.map(t => t.id === id ? { ...t, title: editTitle.trim() } : t))
    setEditingTask(null)
    setEditTitle('')
  }

  const cancelEdit = () => {
    setEditingTask(null)
    setEditTitle('')
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'border-red-500/50 bg-red-950/30 text-red-200'
      case 'high': return 'border-orange-500/50 bg-orange-950/30 text-orange-200'
      case 'medium': return 'border-yellow-500/50 bg-yellow-950/30 text-yellow-200'
      case 'low': return 'border-blue-500/50 bg-blue-950/30 text-blue-200'
      default: return 'border-cyan-500/30 bg-cyan-950/30 text-cyan-200'
    }
  }

  return (
    <div className="min-h-screen bg-black text-cyan-50">
      <MatrixRain />
      <div className="relative z-10">
        <header className="border-b border-cyan-500/30 bg-black/80 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4 flex items-center gap-3">
            <LayoutDashboard className="h-6 w-6 text-cyan-400" />
            <h1 className="text-xl font-bold font-mono text-cyan-400">MISSION_CONTROL</h1>
            <div className="flex items-center gap-2 ml-auto">
              {/* Live indicator */}
              <div className={`flex items-center gap-1.5 px-2 py-1 rounded-full border border-cyan-500/30 ${liveIndicator ? 'bg-green-950/30' : 'bg-cyan-950/20'}`}>
                <span className={`h-2 w-2 rounded-full ${liveIndicator ? 'bg-green-400 animate-pulse' : 'bg-green-600'}`} />
                <span className="text-[10px] font-mono text-cyan-500/70">LIVE</span>
              </div>
              <span className="text-xs text-cyan-500/60 font-mono">
                v1.0.0 — {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
              </span>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Add Task */}
            <Card className="border-cyan-500/30 bg-black/70 backdrop-blur-sm">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2">
                  <Plus className="h-5 w-5 text-green-400" />
                  <CardTitle className="text-lg text-cyan-100 font-mono">ADD_TASK</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Input
                    placeholder="What needs to be done?"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addTask()}
                    className="bg-black/50 border-cyan-500/30 text-cyan-50 font-mono placeholder:text-cyan-500/50"
                  />
                  <div className="flex gap-2">
                    <Select value={newTaskProject} onValueChange={setNewTaskProject}>
                      <SelectTrigger className="w-[160px] bg-black/50 border-cyan-500/30 text-cyan-50 font-mono text-xs">
                        <SelectValue placeholder="Select project" />
                      </SelectTrigger>
                      <SelectContent className="bg-black/90 border-cyan-500/30">
                        <SelectItem value="MISSION_CONTROL" className="text-cyan-50 font-mono text-xs">MISSION_CONTROL</SelectItem>
                        <SelectItem value="CREDIT_REPAIR" className="text-cyan-50 font-mono text-xs">CREDIT_REPAIR</SelectItem>
                        <SelectItem value="COLORING_BOOK" className="text-cyan-50 font-mono text-xs">COLORING_BOOK</SelectItem>
                        <SelectItem value="VALET_TAN" className="text-cyan-50 font-mono text-xs">VALET_TAN</SelectItem>
                        <SelectItem value="PERSONAL" className="text-cyan-50 font-mono text-xs">PERSONAL</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={newTaskPriority} onValueChange={(v) => setNewTaskPriority(v as Task['priority'])}>
                      <SelectTrigger className="w-[120px] bg-black/50 border-cyan-500/30 text-cyan-50 font-mono text-xs">
                        <SelectValue placeholder="Priority" />
                      </SelectTrigger>
                      <SelectContent className="bg-black/90 border-cyan-500/30">
                        <SelectItem value="critical" className="text-red-400 font-mono text-xs">CRITICAL</SelectItem>
                        <SelectItem value="high" className="text-orange-400 font-mono text-xs">HIGH</SelectItem>
                        <SelectItem value="medium" className="text-yellow-400 font-mono text-xs">MEDIUM</SelectItem>
                        <SelectItem value="low" className="text-blue-400 font-mono text-xs">LOW</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button 
                      onClick={addTask}
                      disabled={!newTaskTitle.trim()}
                      className="bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/50 font-mono"
                    >
                      <Plus className="h-4 w-4 mr-1" />
                      ADD
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Priority Tasks */}
            <Card className="border-cyan-500/30 bg-black/50 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-yellow-400" />
                    <CardTitle className="text-lg text-cyan-100 font-mono">PRIORITY_TASKS</CardTitle>
                  </div>
                  <div className="flex items-center gap-3">
                    {/* View Toggle */}
                    <div className="flex items-center bg-cyan-950/30 rounded-lg border border-cyan-500/20 overflow-hidden">
                      <button
                        onClick={() => setTaskViewMode('list')}
                        className={`px-3 py-1 text-[10px] font-mono transition-colors ${
                          taskViewMode === 'list' ? 'bg-cyan-500/30 text-cyan-300' : 'text-cyan-500/50 hover:text-cyan-400'
                        }`}
                      >
                        LIST
                      </button>
                      <button
                        onClick={() => setTaskViewMode('kanban')}
                        className={`px-3 py-1 text-[10px] font-mono transition-colors ${
                          taskViewMode === 'kanban' ? 'bg-cyan-500/30 text-cyan-300' : 'text-cyan-500/50 hover:text-cyan-400'
                        }`}
                      >
                        KANBAN
                      </button>
                    </div>
                    <span className="text-xs text-cyan-500/70 font-mono">
                      {tasks.filter(t => !t.completed).length}/{tasks.length}
                    </span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {taskViewMode === 'list' ? (
                  /* List View */
                  <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
                    {tasks.length === 0 ? (
                      <p className="text-cyan-500/50 font-mono text-sm text-center py-4">No tasks. Add one above ↑</p>
                    ) : (
                      tasks.map((task) => (
                        <div
                          key={task.id}
                          className={`${getPriorityColor(task.priority)} flex items-start gap-2 rounded-lg border px-3 py-2 font-mono text-sm group`}
                        >
                          <button onClick={() => toggleTask(task.id)} className="mt-0.5 flex-shrink-0">
                            {task.completed ? (
                              <CheckCircle2 className="h-4 w-4 text-green-400" />
                            ) : (
                              <Circle className="h-4 w-4 text-cyan-500/50 hover:text-cyan-400" />
                            )}
                          </button>
                          <div className="flex-1 min-w-0">
                            {editingTask === task.id ? (
                              <div className="flex gap-2">
                                <Input
                                  value={editTitle}
                                  onChange={(e) => setEditTitle(e.target.value)}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') saveEdit(task.id)
                                    if (e.key === 'Escape') cancelEdit()
                                  }}
                                  autoFocus
                                  className="h-6 text-xs bg-black/50 border-cyan-500/30 text-cyan-50"
                                />
                                <Button size="sm" onClick={() => saveEdit(task.id)} className="h-6 px-2 text-xs">✓</Button>
                                <Button size="sm" variant="ghost" onClick={cancelEdit} className="h-6 px-2 text-xs">✕</Button>
                              </div>
                            ) : (
                              <>
                                <p onClick={() => startEdit(task)} className={`truncate cursor-pointer hover:text-cyan-300 ${task.completed ? 'line-through opacity-50' : ''}`}>
                                  {task.title}
                                </p>
                                <p className="text-xs opacity-70">
                                  {task.project} • {task.priority.toUpperCase()}
                                  {task.dueDate && ` • Due ${task.dueDate}`}
                                </p>
                              </>
                            )}
                          </div>
                          <button onClick={() => deleteTask(task.id)} className="opacity-0 group-hover:opacity-100 transition-opacity text-red-400/50 hover:text-red-400">
                            <AlertTriangle className="h-4 w-4" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                ) : (
                  /* Kanban View */
                  <div className="grid grid-cols-4 gap-2 max-h-[400px] overflow-y-auto">
                    {/* Todo Column */}
                    <div className="bg-cyan-950/20 rounded-lg border border-cyan-500/20 p-2">
                      <div className="flex items-center gap-1 mb-2">
                        <Circle className="h-3 w-3 text-cyan-400" />
                        <span className="text-[10px] font-mono text-cyan-400">TODO</span>
                        <span className="text-[10px] font-mono text-cyan-500/50 ml-auto">
                          {tasks.filter(t => !t.completed).length}
                        </span>
                      </div>
                      <div className="space-y-1.5">
                        {tasks.filter(t => !t.completed).map((task) => (
                          <div
                            key={task.id}
                            className={`${getPriorityColor(task.priority)} rounded border p-2 font-mono text-xs group cursor-pointer hover:opacity-90`}
                            onClick={() => toggleTask(task.id)}
                          >
                            <p className="truncate">{task.title}</p>
                            <p className="text-[9px] opacity-60 mt-1">{task.project}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    {/* Done Column */}
                    <div className="bg-cyan-950/20 rounded-lg border border-cyan-500/20 p-2">
                      <div className="flex items-center gap-1 mb-2">
                        <CheckCircle2 className="h-3 w-3 text-green-400" />
                        <span className="text-[10px] font-mono text-green-400">DONE</span>
                        <span className="text-[10px] font-mono text-cyan-500/50 ml-auto">
                          {tasks.filter(t => t.completed).length}
                        </span>
                      </div>
                      <div className="space-y-1.5">
                        {tasks.filter(t => t.completed).map((task) => (
                          <div
                            key={task.id}
                            className="border-green-500/30 bg-green-950/20 text-green-200/50 line-through rounded border p-2 font-mono text-xs cursor-pointer hover:opacity-80"
                            onClick={() => toggleTask(task.id)}
                          >
                            <p className="truncate">{task.title}</p>
                            <p className="text-[9px] opacity-40 mt-1">{task.project}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    {/* Priority Columns */}
                    <div className="bg-red-950/20 rounded-lg border border-red-500/20 p-2">
                      <div className="flex items-center gap-1 mb-2">
                        <AlertTriangle className="h-3 w-3 text-red-400" />
                        <span className="text-[10px] font-mono text-red-400">CRITICAL</span>
                        <span className="text-[10px] font-mono text-red-500/50 ml-auto">
                          {tasks.filter(t => t.priority === 'critical' && !t.completed).length}
                        </span>
                      </div>
                      <div className="space-y-1.5">
                        {tasks.filter(t => t.priority === 'critical' && !t.completed).map((task) => (
                          <div
                            key={task.id}
                            className="border-red-500/50 bg-red-950/30 text-red-200 rounded border p-2 font-mono text-xs cursor-pointer hover:opacity-90"
                            onClick={() => toggleTask(task.id)}
                          >
                            <p className="truncate">{task.title}</p>
                            <p className="text-[9px] opacity-60 mt-1">{task.project}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="bg-orange-950/20 rounded-lg border border-orange-500/20 p-2">
                      <div className="flex items-center gap-1 mb-2">
                        <Zap className="h-3 w-3 text-orange-400" />
                        <span className="text-[10px] font-mono text-orange-400">HIGH</span>
                        <span className="text-[10px] font-mono text-orange-500/50 ml-auto">
                          {tasks.filter(t => t.priority === 'high' && !t.completed).length}
                        </span>
                      </div>
                      <div className="space-y-1.5">
                        {tasks.filter(t => t.priority === 'high' && !t.completed).map((task) => (
                          <div
                            key={task.id}
                            className="border-orange-500/50 bg-orange-950/30 text-orange-200 rounded border p-2 font-mono text-xs cursor-pointer hover:opacity-90"
                            onClick={() => toggleTask(task.id)}
                          >
                            <p className="truncate">{task.title}</p>
                            <p className="text-[9px] opacity-60 mt-1">{task.project}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Income Streams */}
            <Card className="border-cyan-500/30 bg-black/50 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-cyan-400" />
                  <CardTitle className="text-lg text-cyan-100 font-mono">INCOME_STREAMS</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {incomeStreams.map((stream) => (
                    <div key={stream.id} className="space-y-2">
                      <div className="flex items-center justify-between font-mono text-sm">
                        <div className="flex items-center gap-2">
                          <span className="text-cyan-400">{stream.code}:</span>
                          <span className="text-cyan-100">{stream.name}</span>
                          <span className={`text-xs px-1.5 py-0.5 rounded ${getStatusColor(stream.status)}`}>{stream.status}</span>
                        </div>
                        <span className="text-cyan-500/70">{stream.progress}%</span>
                      </div>
                      <div className="h-2 bg-cyan-950 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-cyan-600 to-cyan-400 transition-all duration-500" style={{ width: `${stream.progress}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border-cyan-500/30 bg-black/50 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-yellow-400" />
                  <CardTitle className="text-lg text-cyan-100 font-mono">QUICK_ACTIONS</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {incomeStreams.map((stream) => {
                    const Icon = iconMap[stream.icon || 'Shield'] || Shield
                    return (
                      <Button
                        key={stream.id}
                        variant="outline"
                        onClick={() => alert(`${stream.code}: ${stream.name}\nStatus: ${stream.status}\nProgress: ${stream.progress}%`)}
                        className="h-auto py-3 flex flex-col items-center gap-2 border-cyan-500/30 bg-cyan-950/30 hover:bg-cyan-900/50"
                      >
                        <Icon className="h-5 w-5 text-cyan-400" />
                        <span className="font-mono text-xs text-cyan-200">{stream.code}</span>
                      </Button>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Memory Banks */}
            <Card className="border-cyan-500/30 bg-black/50 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-purple-400" />
                  <CardTitle className="text-lg text-cyan-100 font-mono">MEMORY_BANKS</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {memoryBanks.map((bank) => (
                    <div key={bank.id} className="flex items-center justify-between py-2 border-b border-cyan-500/10 last:border-0">
                      <div className="flex items-center gap-2">
                        <Database className="h-4 w-4 text-cyan-500/70" />
                        <div>
                          <p className="font-mono text-sm text-cyan-200">{bank.name}</p>
                          <p className="text-xs text-cyan-500/60">{bank.description}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-cyan-500/70 font-mono">{bank.size}</p>
                        <p className="text-[10px] text-cyan-500/50">{bank.lastAccessed}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Active Automations */}
            <Card className="border-cyan-500/30 bg-black/50 backdrop-blur-sm">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Wrench className="h-5 w-5 text-orange-400" />
                  <CardTitle className="text-lg text-cyan-100 font-mono">ACTIVE_AUTOMATIONS</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {activeAutomations.map((auto) => (
                    <div key={auto.id} className="flex items-center justify-between py-2 border-b border-cyan-500/10 last:border-0">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${auto.status === 'running' ? 'bg-green-400 animate-pulse' : auto.status === 'error' ? 'bg-red-400' : 'bg-yellow-400'}`} />
                        <span className="font-mono text-sm text-cyan-200">{auto.name}</span>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-cyan-500/70 font-mono">{auto.lastRun}</p>
                        {auto.nextRun && <p className="text-[10px] text-cyan-500/50">→ {auto.nextRun}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Revenue Summary */}
            <Card className="border-cyan-500/30 bg-black/50 backdrop-blur-sm lg:col-span-2">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-green-400" />
                  <CardTitle className="text-lg text-cyan-100 font-mono">REVENUE_SUMMARY</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-4 gap-4 mb-6">
                  <div className="text-center p-3 bg-cyan-950/30 rounded-lg border border-cyan-500/20">
                    <p className="text-2xl font-mono font-bold text-green-400">${revenueSummary.monthToDate.toLocaleString()}</p>
                    <p className="text-xs text-cyan-500/70 font-mono mt-1">MONTH TO DATE</p>
                  </div>
                  <div className="text-center p-3 bg-cyan-950/30 rounded-lg border border-cyan-500/20">
                    <p className="text-2xl font-mono font-bold text-cyan-300">${revenueSummary.lastMonth.toLocaleString()}</p>
                    <p className="text-xs text-cyan-500/70 font-mono mt-1">LAST MONTH</p>
                  </div>
                  <div className="text-center p-3 bg-cyan-950/30 rounded-lg border border-cyan-500/20">
                    <p className="text-2xl font-mono font-bold text-cyan-300">${revenueSummary.trailing90Days.toLocaleString()}</p>
                    <p className="text-xs text-cyan-500/70 font-mono mt-1">90 DAY TRAIL</p>
                  </div>
                  <div className="text-center p-3 bg-cyan-950/30 rounded-lg border border-cyan-500/20">
                    <p className="text-2xl font-mono font-bold text-purple-400">${revenueSummary.target.toLocaleString()}</p>
                    <p className="text-xs text-cyan-500/70 font-mono mt-1">MONTH TARGET</p>
                    <div className="mt-2 h-1.5 bg-cyan-950 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-purple-600 to-purple-400" style={{ width: `${Math.min(100, (revenueSummary.monthToDate / revenueSummary.target) * 100)}%` }} />
                    </div>
                    <p className="text-[10px] text-cyan-500/50 mt-1">{Math.round((revenueSummary.monthToDate / revenueSummary.target) * 100)}%</p>
                  </div>
                </div>
                {/* Revenue Trend Chart */}
                <div className="border border-cyan-500/20 rounded-lg bg-cyan-950/20 p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-cyan-500/70">12-MONTH REVENUE TREND</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-green-400 font-mono">+18.5% YoY</span>
                    </div>
                  </div>
                  <svg viewBox="0 0 400 100" className="w-full h-24">
                    {/* Grid lines */}
                    <line x1="0" y1="25" x2="400" y2="25" stroke="rgba(6,182,212,0.1)" strokeWidth="1" />
                    <line x1="0" y1="50" x2="400" y2="50" stroke="rgba(6,182,212,0.1)" strokeWidth="1" />
                    <line x1="0" y1="75" x2="400" y2="75" stroke="rgba(6,182,212,0.1)" strokeWidth="1" />
                    {/* Area under curve */}
                    <path d="M0,80 Q33,70 66,65 T133,55 T200,45 T266,40 T333,35 T400,25 L400,100 L0,100 Z" fill="url(#revenueGradient)" opacity="0.3" />
                    {/* Line */}
                    <path d="M0,80 Q33,70 66,65 T133,55 T200,45 T266,40 T333,35 T400,25" fill="none" stroke="#22d3ee" strokeWidth="2" />
                    {/* Data points */}
                    <circle cx="0" cy="80" r="3" fill="#22d3ee" />
                    <circle cx="66" cy="65" r="3" fill="#22d3ee" />
                    <circle cx="133" cy="55" r="3" fill="#22d3ee" />
                    <circle cx="200" cy="45" r="3" fill="#22d3ee" />
                    <circle cx="266" cy="40" r="3" fill="#22d3ee" />
                    <circle cx="333" cy="35" r="3" fill="#22d3ee" />
                    <circle cx="400" cy="25" r="4" fill="#4ade80" />
                    <defs>
                      <linearGradient id="revenueGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#22d3ee" />
                        <stop offset="100%" stopColor="transparent" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="flex justify-between text-[10px] text-cyan-500/50 font-mono mt-2">
                    <span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span><span>Jan</span><span>Feb</span><span>Mar</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Nutrition Tracker */}
            <Card className="border-cyan-500/30 bg-black/50 backdrop-blur-sm lg:col-span-2">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Apple className="h-5 w-5 text-red-400" />
                    <CardTitle className="text-lg text-cyan-100 font-mono">MY-FITNESS-CLAW</CardTitle>
                  </div>
                  <span className="text-xs font-mono text-cyan-500/60">{nutritionSnapshot.date} • {nutritionSnapshot.mealCount} meal(s)</span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-4 gap-4">
                  <div className="text-center p-3 bg-cyan-950/30 rounded-lg border border-cyan-500/20">
                    <p className="text-2xl font-mono font-bold text-orange-400">{nutritionSnapshot.calories.current}</p>
                    <p className="text-xs text-cyan-500/70 font-mono mt-1">CALORIES</p>
                    <p className="text-[10px] text-cyan-500/50">/ {nutritionSnapshot.calories.target}</p>
                    <div className="mt-2 h-1.5 bg-cyan-950 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-orange-600 to-orange-400" style={{ width: `${Math.min(100, (nutritionSnapshot.calories.current / nutritionSnapshot.calories.target) * 100)}%` }} />
                    </div>
                  </div>
                  <div className="text-center p-3 bg-cyan-950/30 rounded-lg border border-cyan-500/20">
                    <p className="text-2xl font-mono font-bold text-blue-400">{nutritionSnapshot.protein.current}g</p>
                    <p className="text-xs text-cyan-500/70 font-mono mt-1">PROTEIN</p>
                    <p className="text-[10px] text-cyan-500/50">/ {nutritionSnapshot.protein.target}g</p>
                    <div className="mt-2 h-1.5 bg-cyan-950 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-blue-600 to-blue-400" style={{ width: `${Math.min(100, (nutritionSnapshot.protein.current / nutritionSnapshot.protein.target) * 100)}%` }} />
                    </div>
                  </div>
                  <div className="text-center p-3 bg-cyan-950/30 rounded-lg border border-cyan-500/20">
                    <p className="text-2xl font-mono font-bold text-yellow-400">{nutritionSnapshot.carbs.current}g</p>
                    <p className="text-xs text-cyan-500/70 font-mono mt-1">NET CARBS</p>
                    <p className="text-[10px] text-cyan-500/50">/ {nutritionSnapshot.carbs.target}g</p>
                    <div className="mt-2 h-1.5 bg-cyan-950 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-yellow-600 to-yellow-400" style={{ width: `${Math.min(100, (nutritionSnapshot.carbs.current / nutritionSnapshot.carbs.target) * 100)}%` }} />
                    </div>
                  </div>
                  <div className="text-center p-3 bg-cyan-950/30 rounded-lg border border-cyan-500/20">
                    <p className="text-2xl font-mono font-bold text-pink-400">{nutritionSnapshot.fats.current}g</p>
                    <p className="text-xs text-cyan-500/70 font-mono mt-1">FATS</p>
                    <p className="text-[10px] text-cyan-500/50">/ {nutritionSnapshot.fats.target}g</p>
                    <div className="mt-2 h-1.5 bg-cyan-950 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-pink-600 to-pink-400" style={{ width: `${Math.min(100, (nutritionSnapshot.fats.current / nutritionSnapshot.fats.target) * 100)}%` }} />
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex justify-end">
                  <Link href="/nutrition" className="text-xs font-mono text-cyan-500 hover:text-cyan-300 flex items-center gap-1">
                    Open Dashboard <ExternalLink className="h-3 w-3" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>

        {/* ChatPanel */}
        <div className="fixed bottom-4 right-4 z-50">
          {!chatOpen ? (
            <Button
              onClick={() => setChatOpen(true)}
              className="h-12 w-12 rounded-full bg-cyan-600 hover:bg-cyan-500 border-2 border-cyan-400 shadow-lg shadow-cyan-500/30"
            >
              <MessageCircle className="h-5 w-5" />
            </Button>
          ) : (
            <Card className="w-80 h-96 border-cyan-500/40 bg-black/95 backdrop-blur-sm flex flex-col shadow-2xl shadow-cyan-500/20">
              <CardHeader className="pb-2 border-b border-cyan-500/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                    <CardTitle className="text-sm text-cyan-100 font-mono">TRINITY_BRIDGE</CardTitle>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => setChatOpen(false)} className="h-6 w-6 p-0">
                    <X className="h-4 w-4 text-cyan-500" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="flex-1 overflow-hidden p-0">
                <div className="h-full flex flex-col">
                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-3 space-y-2">
                    {chatMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[80%] rounded-lg px-3 py-2 text-xs font-mono ${
                            msg.sender === 'user'
                              ? 'bg-cyan-600 text-white'
                              : 'bg-cyan-950/50 border border-cyan-500/30 text-cyan-200'
                          }`}
                        >
                          <p>{msg.text}</p>
                          <p className={`text-[9px] mt-1 ${msg.sender === 'user' ? 'text-cyan-200' : 'text-cyan-500/50'}`}>
                            {msg.timestamp}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  {/* Input */}
                  <div className="p-2 border-t border-cyan-500/20 bg-cyan-950/20">
                    <div className="flex gap-2">
                      <Input
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && sendChatMessage()}
                        placeholder="Type command..."
                        className="flex-1 h-8 text-xs bg-black/50 border-cyan-500/30 text-cyan-50 placeholder:text-cyan-500/30"
                      />
                      <Button onClick={sendChatMessage} size="sm" className="h-8 px-2">
                        <Send className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
