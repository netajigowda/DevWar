# Matchmaking System - Code Examples

## Backend Examples

### 1. Starting the Matchmaking Service

**File**: `server/socket/server.js`

```javascript
import MatchmakingService from './services/matchmakingService'

const matchmakingService = new MatchmakingService(io, roomManager)

// When server starts
httpServer.listen(PORT, () => {
  matchmakingService.start()
  logger.info('Matchmaking service started')
})

// On graceful shutdown
process.on('SIGTERM', () => {
  matchmakingService.stop()
  io.close()
})
```

### 2. Handling Matchmaking Events

**File**: `server/socket/handlers/matchmakingHandlers.js`

```javascript
// User joins queue
socket.on('matchmaking:queue', (config, callback) => {
  const success = matchmakingService.addToQueue(socket, {
    userId: socket.data.userId,
    username: config.username,
    avatar: config.avatar,
    elo: config.elo,
    matchmakingMode: config.matchmakingMode || 'skill-based',
    eloRange: config.eloRange || 150,
  })

  if (success) {
    callback?.({ success: true })
  } else {
    callback?.({ success: false, error: 'Failed to join queue' })
  }
})

// User leaves queue
socket.on('matchmaking:dequeue', (callback) => {
  const success = matchmakingService.removeFromQueue(socket.id)
  callback?.({ success })
})
```

### 3. Accessing Queue Statistics

```javascript
// In any handler or service
const stats = matchmakingService.getQueueStatus()
console.log(stats)
// Output:
// {
//   size: 15,
//   onlinePlayerCount: 42,
//   avgWaitTime: 30,
//   eloDistribution: {
//     bronze: 5,
//     silver: 4,
//     gold: 3,
//     platinum: 2,
//     diamond: 1
//   }
// }
```

### 4. Custom Matching Logic

```javascript
// In MatchmakingService
processMatching() {
  const match = this.queueManager.findSkillBasedMatch(60000)
  
  if (match) {
    const [player1, player2] = match
    
    // Log match details
    console.log(`Match: ${player1.username} (${player1.elo}) vs ${player2.username} (${player2.elo})`)
    
    // Create the battle
    this.createMatch(player1.socketId, player2.socketId)
  }
}
```

## Frontend Examples

### 1. Basic Matchmaking Component

```jsx
import { useMatchmaking } from '@/features/matchmaking'
import { Button } from '@/components/ui/Button'

export function QuickMatch() {
  const { isQueued, waitTime, joinQueue, leaveQueue } = useMatchmaking()

  const handleStart = () => {
    joinQueue({
      username: 'Player',
      avatar: null,
      elo: 1200,
      matchmakingMode: 'skill-based',
      eloRange: 150,
    })
  }

  if (isQueued) {
    return (
      <div>
        <p>Waiting for match... {waitTime}s</p>
        <Button onClick={leaveQueue}>Cancel</Button>
      </div>
    )
  }

  return <Button onClick={handleStart}>Find Match</Button>
}
```

### 2. Full Matchmaking Page Setup

```jsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMatchmaking } from '@/features/matchmaking'
import {
  QueueStats,
  MatchmakingAnimation,
  OpponentCard,
  ModeSelector,
  QueueCard,
} from '@/features/matchmaking'

export function MatchmakingPage() {
  const navigate = useNavigate()
  const [selectedMode, setSelectedMode] = useState('skill-based')
  const {
    isQueued,
    matchFound,
    waitTime,
    onlinePlayerCount,
    queueStats,
    matchQualityScore,
    joinQueue,
    leaveQueue,
    acknowledgeMatch,
  } = useMatchmaking()

  const handleJoin = () => {
    joinQueue({
      username: 'Player',
      avatar: null,
      elo: 1200,
      matchmakingMode: selectedMode,
      eloRange: 150,
    })
  }

  const handleMatch = () => {
    if (matchFound?.roomId) {
      acknowledgeMatch(matchFound.roomId)
      navigate(`/battle/${matchFound.roomId}`)
    }
  }

  return (
    <div>
      {!isQueued && !matchFound && (
        <>
          <ModeSelector
            selectedMode={selectedMode}
            onModeChange={setSelectedMode}
          />
          <QueueStats stats={queueStats} onlineCount={onlinePlayerCount} />
          <button onClick={handleJoin}>Find Match</button>
        </>
      )}

      {isQueued && (
        <>
          <MatchmakingAnimation isSearching waitTime={waitTime} />
          <QueueCard waitTime={waitTime} onLeaveQueue={leaveQueue} />
        </>
      )}

      {matchFound && (
        <>
          <MatchmakingAnimation isSearching={false} />
          <OpponentCard opponent={matchFound.opponent} quality={matchQualityScore} />
          <button onClick={handleMatch}>Start Battle</button>
        </>
      )}
    </div>
  )
}
```

