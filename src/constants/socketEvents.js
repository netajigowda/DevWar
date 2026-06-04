/**
 * Socket.IO Event Constants for DevBattle Frontend
 * 
 * Matches the backend event architecture for type-safe socket communication
 * Naming Convention:
 * - Client → Server: 'client:action'
 * - Server → Client: 'server:action'
 * - Bidirectional: 'battle:action'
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
    QUEUE_SUCCESS: 'matchmaking:queue_success',
    QUEUE_STATS: 'matchmaking:queue_stats',
    DEQUEUE: 'matchmaking:dequeue',
    MATCH_FOUND: 'matchmaking:found',
    MATCH_CANCELLED: 'matchmaking:cancelled',
    OPPONENT_JOINED: 'matchmaking:opponent_joined',
    GET_STATS: 'matchmaking:get_stats',
    GET_ONLINE_COUNT: 'matchmaking:get_online_count',
    GET_QUEUE_INFO: 'matchmaking:get_queue_info',
    CANCEL: 'matchmaking:cancel',
    ACK: 'matchmaking:ack',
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
  
    // Leaderboard & Rankings
    LEADERBOARD: {
      GET_GLOBAL: 'leaderboard:get_global',
      GET_TIER: 'leaderboard:get_tier',
      GET_TOP_PLAYERS: 'leaderboard:get_top_players',
      GET_PLAYER_RANK: 'leaderboard:get_player_rank',
      GET_STATS: 'leaderboard:get_stats',
      GET_NEAR_RANK: 'leaderboard:get_near_rank',
      GET_TIER_DISTRIBUTION: 'leaderboard:get_tier_distribution',
      GET_FILTERED: 'leaderboard:get_filtered',
      SUBSCRIBE_UPDATES: 'leaderboard:subscribe_updates',
      UNSUBSCRIBE_UPDATES: 'leaderboard:unsubscribe_updates',
    },
}

export default SocketEvents
