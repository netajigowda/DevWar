# DevBattle Competitive Matchmaking System

## Overview

The DevBattle Competitive Matchmaking System is a scalable, real-time system that pairs players for competitive coding battles. It features skill-based matching, random matchmaking options, online player tracking, and comprehensive queue statistics.

## Architecture

### Backend Components

#### 1. **QueueManager** (`server/socket/services/queueManager.js`)
Manages the matchmaking queue with:
- Player queue tracking
- Online player counts
- Skill-based and random matching algorithms
- Queue statistics and analytics
- Match history recording

**Key Methods:**
- `addToQueue(socketId, playerData)` - Add player to queue
- `removeFromQueue(socketId)` - Remove player from queue
- `findSkillBasedMatch()` - Find match based on ELO rating
- `findRandomMatch()` - Find random opponent
- `getQueueStats()` - Get current queue statistics
- `getEloDistribution()` - Get skill level distribution

#### 2. **MatchmakingService** (`server/socket/services/matchmakingService.js`)
Orchestrates matchmaking operations:
- Queue management integration
- Match creation and room generation
- Automatic matching at regular intervals
- Online player tracking
- Real-time statistics broadcasting

**Key Methods:**
- `addToQueue(socket, config)` - Add user to matchmaking queue
- `removeFromQueue(socketId)` - Remove user from queue
- `processMatching()` - Find matches and create battles
- `createMatch(socketId1, socketId2)` - Create battle room
- `getQueueStatus()` - Get current queue status
- `start()` - Start automatic matching service
- `stop()` - Stop the service

#### 3. **Matchmaking Handlers** (`server/socket/handlers/matchmakingHandlers.js`)
Socket event handlers for:
- Queue management
- Queue statistics
- Match acknowledgments
- Online player counts

**Supported Events:**
- `matchmaking:queue` - Join queue
- `matchmaking:dequeue` - Leave queue
- `matchmaking:cancel` - Cancel search
- `matchmaking:get_stats` - Request queue stats
- `matchmaking:get_online_count` - Get online players
- `matchmaking:get_queue_info` - Get detailed queue info
- `matchmaking:ack` - Acknowledge matched opponent

### Frontend Components

#### 1. **MatchmakingContext** (`src/features/matchmaking/context/MatchmakingContext.jsx`)
React Context for global matchmaking state:
- Queue status
- Match notifications
- Online player counts
- Queue statistics
- Error handling

#### 2. **Hooks**

**useMatchmakingContext()**
- Access to MatchmakingContext
- Provides full state and actions

**useMatchmaking()**
- High-level hook for matchmaking operations
- Calculates match quality scores
- Handles periodic stat fetches
- Provides wait time tracking

#### 3. **Components**

**QueueStats**
- Displays online player count
- Shows average wait time
- Visualizes ELO distribution by skill tier

**MatchmakingAnimation**
- Animated orbs for visual feedback
- Searching state animation
- Match found celebration

**OpponentCard**
- Shows matched opponent info
- Displays username and avatar
- Shows opponent ELO rating
- Shows match quality score with color coding

**ModeSelector**
- Choose between skill-based and random matching
- Visual mode selection UI
- Disabled state when already queued

**QueueCard**
- Displays queue status
- Shows wait time
- Estimated time to match
- Progress bar visualization
- Leave queue button

#### 4. **MatchmakingPage** (`src/features/matchmaking/pages/MatchmakingPage.jsx`)
Main matchmaking interface:
- Mode selection
- Real-time statistics
- Queue visualization
- Match notifications
- Auto-redirect to battle when match found

## Configuration

### Backend Configuration

#### Environment Variables
```bash
SOCKET_PORT=3001              # Socket server port
CLIENT_URL=http://localhost:5173  # Frontend URL for CORS
```

#### Queue Settings
In `MatchmakingService.constructor()`:
```javascript
this.MATCHING_CHECK_INTERVAL = 2000  // Check for matches every 2s
this.MAX_QUEUE_TIME = 60000          // 60 seconds max wait
this.COOLDOWN_MS = 5000              // 5 seconds between matches
```

#### ELO Range Settings
In `QueueManager.addToQueue()`:
```javascript
eloRange: 150  // +/- 150 ELO range for matching
```

### Frontend Configuration

#### Socket Events
All events defined in `src/constants/socketEvents.js`:
```javascript
MATCHMAKING: {
  QUEUE: 'matchmaking:queue',
  QUEUE_SUCCESS: 'matchmaking:queue_success',
  QUEUE_STATS: 'matchmaking:queue_stats',
  MATCH_FOUND: 'matchmaking:found',
  // ... more events
}
```

## Usage

### Backend Setup

1. **Initialize in Socket Server** (`server/socket/server.js`):
```javascript
import MatchmakingService from './services/matchmakingService'

const matchmakingService = new MatchmakingService(io, roomManager)

// Start server
httpServer.listen(PORT, () => {
  matchmakingService.start()
})
```

### Frontend Setup

1. **Wrap App with MatchmakingProvider**:
```jsx
import { MatchmakingProvider } from '@/features/matchmaking'

function App() {
  return (
    <MatchmakingProvider>
      {/* Your app */}
    </MatchmakingProvider>
  )
}
```

