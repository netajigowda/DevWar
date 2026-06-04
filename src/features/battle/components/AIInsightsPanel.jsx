import { useState } from 'react'
import { useBattleStore } from '../store/battleStore'

const insightTabs = [
  { key: 'hint', label: 'Hint' },
  { key: 'explanation', label: 'Explain' },
  { key: 'optimization', label: 'Optimize' },
  { key: 'feedback', label: 'Feedback' }
]

export function AIInsightsPanel() {
  const {
    aiInsights,
    aiStatus,
    aiError,
    aiIntent,
    fetchAIInsights,
  } = useBattleStore()

  const [activeTab, setActiveTab] = useState('hint')

  const handleRequest = async (intent) => {
    setActiveTab(intent)
    await fetchAIInsights(intent)
  }

  const content = aiInsights[activeTab] || ''

  return (
    <div className="glass-panel border-void-850/70 bg-void-950/65 p-4 space-y-3">
      <div className="flex items-center justify-between gap-3 border-b border-void-850 pb-3">
        <div>
          <p className="font-display text-[9px] uppercase tracking-widest text-neon-cyan">AI Coding Support</p>
          <p className="font-mono text-[8px] text-void-400 mt-1">
            Ask DevBattle AI for hints, explanations, optimizations, or adaptive feedback.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {insightTabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => handleRequest(tab.key)}
              disabled={aiStatus === 'loading'}
              className={`rounded px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider transition-all ${
                activeTab === tab.key
                  ? 'bg-neon-cyan text-void-950 border border-neon-cyan'
                  : 'bg-void-900 text-void-400 border border-void-850 hover:border-neon-cyan/40 hover:text-void-100'
              } ${aiStatus === 'loading' ? 'opacity-60 cursor-wait' : ''}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-[8px] uppercase tracking-[0.3em] text-void-500">
          <span className="inline-flex h-2 w-2 rounded-full bg-neon-cyan" />
          <span>{aiIntent === 'all' ? 'Broad coaching ready' : `Last request: ${aiIntent}`}</span>
        </div>

        {aiStatus === 'loading' && (
          <div className="rounded border border-void-850 bg-void-900 px-4 py-4 text-center text-void-300">
            Thinking through the challenge and generating AI insights...
          </div>
        )}

        {aiError && (
          <div className="rounded border border-neon-pink/40 bg-neon-pink/10 px-4 py-3 text-neon-pink text-[11px]">
            {aiError}
          </div>
        )}

        {!aiStatus || aiStatus === 'idle' ? (
          <div className="rounded border border-void-850 bg-void-900 px-4 py-4 text-void-400 text-[11px]">
            Use the buttons above to request targeted AI guidance for this challenge.
          </div>
        ) : content ? (
          <div className="rounded border border-void-850 bg-void-900 p-4 text-sm leading-relaxed text-void-200 whitespace-pre-wrap">
            {content}
          </div>
        ) : (
          <div className="rounded border border-void-850 bg-void-900 px-4 py-4 text-void-400 text-[11px]">
            No AI insight available yet. Try another request or refresh the current tab.
          </div>
        )}
      </div>
    </div>
  )
}
