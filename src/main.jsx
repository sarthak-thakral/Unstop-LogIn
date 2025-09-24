
import React from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Home from './pages/Home.jsx'

const AuthRoute = ({ children }) => {
  const auth = localStorage.getItem('auth') || sessionStorage.getItem('auth')
  if (!auth) return <Navigate to="/auth/login" replace />
  // Optional simple expiry check could live here later
  return children
}

const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/auth/login" replace /> },
  { path: '/auth/login', element: <Login /> },
  { path: '/home', element: <AuthRoute><Home /></AuthRoute> },
  { path: '*', element: <Navigate to="/auth/login" replace /> },
])

createRoot(document.getElementById('root')).render(
  <React.StrictMode><RouterProvider router={router} /></React.StrictMode>
)