### 3. Real-time Statistics Display

```jsx
import { useEffect, useState } from 'react'
import { useMatchmaking } from '@/features/matchmaking'

export function LiveStats() {
  const { queueStats, onlinePlayerCount, getQueueStats } = useMatchmaking()
  const [refreshing, setRefreshing] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setRefreshing(true)
      getQueueStats()
      setRefreshing(false)
    }, 10000) // Refresh every 10 seconds

    return () => clearInterval(interval)
  }, [getQueueStats])

  return (
    <div>
      <h2>Live Statistics</h2>
      <div>
        <p>Online Players: {onlinePlayerCount}</p>
        <p>Queue Size: {queueStats?.queueSize || 0}</p>
        <p>Avg Wait: {queueStats?.avgWaitTime || 0}s</p>
      </div>
      {refreshing && <span>Updating...</span>}
    </div>
  )
}
```

### 4. Mode Selection with Icons

```jsx
import { ModeSelector } from '@/features/matchmaking'

export function MatchmodeToggle() {
  const [mode, setMode] = useState('skill-based')

  return (
    <div className="space-y-4">
      <h3>Choose Your Battle Type</h3>
      
      <ModeSelector selectedMode={mode} onModeChange={setMode} />

      <div className="mt-4 p-4 bg-blue-900/20 rounded">
        {mode === 'skill-based' ? (
          <p>
            🎯 Skill-based matching pairs you with opponents of similar skill level.
            Perfect for competitive play and consistent challenges.
          </p>
        ) : (
          <p>
            🎲 Random matching gives you unexpected opponents. Great for variety
            and testing skills against different playstyles.
          </p>
        )}
      </div>
    </div>
  )
}
```

### 5. Match Quality Display

```jsx
import { useMatchmaking } from '@/features/matchmaking'

export function MatchQuality() {
  const { matchFound, matchQualityScore } = useMatchmaking()

  if (!matchFound) return null

  const getQualityMessage = (score) => {
    if (score >= 90) return 'Perfect opponent match! ⭐'
    if (score >= 75) return 'Great match found! 👍'
    if (score >= 60) return 'Good opponent 👌'
    return 'Fair match 🎲'
  }

  return (
    <div className="text-center">
      <h2>Match Quality</h2>
      <div className="text-4xl font-bold text-blue-400">{Math.round(matchQualityScore)}%</div>
      <p className="text-lg">{getQualityMessage(matchQualityScore)}</p>
      <div className="mt-2 h-2 bg-gray-700 rounded overflow-hidden">
        <div
          className="h-full bg-green-500 transition-all duration-500"
          style={{ width: `${matchQualityScore}%` }}
        />
      </div>
    </div>
  )
}
```

### 6. Custom ELO Range Selection

```jsx
import { useState } from 'react'
import { useMatchmaking } from '@/features/matchmaking'

export function EloRangeSelector() {
  const [eloRange, setEloRange] = useState(150)
  const { joinQueue } = useMatchmaking()

  const handleStart = () => {
    joinQueue({
      username: 'Player',
      avatar: null,
      elo: 1200,
      matchmakingMode: 'skill-based',
      eloRange,
    })
  }

  return (
    <div className="space-y-4">
      <label>
        <span>ELO Range: ±{eloRange}</span>
        <input
          type="range"
          min="50"
          max="300"
          step="50"
          value={eloRange}
          onChange={(e) => setEloRange(Number(e.target.value))}
        />
      </label>

      <p className="text-sm text-gray-400">
        {eloRange <= 100 && 'Strict matching - may take longer but better opponents'}
        {eloRange > 100 && eloRange <= 200 && 'Balanced - good mix of speed and quality'}
        {eloRange > 200 && 'Fast matching - wider range of opponents'}
      </p>

      <button onClick={handleStart}>Find Match with {eloRange} Range</button>
    </div>
  )
}
```

