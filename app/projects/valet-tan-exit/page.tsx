'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft, 
  Store, 
  Users, 
  Clock, 
  TrendingUp, 
  CheckCircle2,
  Circle,
  AlertCircle,
  FileText,
  GraduationCap,
  Calendar
} from 'lucide-react'

interface Task {
  id: string
  title: string
  completed: boolean
  priority: 'high' | 'medium' | 'low'
  category: string
}

const initialTasks: Task[] = [
  { id: '1', title: 'Document client consultation process', completed: true, priority: 'high', category: 'SOPs' },
  { id: '2', title: 'Create equipment sanitization checklist', completed: false, priority: 'high', category: 'SOPs' },
  { id: '3', title: 'Film technique training videos', completed: false, priority: 'high', category: 'Training' },
  { id: '4', title: 'Build client management system', completed: false, priority: 'medium', category: 'Systems' },
  { id: '5', title: 'Hire & train assistant', completed: false, priority: 'medium', category: 'Team' },
  { id: '6', title: 'Automate booking & reminders', completed: false, priority: 'medium', category: 'Systems' },
  { id: '7', title: 'Create color matching guide', completed: false, priority: 'low', category: 'SOPs' },
  { id: '8', title: 'Set up quality control checkpoints', completed: false, priority: 'low', category: 'SOPs' },
]

const kpis = [
  { label: 'Monthly Revenue', value: 4500, target: 3500, unit: '$' },
  { label: 'Active Clients', value: 45, target: 40, unit: '' },
  { label: 'Hours/Week', value: 20, target: 8, unit: 'h' },
  { label: 'Client Retention', value: 90, target: 85, unit: '%' },
]

