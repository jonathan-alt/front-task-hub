import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { OrganizationProvider } from './contexts/OrganizationContext'
import Login from './pages/Login'
import Register from './pages/Register'
import Tasks from './pages/Tasks'

function ProtectedRoute({ children }) {
  const { authenticated } = useAuth()
  return authenticated ? children : <Navigate to="/login" />
}

function PublicRoute({ children }) {
  const { authenticated } = useAuth()
  return authenticated ? <Navigate to="/" /> : children
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <OrganizationProvider>
          <Routes>
            <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
            <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
            <Route path="/" element={
              <ProtectedRoute>
                <Tasks />
              </ProtectedRoute>
            } />
          </Routes>
        </OrganizationProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
