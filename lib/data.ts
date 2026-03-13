export type IncomeStream = {
  id: string
  code: string
  name: string
  status: 'not-started'|'in-progress'|'blocked'|'complete'
  progress: number
  icon?: string
}

export type MemoryBank = {
  id: string
  name: string
  description: string
  lastAccessed: string
  size: string
}

export type Automation = {
  id: string
  name: string
  status: 'running' | 'paused' | 'error'
  lastRun: string
  nextRun?: string
}

export type RevenueSummary = {
  monthToDate: number
  lastMonth: number
  trailing90Days: number
  target: number
}

export type NutritionSnapshot = {
  date: string
  calories: { current: number; target: number }
  protein: { current: number; target: number }
  carbs: { current: number; target: number }
  fats: { current: number; target: number }
  mealCount: number
}

export const incomeStreams: IncomeStream[] = [
  { id: 'is-001', code: 'SUBS', name: 'Subscription Revenue', status: 'in-progress', progress: 42, icon: 'Shield' },
  { id: 'is-002', code: 'AFF', name: 'Affiliate Revenue', status: 'not-started', progress: 0, icon: 'Link' },
  { id: 'is-003', code: 'ADS', name: 'Ad Revenue', status: 'in-progress', progress: 65, icon: 'Palette' },
]

export const memoryBanks: MemoryBank[] = [
  { id: 'mb-001', name: 'SOUL.md', description: 'Core identity & purpose', lastAccessed: '2h ago', size: '2.4 KB' },
  { id: 'mb-002', name: 'USER.md', description: 'Alessandra profile & goals', lastAccessed: '5h ago', size: '1.8 KB' },
  { id: 'mb-003', name: 'MEMORY.md', description: 'Long-term curated memories', lastAccessed: '1d ago', size: '4.2 KB' },
  { id: 'mb-004', name: 'TOOLS.md', description: 'Local environment notes', lastAccessed: '3d ago', size: '0.9 KB' },
]

export const activeAutomations: Automation[] = [
  { id: 'auto-001', name: 'Daily Fitness Log', status: 'running', lastRun: '2h ago', nextRun: 'Tomorrow 8am' },
  { id: 'auto-002', name: 'GitHub PR Monitor', status: 'running', lastRun: '15m ago', nextRun: 'In 15m' },
  { id: 'auto-003', name: 'Revenue Report', status: 'paused', lastRun: '3d ago' },
]

export const revenueSummary: RevenueSummary = {
  monthToDate: 2847,
  lastMonth: 3201,
  trailing90Days: 8934,
  target: 5000
}

export const nutritionSnapshot: NutritionSnapshot = {
  date: '2026-03-11',
  calories: { current: 840, target: 1156 },
  protein: { current: 35, target: 77 },
  carbs: { current: 6, target: 25 },
  fats: { current: 56, target: 85 },
  mealCount: 1
}

type PriorityTask = {
  id: string
  title: string
  project: string
  priority: 'critical'|'high'|'medium'|'low'
  dueDate?: string
  completed: boolean
}

export const priorityTasks: PriorityTask[] = [
  { id: 't-001', title: 'Migrate data.ts to v1 schema', project: 'MISSION_CONTROL', priority: 'critical', dueDate: '2026-03-15', completed: false },
  { id: 't-002', title: 'Add quick-add form to ADD_TASK', project: 'MISSION_CONTROL', priority: 'high', dueDate: '2026-03-18', completed: false },
  { id: 't-003', title: 'Refactor Task UI for accessibility', project: 'MISSION_CONTROL', priority: 'medium', dueDate: '2026-04-01', completed: false }
]
