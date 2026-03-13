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
  Palette, 
  BookOpen, 
  DollarSign, 
  TrendingUp, 
  CheckCircle2,
  Image as ImageIcon,
  Upload,
  Star,
  Zap
} from 'lucide-react'

interface Task {
  id: string
  title: string
  completed: boolean
  phase: 'design' | 'production' | 'marketing' | 'launch'
}

const initialTasks: Task[] = [
  // Design Phase
  { id: '1', title: 'Create 20 floral mandala designs', completed: true, phase: 'design' },
  { id: '2', title: 'Create 15 animal portrait designs', completed: false, phase: 'design' },
  { id: '3', title: 'Create 10 geometric pattern designs', completed: false, phase: 'design' },
  { id: '4', title: 'Create 5 themed collections (meditation, nature, etc)', completed: false, phase: 'design' },
  // Production Phase
  { id: '5', title: 'Format interiors for 8.5"x11" print', completed: false, phase: 'production' },
  { id: '6', title: 'Design book covers (5 variants)', completed: false, phase: 'production' },
  { id: '7', title: 'Write book descriptions & keywords', completed: false, phase: 'production' },
  { id: '8', title: 'Upload first 3 books to KDP', completed: false, phase: 'production' },
  // Marketing Phase
  { id: '9', title: 'Create Amazon Author Central profile', completed: false, phase: 'marketing' },
  { id: '10', title: 'Set up Pinterest for organic traffic', completed: false, phase: 'marketing' },
  { id: '11', title: 'Create 10 sample pages for social media', completed: false, phase: 'marketing' },
  // Launch Phase
  { id: '12', title: 'Launch with Amazon ads ($5/day budget)', completed: false, phase: 'launch' },
  { id: '13', title: 'Monitor & optimize first 30 days', completed: false, phase: 'launch' },
]

const books = [
  { 
    id: 1, 
    title: 'Floral Mandalas', 
    status: 'draft', 
    designs: 12, 
    pages: 0,
    cover: 'pending'
  },
  { 
    id: 2, 
    title: 'Animal Portraits', 
    status: 'planning', 
    designs: 0, 
    pages: 0,
    cover: 'pending'
  },
  { 
    id: 3, 
    title: 'Geometric Patterns', 
    status: 'planning', 
    designs: 0, 
    pages: 0,
    cover: 'pending'
  },
]

const kpis = [
  { label: 'Books Published', value: 0, target: 20 },
  { label: 'Monthly Sales', value: 0, target: 50 },
  { label: 'Designs Complete', value: 12, target: 200 },
  { label: 'Revenue', value: 0, target: 2000, prefix: '$' },
]

