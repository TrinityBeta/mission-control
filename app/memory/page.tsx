'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Brain, ChevronLeft, FileText } from "lucide-react"
import Link from "next/link"
import MatrixRain from "@/components/matrix-rain"

interface Memory {
  date: string
  content: string
  path: string
}

interface LongTermMemory {
  content: string
  path: string
}

interface MemoryData {
  memories: Memory[]
  longTerm: LongTermMemory | null
}

export default function MemoryPage() {
  const [view, setView] = useState<'daily' | 'long-term'>('daily')
  const [data, setData] = useState<MemoryData | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedMemory, setSelectedMemory] = useState<Memory | LongTermMemory | null>(null)

  useEffect(() => {
    fetchMemories()
  }, [])

  const fetchMemories = async () => {
    try {
      const response = await fetch('/api/memory')
      const result = await response.json()
      setData(result)
      if (result.memories.length > 0) {
        setSelectedMemory(result.memories[0])
      }
    } catch (error) {
      console.error('Failed to fetch memories:', error)
    } finally {
      setLoading(false)
    }
  }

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
                  <Brain className="h-6 w-6 matrix-glow-soft" />
                </div>
                <div>
                  <h1 className="text-xl font-bold matrix-glow-soft tracking-wider">MEMORY_BANKS.exe</h1>
                  <p className="text-sm text-[#008f11]">{`>`} Browse daily and long-term memories</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-6">
          <div className="mb-6 flex gap-2">
            <Button
              onClick={() => {
                setView('daily')
                if (data?.memories && data.memories.length > 0) {
                  setSelectedMemory(data.memories[0])
                }
              }}
              className={`${
                view === 'daily'
                  ? 'bg-[#00ff41] text-black'
                  : 'border border-[#003b00] bg-transparent text-[#00ff41] hover:bg-[#00ff41] hover:text-black'
              }`}
            >
              <Calendar className="mr-2 h-4 w-4" />
              DAILY MEMORIES
            </Button>
            <Button
              onClick={() => {
                setView('long-term')
                if (data?.longTerm) {
                  setSelectedMemory(data.longTerm)
                }
              }}
              className={`${
                view === 'long-term'
                  ? 'bg-[#00ff41] text-black'
                  : 'border border-[#003b00] bg-transparent text-[#00ff41] hover:bg-[#00ff41] hover:text-black'
              }`}
            >
              <Brain className="mr-2 h-4 w-4" />
              LONG-TERM MEMORY
            </Button>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-1">
              <Card className="matrix-card">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-[#00ff41] text-sm">
                      {view === 'daily' ? 'DAILY_LOGS' : 'LONG_TERM_STORAGE'}
                    </CardTitle>
                    <Badge variant="outline" className="border-none bg-[#00ff41]/20 text-[#00ff41]">
                      {view === 'daily' ? `${data?.memories.length || 0} ENTRIES` : '1 FILE'}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 max-h-[500px] overflow-y-auto matrix-scrollbar">
                    {loading ? (
                      <div className="text-[#008f11] text-center py-4">{`>`} Loading memories...</div>
                    ) : view === 'daily' ? (
                      data?.memories.map((memory) => (
                        <button
                          key={memory.date}
                          onClick={() => setSelectedMemory(memory)}
                          className={`w-full text-left p-3 border transition-colors ${
                            selectedMemory?.path === memory.path
                              ? 'border-[#00ff41] bg-[#00ff41]/10'
                              : 'border-[#003b00] hover:border-[#008f11]'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4 text-[#008f11]" />
                            <span className="text-[#00ff41] text-sm">{memory.date}</span>
                          </div>
                        </button>
                      ))
                    ) : data?.longTerm ? (
                      <button
                        onClick={() => setSelectedMemory(data.longTerm)}
                        className={`w-full text-left p-3 border transition-colors ${
                          selectedMemory?.path === data.longTerm.path
                            ? 'border-[#00ff41] bg-[#00ff41]/10'
                            : 'border-[#003b00] hover:border-[#008f11]'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <Brain className="h-4 w-4 text-[#008f11]" />
                          <span className="text-[#00ff41] text-sm">MEMORY.md</span>
                        </div>
                      </button>
                    ) : (
                      <div className="text-[#008f11] text-center py-4">{`>`} No memories found</div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-2">
              <Card className="matrix-card h-full">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-[#00ff41] text-sm">
                      {selectedMemory ? selectedMemory.path.split('/').pop() : 'NO_SELECTION'}
                    </CardTitle>
                    {selectedMemory && (
                      <Badge variant="outline" className="border-none bg-[#00ff41]/20 text-[#00ff41]">
                        {selectedMemory.content.length} CHARS
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  {selectedMemory ? (
                    <pre className="whitespace-pre-wrap font-mono text-sm text-[#00ff41] matrix-scrollbar overflow-y-auto max-h-[600px]">
                      {selectedMemory.content}
                    </pre>
                  ) : (
                    <div className="text-[#008f11] text-center py-12">
                      {`>`} Select a memory file to view its contents
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
