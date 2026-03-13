import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export default function handler(req, res) {
  const { skill } = req.query;
  const skillPath = path.join(process.env.HOME, '.openclaw/skills', skill, 'SKILL.md');
  
  if (!fs.existsSync(skillPath)) {
    return res.status(404).json({ error: 'Skill not found' });
  }
  
  const content = fs.readFileSync(skillPath, 'utf8');
  const { data } = matter(content);
  
  res.status(200).json({
    name: data.name,
    actions: data.actions || []
  });
}