### 7. Error Handling

```jsx
import { useMatchmaking } from '@/features/matchmaking'

export function MatchmakingWithErrors() {
  const { error, joinQueue, isQueued } = useMatchmaking()

  const handleStart = () => {
    try {
      joinQueue({
        username: 'Player',
        avatar: null,
        elo: 1200,
        matchmakingMode: 'skill-based',
      })
    } catch (err) {
      console.error('Error starting matchmaking:', err)
    }
  }

  return (
    <div>
      {error && (
        <div className="p-4 bg-red-900/20 border-l-4 border-red-500 text-red-400">
          ❌ {error}
        </div>
      )}

      <button onClick={handleStart} disabled={isQueued}>
        {isQueued ? 'Already queued...' : 'Find Match'}
      </button>
    </div>
  )
}
```

### 8. Integration with User Profile

```jsx
import { useAuth } from '@/features/auth'
import { useMatchmaking } from '@/features/matchmaking'

export function UserMatchmakingBtn() {
  const { user } = useAuth()
  const { joinQueue, isQueued } = useMatchmaking()

  const handleStart = () => {
    if (!user) {
      alert('Please log in first')
      return
    }

    joinQueue({
      username: user.username,
      avatar: user.avatar,
      elo: user.elo || 1000,
      matchmakingMode: 'skill-based',
      eloRange: 150,
    })
  }

  return (
    <button
      onClick={handleStart}
      disabled={isQueued || !user}
      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
    >
      {isQueued ? 'Searching...' : 'Compete'}
    </button>
  )
}
```

### 9. Queue Information Display

```jsx
import { useMatchmaking } from '@/features/matchmaking'

export function QueueInfo() {
  const { queueStats } = useMatchmaking()

  if (!queueStats) return <div>Loading...</div>

  const { eloDistribution } = queueStats

  return (
    <div className="grid grid-cols-5 gap-2">
      {[
        { tier: 'Bronze', count: eloDistribution?.bronze },
        { tier: 'Silver', count: eloDistribution?.silver },
        { tier: 'Gold', count: eloDistribution?.gold },
        { tier: 'Plat', count: eloDistribution?.platinum },
        { tier: 'Diamond', count: eloDistribution?.diamond },
      ].map((tier) => (
        <div key={tier.tier} className="text-center p-2 bg-gray-800 rounded">
          <p className="text-xs text-gray-400">{tier.tier}</p>
          <p className="text-lg font-bold">{tier.count}</p>
        </div>
      ))}
    </div>
  )
}
```

### 10. Socket Event Listener Example

```jsx
import { useSocket } from '@/contexts/SocketContext'
import { SocketEvents } from '@/constants/socketEvents'

export function MatchmakingDebug() {
  const { on } = useSocket()

  useEffect(() => {
    // Listen for all matchmaking events
    const unsub1 = on(SocketEvents.MATCHMAKING.QUEUE_SUCCESS, (data) => {
      console.log('Queue success:', data)
    })

    const unsub2 = on(SocketEvents.MATCHMAKING.MATCH_FOUND, (data) => {
      console.log('Match found:', data)
    })

    const unsub3 = on(SocketEvents.MATCHMAKING.QUEUE_STATS, (stats) => {
      console.log('Queue stats updated:', stats)
    })

    return () => {
      unsub1()
      unsub2()
      unsub3()
    }
  }, [on])

  return <div>Check console for matchmaking events</div>
}
```

## Testing Scenarios

### Scenario 1: Quick Match
1. Open matchmaking page
2. Select skill-based mode
3. Click "Find Match"
4. Observe queue timer and stats
5. When match found, verify opponent card shows quality score
6. Auto-redirect should happen in 3 seconds

### Scenario 2: Random Matching
1. Select random mode
2. Join queue
3. Multiple players in queue should match instantly
4. Verify room creation and redirection

### Scenario 3: Queue Dynamics
1. Have multiple users join queue
2. Observe stats updating every 5 seconds
3. Watch online player count increase
4. See matches being created automatically

### Scenario 4: Error Handling
1. Try joining queue while already queued (should fail)
2. Try leaving queue multiple times (should handle gracefully)
3. Disconnect socket while queued (should clean up)
4. Reconnect and attempt to queue (should work)
