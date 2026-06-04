import { create } from 'zustand'
import { challenges } from '../data/challengesData'
import aiService from '../../../services/aiService.js'

const DEFAULT_OPPONENTS = [
  {
    name: 'SyntaxReaper',
    title: 'Compiler Elite I',
    elo: 1455,
    preferredLang: 'C++',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop',
    testCasesPassed: 0,
    isTyping: false,
    hasSubmitted: false,
  },
  {
    name: 'MatrixOverlord',
    title: 'Grandmaster VIII',
    elo: 1480,
    preferredLang: 'Rust',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop',
    testCasesPassed: 0,
    isTyping: false,
    hasSubmitted: false,
  },
  {
    name: 'CodeNinja42',
    title: 'Cyber Blade IV',
    elo: 1408,
    preferredLang: 'JavaScript',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=80&h=80&fit=crop',
    testCasesPassed: 0,
    isTyping: false,
    hasSubmitted: false,
  }
]

export const useBattleStore = create((set, get) => ({
  roomId: null,
  status: 'idle', // 'idle' | 'matching' | 'active' | 'evaluating' | 'completed'
  challenge: null,
  timeLeft: 0,
  userLanguage: 'javascript',
  userCode: '',
  opponent: null,
  consoleLogs: [],
  testResults: [],
  isRunningTests: false,
  isSubmitting: false,
  hasSubmitted: false,
  battleOutcome: null, // 'win' | 'loss' | 'draw'
  eloDelta: 0,
  speedMinutes: 0,
  speedSeconds: 0,
  aiInsights: {
    hint: '',
    explanation: '',
    optimization: '',
    feedback: '',
  },
  aiStatus: 'idle',
  aiError: null,
  aiIntent: 'all',
  replayEvents: [],

  recordReplayEvent: (label, detail, type = 'system') => {
    set((state) => ({
      replayEvents: [
        ...state.replayEvents,
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          label,
          detail,
          summary: detail,
          type,
          timestamp: new Date().toISOString(),
        },
      ],
    }))
  },

  startMatchmaking: (roomId = 'cyber-arena-303') => {
    set({
      status: 'matching',
      roomId,
      consoleLogs: ['[SYSTEM] Requesting match queue token...', '[SYSTEM] Authenticating sockets...'],
      testResults: [],
      hasSubmitted: false,
      battleOutcome: null,
      replayEvents: [],
      aiInsights: {
        hint: '',
        explanation: '',
        optimization: '',
        feedback: '',
      },
      aiStatus: 'idle',
      aiError: null,
      aiIntent: 'all',
    })

    // Simulate 3 seconds matching delay for full competitive tension
    let matchTick = 0
    const logInterval = setInterval(() => {
      matchTick++
      if (matchTick === 1) {
        set((s) => ({ consoleLogs: [...s.consoleLogs, '[SYSTEM] Operator identified. Searching tier nodes...'] }))
      } else if (matchTick === 2) {
        set((s) => ({ consoleLogs: [...s.consoleLogs, '[SYSTEM] Competitor found! Constructing secure virtual arena...'] }))
      }
    }, 900)

    setTimeout(() => {
      clearInterval(logInterval)
      const selectedChallenge = challenges[0] // Default to Dynamic Grid Pathfinding
      const randomOpponent = DEFAULT_OPPONENTS[Math.floor(Math.random() * DEFAULT_OPPONENTS.length)]

      set({
        status: 'active',
        challenge: selectedChallenge,
        timeLeft: selectedChallenge.timeLimit,
        userLanguage: 'javascript',
        userCode: selectedChallenge.templateCode.javascript,
        opponent: { ...randomOpponent, testCasesPassed: 0, isTyping: true },
        replayEvents: [
          {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            label: 'Match Established',
            detail: `Matched against ${randomOpponent.name} in room ${roomId}.`, 
            summary: 'Match created and arena initialized.',
            type: 'match',
            timestamp: new Date().toISOString(),
          },
        ],
        consoleLogs: [
          `[SYSTEM] SECURE LINK ESTABLISHED: ROOM ${roomId.toUpperCase()}`,
          `[SYSTEM] TASK: ${selectedChallenge.name.toUpperCase()}`,
          `[SYSTEM] ALL TESTS ENABLED. PREPARE INPUT INSTRUCTIONS.`
        ]
      })

      // Set up opponent activity loops
      get().triggerOpponentSimulation()
    }, 3000)
  },

  tickTimer: () => {
    const { timeLeft, status } = get()
    if (status !== 'active') return

    if (timeLeft <= 1) {
      set({ timeLeft: 0 })
      get().submitChallenge(true) // Auto-submit when timer expires
    } else {
      set({ timeLeft: timeLeft - 1 })
      
      // Periodically trigger random opponent state changes (every 10-15s)
      if (timeLeft % 12 === 0) {
        get().simulateOpponentAction()
      }
    }
  },

  updateUserCode: (code) => {
    set({ userCode: code })
  },

  setUserLanguage: (lang) => {
    const { challenge } = get()
    if (!challenge) return

    set({
      userLanguage: lang,
      userCode: challenge.templateCode[lang] || '',
      consoleLogs: [...get().consoleLogs, `[ENV] Switched compiler target to: ${lang.toUpperCase()}`]
    })
  },

  runTests: async () => {
    const { challenge, userCode, isRunningTests } = get()
    if (!challenge || isRunningTests) return

    set({ isRunningTests: true, consoleLogs: [...get().consoleLogs, '[COMPILER] Running test cases...'] })

    // Simulate 1.2s compiler pipeline delay
    await new Promise((resolve) => setTimeout(resolve, 1200))

    // Evaluate basic compile outputs - check if user made edits or left it standard
    const isStandardTemplate = userCode.trim() === challenge.templateCode[get().userLanguage].trim()
    
    // Simulate passing results based on whether they altered code
    const publicTests = challenge.testCases.filter(t => t.isPublic)
    const mockResults = publicTests.map((t, idx) => {
      const passed = !isStandardTemplate || idx === 0 // If template, first test passes, others fail
      return {
        id: idx + 1,
        passed,
        input: JSON.stringify(t.input),
        expected: JSON.stringify(t.expected),
        actual: passed ? JSON.stringify(t.expected) : 'undefined (Template Unaltered)',
        duration: Math.round(12 + Math.random() * 20),
      }
    })

    const allPassed = mockResults.every(r => r.passed)
    const logs = [
      ...get().consoleLogs,
      `[COMPILER] Evaluation complete.`,
      `[COMPILER] Public Tests: ${mockResults.filter(r => r.passed).length}/${mockResults.length} Passed.`,
    ]

    if (!allPassed) {
      logs.push(`[WARN] Standard template unaltered or code exceptions detected on Test case 2.`)
    }

    set({
      isRunningTests: false,
      testResults: mockResults,
      consoleLogs: logs,
      replayEvents: [
        ...get().replayEvents,
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          label: 'Test Run',
          detail: `Ran ${mockResults.length} public test cases. ${mockResults.filter((r) => r.passed).length} passed.`, 
          summary: 'User executed battle tests.',
          type: 'run',
          timestamp: new Date().toISOString(),
        },
      ],
    })
  },

  submitChallenge: async (isTimeExpired = false) => {
    const { challenge, userCode, isSubmitting, opponent, timeLeft } = get()
    if (!challenge || isSubmitting) return

    set({ isSubmitting: true, consoleLogs: [...get().consoleLogs, '[SYSTEM] Packing binary payload...', '[SYSTEM] running hidden validation suites...'] })

    await new Promise((resolve) => setTimeout(resolve, 1500))

    const isStandardTemplate = userCode.trim() === challenge.templateCode[get().userLanguage].trim()
    const passedCount = isStandardTemplate ? 1 : challenge.testCases.length
    const totalCount = challenge.testCases.length
    
    const accuracy = Math.round((passedCount / totalCount) * 100)
    const timeUsed = challenge.timeLimit - timeLeft
    const speedMin = Math.floor(timeUsed / 60)
    const speedSec = timeUsed % 60

    // Opponent always gets 80-100% depending on who they are
    const opponentAccuracy = isTimeExpired ? opponent.testCasesPassed * 20 : Math.round(80 + Math.random() * 20)
    
    // Determine winner
    let outcome = 'win'
    let delta = 15
    
    if (isStandardTemplate && !isTimeExpired) {
      outcome = 'loss'
      delta = -10
    } else if (accuracy < opponentAccuracy) {
      outcome = 'loss'
      delta = -8
    } else if (accuracy === opponentAccuracy && timeUsed > (challenge.timeLimit * 0.4)) {
      outcome = 'loss'
      delta = -6
    } else {
      outcome = 'win'
      delta = Math.round(12 + Math.random() * 8)
    }

    set({
      isSubmitting: false,
      hasSubmitted: true,
      status: 'completed',
      battleOutcome: outcome,
      eloDelta: delta,
      speedMinutes: speedMin,
      speedSeconds: speedSec,
      opponent: {
        ...opponent,
        testCasesPassed: Math.round((opponentAccuracy / 100) * totalCount),
        hasSubmitted: true,
        isTyping: false
      },
      replayEvents: [
        ...get().replayEvents,
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          label: outcome === 'win' ? 'Victory Sequence' : 'Defeat Log',
          detail: `Final score: ${accuracy}% vs ${opponentAccuracy}%. ${delta > 0 ? 'ELO gained' : 'ELO lost'}.`, 
          summary: outcome === 'win' ? 'Battle completed with a triumph.' : 'Battle finished with system loss.',
          type: 'result',
          timestamp: new Date().toISOString(),
        },
      ],
      consoleLogs: [
        ...get().consoleLogs,
        `[SYSTEM] Submission locked successfully.`,
        `[SYSTEM] Result: ${outcome.toUpperCase()} (${accuracy}% Accuracy vs. opponent ${opponentAccuracy}%)`,
        `[SYSTEM] ELO Change: ${delta > 0 ? '+' : ''}${delta} ELO`
      ]
    })
  },

  fetchAIInsights: async (intent = 'all') => {
    const { challenge, userCode, userLanguage } = get()
    if (!challenge) return

    set({ aiStatus: 'loading', aiError: null, aiIntent: intent })

    try {
      const insights = await aiService.getAIInsights({
        challenge,
        language: userLanguage,
        code: userCode,
        intent,
      })

      set({
        aiInsights: {
          hint: insights.hint || '',
          explanation: insights.explanation || '',
          optimization: insights.optimization || '',
          feedback: insights.feedback || '',
        },
        aiStatus: 'ready',
      })
    } catch (error) {
      set({ aiStatus: 'error', aiError: error.message || 'AI assistance failed' })
    }
  },

  triggerOpponentSimulation: () => {
    // Initial activity simulation
    setTimeout(() => {
      const { opponent } = get()
      if (opponent) {
        set({ opponent: { ...opponent, isTyping: true } })
      }
    }, 2000)
  },

  simulateOpponentAction: () => {
    const { opponent, challenge, status } = get()
    if (!opponent || !challenge || status !== 'active') return

    const totalTests = challenge.testCases.length
    const currentPassed = opponent.testCasesPassed
    
    // Randomly update tests passed or typing indicators
    const nextPassed = currentPassed < totalTests - 1 && Math.random() > 0.4 ? currentPassed + 1 : currentPassed
    const isTyping = Math.random() > 0.25

    set({
      opponent: {
        ...opponent,
        testCasesPassed: nextPassed,
        isTyping,
      },
      consoleLogs: [
        ...get().consoleLogs,
        `[RADAR] Opponent compiler feedback: ${nextPassed}/${totalTests} test scenarios passed.`
      ]
    })
  }
}))
