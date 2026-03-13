import fs from 'fs';
import path from 'path';

const NUTRITION_DIR = path.join(process.env.HOME, '.openclaw/skills/my-fitness-claw-1.7.0/assets/nutrition');

export default function handler(req, res) {
  try {
    const daily = JSON.parse(fs.readFileSync(path.join(NUTRITION_DIR, 'daily_macros.json'), 'utf8'));
    const targets = JSON.parse(fs.readFileSync(path.join(NUTRITION_DIR, 'targets.json'), 'utf8'));
    const insights = JSON.parse(fs.readFileSync(path.join(NUTRITION_DIR, 'insights.json'), 'utf8') || '{}');
    
    res.status(200).json({ daily, targets, insights });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
