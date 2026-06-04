import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useBattleStore } from '../store/battleStore'

export function ConsolePanel() {
  const { testResults, consoleLogs, isRunningTests, status } = useBattleStore()
  const [activeConsoleTab, setActiveConsoleTab] = useState('compiler') // 'compiler' | 'logs'

  if (status === 'matching') {
    return null
  }

  return (
    <div className="glass-panel border-void-800/80 bg-void-950/20 flex flex-col h-full overflow-hidden">
      {/* Terminal Tab Header */}
      <div className="flex h-11 items-center justify-between border-b border-void-850 px-4 bg-void-950/40 shrink-0 select-none">
        <div className="flex gap-2">
          {/* Compiler Tab */}
          <button
            onClick={() => setActiveConsoleTab('compiler')}
            className={`relative px-3 py-1 font-display text-[9px] font-bold uppercase tracking-wider transition-colors ${
              activeConsoleTab === 'compiler' ? 'text-neon-cyan' : 'text-void-400 hover:text-void-200'
            }`}
          >
            <span className="relative z-10">Compiler Output</span>
            {activeConsoleTab === 'compiler' && (
              <motion.div
                layoutId="consoleTabOutline"
                className="absolute inset-0 rounded-md bg-neon-cyan/5 border border-neon-cyan/15"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
          </button>

          {/* Sockets / System Logs Tab */}
          <button
            onClick={() => setActiveConsoleTab('logs')}
            className={`relative px-3 py-1 font-display text-[9px] font-bold uppercase tracking-wider transition-colors ${
              activeConsoleTab === 'logs' ? 'text-neon-cyan' : 'text-void-400 hover:text-void-200'
            }`}
          >
            <span className="relative z-10">Console Streams</span>
            {activeConsoleTab === 'logs' && (
              <motion.div
                layoutId="consoleTabOutline"
                className="absolute inset-0 rounded-md bg-neon-cyan/5 border border-neon-cyan/15"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
          </button>
        </div>

        <div className="flex items-center gap-1">
          <span className="size-1.5 rounded-full bg-neon-cyan animate-ping" />
          <span className="font-mono text-[8px] uppercase tracking-widest text-void-500">Live logs</span>
        </div>
      </div>

      {/* Terminal View Container */}
      <div className="flex-1 overflow-y-auto p-4 font-mono text-[11px] leading-relaxed scrollbar-thin select-text">
        <AnimatePresence mode="wait">
          {activeConsoleTab === 'compiler' ? (
            <motion.div
              key="compiler-panel"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="space-y-4"
            >
              {isRunningTests ? (
                <div className="text-void-400 italic">
                  [COMPILER] Initiating code analysis pipeline...
                </div>
              ) : testResults.length === 0 ? (
                <div className="text-void-500 italic p-2 text-center text-[10px] uppercase tracking-widest select-none">
                  No compiler evaluations run yet. Compile code to see output logs.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {testResults.map((result) => (
                    <div
                      key={result.id}
                      className={`glass-panel border-void-850 bg-void-950/40 p-3 flex flex-col justify-between transition-all duration-300 hover:border-void-700 ${
                        result.passed ? 'hover:shadow-[0_0_10px_rgba(52,211,153,0.02)]' : 'hover:shadow-[0_0_10px_rgba(244,114,182,0.02)]'
                      }`}
                    >
                      {/* Result Header */}
                      <div className="flex items-center justify-between pb-1.5 border-b border-void-900 mb-2">
                        <span className="font-bold text-void-200">
                          Scenario #{result.id}
                        </span>
                        
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] text-void-500">
                            {result.duration}ms
                          </span>
                          <span
                            className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider ${
                              result.passed
                                ? 'bg-neon-green/10 text-neon-green border border-neon-green/20'
                                : 'bg-neon-pink/10 text-neon-pink border border-neon-pink/20'
                            }`}
                          >
                            {result.passed ? 'PASSED' : 'FAILED'}
                          </span>
                        </div>
                      </div>

                      {/* Scenario Comparison details */}
                      <div className="space-y-1.5 text-[10px]">
                        <div>
                          <span className="text-void-500">Input:</span>
                          <code className="text-void-300 block truncate font-mono text-[9px] bg-void-950 px-1 py-0.5 mt-0.5 rounded select-text">
                            {result.input}
                          </code>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <span className="text-void-500">Expected:</span>
                            <code className="text-neon-green block truncate font-mono text-[9px] bg-void-950 px-1 py-0.5 mt-0.5 rounded select-text">
                              {result.expected}
                            </code>
                          </div>
                          <div>
                            <span className="text-void-500">Actual:</span>
                            <code className={`block truncate font-mono text-[9px] bg-void-950 px-1 py-0.5 mt-0.5 rounded select-text ${
                              result.passed ? 'text-neon-green' : 'text-neon-pink font-bold'
                            }`}>
                              {result.actual}
                            </code>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="logs-panel"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="space-y-1 select-text"
            >
              {consoleLogs.map((log, idx) => {
                let colorClass = 'text-void-300'
                if (log.startsWith('[SYSTEM]')) colorClass = 'text-neon-cyan'
                else if (log.startsWith('[COMPILER]')) colorClass = 'text-neon-purple'
                else if (log.startsWith('[WARN]')) colorClass = 'text-neon-pink font-bold'
                else if (log.startsWith('[RADAR]')) colorClass = 'text-neon-green font-semibold'
                else if (log.startsWith('[ENV]')) colorClass = 'text-void-400'

                return (
                  <div key={idx} className={`${colorClass} hover:bg-void-900/10 px-1 py-0.5 rounded`}>
                    {log}
                  </div>
                )
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
