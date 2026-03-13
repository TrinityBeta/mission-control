import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const SKILLS_DIR = path.join(process.env.HOME, '.openclaw', 'skills');

export function getSkills() {
  if (!fs.existsSync(SKILLS_DIR)) return [];
  
  return fs.readdirSync(SKILLS_DIR)
    .filter(dir => {
      const skillPath = path.join(SKILLS_DIR, dir, 'SKILL.md');
      return fs.existsSync(skillPath);
    })
    .map(dir => {
      const skillPath = path.join(SKILLS_DIR, dir, 'SKILL.md');
      const content = fs.readFileSync(skillPath, 'utf8');
      const { data, content: mdContent } = matter(content);
      
      return {
        id: dir,
        ...data,
        description: mdContent.slice(0, 500)
      };
    });
}
