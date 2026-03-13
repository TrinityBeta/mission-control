import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

const DATA_DIR = path.join(process.cwd(), '..', 'data')
const TASKS_FILE = path.join(DATA_DIR, 'tasks.json')

interface Task {
  id: string
  title: string
  description: string
  status: 'todo' | 'in-progress' | 'done'
  priority: 'low' | 'medium' | 'high'
  project?: string
  createdAt: string
  updatedAt: string
}

// Ensure data directory exists
function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true })
  }
  if (!fs.existsSync(TASKS_FILE)) {
    fs.writeFileSync(TASKS_FILE, JSON.stringify([], null, 2))
  }
}

function readTasks(): Task[] {
  ensureDataDir()
  const data = fs.readFileSync(TASKS_FILE, 'utf-8')
  return JSON.parse(data)
}

function writeTasks(tasks: Task[]) {
  ensureDataDir()
  fs.writeFileSync(TASKS_FILE, JSON.stringify(tasks, null, 2))
}

export async function GET() {
  try {
    const tasks = readTasks()
    return NextResponse.json({ tasks })
  } catch (error) {
    console.error('Error reading tasks:', error)
    return NextResponse.json({ tasks: [] })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const tasks = readTasks()
    
    const newTask: Task = {
      id: Date.now().toString(),
      title: body.title || 'Untitled Task',
      description: body.description || '',
      status: body.status || 'todo',
      priority: body.priority || 'medium',
      project: body.project || undefined,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    
    tasks.push(newTask)
    writeTasks(tasks)
    
    return NextResponse.json({ task: newTask }, { status: 201 })
  } catch (error) {
    console.error('Error creating task:', error)
    return NextResponse.json({ error: 'Failed to create task' }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json()
    const tasks = readTasks()
    
    const index = tasks.findIndex(t => t.id === body.id)
    if (index === -1) {
      return NextResponse.json({ error: 'Task not found' }, { status: 404 })
    }
    
    tasks[index] = {
      ...tasks[index],
      ...body,
      updatedAt: new Date().toISOString()
    }
    
    writeTasks(tasks)
    return NextResponse.json({ task: tasks[index] })
  } catch (error) {
    console.error('Error updating task:', error)
    return NextResponse.json({ error: 'Failed to update task' }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (!id) {
      return NextResponse.json({ error: 'Task ID required' }, { status: 400 })
    }
    
    const tasks = readTasks()
    const filtered = tasks.filter(t => t.id !== id)
    writeTasks(filtered)
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting task:', error)
    return NextResponse.json({ error: 'Failed to delete task' }, { status: 500 })
  }
}
