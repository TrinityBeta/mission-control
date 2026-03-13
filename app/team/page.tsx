'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Users, 
  Terminal,
  Target,
  Zap,
  Brain,
  Bot,
  Radio,
  Activity
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import MatrixRain from "@/components/matrix-rain"

interface Agent {
  id: string
  name: string
  role: string
  status: "active" | "idle" | "offline"
  type: "primary" | "subagent"
  description: string
  capabilities: string[]
  lastActive?: string
}

const missionStatement = {
  title: "MISSION",
  statement: "Build residual income streams that make money while you sleep. Turn time into leverage through digital products, content compounding, affiliate systems, automated funnels, and AI-powered automation.",
  target: "Retire by early 2027",
  maxTime: "4 hours/day on income projects",
  focus: "Efficiency over hustle culture"
}

const agents: Agent[] = [
  {
    id: "trinity",
    name: "TRINITY",
    role: "Primary Orchestrator",
    status: "active",
    type: "primary",
    description: "Main assistant for wealth-building operations. Coordinates subagents, manages workspace, handles complex reasoning.",
    capabilities: ["Task orchestration", "Code generation", "Strategic planning", "Memory management"],
    lastActive: "Just now"
  },
  {
    id: "groq",
    name: "GROQ-8B",
    role: "Fast Response Unit",
    status: "active",
    type: "subagent",
    description: "Lightweight subagent for quick Q\u0026A, calculations, and routine tasks. Cost-effective for simple operations.",
    capabilities: ["Quick answers", "Basic research", "Drafting", "Summarization"],
    lastActive: "2 min ago"
  },
  {
    id: "kimi",
    name: "KIMI-CODING",
    role: "Code Specialist",
    status: "idle",
    type: "subagent",
    description: "Specialized coding agent for complex development tasks requiring deep technical reasoning.",
    capabilities: ["Complex coding", "Architecture design", "Debugging", "Code review"],
    lastActive: "15 min ago"
  }
]

export default function TeamPage() {
  const activeAgents = agents.filter(a => a.status === "active")
  const subagents = agents.filter(a => a.type === "subagent")

  return (
    <div className="min-h-screen bg-black text-[#00ff41] font-mono relative overflow-hidden">
      <MatrixRain />
      <div className="scanline" />
      
      <div className="relative z-10">
        <header className="border-b border-[#003b00] bg-black">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Link href="/">
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="border-[#003b00] text-[#00ff41] hover:bg-[#00ff41] hover:text-black"
                  >
                    <Terminal className="mr-2 h-4 w-4" />
                    BACK
                  </Button>
                </Link>
                <div className="flex h-12 w-12 items-center justify-center border border-[#00ff41] bg-[#00ff41]/10">
                  <Users className="h-6 w-6 matrix-glow-soft" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-xl font-bold matrix-glow-soft tracking-wider">TEAM_MANIFEST</h1>
                    <span className="text-xs text-[#008f11] animate-pulse">● {activeAgents.length} ACTIVE</span>
                  </div>
                  <p className="text-sm text-[#008f11]">{`>`} Agent roster and mission parameters</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="hidden md:flex items-center gap-2 text-xs text-[#008f11]">
                  <Radio className="h-3 w-3 animate-pulse" />
                  <span>SYS: NORMAL</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-6">
          <Card className="matrix-card mb-6 border-[#00ff41]">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Target className="h-6 w-6 text-[#00ff41]" />
                <CardTitle className="text-[#00ff41] matrix-glow-soft text-2xl">{missionStatement.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-lg text-[#00ff41] mb-6 leading-relaxed">
                {`> `}{missionStatement.statement}
              </p>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="border border-[#003b00] p-4">
                  <div className="text-xs text-[#008f11] mb-1">TARGET</div>
                  <div className="text-[#00ff41] font-bold">{missionStatement.target}</div>
                </div>
                <div className="border border-[#003b00] p-4">
                  <div className="text-xs text-[#008f11] mb-1">TIME COMMITMENT</div>
                  <div className="text-[#00ff41] font-bold">{missionStatement.maxTime}</div>
                </div>
                <div className="border border-[#003b00] p-4">
                  <div className="text-xs text-[#008f11] mb-1">PHILOSOPHY</div>
                  <div className="text-[#00ff41] font-bold">{missionStatement.focus}</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mb-6 grid gap-4 md:grid-cols-4">
            <Card className="matrix-card">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-[#008f11]">TOTAL_AGENTS</CardTitle>
                <Users className="h-4 w-4 text-[#00ff41]" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold matrix-glow-soft">{agents.length}</div>
                <p className="text-xs text-[#008f11]">{`>`} {subagents.length} subagents</p>
              </CardContent>
            </Card>

            <Card className="matrix-card">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-[#008f11]">ACTIVE</CardTitle>
                <Activity className="h-4 w-4 text-[#00ff41]" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold matrix-glow-soft">{activeAgents.length}</div>
                <p className="text-xs text-[#008f11]">{`>`} Currently running</p>
              </CardContent>
            </Card>

            <Card className="matrix-card">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-[#008f11]">PRIMARY</CardTitle>
                <Brain className="h-4 w-4 text-[#00ff41]" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold matrix-glow-soft">{agents.filter(a => a.type === "primary").length}</div>
                <p className="text-xs text-[#008f11]">{`>`} Main orchestrators</p>
              </CardContent>
            </Card>

            <Card className="matrix-card">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-[#008f11]">UPTIME</CardTitle>
                <Zap className="h-4 w-4 text-[#00ff41]" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold matrix-glow-soft">99.9%</div>
                <p className="text-xs text-[#008f11]">{`>`} Last 30 days</p>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-bold text-[#00ff41] matrix-glow-soft">AGENT_ROSTER</h2>
            
            {agents.map((agent) => (
              <Card key={agent.id} className={`matrix-card ${agent.type === "primary" ? "border-l-4 border-l-[#00ff41]" : "border-l-4 border-l-[#008f11]"}`}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`flex h-12 w-12 items-center justify-center border ${agent.type === "primary" ? "border-[#00ff41] bg-[#00ff41]/10" : "border-[#008f11] bg-[#008f11]/10"}`}>
                        {agent.type === "primary" ? <Brain className="h-6 w-6 text-[#00ff41]" /> : <Bot className="h-6 w-6 text-[#008f11]" />}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <CardTitle className={agent.type === "primary" ? "text-[#00ff41]" : "text-[#008f11]"}>{agent.name}</CardTitle>
                          <Badge 
                            variant="outline"
                            className={`text-xs border-none ${
                              agent.status === "active" 
                                ? "bg-[#00ff41]/20 text-[#00ff41]" 
                                : agent.status === "idle"
                                ? "bg-[#ff6600]/20 text-[#ff6600]"
                                : "bg-[#008f11]/20 text-[#008f11]"
                            }`}
                          >
                            {agent.status === "active" && <span className="mr-1 animate-pulse">●</span>}
                            {agent.status.toUpperCase()}
                          </Badge>
                          <Badge variant="outline" className="text-xs border-[#003b00] text-[#008f11]">
                            {agent.type.toUpperCase()}
                          </Badge>
                        </div>
                        <CardDescription className="text-[#008f11]">{agent.role}</CardDescription>
                      </div>
                    </div>
                    {agent.lastActive && (
                      <div className="text-xs text-[#003b00]">{`>`} Last active: {agent.lastActive}</div>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-[#00ff41] mb-4">{agent.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {agent.capabilities.map((cap, idx) => (
                      <Badge key={idx} variant="outline" className="border-[#003b00] text-[#008f11]">
                        {cap}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}
