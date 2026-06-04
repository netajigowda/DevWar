export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  AUTH_CALLBACK: '/auth/callback',
  DASHBOARD: '/dashboard',
  BATTLE: '/battle/:roomId',
  NOT_FOUND: '*',
    LEADERBOARD: '/leaderboard',
  }

/** Routes that require an authenticated session */
export const PROTECTED_ROUTES = [ROUTES.DASHBOARD, ROUTES.BATTLE, ROUTES.LEADERBOARD]

/** Routes only for guests (redirect if logged in) */
export const GUEST_ROUTES = [ROUTES.LOGIN, ROUTES.SIGNUP]
