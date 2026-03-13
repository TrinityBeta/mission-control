import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

const DATA_DIR = path.join(process.cwd(), '..', 'data')
const PROJECTS_FILE = path.join(DATA_DIR, 'projects.json')

interface Project {
  id: string
  name: string
  description: string
  status: 'active' | 'paused' | 'completed' | 'archived'
  category: string
  createdAt: string
  updatedAt: string
}

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true })
  }
  if (!fs.existsSync(PROJECTS_FILE)) {
    fs.writeFileSync(PROJECTS_FILE, JSON.stringify([], null, 2))
  }
}

function readProjects(): Project[] {
  ensureDataDir()
  const data = fs.readFileSync(PROJECTS_FILE, 'utf-8')
  return JSON.parse(data)
}

function writeProjects(projects: Project[]) {
  ensureDataDir()
  fs.writeFileSync(PROJECTS_FILE, JSON.stringify(projects, null, 2))
}

export async function GET() {
  try {
    const projects = readProjects()
    return NextResponse.json({ projects })
  } catch (error) {
    console.error('Error reading projects:', error)
    return NextResponse.json({ projects: [] })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const projects = readProjects()
    
    const newProject: Project = {
      id: Date.now().toString(),
      name: body.name || 'Untitled Project',
      description: body.description || '',
      status: body.status || 'active',
      category: body.category || 'general',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    
    projects.push(newProject)
    writeProjects(projects)
    
    return NextResponse.json({ project: newProject }, { status: 201 })
  } catch (error) {
    console.error('Error creating project:', error)
    return NextResponse.json({ error: 'Failed to create project' }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json()
    const projects = readProjects()
    
    const index = projects.findIndex(p => p.id === body.id)
    if (index === -1) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 })
    }
    
    projects[index] = {
      ...projects[index],
      ...body,
      updatedAt: new Date().toISOString()
    }
    
    writeProjects(projects)
    return NextResponse.json({ project: projects[index] })
  } catch (error) {
    console.error('Error updating project:', error)
    return NextResponse.json({ error: 'Failed to update project' }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (!id) {
      return NextResponse.json({ error: 'Project ID required' }, { status: 400 })
    }
    
    const projects = readProjects()
    const filtered = projects.filter(p => p.id !== id)
    writeProjects(filtered)
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting project:', error)
    return NextResponse.json({ error: 'Failed to delete project' }, { status: 500 })
  }
}
