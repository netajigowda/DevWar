# DevBattle Socket.IO Architecture

## Overview

This document describes the scalable Socket.IO architecture for DevBattle, a real-time competitive coding platform. The architecture provides room-based communication, code synchronization, timer management, typing indicators, and matchmaking capabilities.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         Frontend (React)                         │
├─────────────────────────────────────────────────────────────────┤
│  ┌──────────────────┐  ┌────────────────────────────────────┐ │
│  │ SocketContext    │  │ Custom Hooks                        │ │
│  │ - Connection     │  │ - useSocketConnection              │ │
│  │ - Authentication │  │ - useRoomManagement                │ │
│  │ - Event Helpers  │  │ - useCodeSync                       │ │
│  └──────────────────┘  │ - useTypingIndicator               │ │
│         │              │ - useTimerSync                      │ │
│         │              │ - useMatchmaking                    │ │
│         │              └────────────────────────────────────┘ │
│         │                         │                             │
│         └─────────────────────────┼─────────────────────────────┘
│                                   │ WebSocket
├───────────────────────────────────┼─────────────────────────────┤
│                         Backend (Node.js)                      │
├───────────────────────────────────┼─────────────────────────────┤
│         │               ┌──────────▼──────────┐                │
│         │               │ Socket.IO Server    │                │
│         │               │ - Middleware        │                │
│         │               │ - Connection Mgmt  │                │
│         │               └──────────┬──────────┘                │
│         │                          │                            │
│         │               ┌──────────▼──────────┐                │
│         │               │ Event Handlers      │                │
│         │               │ - Room Handlers     │                │
│         │               │ - Code Handlers     │                │
│         │               │ - Timer Handlers    │                │
│         │               │ - Typing Handlers   │                │
│         │               │ - Matchmaking Hdlrs │                │
│         │               └──────────┬──────────┘                │
│         │                          │                            │
│         │               ┌──────────▼──────────┐                │
│         │               │ Services            │                │
│         │               │ - RoomManager       │                │
│         │               │ - CodeSyncService   │                │
│         │               │ - TimerService      │                │
│         │               │ - TypingService     │                │
│         │               │ - MatchmakingService│                │
│         │               └─────────────────────┘                │
└─────────────────────────────────────────────────────────────────┘
```

## Backend Structure

### Server Setup (`server/socket/server.js`)

The Socket.IO server is configured with:
- **CORS**: Configured for frontend origin
- **Transports**: WebSocket and polling fallback
- **Ping/Pong**: 60s timeout, 25s interval
- **Buffer Size**: 1MB max message size
- **Authentication**: Token-based middleware
- **Reconnection**: Automatic with exponential backoff

### Event Architecture (`server/socket/events/socketEvents.js`)

Events follow a naming convention:
- **Client → Server**: `category:action` (e.g., `room:create`)
- **Server → Client**: `category:action:response` (e.g., `room:create:success`)
- **Bidirectional**: `battle:action`

Event Categories:
- **Connection**: Socket lifecycle events
- **Auth**: Authentication events
- **Room**: Room management (create, join, leave)
- **Matchmaking**: Opponent matching
- **Code**: Code synchronization
- **Timer**: Battle timer sync
- **Typing**: Typing indicators
- **Submission**: Code submissions
- **Battle**: Battle state management
- **System**: System notifications

### Modular Services

#### RoomManager (`server/socket/services/roomManager.js`)
- Creates and manages battle rooms
- Tracks user memberships
- Handles room state updates
- Automatic cleanup of empty rooms
- Player management (add, remove, update)

#### CodeSyncService (`server/socket/services/codeSyncService.js`)
- Real-time code synchronization
- Language change handling
- Cursor position tracking
- Selection change tracking
- Optimized event batching

#### TimerService (`server/socket/services/timerService.js`)
- Centralized timer management
- Tick broadcasting
- Pause/resume functionality
- Time synchronization across clients
- Battle end handling

#### TypingService (`server/socket/services/typingService.js`)
- Typing indicator management
- Debounced typing detection
- Status broadcasting
- Automatic timeout cleanup

#### MatchmakingService (`server/socket/services/matchmakingService.js`)
- Queue management
- ELO-based matching
- Skill range configuration
- Match notification
- Queue cancellation

### Event Handlers

Each handler is registered in `server/socket/server.js`:
- `registerRoomHandlers`: Room creation, joining, leaving
- `registerCodeHandlers`: Code sync, language changes
- `registerTimerHandlers`: Timer control, sync
- `registerTypingHandlers`: Typing indicators
- `registerMatchmakingHandlers`: Queue operations
- `registerSubmissionHandlers`: Test runs, submissions

### Middleware

Located in `server/socket/middleware/`:
- **Authentication**: Token validation
- **Rate Limiting**: Event throttling
- **Validation**: Input sanitization
- **Room Validation**: Room existence checks

## Frontend Structure

### Socket Context (`src/contexts/SocketContext.jsx`)

Provides centralized socket connection management:
- Automatic connection with authentication
- Reconnection handling with exponential backoff
- Connection state tracking
- Event emission helpers
- Room join/leave helpers

**Usage:**
```jsx
import { SocketProvider, useSocket } from './contexts/SocketContext'

