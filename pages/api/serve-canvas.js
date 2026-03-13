import fs from 'fs';
import path from 'path';

const CANVAS_DIR = path.join(process.env.HOME, '.openclaw/skills/my-fitness-claw-1.7.0/assets/canvas');
const NUTRITION_DIR = path.join(process.env.HOME, '.openclaw/skills/my-fitness-claw-1.7.0/assets/nutrition');

export default function handler(req, res) {
  // Serve JSON files directly
  if (req.query.file) {
    const fileMap = {
      'daily_macros': 'daily_macros.json',
      'targets': 'targets.json',
      'insights': 'insights.json'
    };
    
    const filename = fileMap[req.query.file];
    if (!filename) {
      return res.status(404).json({ error: 'Unknown file' });
    }
    
    const filePath = path.join(NUTRITION_DIR, filename);
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: 'File not found' });
    }
    
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    res.setHeader('Content-Type', 'application/json');
    return res.json(data);
  }

  // Serve HTML
  const filePath = path.join(CANVAS_DIR, 'index.html');
  let html = fs.readFileSync(filePath, 'utf8');
  
  // Read data files
  const dailyMacros = JSON.parse(fs.readFileSync(path.join(NUTRITION_DIR, 'daily_macros.json'), 'utf8'));
  const targets = JSON.parse(fs.readFileSync(path.join(NUTRITION_DIR, 'targets.json'), 'utf8'));
  const insights = JSON.parse(fs.readFileSync(path.join(NUTRITION_DIR, 'insights.json'), 'utf8'));
  
  // Create inline data script
  const dataScript = `
    window.__OFFLINE_DAILY_MACROS = ${JSON.stringify(dailyMacros)};
    window.__OFFLINE_TARGETS = ${JSON.stringify(targets)};
    window.__OFFLINE_INSIGHTS = ${JSON.stringify(insights)};
  `;
  
  // Replace the script tag with inline data
  html = html.replace(
    /<script src="\.\/offline_data\.js"><\/script>/,
    `<script>${dataScript}</script>`
  );
  
  // Change fetch URLs to use our API - handle the + Date.now() concatenation
  html = html.replace(
    /fetch\(['"]\.\.\/nutrition\/daily_macros\.json['"]\s*\+\s*['"][^'"]*['"]\)/g,
    "fetch('/api/serve-canvas?file=daily_macros')"
  );
  html = html.replace(
    /fetch\(['"]\.\.\/nutrition\/targets\.json['"]\s*\+\s*['"][^'"]*['"]\)/g,
    "fetch('/api/serve-canvas?file=targets')"
  );
  html = html.replace(
    /fetch\(['"]\.\.\/nutrition\/insights\.json['"]\s*\+\s*['"][^'"]*['"]\)/g,
    "fetch('/api/serve-canvas?file=insights')"
  );
  
  res.setHeader('Content-Type', 'text/html');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.send(html);
}
