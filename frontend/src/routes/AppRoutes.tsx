import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from '@clerk/react'
import LandingPage from '../pages/LandingPage'
import AuthPage from '../pages/AuthPage'
import ProfilePage from '../pages/ProfilePage'
import DoctorsPage from '../pages/DoctorsPage'
import DoctorDetailPage from '../pages/DoctorDetailPage'
import DoctorChatPage from '../pages/DoctorChatPage'
import ProtectedRoute from './ProtectedRoute'

function AppRoutes() {
  const { isLoaded, isSignedIn } = useAuth()

  if (!isLoaded) {
    return null
  }

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/doctors" element={<DoctorsPage />} />
      <Route path="/doctors/:id" element={<DoctorDetailPage />} />
      <Route
        path="/doctors/:id/chat"
        element={
          <ProtectedRoute>
            <DoctorChatPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/sign-in"
        element={isSignedIn ? <Navigate to="/profile" replace /> : <AuthPage type="sign-in" />}
      />
      <Route
        path="/sign-up"
        element={isSignedIn ? <Navigate to="/profile" replace /> : <AuthPage type="sign-up" />}
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRoutes
