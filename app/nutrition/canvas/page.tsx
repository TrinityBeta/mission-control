'use client'

export default function CanvasPage() {
  return (
    <div className="min-h-screen bg-black font-mono">
      {/* Minimal header */}
      <header className="px-6 py-4 border-b border-green-500/30 bg-black/90 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <span className="text-2xl">📊</span>
          <div>
            <h1 className="text-lg font-bold text-green-400 tracking-tighter">MYFITNESSCLAW_CANVAS</h1>
            <p className="text-green-600 text-xs">Real-time nutrition visualization</p>
          </div>
        </div>
        <a 
          href="/nutrition" 
          className="text-green-400 hover:text-green-300 text-sm border border-green-500/30 px-3 py-1.5 hover:bg-green-500/10 transition-colors"
        >
          ← Back to Nutrition
        </a>
      </header>
      
      {/* Full-screen iframe */}
      <div className="w-full h-[calc(100vh-65px)] bg-black">
        <iframe 
          src="/api/serve-canvas" 
          className="w-full h-full border-0"
          title="MyFitnessClaw Canvas Dashboard"
          sandbox="allow-scripts allow-same-origin"
        />
      </div>
    </div>
  )
}
