import React from 'react'
import { Navigate } from 'react-router-dom'
import useStore from '../store/useStore'

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { isAuthenticated, user } = useStore()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (adminOnly && user?.role !== 'admin') {
    return <Navigate to="/home" replace />
  }

  return children
}

export default ProtectedRoute
