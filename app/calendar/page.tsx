'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { 
  Calendar, 
  Clock, 
  Repeat, 
  ChevronLeft,
  ChevronRight,
  Plus,
  Loader2,
  X
} from "lucide-react"
import Link from "next/link"
import MatrixRain from "@/components/matrix-rain"

interface CronJob {
  id: string
  name: string
  schedule: string
  nextRun: string
  status: 'active' | 'paused'
  payload: string
  description: string
}

interface Task {
  id: string
  title: string
  dueDate: string
  priority: 'high' | 'medium' | 'low'
  project: string
}

const mockTasks: Task[] = [
  { id: '1', title: 'Create 10 coloring book illustrations', dueDate: '2026-03-15', priority: 'high', project: 'Coloring Book' },
  { id: '2', title: 'Set up Etsy shop', dueDate: '2026-03-20', priority: 'high', project: 'Coloring Book' },
  { id: '3', title: 'Train assistant - shadow sessions', dueDate: '2026-03-30', priority: 'high', project: 'Valet Tan Exit' }
]

const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
const months = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER']

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [cronJobs, setCronJobs] = useState<CronJob[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [view, setView] = useState<'month' | 'list'>('month')
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [createLoading, setCreateLoading] = useState(false)
  const [createError, setCreateError] = useState<string | null>(null)
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    scheduleType: 'cron',
    schedule: '',
    message: '',
    enabled: true
  })

  // Fetch cron jobs from API
  useEffect(() => {
    fetchCronJobs()
  }, [])

  const fetchCronJobs = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/cron')
      const data = await response.json()
      
      if (data.jobs) {
        setCronJobs(data.jobs)
      } else {
        setCronJobs([])
      }
      
      if (data.error) {
        setError(data.error)
      }
    } catch (err) {
      setError('Failed to load cron jobs')
      setCronJobs([])
    } finally {
      setLoading(false)
    }
  }

  const getCalendarDays = () => {
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const startPadding = firstDay.getDay()
    const daysInMonth = lastDay.getDate()
    
    const days: { date: Date | null; isCurrentMonth: boolean }[] = []
    for (let i = 0; i < startPadding; i++) days.push({ date: null, isCurrentMonth: false })
    for (let i = 1; i <= daysInMonth; i++) days.push({ date: new Date(year, month, i), isCurrentMonth: true })
    return days
  }

  const getTasksForDate = (date: Date) => mockTasks.filter(task => new Date(task.dueDate).toDateString() === date.toDateString())
  const getCronJobsForDate = (date: Date) => cronJobs.filter(job => new Date(job.nextRun).toDateString() === date.toDateString())

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev)
      newDate.setMonth(prev.getMonth() + (direction === 'prev' ? -1 : 1))
      return newDate
    })
  }

  const formatSchedule = (schedule: string) => {
    if (schedule === '*/30 * * * *') return 'Every 30 min'
    if (schedule === '0 2 * * *') return 'Daily 2:00 AM'
    if (schedule === '0 9 * * 1') return 'Mon 9:00 AM'
    return schedule
  }

  const handleCreateJob = async (e: React.FormEvent) => {
    e.preventDefault()
    setCreateLoading(true)
    setCreateError(null)

    try {
      const response = await fetch('/api/cron', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create job')
      }

      // Refresh the list
      await fetchCronJobs()
      setShowCreateForm(false)
      setFormData({ name: '', scheduleType: 'cron', schedule: '', message: '', enabled: true })
    } catch (err: any) {
      setCreateError(err.message)
    } finally {
      setCreateLoading(false)
    }
  }

  const calendarDays = getCalendarDays()
  const today = new Date()

  return (
    <div className="min-h-screen bg-black text-[#00ff41] font-mono relative overflow-hidden">
      <MatrixRain />
      <div className="scanline" />
      
      <div className="relative z-10">
        <header className="border-b border-[#003b00] bg-black/90 backdrop-blur">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Link href="/">
                  <Button variant="outline" size="sm" className="border-[#003b00] text-[#00ff41] hover:bg-[#00ff41] hover:text-black">
                    <ChevronLeft className="mr-2 h-4 w-4" />BACK
                  </Button>
                </Link>
                <div className="flex h-12 w-12 items-center justify-center border border-[#00ff41] bg-[#00ff41]/10">
                  <Calendar className="h-6 w-6 matrix-glow-soft" />
                </div>
                <div>
                  <h1 className="text-xl font-bold matrix-glow-soft tracking-wider">SCHEDULER.exe</h1>
                  <p className="text-sm text-[#008f11]">{`>`} Cron jobs and scheduled tasks</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Button onClick={() => setView('month')} className={view === 'month' ? 'bg-[#00ff41] text-black' : 'border border-[#003b00] bg-transparent text-[#00ff41] hover:bg-[#00ff41] hover:text-black'} size="sm">MONTH</Button>
                <Button onClick={() => setView('list')} className={view === 'list' ? 'bg-[#00ff41] text-black' : 'border border-[#003b00] bg-transparent text-[#00ff41] hover:bg-[#00ff41] hover:text-black'} size="sm">LIST</Button>
              </div>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-6">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <Card className="matrix-card">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Button onClick={() => navigateMonth('prev')} variant="outline" size="sm" className="border-[#003b00] text-[#00ff41] hover:bg-[#00ff41] hover:text-black"><ChevronLeft className="h-4 w-4" /></Button>
                      <CardTitle className="text-[#00ff41] text-center min-w-[200px]">{months[currentDate.getMonth()]} {currentDate.getFullYear()}</CardTitle>
                      <Button onClick={() => navigateMonth('next')} variant="outline" size="sm" className="border-[#003b00] text-[#00ff41] hover:bg-[#00ff41] hover:text-black"><ChevronRight className="h-4 w-4" /></Button>
                    </div>
                    <Button 
                      onClick={() => setShowCreateForm(true)} 
                      variant="outline" 
                      size="sm" 
                      className="border-[#00ff41] text-[#00ff41] hover:bg-[#00ff41] hover:text-black"
                    >
                      <Plus className="mr-2 h-4 w-4" />NEW
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {view === 'month' ? (
                    <>
                      <div className="grid grid-cols-7 gap-1 mb-2">
                        {daysOfWeek.map(day => <div key={day} className="text-center text-xs text-[#008f11] py-2">{day}</div>)}
                      </div>
                      <div className="grid grid-cols-7 gap-1">
                        {calendarDays.map((day, idx) => {
                          const isToday = day.date?.toDateString() === today.toDateString()
                          const dayTasks = day.date ? getTasksForDate(day.date) : []
                          const dayCronJobs = day.date ? getCronJobsForDate(day.date) : []
                          const hasEvents = dayTasks.length > 0 || dayCronJobs.length > 0
                          
                          return (
                            <div key={idx} className={`min-h-[80px] border ${isToday ? 'border-[#00ff41] bg-[#00ff41]/10' : hasEvents ? 'border-[#008f11]' : 'border-[#003b00]'} p-2 ${day.isCurrentMonth ? '' : 'opacity-30'}`}>
                              {day.date && (
                                <>
                                  <div className={`text-sm ${isToday ? 'text-[#00ff41] font-bold' : 'text-[#008f11]'}`}>{day.date.getDate()}</div>
                                  {dayTasks.length > 0 && <div className="mt-1"><Badge className="bg-[#ff6600]/20 text-[#ff6600] border-none text-[10px]">{dayTasks.length} TASK</Badge></div>}
                                  {dayCronJobs.length > 0 && <div className="mt-1"><Badge className="bg-[#00ff41]/20 text-[#00ff41] border-none text-[10px]">{dayCronJobs.length} CRON</Badge></div>}
                                </>
                              )}
                            </div>
                          )
                        })}
                      </div>
                    </>
                  ) : (
                    <div className="space-y-2">
                      {(() => {
                        // Convert cron jobs to task format for display
                        const cronAsTasks: Task[] = cronJobs.map(j => ({
                          id: j.id,
                          title: j.name,
                          dueDate: j.nextRun,
                          priority: 'high' as const,
                          project: 'System'
                        }))
                        const allItems = [...mockTasks, ...cronAsTasks]
                          .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
                        return allItems.map((item, idx) => (
                          <div key={idx} className="flex items-center justify-between p-3 border border-[#003b00] hover:border-[#00ff41]">
                            <div className="flex items-center gap-3">
                              <div className={`w-2 h-2 rounded-full ${item.project === 'System' ? 'bg-[#00ff41]' : 'bg-[#ff6600]'}`} />
                              <div>
                                <div className="text-[#00ff41]">{item.title}</div>
                                <div className="text-xs text-[#008f11]">{item.project} • {item.priority}</div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-[#008f11]">{new Date(item.dueDate).toLocaleDateString()}</div>
                              <div className="text-xs text-[#003b00]">{new Date(item.dueDate).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                            </div>
                          </div>
                        ))
                      })()}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="matrix-card">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Repeat className="h-5 w-5 text-[#00ff41]" />
                      <CardTitle className="text-[#00ff41]">CRON_JOBS</CardTitle>
                    </div>
                    {loading && <Loader2 className="h-4 w-4 animate-spin text-[#00ff41]" />}
                  </div>
                </CardHeader>
                <CardContent>
                  {error ? (
                    <div className="text-xs text-[#ff6600] border border-[#ff6600] p-3">
                      {'>'} {error}<br />
                      {'>'} Run: openclaw cron list
                    </div>
                  ) : cronJobs.length === 0 ? (
                    <div className="text-xs text-[#008f11] border border-[#003b00] p-3">
                      {'>'} No cron jobs found<br />
                      {'>'} Use: openclaw cron add
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {cronJobs.map(job => (
                        <div key={job.id} className="border border-[#003b00] p-3 hover:border-[#00ff41]">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[#00ff41] font-mono text-sm">{job.name}</span>
                            <Badge className="bg-[#00ff41]/20 text-[#00ff41] border-none text-xs">{job.status}</Badge>
                          </div>
                          <div className="text-xs text-[#008f11]">{formatSchedule(job.schedule)}</div>
                          <div className="text-xs text-[#003b00] mt-1">Next: {new Date(job.nextRun).toLocaleString()}</div>
                          {job.description && job.description !== 'No description' && (
                            <div className="text-xs text-[#008f11] mt-1 truncate">{job.description}</div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card className="matrix-card">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-[#ff6600]" />
                    <CardTitle className="text-[#ff6600]">UPCOMING_TASKS</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {mockTasks.sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()).map(task => (
                      <div key={task.id} className="border border-[#003b00] p-3 hover:border-[#ff6600]">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[#ff6600] font-mono text-sm">{task.title}</span>
                          <Badge className={`border-none text-xs ${task.priority === 'high' ? 'bg-[#ff6600]/20 text-[#ff6600]' : 'bg-[#008f11]/20 text-[#008f11]'}`}>{task.priority}</Badge>
                        </div>
                        <div className="text-xs text-[#008f11]">{task.project}</div>
                        <div className="text-xs text-[#003b00] mt-1">Due: {new Date(task.dueDate).toLocaleDateString()}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>

        {/* Create Job Modal */}
        {showCreateForm && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            <Card className="matrix-card w-full max-w-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-[#00ff41]">NEW_CRON_JOB.exe</CardTitle>
                  <Button 
                    onClick={() => setShowCreateForm(false)} 
                    variant="outline" 
                    size="sm"
                    className="border-[#003b00] text-[#008f11] hover:border-[#ff6600] hover:text-[#ff6600]"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreateJob} className="space-y-4">
                  <div>
                    <label className="text-xs text-[#008f11] block mb-1">{'>'} NAME</label>
                    <Input
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="e.g., DAILY_BACKUP"
                      required
                      className="bg-black border-[#003b00] text-[#00ff41] placeholder:text-[#003b00] focus:border-[#00ff41]"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-[#008f11] block mb-1">{'>'} SCHEDULE TYPE</label>
                    <select
                      value={formData.scheduleType}
                      onChange={(e) => setFormData({...formData, scheduleType: e.target.value})}
                      className="w-full bg-black border border-[#003b00] text-[#00ff41] p-2 rounded focus:border-[#00ff41] focus:outline-none"
                    >
                      <option value="cron">Cron Expression</option>
                      <option value="every">Interval (minutes)</option>
                      <option value="at">One-time (ISO timestamp)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs text-[#008f11] block mb-1">{'>'} SCHEDULE</label>
                    <Input
                      value={formData.schedule}
                      onChange={(e) => setFormData({...formData, schedule: e.target.value})}
                      placeholder={
                        formData.scheduleType === 'cron' ? '0 9 * * 1 (Mon 9am)' :
                        formData.scheduleType === 'every' ? '30 (every 30 min)' :
                        '2026-03-06T09:00:00Z'
                      }
                      required
                      className="bg-black border-[#003b00] text-[#00ff41] placeholder:text-[#003b00] focus:border-[#00ff41]"
                    />
                    <div className="text-xs text-[#003b00] mt-1">
                      {formData.scheduleType === 'cron' && "> Format: minute hour day month weekday"}
                      {formData.scheduleType === 'every' && "> Minutes between runs"}
                      {formData.scheduleType === 'at' && "> ISO 8601 timestamp"}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-[#008f11] block mb-1">{'>'} MESSAGE / ACTION</label>
                    <Textarea
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      placeholder="What should happen when this runs?"
                      rows={3}
                      className="bg-black border-[#003b00] text-[#00ff41] placeholder:text-[#003b00] focus:border-[#00ff41]"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={formData.enabled}
                      onChange={(e) => setFormData({...formData, enabled: e.target.checked})}
                      className="accent-[#00ff41]"
                    />
                    <label className="text-xs text-[#008f11]">{'>'} ENABLED</label>
                  </div>

                  {createError && (
                    <div className="text-xs text-[#ff6600] border border-[#ff6600] p-2">
                      {'>'} ERROR: {createError}
                    </div>
                  )}

                  <div className="flex gap-2 pt-2">
                    <Button
                      type="button"
                      onClick={() => setShowCreateForm(false)}
                      variant="outline"
                      className="flex-1 border-[#003b00] text-[#008f11] hover:bg-[#003b00]"
                    >
                      CANCEL
                    </Button>
                    <Button
                      type="submit"
                      disabled={createLoading}
                      className="flex-1 bg-[#00ff41] text-black hover:bg-[#008f11] border-none"
                    >
                      {createLoading ? (
                        <><Loader2 className="mr-2 h-4 w-4 animate-spin" />CREATING...</>
                      ) : (
                        'CREATE JOB'
                      )}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