function App() {
  return (
    <SocketProvider userId={user.id} token={authToken}>
      <BattleArena />
    </SocketProvider>
  )
}

function BattleArena() {
  const { socket, isConnected, emit } = useSocket()
  // Use socket connection
}
```

### Custom Hooks

#### useSocketConnection (`src/hooks/useSocketConnection.js`)

Lower-level hook for direct socket management:
- Manual connection control
- Event listener registration with cleanup
- Connection health monitoring
- Reconnection attempts tracking

**Usage:**
```jsx
const { socket, isConnected, on, emit, reconnect } = useSocketConnection({
  userId: user.id,
  token: authToken,
  url: 'http://localhost:3001'
})
```

#### useRoomManagement (`src/hooks/useRoomManagement.js`)

Room operations:
- Create room
- Join room
- Leave room
- Get room info
- Real-time player updates

**Usage:**
```jsx
const { 
  currentRoom, 
  players, 
  createRoom, 
  joinRoom, 
  leaveRoom 
} = useRoomManagement()

// Create a room
const room = await createRoom({
  name: 'My Battle',
  maxPlayers: 2,
  timeLimit: 120
})

// Join a room
await joinRoom(roomId, { username: 'Player1' })
```

#### useCodeSync (`src/hooks/useCodeSync.js`)

Code synchronization:
- Real-time code updates
- Language changes
- Cursor position tracking
- Selection tracking

**Usage:**
```jsx
const { 
  opponentCode, 
  opponentCursor, 
  syncCode, 
  updateCursor 
} = useCodeSync(roomId)

// Sync code changes
syncCode(newCode, 'javascript')

// Update cursor position
updateCursor({ line: 10, column: 5 })
```

#### useTypingIndicator (`src/hooks/useTypingIndicator.js`)

Typing indicators:
- Debounced typing detection
- Opponent typing status
- Automatic timeout

**Usage:**
```jsx
const { opponentTyping, handleTyping } = useTypingIndicator(roomId)

// Call on code editor changes
<Editor onChange={handleTyping} />

{opponentTyping && <TypingIndicator />}
```

#### useTimerSync (`src/hooks/useTimerSync.js`)

Timer synchronization:
- Real-time countdown
- Timer control (start, pause, resume)
- Formatted time display
- Progress calculation

**Usage:**
```jsx
const { 
  timeRemaining, 
  formattedTime, 
  startTimer, 
  pauseTimer 
} = useTimerSync(roomId)

// Start battle timer
startTimer(120) // 2 minutes

// Display time
<div>{formattedTime}</div>
```

#### useMatchmaking (`src/hooks/useMatchmaking.js`)

Matchmaking operations:
- Join queue
- Leave queue
- Match notifications
- Queue status

**Usage:**
```jsx
const { 
  isQueued, 
  matchFound, 
  joinQueue, 
  leaveQueue 
} = useMatchmaking()

// Join matchmaking
joinQueue({
  skill: 1500,
  language: 'javascript'
})

// Handle match found
useEffect(() => {
  if (matchFound) {
    navigate(`/battle/${matchFound.roomId}`)
  }
}, [matchFound])
```

## Event Flow Examples

### Room Creation Flow

```
Client                          Server
  │                               │
  ├─ room:create ────────────────>│
  │                               ├─ RoomManager.createRoom()
  │                               ├─ socket.join(roomId)
  │                               ├─ RoomManager.addUserToRoom()
  │                               │
  │<─ room:create:success ────────┤
  │                               │
  │<─ room:update (player_joined) ─┤ (to other players)
