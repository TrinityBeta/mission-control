import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

interface MemoryFile {
  date: string
  filename: string
  content: string
  size: number
  modified: string
}

export async function GET() {
  try {
    const memoryDir = path.join(process.cwd(), '..', 'memory')
    
    // Check if directory exists
    if (!fs.existsSync(memoryDir)) {
      return NextResponse.json({ memories: [], longTerm: null })
    }

    const files = fs.readdirSync(memoryDir)
    
    // Get daily memory files (YYYY-MM-DD.md format)
    const dailyMemories: MemoryFile[] = files
      .filter(file => /^\d{4}-\d{2}-\d{2}\.md$/.test(file))
      .map(file => {
        const filePath = path.join(memoryDir, file)
        const stats = fs.statSync(filePath)
        const content = fs.readFileSync(filePath, 'utf-8')
        
        return {
          date: file.replace('.md', ''),
          filename: file,
          content,
          size: stats.size,
          modified: stats.mtime.toISOString()
        }
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

    // Get long-term memory (MEMORY.md)
    let longTermMemory: MemoryFile | null = null
    const longTermPath = path.join(memoryDir, '..', 'MEMORY.md')
    
    if (fs.existsSync(longTermPath)) {
      const stats = fs.statSync(longTermPath)
      const content = fs.readFileSync(longTermPath, 'utf-8')
      
      longTermMemory = {
        date: 'long-term',
        filename: 'MEMORY.md',
        content,
        size: stats.size,
        modified: stats.mtime.toISOString()
      }
    }

    return NextResponse.json({ 
      memories: dailyMemories,
      longTerm: longTermMemory
    })
  } catch (error) {
    console.error('Error reading memories:', error)
    return NextResponse.json(
      { error: 'Failed to read memories' },
      { status: 500 }
    )
  }
}
