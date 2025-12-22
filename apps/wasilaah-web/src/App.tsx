import './App.css'
import { Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider, RequireAuth, useAuth } from './lib/auth'
import { seedIfEmpty } from './lib/seed'
import { AdminDashboard } from './pages/AdminDashboard'
import { CourierDashboard } from './pages/CourierDashboard'
import { DayOrders } from './pages/DayOrders'
import { Login } from './pages/Login'
import { NotFound } from './pages/NotFound'
import { OrderDetails } from './pages/OrderDetails'

function App() {
  seedIfEmpty()

  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <RequireAuth>
              <HomeRedirect />
            </RequireAuth>
          }
        />

        <Route
          path="/admin"
          element={
            <RequireAuth role="admin">
              <AdminDashboard />
            </RequireAuth>
          }
        />

        <Route
          path="/wasilaah"
          element={
            <RequireAuth role="courier">
              <CourierDashboard />
            </RequireAuth>
          }
        />
        <Route
          path="/wasilaah/day/:date"
          element={
            <RequireAuth role="courier">
              <DayOrders />
            </RequireAuth>
          }
        />
        <Route
          path="/wasilaah/order/:orderId"
          element={
            <RequireAuth role="courier">
              <OrderDetails />
            </RequireAuth>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </AuthProvider>
  )
}

function HomeRedirect() {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return <Navigate to={user.role === 'admin' ? '/admin' : '/wasilaah'} replace />
}

export default App
