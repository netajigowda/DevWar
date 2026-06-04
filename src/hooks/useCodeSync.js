import { useState, useCallback, useEffect } from 'react'
import { useSocket } from '../contexts/SocketContext'
import { SocketEvents } from '../constants/socketEvents'

/**
 * Code Synchronization Hook
 * 
 * Handles real-time code synchronization
 * Provides opponent code updates and cursor positions
 */

export function useCodeSync(roomId) {
  const { on, emit, isConnected } = useSocket()
  const [opponentCode, setOpponentCode] = useState(null)
  const [opponentLanguage, setOpponentLanguage] = useState(null)
  const [opponentCursor, setOpponentCursor] = useState(null)
  const [opponentSelection, setOpponentSelection] = useState(null)
  const [isSyncing, setIsSyncing] = useState(false)

  useEffect(() => {
    if (!isConnected || !roomId) return

    // Listen for code sync updates
    const unsubscribeCodeUpdate = on(SocketEvents.CODE.SYNC_UPDATE, (data) => {
      if (data.socketId !== 'self') {
        setOpponentCode(data.code)
        setOpponentLanguage(data.language)
        setIsSyncing(false)
      }
    })

    // Listen for language changes
    const unsubscribeLanguageChange = on(SocketEvents.CODE.LANGUAGE_CHANGE, (data) => {
      if (data.socketId !== 'self') {
        setOpponentLanguage(data.language)
      }
    })

    // Listen for cursor movements
    const unsubscribeCursorMove = on(SocketEvents.CODE.CURSOR_MOVE, (data) => {
      if (data.socketId !== 'self') {
        setOpponentCursor(data.position)
      }
    })

    // Listen for selection changes
    const unsubscribeSelectionChange = on(SocketEvents.CODE.SELECTION_CHANGE, (data) => {
      if (data.socketId !== 'self') {
        setOpponentSelection(data.selection)
      }
    })

    // Listen for sync requests
    const unsubscribeSyncRequest = on(SocketEvents.CODE.SYNC_REQUEST, (data) => {
      // Send current code to opponent
      // This would be handled by the component
    })

    return () => {
      unsubscribeCodeUpdate()
      unsubscribeLanguageChange()
      unsubscribeCursorMove()
      unsubscribeSelectionChange()
      unsubscribeSyncRequest()
    }
  }, [isConnected, roomId, on])

  /**
   * Sync code to server
   */
  const syncCode = useCallback((code, language) => {
    if (!roomId) return
    setIsSyncing(true)
    emit(SocketEvents.CODE.SYNC, { roomId, code, language }, (response) => {
      setIsSyncing(false)
    })
  }, [emit, roomId])

  /**
   * Request code sync from opponent
   */
  const requestSync = useCallback(() => {
    if (!roomId) return
    emit(SocketEvents.CODE.SYNC_REQUEST, { roomId })
  }, [emit, roomId])

  /**
   * Change language
   */
  const changeLanguage = useCallback((language) => {
    if (!roomId) return
    emit(SocketEvents.CODE.LANGUAGE_CHANGE, { roomId, language })
  }, [emit, roomId])

  /**
   * Update cursor position
   */
  const updateCursor = useCallback((position) => {
    if (!roomId) return
    emit(SocketEvents.CODE.CURSOR_MOVE, { roomId, position })
  }, [emit, roomId])

  /**
   * Update selection
   */
  const updateSelection = useCallback((selection) => {
    if (!roomId) return
    emit(SocketEvents.CODE.SELECTION_CHANGE, { roomId, selection })
  }, [emit, roomId])

  /**
   * Reset code sync state
   */
  const resetCodeSync = useCallback(() => {
    setOpponentCode(null)
    setOpponentLanguage(null)
    setOpponentCursor(null)
    setOpponentSelection(null)
    setIsSyncing(false)
  }, [])

  return {
    opponentCode,
    opponentLanguage,
    opponentCursor,
    opponentSelection,
    isSyncing,
    syncCode,
    requestSync,
    changeLanguage,
    updateCursor,
    updateSelection,
    resetCodeSync,
  }
}

export default useCodeSync
