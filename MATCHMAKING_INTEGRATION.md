# Matchmaking System Integration Guide

## Quick Start

This guide shows you how to integrate the new competitive matchmaking system into DevBattle.

## Step 1: Setup Backend

The backend is automatically configured when the Socket server starts. The `MatchmakingService` is initialized in `server/socket/server.js` and started when the server begins listening.

No additional setup required - it's plug and play!

## Step 2: Setup Frontend

### 1. Add MatchmakingProvider to App.jsx

```jsx
import { MatchmakingProvider } from '@/features/matchmaking'
import { AppProvider } from '@/store/AppContext'

function App() {
  return (
    <AppProvider>
      <MatchmakingProvider>
        {/* Rest of your app */}
      </MatchmakingProvider>
    </AppProvider>
  )
}
```

### 2. Add Matchmaking Route

Update your routes in `src/routes/index.jsx`:

```jsx
import { MatchmakingPage } from '@/features/matchmaking'

export const routes = [
  // ... existing routes
  {
    path: '/matchmaking',
    element: <MatchmakingPage />,
  },
  // ... more routes
]
```

### 3. Update Navigation

Add a link to matchmaking in your header or navigation:

```jsx
import { Link } from 'react-router-dom'

export function Navigation() {
  return (
    <nav>
      {/* ... other links */}
      <Link to="/matchmaking" className="nav-link">
        Competitive
      </Link>
    </nav>
  )
}
```

## Step 3: Using in Components

### Basic Usage

```jsx
import { useMatchmaking } from '@/features/matchmaking'

export function MyComponent() {
  const {
    isQueued,
    matchFound,
    waitTime,
    onlinePlayerCount,
    joinQueue,
    leaveQueue,
  } = useMatchmaking()

  const handleStartMatching = () => {
    joinQueue({
      username: 'Player',
      avatar: userAvatar,
      elo: userElo,
      matchmakingMode: 'skill-based',
      eloRange: 150,
    })
  }

  if (isQueued) {
    return <div>Waiting... {waitTime}s</div>
  }

  if (matchFound) {
    return <div>Match found! Opponent: {matchFound.opponent.username}</div>
  }

  return (
    <button onClick={handleStartMatching}>
      Find Match
    </button>
  )
}
```

### Display Queue Stats

```jsx
import { QueueStats } from '@/features/matchmaking'
import { useMatchmaking } from '@/features/matchmaking'

export function StatsDisplay() {
  const { queueStats, onlinePlayerCount } = useMatchmaking()

  return (
    <QueueStats 
      stats={queueStats} 
      onlineCount={onlinePlayerCount} 
    />
  )
}
```

### Display Matched Opponent

```jsx
import { OpponentCard } from '@/features/matchmaking'
import { useMatchmaking } from '@/features/matchmaking'

export function MatchDisplay() {
  const { matchFound, matchQualityScore } = useMatchmaking()

  return (
    <OpponentCard 
      opponent={matchFound?.opponent}
      quality={matchQualityScore}
    />
  )
}
```

## Step 4: Integrate with Battle Page

Update your battle page to handle matchmaking redirects:

```jsx
import { useNavigate, useParams } from 'react-router-dom'
import { useEffect } from 'react'
import { useMatchmaking } from '@/features/matchmaking'

export function BattlePage() {
  const { roomId } = useParams()
  const navigate = useNavigate()
  const { matchFound, acknowledgeMatch } = useMatchmaking()

  useEffect(() => {
    // If coming from matchmaking, acknowledge the match
    if (matchFound?.roomId === roomId) {
      acknowledgeMatch(roomId)
    }
  }, [matchFound, roomId, acknowledgeMatch])

  return (
    <div>
      {/* Battle UI */}
    </div>
  )
}
```

## Step 5: Update User Profile Integration

Connect user ELO and profile data:

```jsx
import { useMatchmaking } from '@/features/matchmaking'
import { useAuth } from '@/features/auth' // Your auth hook

export function StartMatchmaking() {
  const { user } = useAuth()
  const { joinQueue } = useMatchmaking()

  const handleStart = () => {
    joinQueue({
      username: user.username,
      avatar: user.avatar,
      elo: user.elo || 1000,
      matchmakingMode: 'skill-based',
      eloRange: 150,
    })
  }

  return <button onClick={handleStart}>Start Competing</button>
}
```

## Configuration

### Customize Matching Behavior

**Backend** - In `server/socket/services/matchmakingService.js`:

```javascript
// Change matching check interval (milliseconds)
this.MATCHING_CHECK_INTERVAL = 2000  // Check every 2 seconds

// Change max wait time before relaxing constraints
this.MAX_QUEUE_TIME = 60000  // 60 seconds

// Change cooldown between matches
this.COOLDOWN_MS = 5000  // 5 seconds
```

**Frontend** - In `src/features/matchmaking/hooks/useMatchmakingEnhanced.js`:

```javascript
// Change stats refresh interval
const interval = setInterval(() => {
  if (!isQueued && !matchFound) {
    getQueueStats()
    getOnlinePlayerCount()
  }
}, 5000)  // Fetch every 5 seconds
```