```

### Code Synchronization Flow

```
Client                          Server
  │                               │
  ├─ code:sync ─────────────────>│
  │                               ├─ CodeSyncService.syncCode()
  │                               │
  │<─ code:sync:update ───────────┤ (to opponent)
```

### Timer Flow

```
Client                          Server
  │                               │
  ├─ timer:start ────────────────>│
  │                               ├─ TimerService.startTimer()
  │                               │
  │<─ timer:start ────────────────┤ (to all)
  │                               │
  │<─ timer:tick ─────────────────┤ (every second)
  │                               │
  │<─ timer:end ──────────────────┤ (when time expires)
```

## Reconnection Handling

### Backend
- Automatic reconnection with exponential backoff
- Reconnection attempts: 10 max
- Reconnection delay: 1s to 5s
- Graceful degradation on disconnect
- Room state preservation

### Frontend
- Automatic reconnection via Socket.IO client
- Connection state tracking
- Reconnection attempt monitoring
- Manual reconnect capability
- Event listener cleanup on disconnect

### Best Practices
1. Always check `isConnected` before emitting events
2. Handle reconnection by re-joining rooms
3. Sync state after reconnection
4. Show connection status to users
5. Implement offline fallbacks

## Scalability Considerations

### Backend
1. **Horizontal Scaling**: Use Socket.IO Redis adapter for multi-server deployment
2. **Room Sharding**: Distribute rooms across multiple servers
3. **Connection Pooling**: Limit concurrent connections per server
4. **Event Batching**: Batch frequent events (e.g., code changes)
5. **Memory Management**: Clean up inactive rooms and connections

### Frontend
1. **Event Throttling**: Debounce rapid events (typing, cursor)
2. **Selective Subscriptions**: Only subscribe to needed events
3. **Connection Pooling**: Reuse socket connections
4. **State Management**: Use efficient state updates
5. **Error Boundaries**: Handle socket errors gracefully

### Performance Optimization
1. Use WebSocket transport for lower latency
2. Enable binary data for large payloads
3. Implement compression for text data
4. Use efficient data structures (Maps, Sets)
5. Monitor and optimize event handlers

## Environment Variables

### Backend (`.env`)
```env
SOCKET_PORT=3001
CLIENT_URL=http://localhost:5173
REDIS_URL=redis://localhost:6379  # For multi-server scaling
```

### Frontend (`.env`)
```env
VITE_SOCKET_URL=http://localhost:3001
```

## Installation

### Backend Dependencies
```bash
cd server/socket
npm install
```

### Frontend Dependencies
```bash
npm install socket.io-client
```

## Usage Example

### Complete Battle Flow

```jsx
import { SocketProvider } from './contexts/SocketContext'
import { useRoomManagement } from './hooks/useRoomManagement'
import { useCodeSync } from './hooks/useCodeSync'
import { useTimerSync } from './hooks/useTimerSync'

function BattleArena({ roomId }) {
  const { currentRoom, players } = useRoomManagement()
  const { opponentCode, syncCode } = useCodeSync(roomId)
  const { formattedTime, startTimer } = useTimerSync(roomId)

  useEffect(() => {
    startTimer(120)
  }, [])

  const handleCodeChange = (newCode) => {
    syncCode(newCode, 'javascript')
  }

  return (
    <div>
      <div className="timer">{formattedTime}</div>
      <div className="players">
        {players.map(p => <Player key={p.socketId} {...p} />)}
      </div>
      <Editor onChange={handleCodeChange} />
      <OpponentCode code={opponentCode} />
    </div>
  )
}
```

## Troubleshooting

### Connection Issues
1. Check CORS configuration
2. Verify authentication token
3. Ensure WebSocket port is accessible
4. Check firewall settings

### Event Not Received
1. Verify event name matches backend
2. Check room membership
3. Ensure socket is connected
4. Check event listener registration

### Performance Issues
1. Reduce event frequency
2. Implement batching
3. Use efficient data structures
4. Monitor memory usage
5. Consider horizontal scaling

## Future Enhancements

1. **Redis Adapter**: Enable multi-server deployment
2. **Room Persistence**: Save room state to database
3. **Replay System**: Record and replay battles
4. **Spectator Mode**: Allow users to watch battles
5. **Analytics**: Track battle metrics
6. **Load Balancing**: Distribute connections across servers
