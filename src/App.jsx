import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProductCatalogPage from './pages/ProductCatalogPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/products" replace />} />
      <Route path="/products" element={<ProductCatalogPage />} />
      <Route path="/products/new" element={<ProductCatalogPage />} />
      <Route path="*" element={<Navigate to="/products" replace />} />
    </Routes>
  );
}
