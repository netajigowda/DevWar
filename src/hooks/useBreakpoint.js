import { MEDIA_QUERIES } from '@/constants'
import { useMediaQuery } from './useMediaQuery'

export function useBreakpoint(breakpoint = 'md') {
  return useMediaQuery(MEDIA_QUERIES[breakpoint] ?? MEDIA_QUERIES.md)
}

export function useIsMobile() {
  return !useMediaQuery(MEDIA_QUERIES.md)
}
