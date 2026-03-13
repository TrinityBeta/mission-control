'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function NutritionPage() {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/nutrition')
      .then(r => r.json())
      .then(data => {
        setData(data)
        setLoading(false)
      })
  }, [])

  if (loading) return <div className="p-6 text-green-400">Loading nutrition data...</div>
  if (!data || data.error) return <div className="p-6 text-red-600">Error: {data?.error || 'No data'}</div>

  const { daily, targets, insights } = data
  const today = daily?.[daily.length - 1] || {}
  const goals = targets?.daily_goals || {}

  return (
    <div className="min-h-screen bg-black p-8 font-mono text-green-400">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tighter">🥗 NUTRITION_DASHBOARD</h1>
          <p className="text-green-600 text-sm">MyFitnessClaw macro tracking</p>
        </div>
        <div className="flex gap-3">
          <Link href="/nutrition/canvas">
            <button className="px-4 py-2 bg-green-500/20 border border-green-500/50 hover:bg-green-500/30 text-green-400 text-sm">
              📊 View Canvas
            </button>
          </Link>
          <Link href="/">
            <button className="px-4 py-2 bg-green-950/30 border border-green-500/30 hover:bg-green-500/10 text-green-400 text-sm">
              ← Back to Mission Control
            </button>
          </Link>
        </div>
      </header>
      
      {/* Today's Macros */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <MacroCard label="Calories" current={today.calories} target={goals.calories} unit="kcal" />
        <MacroCard label="Protein" current={today.protein} target={goals.protein} unit="g" />
        <MacroCard label="Carbs" current={today.carbs} target={goals.carbs} unit="g" />
        <MacroCard label="Fats" current={today.fats} target={goals.fats} unit="g" />
      </div>

      {/* Meals */}
      {today.meals?.length > 0 && (
        <div className="mb-6 border border-green-500/30 bg-black/50 p-4">
          <h2 className="text-xl font-bold mb-3 text-green-400">Today's Meals</h2>
          <div className="space-y-2">
            {today.meals.map((meal: any, i: number) => (
              <div key={i} className="border border-green-500/20 p-3 bg-green-950/20">
                <div className="flex justify-between">
                  <span className="font-medium text-green-300">{meal.time} — {meal.name}</span>
                  <span className="text-green-500">{meal.calories} kcal</span>
                </div>
                <p className="text-sm text-green-600 mt-1">{meal.details}</p>
                <div className="text-xs text-green-700 mt-1">
                  P:{meal.protein}g C:{meal.carbs}g F:{meal.fats}g
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Insights */}
      {insights?.recommendation && (
        <div className="bg-blue-950/30 border-l-4 border-blue-500 p-4 mb-6">
          <h3 className="font-semibold text-blue-400">💡 AI Insights</h3>
          <p className="text-blue-300 mt-1 text-sm">{insights.recommendation}</p>
        </div>
      )}

      {/* Progress Bars */}
      <h2 className="text-xl font-bold mb-3 text-green-400">Daily Progress</h2>
      <div className="space-y-3 border border-green-500/30 bg-black/50 p-4">
        <ProgressBar label="Calories" current={today.calories} target={goals.calories} />
        <ProgressBar label="Protein" current={today.protein} target={goals.protein} />
        <ProgressBar label="Carbs" current={today.carbs} target={goals.carbs} />
        <ProgressBar label="Fats" current={today.fats} target={goals.fats} />
      </div>
    </div>
  )
}

function MacroCard({ label, current, target, unit }: { label: string, current: number, target: number, unit: string }) {
  const percent = target ? Math.round((current / target) * 100) : 0
  
  return (
    <div className="border border-green-500/30 bg-black/50 p-4 text-center">
      <div className="text-2xl font-bold text-green-400">{current || 0}{unit}</div>
      <div className="text-sm text-green-600">{label}</div>
      {target && (
        <div className={`text-xs mt-1 ${percent > 100 ? 'text-orange-400' : 'text-green-500'}`}>
          {percent}% of {target}{unit}
        </div>
      )}
    </div>
  )
}

function ProgressBar({ label, current, target }: { label: string, current: number, target: number }) {
  const percent = target ? Math.min(100, Math.round((current / target) * 100)) : 0
  
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-green-400">{label}</span>
        <span className="text-green-600">{current} / {target}</span>
      </div>
      <div className="w-full bg-green-950/50 rounded-full h-2.5 border border-green-500/20">
        <div 
          className={`h-2.5 rounded-full ${percent > 100 ? 'bg-orange-500' : 'bg-green-500'}`}
          style={{ width: `${percent}%` }}
        ></div>
      </div>
    </div>
  )
}