export default function ValetTanExitPage() {
  const [tasks, setTasks] = useState(initialTasks)

  const toggleTask = (taskId: string) => {
    setTasks(tasks.map(t => 
      t.id === taskId ? { ...t, completed: !t.completed } : t
    ))
  }

  const completedCount = tasks.filter(t => t.completed).length
  const progress = (completedCount / tasks.length) * 100

  const tasksByCategory = tasks.reduce((acc, task) => {
    if (!acc[task.category]) acc[task.category] = []
    acc[task.category].push(task)
    return acc
  }, {} as Record<string, Task[]>)

  return (
    <div className="min-h-screen bg-black p-8 font-mono">
      {/* Header */}
      <header className="mb-8">
        <Link href="/">
          <Button variant="ghost" className="text-green-500 hover:text-green-400 hover:bg-green-500/10 mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            BACK_TO_DASHBOARD
          </Button>
        </Link>
        
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-green-500/20 border border-green-500/50 flex items-center justify-center">
            <Store className="w-8 h-8 text-green-400" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-green-400 tracking-tighter">
              VALET_TAN_EXIT
            </h1>
            <p className="text-green-600">
              Systematize spray tan business for passive operation
            </p>
          </div>
        </div>
      </header>

      {/* Status Banner */}
      <div className="mb-8 p-4 bg-green-950/30 border border-green-500/30 flex items-center gap-4">
        <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
        <div className="flex-1">
          <p className="text-green-400 font-bold">ACTIVE OPERATION</p>
          <p className="text-green-600 text-sm">
            Currently serving 45 clients. Exit strategy in progress (12% complete).
          </p>
        </div>
        <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/50">
          DELEGATION_PHASE
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* KPI Cards */}
        {kpis.map((kpi) => (
          <Card key={kpi.label} className="bg-black/50 border-green-500/30">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-green-600 text-sm">{kpi.label.toUpperCase()}</span>
                {kpi.label === 'Hours/Week' ? (
                  <Clock className="w-4 h-4 text-green-500" />
                ) : kpi.label === 'Monthly Revenue' ? (
                  <TrendingUp className="w-4 h-4 text-green-500" />
                ) : (
                  <Users className="w-4 h-4 text-green-500" />
                )}
              </div>
              <div className="flex items-end justify-between">
                <p className="text-3xl font-bold text-green-400">
                  {kpi.unit === '$' ? '$' : ''}{kpi.value.toLocaleString()}{kpi.unit === '%' ? '%' : kpi.unit === 'h' ? 'h' : ''}
                </p>
                <p className="text-green-600 text-sm mb-1">
                  target: {kpi.unit === '$' ? '$' : ''}{kpi.target.toLocaleString()}{kpi.unit === '%' ? '%' : kpi.unit === 'h' ? 'h' : ''}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Exit Strategy Tasks */}
        <Card className="bg-black/50 border-green-500/30">
          <CardHeader>
            <CardTitle className="text-green-400 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5" />
              EXIT_STRATEGY_TASKS
            </CardTitle>
            <CardDescription className="text-green-600">
              {completedCount} of {tasks.length} completed ({Math.round(progress)}%)
            </CardDescription>
            <Progress value={progress} className="h-2 mt-2 bg-green-950" />
          </CardHeader>
          <CardContent className="space-y-6">
            {Object.entries(tasksByCategory).map(([category, categoryTasks]) => (
              <div key={category}>
                <h3 className="text-green-500 text-sm font-bold mb-3 flex items-center gap-2">
                  {category === 'SOPs' && <FileText className="w-4 h-4" />}
                  {category === 'Training' && <GraduationCap className="w-4 h-4" />}
                  {category === 'Systems' && <Calendar className="w-4 h-4" />}
                  {category === 'Team' && <Users className="w-4 h-4" />}
                  {category.toUpperCase()}
                </h3>
                <div className="space-y-2">
                  {categoryTasks.map((task) => (
                    <div 
                      key={task.id}
                      className={`flex items-start gap-3 p-3 border transition-colors cursor-pointer ${
                        task.completed 
                          ? 'bg-green-950/20 border-green-500/20' 
                          : 'bg-black/30 border-green-500/30 hover:border-green-400/50'
                      }`}
                      onClick={() => toggleTask(task.id)}
                    >
                      <Checkbox 
                        checked={task.completed}
                        className="mt-0.5 border-green-500 data-[state=checked]:bg-green-500"
                      />
                      <div className="flex-1">
                        <p className={`text-sm ${task.completed ? 'text-green-600 line-through' : 'text-green-400'}`}>
                          {task.title}
                        </p>
                      </div>
                      <Badge 
                        variant="outline" 
                        className={`
                          text-xs
                          ${task.priority === 'high' ? 'border-red-500/50 text-red-400' : ''}
                          ${task.priority === 'medium' ? 'border-yellow-500/50 text-yellow-400' : ''}
                          ${task.priority === 'low' ? 'border-green-500/50 text-green-500' : ''}
                        `}
                      >
                        {task.priority}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Strategy Overview */}
        <div className="space-y-6">
          <Card className="bg-black/50 border-green-500/30">
            <CardHeader>
              <CardTitle className="text-green-400 flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                REVENUE_MODEL
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-green-950/30 border border-green-500/20">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-green-400 font-bold">Current State</span>
                  <span className="text-green-500">20 hrs/week</span>
                </div>
                <p className="text-green-600 text-sm">
                  You handle all clients personally. Revenue capped by your time.
                </p>
              </div>
              
              <div className="flex justify-center">
                <div className="text-green-500 text-2xl">↓</div>
              </div>
              
              <div className="p-4 bg-green-950/30 border border-green-500/20">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-green-400 font-bold">Target State</span>
                  <span className="text-green-500">8 hrs/week</span>
                </div>
                <p className="text-green-600 text-sm">
                  Train assistant to handle 60% of clients. You focus on VIPs & quality control.
                </p>
              </div>
              
              <div className="flex justify-center">
                <div className="text-green-500 text-2xl">↓</div>
              </div>
              
              <div className="p-4 bg-yellow-950/30 border border-yellow-500/20">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-yellow-400 font-bold">Full Exit</span>
                  <span className="text-yellow-500">2 hrs/week</span>
                </div>
                <p className="text-yellow-600 text-sm">
                  Systems run themselves. You collect profit or sell the business.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-black/50 border-green-500/30">
            <CardHeader>
              <CardTitle className="text-green-400 flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                NEXT_ACTIONS
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-3 bg-red-950/20 border border-red-500/30">
                  <p className="text-red-400 font-bold text-sm">HIGH PRIORITY</p>
                  <p className="text-red-300 text-sm">Complete equipment sanitization SOP</p>
                </div>
                <div className="p-3 bg-yellow-950/20 border border-yellow-500/30">
                  <p className="text-yellow-400 font-bold text-sm">THIS WEEK</p>
                  <p className="text-yellow-300 text-sm">Film first technique training video</p>
                </div>
                <div className="p-3 bg-green-950/20 border border-green-500/30">
                  <p className="text-green-400 font-bold text-sm">ONGOING</p>
                  <p className="text-green-300 text-sm">Maintain 90%+ client retention</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-12 pt-8 border-t border-green-500/20">
        <div className="flex items-center justify-between text-green-600 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>PROJECT ACTIVE</span>
          </div>
          <span>EST. EXIT: Q3 2026</span>
        </div>
      </footer>
    </div>
  )
}
