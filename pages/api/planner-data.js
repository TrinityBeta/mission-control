import fs from 'fs';
import path from 'path';

const MEMORY_DIR = path.join(process.env.HOME, '.openclaw/workspace/memory');

export default function handler(req, res) {
  try {
    const today = new Date().toISOString().split('T')[0];
    const planPath = path.join(MEMORY_DIR, `${today}.md`);
    const tasksPath = path.join(MEMORY_DIR, 'tasks.md');
    
    const plan = fs.existsSync(planPath) 
      ? fs.readFileSync(planPath, 'utf8') 
      : 'No plan generated yet. Run /plan today';
    
    const tasks = fs.existsSync(tasksPath)
      ? fs.readFileSync(tasksPath, 'utf8')
      : 'No active tasks';
    
    res.status(200).json({ plan, tasks });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
