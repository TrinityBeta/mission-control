'use client'

import { useEffect, useState } from 'react'

export default function SkillsPage() {
  const [skills, setSkills] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/skills')
      .then(r => r.json())
      .then(data => {
        setSkills(data)
        setLoading(false)
      })
  }, [])

  if (loading) return <div className="p-6">Loading skills...</div>

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">OpenClaw Skills</h1>
      <div className="grid gap-4">
        {skills.map((skill: any) => (
          <div key={skill.id} className="border p-4 rounded-lg hover:shadow-md transition">
            <h2 className="text-xl font-semibold">{skill.name || skill.id}</h2>
            <p className="text-gray-600 mt-2">
              {skill.description?.split('\n')[0]?.slice(0, 100) || 'No description'}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
