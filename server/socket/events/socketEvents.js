/**
 * Socket.IO Event Architecture for DevBattle
 * 
 * Naming Convention:
 * - Client → Server: 'client:action'
 * - Server → Client: 'server:action'
 * - Bidirectional: 'battle:action'
 * 
 * Event Categories:
 * - Connection: socket lifecycle events
 * - Room: room management
 * - Matchmaking: opponent matching
 * - Code: code synchronization
 * - Timer: battle timer sync
 * - Typing: typing indicators
 * - Submission: code submissions
 * - System: system notifications
 */

export const SocketEvents = {
  // Connection Events
  CONNECTION: {
    CONNECT: 'connection',
    DISCONNECT: 'disconnect',
    RECONNECT: 'reconnect',
    RECONNECT_ATTEMPT: 'reconnect_attempt',
    ERROR: 'error',
  },

  // Authentication
  AUTH: {
    AUTHENTICATE: 'auth:authenticate',
    AUTH_SUCCESS: 'auth:success',
    AUTH_FAILURE: 'auth:failure',
  },

  // Room Management
  ROOM: {
    CREATE: 'room:create',
    CREATE_SUCCESS: 'room:create:success',
    CREATE_FAILURE: 'room:create:failure',
    JOIN: 'room:join',
    JOIN_SUCCESS: 'room:join:success',
    JOIN_FAILURE: 'room:join:failure',
    LEAVE: 'room:leave',
    LEAVE_SUCCESS: 'room:leave:success',
    INFO: 'room:info',
    UPDATE: 'room:update',
  },

  // Matchmaking
  MATCHMAKING: {
    QUEUE: 'matchmaking:queue',
    QUEUE_SUCCESS: 'matchmaking:queue:success',
    DEQUEUE: 'matchmaking:dequeue',
    MATCH_FOUND: 'matchmaking:found',
    MATCH_CANCELLED: 'matchmaking:cancelled',
    OPPONENT_JOINED: 'matchmaking:opponent_joined',
  },

  // Code Synchronization
  CODE: {
    SYNC: 'code:sync',
    SYNC_UPDATE: 'code:sync:update',
    SYNC_REQUEST: 'code:sync:request',
    LANGUAGE_CHANGE: 'code:language_change',
    CURSOR_MOVE: 'code:cursor_move',
    SELECTION_CHANGE: 'code:selection_change',
  },

  // Timer Synchronization
  TIMER: {
    START: 'timer:start',
    TICK: 'timer:tick',
    PAUSE: 'timer:pause',
    RESUME: 'timer:resume',
    END: 'timer:end',
    SYNC: 'timer:sync',
  },

  // Typing Indicators
  TYPING: {
    START: 'typing:start',
    STOP: 'typing:stop',
    STATUS: 'typing:status',
  },

  // Submission
  SUBMISSION: {
    RUN_TESTS: 'submission:run_tests',
    TEST_RESULT: 'submission:test_result',
    SUBMIT: 'submission:submit',
    SUBMIT_SUCCESS: 'submission:success',
    SUBMIT_FAILURE: 'submission:failure',
    OPPONENT_SUBMITTED: 'submission:opponent_submitted',
  },

  // Battle State
  BATTLE: {
    START: 'battle:start',
    END: 'battle:end',
    STATE_UPDATE: 'battle:state_update',
    OPPONENT_PROGRESS: 'battle:opponent_progress',
  },

  // System Notifications
  SYSTEM: {
    NOTIFICATION: 'system:notification',
    ERROR: 'system:error',
    LOG: 'system:log',
  },
}

export default SocketEvents
