import { useSyncExternalStore } from 'react'

function subscribe(query, onChange) {
  const media = window.matchMedia(query)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

function getSnapshot(query) {
  return window.matchMedia(query).matches
}

/**
 * Subscribe to a CSS media query.
 * @param {string} query
 * @param {boolean} [defaultValue=false]
 */
export function useMediaQuery(query, defaultValue = false) {
  return useSyncExternalStore(
    (onChange) => subscribe(query, onChange),
    () => getSnapshot(query),
    () => defaultValue,
  )
}
