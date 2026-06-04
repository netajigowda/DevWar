import { useState } from 'react'
import Editor from '@monaco-editor/react'
import { motion } from 'framer-motion'
import { useBattleStore } from '../store/battleStore'

export function EditorPanel() {
  const {
    userLanguage,
    userCode,
    updateUserCode,
    setUserLanguage,
    runTests,
    submitChallenge,
    isRunningTests,
    isSubmitting,
    hasSubmitted,
    status
  } = useBattleStore()

  const [monacoLoaded, setMonacoLoaded] = useState(false)

  const handleEditorChange = (value) => {
    updateUserCode(value || '')
  }

  const handleLanguageChange = (e) => {
    setUserLanguage(e.target.value)
  }

  if (status === 'matching') {
    return (
      <div className="glass-panel border-void-800 bg-void-950/40 p-6 flex flex-col items-center justify-center min-h-[300px] h-full text-center">
        <span className="font-display text-xs font-bold uppercase tracking-wider text-void-500">
          Syncing Virtual Compilers...
        </span>
        <span className="font-mono text-[9px] text-void-600 mt-1 uppercase tracking-widest">
          waiting for competitor link
        </span>
      </div>
    )
  }

  return (
    <div className="glass-panel border-void-800/80 bg-void-950/20 flex flex-col h-full overflow-hidden relative">
      {/* Editor Control Header */}
      <div className="flex h-12 items-center justify-between border-b border-void-850 px-4 bg-void-950/40 shrink-0">
        <div className="flex items-center gap-2">
          {/* Cyber circles */}
          <span className="size-2 rounded-full bg-neon-pink/70" />
          <span className="size-2 rounded-full bg-neon-purple/70" />
          <span className="size-2 rounded-full bg-neon-cyan/70" />
          
          <span className="ml-2 font-mono text-[9px] uppercase tracking-widest text-void-400">
            src/arena_module.{userLanguage === 'javascript' ? 'js' : userLanguage === 'python' ? 'py' : userLanguage === 'rust' ? 'rs' : 'cpp'}
          </span>
        </div>

        {/* Language selector dropdown */}
        <div className="flex items-center gap-2">
          <label htmlFor="lang-select" className="sr-only">Target Compiler</label>
          <select
            id="lang-select"
            value={userLanguage}
            onChange={handleLanguageChange}
            disabled={hasSubmitted}
            className="rounded bg-void-900 border border-void-800 px-2.5 py-1 font-mono text-[10px] text-void-200 focus:border-neon-cyan/40 focus:outline-none disabled:opacity-50"
          >
            <option value="javascript">JavaScript (NodeJS)</option>
            <option value="python">Python 3 (Cpython)</option>
            <option value="rust">Rust (rustc 1.78)</option>
            <option value="cpp">C++ 20 (GCC 13)</option>
          </select>
        </div>
      </div>

      {/* Editor Container */}
      <div className="flex-1 min-h-0 relative select-text">
        {/* Loading Spinner */}
        {!monacoLoaded && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-void-950/80">
            <svg className="size-6 text-neon-cyan animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            <span className="font-mono text-[8px] uppercase tracking-widest text-void-400 mt-2">
              Injecting Monaco Sandbox...
            </span>
          </div>
        )}

        <Editor
          height="100%"
          language={userLanguage === 'cpp' ? 'cpp' : userLanguage === 'rust' ? 'rust' : userLanguage === 'python' ? 'python' : 'javascript'}
          value={userCode}
          onChange={handleEditorChange}
          theme="vs-dark"
          onMount={() => setMonacoLoaded(true)}
          loading=""
          options={{
            minimap: { enabled: false },
            fontSize: 13,
            lineHeight: 20,
            fontFamily: 'JetBrains Mono',
            scrollBeyondLastLine: false,
            automaticLayout: true,
            cursorBlinking: 'smooth',
            cursorSmoothCaretAnimation: 'on',
            padding: { top: 12, bottom: 12 },
            readOnly: hasSubmitted,
            wordWrap: 'on'
          }}
        />
      </div>

      {/* Controls Footer */}
      <div className="flex h-14 items-center justify-between border-t border-void-850 px-4 bg-void-950/40 shrink-0">
        <span className="font-mono text-[8px] uppercase tracking-widest text-void-500">
          {hasSubmitted ? 'Grid Locked' : 'Ready to compile'}
        </span>

        <div className="flex items-center gap-3">
          {/* Run Tests Button */}
          <button
            onClick={() => runTests()}
            disabled={isRunningTests || isSubmitting || hasSubmitted}
            className={`flex items-center gap-1.5 font-display text-[10px] font-bold uppercase tracking-wider px-3.5 py-1.8 rounded border transition-all duration-200 ${
              isRunningTests
                ? 'opacity-50 cursor-wait'
                : 'border-void-800 bg-void-900 text-void-300 hover:border-void-700 hover:text-void-100 disabled:opacity-50 disabled:cursor-not-allowed'
            }`}
          >
            {isRunningTests ? (
              <>
                <svg className="size-3 text-void-400 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>Evaluating...</span>
              </>
            ) : (
              <>
                <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347c-.75.412-1.667-.13-1.667-.986V5.653Z" />
                </svg>
                <span>Run Tests</span>
              </>
            )}
          </button>

          {/* Submit Button */}
          <button
            onClick={() => submitChallenge(false)}
            disabled={isSubmitting || hasSubmitted}
            className={`font-display text-[10px] font-bold uppercase tracking-wider px-4.5 py-1.8 rounded transition-all duration-300 shadow-[var(--shadow-glow-cyan)] ${
              hasSubmitted
                ? 'bg-void-900 border border-void-850 text-void-500 cursor-not-allowed'
                : isSubmitting
                  ? 'bg-neon-cyan/20 border border-neon-cyan/40 text-neon-cyan cursor-wait animate-pulse'
                  : 'bg-neon-cyan border border-neon-cyan/80 text-void-950 hover:bg-white hover:border-white hover:shadow-[0_0_24px_rgba(0,240,255,0.45)] disabled:opacity-50'
            }`}
          >
            {isSubmitting ? 'Transmitting...' : hasSubmitted ? 'Grid Locked' : 'Submit Solution'}
          </button>
        </div>
      </div>
    </div>
  )
}
