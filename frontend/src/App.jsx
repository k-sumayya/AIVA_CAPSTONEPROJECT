import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import SignIn from './pages/auth/SignIn';
import SignUp from './pages/auth/SignUp';
import DashboardPage from './pages/DashboardPage';
import ProductCatalogPage from './pages/products/ProductCatalogPage';
import ProtectedRoute from './components/ProtectedRoute';

/**
 * Main Application Router (App.jsx)
 * Connects Sign In / Sign Up, Protected Seller Dashboard, and Products Catalog.
 */
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/sign-in" replace />} />
      <Route path="/sign-in" element={<SignIn />} />
      <Route path="/sign-up" element={<SignUp />} />

      {/* Protected Seller Routes (require valid JWT cookie) */}
      <Route
        path="/seller/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/products"
        element={
          <ProtectedRoute>
            <ProductCatalogPage />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/sign-in" replace />} />
    </Routes>
  );
}
