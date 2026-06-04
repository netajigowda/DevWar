import { createBrowserRouter } from 'react-router-dom'
import { ROUTES } from '@/constants'
import { AppLayout, DashboardLayout } from '@/layouts'
import { HomePage, DashboardPage, NotFoundPage, BattlePage } from '@/pages'
import {
  LoginPage,
  SignupPage,
  AuthCallbackPage,
  ProtectedRoute,
  GuestRoute,
} from '@/features/auth'
import { LeaderboardPage } from '@/features/rankings'

export const router = createBrowserRouter([
  {
    path: ROUTES.AUTH_CALLBACK,
    element: <AuthCallbackPage />,
  },
  {
    path: ROUTES.LOGIN,
    element: (
      <GuestRoute>
        <LoginPage />
      </GuestRoute>
    ),
  },
  {
    path: ROUTES.SIGNUP,
    element: (
      <GuestRoute>
        <SignupPage />
      </GuestRoute>
    ),
  },
  {
    path: ROUTES.DASHBOARD,
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
    ],
  },
  {
    path: ROUTES.BATTLE,
    element: (
      <ProtectedRoute>
        <BattlePage />
      </ProtectedRoute>
    ),
  },
    {
      path: ROUTES.LEADERBOARD,
      element: (
        <ProtectedRoute>
          <LeaderboardPage />
        </ProtectedRoute>
      ),
    },
  {
    path: ROUTES.HOME,
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
    ],
  },
  {
    path: '*',
    element: <AppLayout />,
    children: [
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
])