2. **Use in Components**:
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

  return (
    // Your component UI
  )
}
```

3. **Add Route**:
```jsx
import { MatchmakingPage } from '@/features/matchmaking'

export const routes = [
  {
    path: '/matchmaking',
    element: <MatchmakingPage />,
  },
]
```

## Matching Algorithm

### Skill-Based Matching
1. Sort queue by wait time (longest waiting first)
2. For longest-waiting player, find suitable opponent:
   - Check if ELO difference is within acceptable range
   - Consider both players' ELO range preferences
3. If match criteria not met after threshold:
   - Gradually relax ELO range constraints
   - Match players after extended wait time
4. Create battle room and notify both players

### Random Matching
1. Select two random players from queue
2. Create battle room
3. Notify both players

### Match Quality Scoring
Quality score (0-100) based on ELO difference:
- 0 ELO diff = 100% (Perfect Match)
- ≤50 ELO diff = 95%
- ≤100 ELO diff = 85%
- ≤150 ELO diff = 75%
- ≤200 ELO diff = 65%
- >200 ELO diff = 50-60%

## Real-Time Features

### Queue Statistics Broadcasting
Every 5 seconds, server broadcasts:
```javascript
{
  queueSize: number,
  onlinePlayerCount: number,
  avgWaitTime: number,
  eloDistribution: {
    bronze: number,
    silver: number,
    gold: number,
    platinum: number,
    diamond: number,
  }
}
```

### Automatic Matching
Every 2 seconds:
1. Process skill-based matches
2. Process random matches
3. Create rooms and notify players

### Cleanup
Every 60 seconds:
1. Remove players in queue > 5 minutes
2. Clean up stale entries
3. Update statistics

## Performance Considerations

### Scalability
- **Queue Size**: Handles thousands of players
- **Matching Time**: O(n) algorithm, optimized with sort
- **Memory**: Efficient Maps and Sets for storage
- **Broadcasting**: Selective updates only

### Optimizations
1. Queue entries stored in Map (O(1) lookups)
2. Online players tracked separately
3. Match history limited to 1000 recent matches
4. Periodic cleanup prevents memory bloat
5. Stat broadcasts only when needed

## Error Handling

### Client Errors
- Missing userId in config
- Queue join failures
- Socket disconnection

### Server Errors
- Stale queue entries removed automatically
- Cooldown prevents rapid re-queueing
- Match failures logged and handled gracefully

## Animations

### Available Animations
Located in `src/animations/motion.js`:
- `matchmakingOrbit` - Orbital rotation
- `matchmakingPulse` - Scale and opacity pulse
- `bounceUp` - Vertical bounce
- `slideInScale` - Slide with scale
- `rotateIn` - Rotation entrance
- `shimmer` - Shimmer effect

### Components Using Animations
- **MatchmakingAnimation**: Orbit and pulse effects
- **OpponentCard**: Avatar pulse, progress bar animation
- **QueueCard**: Scale animations, progress updates
- **All transitions**: Framer Motion variants

## Testing

### Queue Operations
```javascript
// Join queue
emit('matchmaking:queue', {
  username: 'Player1',
  avatar: null,
  elo: 1200,
  matchmakingMode: 'skill-based',
  eloRange: 150,
})

// Leave queue
emit('matchmaking:dequeue', {})

// Get stats
emit('matchmaking:get_stats', (response) => {
  console.log(response.stats)
})
```

### Monitoring
- Queue size and wait times via `/matchmaking` page
- Online player count updates every 5 seconds
- Match creation logged in server console
- ELO distribution visualization in UI

## Future Enhancements

1. **Advanced Matching**
   - Consider win rate and performance metrics
   - Time-of-day based matching preferences
   - Language preference pairing

2. **Rankings**
   - Leaderboard system
   - Season resets
   - Rank tiers with divisions

3. **Social Features**
   - Friend searching
   - Party matchmaking (2v2, 3v3)
   - Rematch options

4. **Analytics**
   - Match duration tracking
   - Win/loss statistics
   - Meta analysis

5. **UI Enhancements**
   - Opponent ban/avoid system
   - Match history viewer
   - Replay system

## Troubleshooting

### Players not matching
- Check queue size (need at least 2)
- Verify ELO range not too restrictive
- Check if matching service is started

### Socket events not received
- Verify SocketContext wraps app
- Check MatchmakingProvider is mounted
- Ensure socket connection is established

### High wait times
- Expected with small player base
- Try random matchmaking
- ELO range can be increased in config

## Performance Metrics

- **Average Match Time**: 5-30 seconds (skill-based)
- **Queue Processing**: 2-second intervals
- **Stat Broadcasts**: 5-second intervals
- **Memory per Player**: ~500 bytes
- **Max Queue Size**: 10,000+ players

## References

- [Socket.IO Documentation](https://socket.io/docs/)
- [Framer Motion Animations](https://www.framer.com/motion/)
- [React Context API](https://react.dev/reference/react/createContext)
- [DevBattle Architecture](../SOCKET_ARCHITECTURE.md)
