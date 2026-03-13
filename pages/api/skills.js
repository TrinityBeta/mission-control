import { getSkills } from '../../lib/skills';

export default function handler(req, res) {
  try {
    const skills = getSkills();
    res.status(200).json(skills);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