### Customize ELO Range

```jsx
joinQueue({
  // ... other config
  eloRange: 200,  // Allow wider range for faster matching
  // or
  eloRange: 50,   // Strict matching for competitive play
})
```

### Toggle Matchmaking Modes

```jsx
// For skill-based (default)
joinQueue({
  matchmakingMode: 'skill-based',
})

// For random
joinQueue({
  matchmakingMode: 'random',
})
```

## Available Hooks

### useMatchmaking()
Main hook with all features:

```javascript
const {
  // State
  isQueued,              // boolean
  matchFound,            // object | null
  queueStatus,           // object | null
  onlinePlayerCount,     // number
  queueStats,            // object | null
  error,                 // string | null
  loading,               // boolean
  waitTime,              // number (seconds)
  matchmakingMode,       // 'skill-based' | 'random'
  matchQualityScore,     // 0-100

  // Actions
  joinQueue,             // function(config)
  leaveQueue,            // function()
  cancelMatchmaking,     // function()
  acknowledgeMatch,      // function(roomId)
  getQueueStats,         // function()
  getOnlinePlayerCount,  // function()
  getQueueInfo,          // function()
  resetMatch,            // function()
} = useMatchmaking()
```

### useMatchmakingContext()
Direct context access:

```javascript
const { state, actions } = useMatchmakingContext()
```

## Components Reference

### QueueStats
```jsx
<QueueStats 
  stats={{
    queueSize: 15,
    avgWaitTime: 30,
    eloDistribution: {
      bronze: 5,
      silver: 4,
      gold: 3,
      platinum: 2,
      diamond: 1,
    }
  }}
  onlineCount={42}
/>
```

### MatchmakingAnimation
```jsx
<MatchmakingAnimation 
  isSearching={true}
  waitTime={30}
/>
```

### OpponentCard
```jsx
<OpponentCard 
  opponent={{
    username: 'Player2',
    avatar: 'url',
    elo: 1250,
    userId: 'user2',
  }}
  quality={85}
/>
```

### ModeSelector
```jsx
<ModeSelector 
  selectedMode="skill-based"
  onModeChange={(mode) => setMode(mode)}
  disabled={false}
/>
```

### QueueCard
```jsx
<QueueCard 
  waitTime={30}
  onLeaveQueue={() => leaveQueue()}
  isLoading={false}
/>
```

## Event Flow

### Joining Queue
1. User selects mode and clicks "Find Match"
2. `joinQueue()` emits `matchmaking:queue` to server
3. Server adds player to queue
4. Server broadcasts updated `matchmaking:queue_stats`
5. Frontend receives `matchmaking:queue_success`
6. UI shows queue status with timer

### Match Found
1. Server finds suitable match
2. Calls `matchmaking:found` on both sockets
3. Frontend receives match data with opponent info
4. UI displays opponent card with quality score
5. After 3 seconds, auto-redirects to battle
6. `acknowledgeMatch()` is called
7. Battle page loads

### Leaving Queue
1. User clicks "Leave Queue"
2. `leaveQueue()` emits `matchmaking:dequeue`
3. Server removes player from queue
4. Server broadcasts updated stats
5. UI resets to mode selector

## Troubleshooting

### Players not matching
**Problem**: Queue shows players but they're not matching

**Solutions**:
- Check if server is running (`matchmakingService.start()` was called)
- Verify players have compatible ELO ranges
- Check server logs for match creation attempts
- Try random matchmaking for testing

### Match not found event
**Problem**: Players queue but don't receive match notification

**Solutions**:
- Verify socket connection is active
- Check browser console for errors
- Ensure `MatchmakingProvider` is wrapping the app
- Try refreshing the page and re-queueing

### High wait times
**Problem**: Queue times are very long

**Solutions**:
- This is normal with few players in queue
- Try increasing `eloRange` for faster matching
- Use random matchmaking for instant matches
- More players in queue = faster matching

### Stats not updating
**Problem**: Online count and queue stats aren't updating

**Solutions**:
- Check socket connection
- Verify `useMatchmaking()` is being used
- Stats update every 5 seconds, may take a moment
- Check browser DevTools Network tab for socket events

## Next Steps

1. **Test Matchmaking**: Navigate to `/matchmaking` and try finding a match
2. **Monitor**: Watch server logs for match creation
3. **Integrate User Profile**: Connect actual user ELO data
4. **Customize UI**: Adapt components to your design
5. **Add Statistics**: Display user stats on profile
6. **Implement Rankings**: Show leaderboards

## Performance Tips

- Use `skill-based` matching for competitive play
- Use `random` matching for casual games
- Adjust `eloRange` based on player base size
- Monitor queue size in stats display
- Adjust `MATCHING_CHECK_INTERVAL` if CPU usage is high

## Support

For issues or questions:
1. Check `MATCHMAKING_GUIDE.md` for detailed documentation
2. Review socket events in `src/constants/socketEvents.js`
3. Check server logs: `server/socket/utils/logger.js`
4. Inspect component props and state in DevTools
5. Test socket events using browser console
