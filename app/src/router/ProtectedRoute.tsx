import { Navigate, Outlet } from 'react-router'
import { useAuthState } from '@hooks'

export const ProtectedRoute = () => {
  const { isAuthenticated } = useAuthState()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}