export default function ColoringBookPage() {
  const [tasks, setTasks] = useState(initialTasks)

  const toggleTask = (taskId: string) => {
    setTasks(tasks.map(t => 
      t.id === taskId ? { ...t, completed: !t.completed } : t
    ))
  }

  const completedCount = tasks.filter(t => t.completed).length
  const progress = (completedCount / tasks.length) * 100

  const phaseProgress = {
    design: Math.round((tasks.filter(t => t.phase === 'design' && t.completed).length / tasks.filter(t => t.phase === 'design').length) * 100),
    production: Math.round((tasks.filter(t => t.phase === 'production' && t.completed).length / tasks.filter(t => t.phase === 'production').length) * 100),
    marketing: Math.round((tasks.filter(t => t.phase === 'marketing' && t.completed).length / tasks.filter(t => t.phase === 'marketing').length) * 100),
    launch: Math.round((tasks.filter(t => t.phase === 'launch' && t.completed).length / tasks.filter(t => t.phase === 'launch').length) * 100),
  }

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
            <Palette className="w-8 h-8 text-green-400" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-green-400 tracking-tighter">
              COLORING_BOOK.ai
            </h1>
            <p className="text-green-600">
              AI-generated coloring book empire on Amazon KDP
            </p>
          </div>
        </div>
      </header>

      {/* Status Banner */}
      <div className="mb-8 p-4 bg-yellow-950/30 border border-yellow-500/30 flex items-center gap-4">
        <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse" />
        <div className="flex-1">
          <p className="text-yellow-400 font-bold">DESIGN PHASE</p>
          <p className="text-yellow-600 text-sm">
            12 designs complete. Target: 200 designs across 20 books.
          </p>
        </div>
        <Badge className="bg-green-500/20 text-green-400 border-green-500/50">
          BUILDING
        </Badge>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {kpis.map((kpi) => (
          <Card key={kpi.label} className="bg-black/50 border-green-500/30">
            <CardContent className="pt-6">
              <p className="text-green-600 text-xs mb-1">{kpi.label.toUpperCase()}</p>
              <p className="text-2xl font-bold text-green-400">
                {kpi.prefix}{kpi.value.toLocaleString()}
                <span className="text-green-600 text-sm">/{kpi.prefix}{kpi.target.toLocaleString()}</span>
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Progress Overview */}
        <Card className="bg-black/50 border-green-500/30 lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-green-400 flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              PRODUCTION_PIPELINE
            </CardTitle>
            <CardDescription className="text-green-600">
              {completedCount} of {tasks.length} tasks complete ({Math.round(progress)}%)
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Phase Progress */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {Object.entries(phaseProgress).map(([phase, pct]) => (
                <div key={phase} className="p-3 bg-green-950/20 border border-green-500/20">
                  <p className="text-green-600 text-xs mb-1">{phase.toUpperCase()}</p>
                  <p className="text-green-400 font-bold text-lg">{pct}%</p>
                  <Progress value={pct} className="h-1 mt-2 bg-green-950" />
                </div>
              ))}
            </div>

            {/* Tasks */}
            <div className="space-y-4">
              {['design', 'production', 'marketing', 'launch'].map((phase) => {
                const phaseTasks = tasks.filter(t => t.phase === phase)
                return (
                  <div key={phase}>
                    <h3 className="text-green-500 text-sm font-bold mb-3 uppercase">
                      {phase} Phase
                    </h3>
                    <div className="space-y-2">
                      {phaseTasks.map((task) => (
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
                          <p className={`text-sm ${task.completed ? 'text-green-600 line-through' : 'text-green-400'}`}>
                            {task.title}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Book Inventory */}
          <Card className="bg-black/50 border-green-500/30">
            <CardHeader>
              <CardTitle className="text-green-400 flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                BOOK_INVENTORY
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {books.map((book) => (
                <div 
                  key={book.id}
                  className="p-3 bg-green-950/20 border border-green-500/20"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-green-400 font-bold text-sm">{book.title}</span>
                    <Badge 
                      variant="outline" 
                      className={`
                        text-xs
                        ${book.status === 'draft' ? 'border-yellow-500/50 text-yellow-400' : ''}
                        ${book.status === 'planning' ? 'border-gray-500/50 text-gray-400' : ''}
                        ${book.status === 'live' ? 'border-green-500/50 text-green-400' : ''}
                      `}
                    >
                      {book.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <span className="text-green-600">
                      <ImageIcon className="w-3 h-3 inline mr-1" />
                      {book.designs} designs
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Revenue Projection */}
          <Card className="bg-black/50 border-green-500/30">
            <CardHeader>
              <CardTitle className="text-green-400 flex items-center gap-2">
                <DollarSign className="w-5 h-5" />
                REVENUE_MODEL
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-green-600">Books Published</span>
                  <span className="text-green-400">20</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-green-600">Avg Sales/Book/Month</span>
                  <span className="text-green-400">5</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-green-600">Avg Royalty</span>
                  <span className="text-green-400">$2</span>
                </div>
              </div>
              <div className="p-3 bg-green-950/30 border border-green-500/30">
                <div className="flex justify-between items-center">
                  <span className="text-green-600 text-sm">Monthly Target</span>
                  <span className="text-green-400 font-bold text-xl">$200</span>
                </div>
                <p className="text-green-600 text-xs mt-1">
                  Scales to $2000+ at 20 books × 50 sales
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-black/50 border-green-500/30">
            <CardHeader>
              <CardTitle className="text-green-400 flex items-center gap-2">
                <Zap className="w-5 h-5" />
                NEXT_ACTION
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="p-3 bg-yellow-950/20 border border-yellow-500/30">
                <p className="text-yellow-400 font-bold text-sm mb-2">THIS WEEK</p>
                <p className="text-yellow-300 text-sm">
                  Generate 8 more floral mandala designs in Midjourney
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-12 pt-8 border-t border-green-500/20">
        <div className="flex items-center justify-between text-green-600 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse" />
            <span>PROJECT BUILDING</span>
          </div>
          <span>EST. FIRST REVENUE: Q2 2026</span>
        </div>
      </footer>
    </div>
  )
}
