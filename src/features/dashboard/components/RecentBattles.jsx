import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { recentBattles } from '../data/battlesData'
import { DashboardCard } from './DashboardCard'

export function RecentBattles() {
  const [expandedId, setExpandedId] = useState(null)
  const [activeTab, setActiveTab] = useState('all')
  const [copiedId, setCopiedId] = useState(null)

  const tabs = [
    { id: 'all', label: 'All Matches' },
    { id: 'ranked', label: 'Ranked Duels' },
    { id: 'practice', label: 'Practice Arena' },
  ]

  const handleCopy = (e, battleId, code) => {
    e.stopPropagation()
    navigator.clipboard.writeText(code)
    setCopiedId(battleId)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id)
  }

  // Filter logic: splits into Ranked/Tournaments or Practice
  const filteredBattles = recentBattles.filter((b) => {
    if (activeTab === 'all') return true
    if (activeTab === 'ranked') {
      return b.gameMode.toLowerCase().includes('ranked') || b.gameMode.toLowerCase().includes('tournament')
    }
    if (activeTab === 'practice') return b.gameMode.toLowerCase().includes('practice')
    return true
  })

  // Language colors configuration
  const langColors = {
    javascript: { bg: 'bg-yellow-500/10', text: 'text-yellow-400 border-yellow-500/20' },
    python: { bg: 'bg-blue-500/10', text: 'text-blue-400 border-blue-500/20' },
    rust: { bg: 'bg-orange-500/10', text: 'text-orange-400 border-orange-500/20' },
    cpp: { bg: 'bg-red-500/10', text: 'text-red-400 border-red-500/20' },
  }

  return (
    <DashboardCard title="Recent Battles" subtitle="Combat Logs" noPadding>
      {/* Modern sliding filter header */}
      <div className="flex border-b border-border-subtle/50 px-5 py-2 overflow-x-auto select-none">
        <div className="flex gap-2">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id)
                  setExpandedId(null) // collapse details when changing tabs
                }}
                className={`relative px-4 py-2 font-display text-xs font-semibold uppercase tracking-wider transition-colors duration-200 ${
                  isActive ? 'text-neon-cyan' : 'text-void-400 hover:text-void-200'
                }`}
              >
                <span className="relative z-10">{tab.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeTabOutline"
                    className="absolute inset-0 rounded-lg bg-neon-cyan/5 border border-neon-cyan/15"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Battles Table / Grid list */}
      <div className="divide-y divide-border-subtle/40">
        <AnimatePresence initial={false}>
          {filteredBattles.length === 0 ? (
            <div className="p-8 text-center font-body text-sm text-void-400">
              No battle recordings found in this log.
            </div>
          ) : (
            filteredBattles.map((battle) => {
              const isExpanded = expandedId === battle.id
              const isWin = battle.result === 'Win'
              const lColors = langColors[battle.language] || { bg: 'bg-void-900', text: 'text-void-300' }

              return (
                <div
                  key={battle.id}
                  className={`group transition-all duration-200 hover:bg-void-900/15 ${
                    isExpanded ? 'bg-void-900/25' : ''
                  }`}
                >
                  {/* Summary Bar */}
                  <div
                    onClick={() => toggleExpand(battle.id)}
                    className="flex cursor-pointer flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    {/* Left: Opponent & Outcome */}
                    <div className="flex items-center gap-3">
                      {/* Avatar */}
                      <div className="relative size-10 shrink-0 overflow-hidden rounded-full border border-void-700 bg-void-950">
                        <img
                          src={battle.opponentAvatar}
                          alt={battle.opponent}
                          className="size-full object-cover"
                        />
                      </div>

                      {/* Username, Title, Game mode */}
                      <div>
                        <div className="flex items-baseline gap-2">
                          <h4 className="font-display text-sm font-semibold text-void-100 group-hover:text-neon-cyan transition-colors leading-none">
                            {battle.opponent}
                          </h4>
                          <span className="font-mono text-[8px] text-void-400 uppercase tracking-widest leading-none">
                            {battle.opponentTitle}
                          </span>
                        </div>
                        <div className="mt-1 flex items-center gap-2 font-mono text-[9px] text-void-450 leading-none">
                          <span className="text-void-400">{battle.gameMode}</span>
                          <span>•</span>
                          <span>{battle.time}</span>
                        </div>
                      </div>
                    </div>

                    {/* Middle: Badges (Result, ELO, Language) */}
                    <div className="flex flex-wrap items-center gap-2.5">
                      {/* Language tag */}
                      <span
                        className={`rounded px-2 py-0.5 font-mono text-[8px] font-semibold uppercase tracking-widest border ${lColors.bg} ${lColors.text}`}
                      >
                        {battle.languageName}
                      </span>

                      {/* Difficulty Badge */}
                      <span className="rounded border border-void-800 bg-void-950 px-2 py-0.5 font-mono text-[8px] text-void-300 uppercase tracking-widest">
                        {battle.difficulty}
                      </span>

                      {/* Result Chip */}
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider shadow-[0_0_8px_rgba(0,0,0,0.3)] ${
                          isWin
                            ? 'bg-neon-green/10 text-neon-green border border-neon-green/20'
                            : 'bg-neon-pink/10 text-neon-pink border border-neon-pink/20'
                        }`}
                      >
                        {battle.result}
                      </span>

                      {/* ELO Delta */}
                      <span
                        className={`font-mono text-xs font-semibold ${
                          isWin ? 'text-neon-green' : 'text-neon-pink'
                        }`}
                      >
                        {battle.eloDelta}
                      </span>
                    </div>

                    {/* Right: Toggle Caret */}
                    <div className="hidden sm:block">
                      <motion.svg
                        className="size-4 text-void-500 group-hover:text-void-350 transition-colors"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                      </motion.svg>
                    </div>
                  </div>

                  {/* Expandable Detail Panel */}
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden border-t border-border-subtle/30 bg-void-950/40"
                    >
                      <div className="p-5 space-y-5">
                        {/* Point Stats Duel Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                          {/* Speed Comparer Card */}
                          <div className="glass-panel border-void-800/80 bg-void-900/10 p-3.5 flex flex-col justify-between">
                            <div>
                              <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-void-500">
                                Solve Speed
                              </p>
                              <div className="mt-1 flex items-baseline justify-between">
                                <span className="font-display text-sm font-bold text-neon-green">
                                  {battle.userSpeed} (You)
                                </span>
                                <span className="font-mono text-[9px] text-void-400">
                                  vs {battle.opponentSpeed}
                                </span>
                              </div>
                            </div>
                            {/* Horizontal dual bars */}
                            <div className="mt-3.5 space-y-1.5 font-mono text-[8px] text-void-400">
                              <div className="space-y-0.5">
                                <div className="flex justify-between">
                                  <span>You</span>
                                  <span className="text-neon-green">Fastest</span>
                                </div>
                                <div className="h-1 w-full bg-void-850 rounded-sm overflow-hidden">
                                  <div className="h-full bg-neon-green w-[85%]" />
                                </div>
                              </div>
                              <div className="space-y-0.5">
                                <div className="flex justify-between">
                                  <span>{battle.opponent}</span>
                                </div>
                                <div className="h-1 w-full bg-void-850 rounded-sm overflow-hidden">
                                  <div className="h-full bg-void-500 w-[45%]" />
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Accuracy Comparer Card */}
                          <div className="glass-panel border-void-800/80 bg-void-900/10 p-3.5 flex flex-col justify-between">
                            <div>
                              <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-void-500">
                                Code Correctness
                              </p>
                              <div className="mt-1 flex items-baseline justify-between">
                                <span className="font-display text-sm font-bold text-neon-cyan">
                                  {battle.userAccuracy}% Accuracy
                                </span>
                                <span className="font-mono text-[9px] text-void-400">
                                  vs {battle.opponentAccuracy}%
                                </span>
                              </div>
                            </div>
                            {/* Horizontal dual bars */}
                            <div className="mt-3.5 space-y-1.5 font-mono text-[8px] text-void-400">
                              <div className="space-y-0.5">
                                <div className="flex justify-between">
                                  <span>You</span>
                                  <span className="text-neon-cyan">{battle.userAccuracy}%</span>
                                </div>
                                <div className="h-1 w-full bg-void-850 rounded-sm overflow-hidden">
                                  <div
                                    className="h-full bg-neon-cyan"
                                    style={{ width: `${battle.userAccuracy}%` }}
                                  />
                                </div>
                              </div>
                              <div className="space-y-0.5">
                                <div className="flex justify-between">
                                  <span>{battle.opponent}</span>
                                  <span className="text-void-300">{battle.opponentAccuracy}%</span>
                                </div>
                                <div className="h-1 w-full bg-void-850 rounded-sm overflow-hidden">
                                  <div
                                    className="h-full bg-void-500"
                                    style={{ width: `${battle.opponentAccuracy}%` }}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Metrics Duel (Test Cases / Pts) */}
                          <div className="glass-panel border-void-800/80 bg-void-900/10 p-3.5 grid grid-cols-2 gap-4">
                            <div className="flex flex-col justify-center border-r border-void-800/50 pr-2">
                              <p className="font-mono text-[8px] uppercase tracking-[0.25em] text-void-500">
                                Test Cases
                              </p>
                              <p className="font-display text-base font-bold text-void-100 mt-1 leading-none">
                                {battle.userTestCases}
                              </p>
                              <p className="font-mono text-[8px] text-void-400 mt-1 uppercase tracking-widest leading-none">
                                Opponent: {battle.opponentTestCases}
                              </p>
                            </div>
                            <div className="flex flex-col justify-center pl-2">
                              <p className="font-mono text-[8px] uppercase tracking-[0.25em] text-void-500">
                                Arena Points
                              </p>
                              <p className="font-display text-base font-bold text-neon-purple mt-1 leading-none">
                                {battle.userPoints} pts
                              </p>
                              <p className="font-mono text-[8px] text-void-400 mt-1 uppercase tracking-widest leading-none">
                                Opponent: {battle.opponentPoints}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Title of Challenge */}
                        <div className="flex items-center justify-between font-mono text-[10px] text-void-300 border-b border-void-850 pb-2">
                          <div>
                            Challenge:{' '}
                            <span className="font-bold text-neon-cyan uppercase tracking-wider">
                              {battle.challengeName}
                            </span>
                          </div>
                          <div>Language: {battle.languageName}</div>
                        </div>

                        {/* Complete Code Viewer Block */}
                        <div className="relative rounded-xl border border-void-800 bg-void-950 overflow-hidden shadow-2xl">
                          {/* Code header bar */}
                          <div className="flex h-9 items-center justify-between border-b border-void-800 bg-void-900/80 px-4">
                            <div className="flex items-center gap-1.5">
                              <span className="size-2 rounded-full bg-neon-pink/70" />
                              <span className="size-2 rounded-full bg-neon-purple/70" />
                              <span className="size-2 rounded-full bg-neon-cyan/70" />
                              <span className="ml-2 font-mono text-[9px] uppercase tracking-widest text-void-400">
                                winning_submission.{battle.language === 'cpp' ? 'cpp' : battle.language === 'rust' ? 'rs' : battle.language === 'python' ? 'py' : 'js'}
                              </span>
                            </div>
                            {/* Copy button */}
                            <button
                              onClick={(e) => handleCopy(e, battle.id, battle.codeSnippet)}
                              className="flex items-center gap-1 font-mono text-[9px] font-semibold text-void-400 hover:text-neon-cyan transition-colors"
                            >
                              {copiedId === battle.id ? (
                                <>
                                  <span className="text-neon-green">✓</span>
                                  <span className="text-neon-green">Copied!</span>
                                </>
                              ) : (
                                <>
                                  <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H5.25m11.9-3.664A2.251 2.251 0 0 0 15 2.25h-1.5a2.25 2.25 0 0 0-2.25 2.25v1.5a2.25 2.25 0 0 0 2.25 2.25H15c.53 0 1.037.21 1.414.586.376.377.586.885.586 1.414v10.5a2.251 2.251 0 0 0-2.25 2.25h-1.5a2.25 2.25 0 0 0-2.25-2.25v-1.5a2.25 2.25 0 0 0 2.25-2.25H15" />
                                  </svg>
                                  <span>Copy Code</span>
                                </>
                              )}
                            </button>
                          </div>

                          {/* Code Content Container */}
                          <div className="flex overflow-x-auto p-4 font-mono text-xs leading-relaxed max-h-[300px] text-left select-text">
                            {/* Line Numbers column */}
                            <div className="pr-4 text-right text-void-600 border-r border-void-850 select-none">
                              {battle.codeSnippet.split('\n').map((_, i) => (
                                <div key={i}>{i + 1}</div>
                              ))}
                            </div>
                            {/* Actual code stream */}
                            <pre className="pl-4 text-void-200">
                              <code>{battle.codeSnippet}</code>
                            </pre>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              )
            })
          )}
        </AnimatePresence>
      </div>
    </DashboardCard>
  )
}
