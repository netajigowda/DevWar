import { useState } from 'react'
import { motion } from 'framer-motion'
import { useBattleStore } from '../store/battleStore'
import { AIInsightsPanel } from './AIInsightsPanel'

export function ProblemPanel() {
  const { challenge, status } = useBattleStore()
  const [activeExampleIdx, setActiveExampleIdx] = useState(0)

  if (status === 'matching' || !challenge) {
    return (
      <div className="glass-panel border-void-800 bg-void-950/40 p-6 flex flex-col items-center justify-center min-h-[300px] h-full text-center">
        <div className="relative size-12 shrink-0 overflow-hidden flex items-center justify-center mb-4">
          <svg className="size-8 text-neon-cyan animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        </div>
        <p className="font-display text-xs font-bold uppercase tracking-wider text-void-300">
          Decrypting Arena Tasks...
        </p>
        <span className="font-mono text-[9px] text-void-500 mt-1 uppercase tracking-widest">
          allocating challenge sector
        </span>
      </div>
    )
  }

  const { name, difficulty, points, category, description, constraints, examples } = challenge
  const difficultyColors = {
    Easy: 'bg-neon-green/10 text-neon-green border-neon-green/20',
    Medium: 'bg-neon-cyan/10 text-neon-cyan border-neon-cyan/20',
    Hard: 'bg-neon-pink/10 text-neon-pink border-neon-pink/20',
  }

  return (
    <div className="glass-panel border-void-800/80 bg-void-950/20 flex flex-col h-full overflow-hidden">
      {/* Header bar */}
      <div className="flex items-center justify-between border-b border-void-850 px-5 py-4 shrink-0">
        <div>
          <span className="font-mono text-[8px] uppercase tracking-widest text-neon-cyan">{category}</span>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-void-100 mt-0.5">
            {name}
          </h3>
        </div>
        
        <div className="flex items-center gap-2">
          {/* Difficulty Badge */}
          <span className={`px-2 py-0.5 rounded font-mono text-[8px] font-bold uppercase tracking-widest border ${difficultyColors[difficulty] || 'border-void-700 text-void-300'}`}>
            {difficulty}
          </span>
          {/* Points tag */}
          <span className="px-2 py-0.5 rounded bg-void-900 border border-void-800 font-mono text-[8px] text-void-300 uppercase tracking-widest">
            {points} pts
          </span>
        </div>
      </div>

      {/* Main body scroll view */}
      <div className="flex-1 overflow-y-auto p-5 space-y-5 scrollbar-thin select-text">
        {/* Challenge Description */}
        <div className="space-y-3">
          <h4 className="font-display text-[10px] font-bold uppercase tracking-widest text-void-300 border-b border-void-850 pb-1">
            Challenge Description
          </h4>
          <pre className="font-body text-xs text-void-200 leading-relaxed whitespace-pre-wrap font-medium">
            {description}
          </pre>
        </div>

        {/* Challenge Constraints */}
        <div className="space-y-2.5">
          <h4 className="font-display text-[10px] font-bold uppercase tracking-widest text-void-300 border-b border-void-850 pb-1">
            Execution Constraints
          </h4>
          <ul className="space-y-1.5 font-mono text-[9px] text-void-400">
            {constraints.map((c, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className="size-1 rounded-full bg-neon-cyan/70 shrink-0" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Examples Section */}
        {examples && examples.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-void-850 pb-1">
              <h4 className="font-display text-[10px] font-bold uppercase tracking-widest text-void-300">
                Examples & Scenarios
              </h4>
              
              {/* Tab Toggles */}
              <div className="flex gap-1.5">
                {examples.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveExampleIdx(i)}
                    className={`px-2 py-0.5 font-mono text-[8px] font-bold uppercase tracking-wider rounded transition-colors ${
                      activeExampleIdx === i
                        ? 'bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/25'
                        : 'bg-void-900 text-void-400 border border-void-850 hover:text-void-200'
                    }`}
                  >
                    Ex {i + 1}
                  </button>
                ))}
              </div>
            </div>

            {/* Example Card Box */}
            <div className="glass-panel border-void-850/80 bg-void-950/60 p-3.5 space-y-2.5">
              <div>
                <span className="font-mono text-[8px] uppercase tracking-wider text-void-500 block">Input</span>
                <code className="mt-1 block bg-void-950 px-2.5 py-1.5 rounded border border-void-900 font-mono text-[10px] text-void-200 whitespace-pre-wrap">
                  {examples[activeExampleIdx].input}
                </code>
              </div>
              
              <div>
                <span className="font-mono text-[8px] uppercase tracking-wider text-void-500 block">Output</span>
                <code className="mt-1 block bg-void-950 px-2.5 py-1.5 rounded border border-void-900 font-mono text-[10px] text-neon-green whitespace-pre-wrap">
                  {examples[activeExampleIdx].output}
                </code>
              </div>

              {examples[activeExampleIdx].explanation && (
                <div>
                  <span className="font-mono text-[8px] uppercase tracking-wider text-void-500 block">Explanation</span>
                  <p className="mt-1 font-body text-xs text-void-300 leading-normal">
                    {examples[activeExampleIdx].explanation}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        <AIInsightsPanel />
      </div>
    </div>
  )
}
