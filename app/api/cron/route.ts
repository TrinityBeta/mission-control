import { NextResponse } from 'next/server'
import { exec } from 'child_process'
import { promisify } from 'util'

const execAsync = promisify(exec)

interface CronJob {
  id: string
  name: string
  schedule: {
    kind: string
    expr?: string
    everyMs?: number
    at?: string
  }
  payload: {
    kind: string
    text?: string
    message?: string
  }
  enabled: boolean
  lastRun?: string
  nextRun?: string
}

export async function GET() {
  try {
    // Get cron jobs from OpenClaw CLI
    const { stdout } = await execAsync('openclaw cron list --json')
    const jobs: CronJob[] = JSON.parse(stdout)
    
    // Format for calendar display
    const formattedJobs = jobs.map(job => {
      let scheduleStr = ''
      if (job.schedule.kind === 'cron' && job.schedule.expr) {
        scheduleStr = job.schedule.expr
      } else if (job.schedule.kind === 'every' && job.schedule.everyMs) {
        const minutes = Math.floor(job.schedule.everyMs / 60000)
        scheduleStr = `Every ${minutes} minutes`
      } else if (job.schedule.kind === 'at' && job.schedule.at) {
        scheduleStr = `At ${new Date(job.schedule.at).toLocaleString()}`
      }

      // Calculate next run (simplified - in production would parse cron properly)
      let nextRun = job.nextRun
      if (!nextRun && job.schedule.kind === 'every' && job.schedule.everyMs) {
        nextRun = new Date(Date.now() + job.schedule.everyMs).toISOString()
      }

      return {
        id: job.id,
        name: job.name || `Job ${job.id.slice(0, 8)}`,
        schedule: scheduleStr,
        scheduleKind: job.schedule.kind,
        nextRun: nextRun || new Date(Date.now() + 3600000).toISOString(),
        status: job.enabled ? 'active' : 'paused',
        payload: job.payload.kind,
        description: job.payload.text || job.payload.message || 'No description'
      }
    })

    return NextResponse.json({ jobs: formattedJobs })
  } catch (error) {
    console.error('Failed to fetch cron jobs:', error)
    
    // Return empty array if OpenClaw CLI fails
    return NextResponse.json({ 
      jobs: [],
      error: 'Failed to fetch cron jobs from OpenClaw'
    })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, scheduleType, schedule, message, enabled } = body

    // Build the schedule object based on type
    let scheduleObj: any = { kind: scheduleType }
    
    if (scheduleType === 'cron') {
      scheduleObj = { kind: 'cron', expr: schedule, tz: 'America/New_York' }
    } else if (scheduleType === 'every') {
      const minutes = parseInt(schedule)
      if (isNaN(minutes) || minutes <= 0) {
        return NextResponse.json({ error: 'Invalid interval - must be positive number' }, { status: 400 })
      }
      scheduleObj = { kind: 'every', everyMs: minutes * 60000 }
    } else if (scheduleType === 'at') {
      const atDate = new Date(schedule)
      if (isNaN(atDate.getTime())) {
        return NextResponse.json({ error: 'Invalid timestamp' }, { status: 400 })
      }
      scheduleObj = { kind: 'at', at: schedule }
    }

    // Build the job object
    const job = {
      name: name || undefined,
      schedule: scheduleObj,
      payload: {
        kind: 'systemEvent',
        text: message || `Cron job: ${name || 'Unnamed'}`
      },
      sessionTarget: 'main',
      enabled: enabled !== false
    }

    // Add the job via OpenClaw CLI
    const jobJson = JSON.stringify(job).replace(/"/g, '\\"')
    const { stdout, stderr } = await execAsync(`openclaw cron add --json "${jobJson}"`)
    
    if (stderr) {
      console.error('OpenClaw stderr:', stderr)
    }

    return NextResponse.json({ 
      success: true, 
      job: JSON.parse(stdout),
      message: 'Cron job created successfully'
    })
  } catch (error: any) {
    console.error('Failed to create cron job:', error)
    return NextResponse.json({ 
      error: error.message || 'Failed to create cron job'
    }, { status: 500 })
  }
}
