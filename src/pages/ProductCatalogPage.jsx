import React, { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, Sparkles, RefreshCw } from 'lucide-react';

import AppBar from '../components/AppBar';
import SearchBar from '../components/SearchBar';
import CategoryChips from '../components/CategoryChips';
import StatsStrip from '../components/StatsStrip';
import ProductGrid from '../components/ProductGrid';
import StudioNote from '../components/StudioNote';
import BottomNav from '../components/BottomNav';
import AddProductModal from '../components/AddProductModal';
import VirtualStudioModal from '../components/VirtualStudioModal';
import Toast from '../components/Toast';

import {
  getProducts,
  createProduct,
  updateProduct,
  updateProductStock,
  deleteProduct,
  toggleFavorite,
  resetMockData
} from '../services/productApi';

export default function ProductCatalogPage() {
  const { t } = useTranslation();

  // State
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters & Sorting
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  // Modals & Navigation
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [virtualStudioProduct, setVirtualStudioProduct] = useState(null);
  const [activeNavTab, setActiveNavTab] = useState('products');

  // Toast feedback
  const [toast, setToast] = useState({ message: '', type: 'success' });

  // Fetch products from the service layer
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getProducts({
        search: searchQuery,
        category: activeCategory,
        sort: sortBy,
      });
      setProducts(data);
    } catch (err) {
      console.error("Error fetching inventory:", err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [searchQuery, activeCategory, sortBy]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Inline Stock Update with Optimistic UI
  const handleStockChange = async (productId, newStock) => {
    // 1. Optimistic local update
    const previousProducts = [...products];
    const targetProduct = products.find(p => p.id === productId);
    const targetName = targetProduct?.name || 'Product';

    setProducts(prev =>
      prev.map(p => {
        if (p.id === productId) {
          const threshold = p.lowStockThreshold || 4;
          let status = 'IN_STOCK';
          if (newStock <= 0) status = 'OUT_OF_STOCK';
          else if (newStock <= threshold) status = 'LOW_STOCK';
          return { ...p, stock: newStock, status };
        }
        return p;
      })
    );

    setToast({
      message: t('toastStockUpdated', { name: targetName, stock: newStock }),
      type: 'success'
    });

    // 2. Service layer sync
    try {
      await updateProductStock(productId, newStock);
    } catch (err) {
      console.error("Stock update failed, rolling back:", err);
      setProducts(previousProducts);
      setToast({
        message: 'Could not update stock on server. Reverted changes.',
        type: 'error'
      });
    }
  };

  // Toggle favorite
  const handleToggleFavorite = async (productId) => {
    setProducts(prev =>
      prev.map(p => (p.id === productId ? { ...p, favorite: !p.favorite } : p))
    );
    try {
      await toggleFavorite(productId);
    } catch (e) {
      console.error(e);
    }
  };

  // Save (Create or Update) Product
  const handleSaveProduct = async (productData) => {
    try {
      if (editingProduct) {
        const updated = await updateProduct(editingProduct.id, productData);
        setProducts(prev => prev.map(p => (p.id === updated.id ? updated : p)));
        setToast({
          message: `"${updated.name}" updated successfully`,
          type: 'success'
        });
      } else {
        const created = await createProduct(productData);
        setProducts(prev => [created, ...prev]);
        setToast({
          message: t('toastProductAdded', { name: created.name }),
          type: 'success'
        });
      }
      setEditingProduct(null);
    } catch (err) {
      console.error(err);
      setToast({ message: 'Error saving product.', type: 'error' });
    }
  };

  // Delete Product
  const handleDeleteProduct = async (productId) => {
    const confirm = window.confirm("Are you sure you want to remove this craft from your catalog?");
    if (!confirm) return;

    const previousProducts = [...products];
    setProducts(prev => prev.filter(p => p.id !== productId));
    setToast({ message: t('toastProductDeleted'), type: 'success' });

    try {
      await deleteProduct(productId);
    } catch (err) {
      console.error(err);
      setProducts(previousProducts);
      setToast({ message: 'Failed to delete product', type: 'error' });
    }
  };

  // Open Edit Modal
  const handleEditClick = (product) => {
    setEditingProduct(product);
    setIsAddModalOpen(true);
  };

  // Open Add Modal
  const handleAddClick = () => {
    setEditingProduct(null);
    setIsAddModalOpen(true);
  };

  // Notification click simulation
  const handleNotificationClick = () => {
    setToast({
      message: 'New wholesale request from Craft Emporium Berlin for 25 Terracotta Mugs!',
      type: 'success'
    });
  };

  // Reset to initial mock dataset
  const handleResetData = () => {
    resetMockData();
    fetchProducts();
    setToast({ message: 'Catalog restored to 6 default artisan masterpieces.', type: 'success' });
  };

  return (
    <div className="min-h-screen bg-artisan-bg text-neutral flex flex-col font-sans selection:bg-secondary-100 selection:text-secondary-dark pb-24">
      
      {/* 1. Top App Bar */}
      <AppBar onNotificationClick={handleNotificationClick} />

      {/* Main Container: Mobile-first 390px, responsive up to 7xl desktop */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 space-y-6 sm:space-y-8">
        
        {/* 2. Page Header: Title, Subtitle, and Terracotta "+ Add Product" CTA */}
        <section aria-label="Catalog Title and Action" className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-serif font-bold text-2xl sm:text-4xl text-primary tracking-tight">
                {t('products')}
              </h1>
              <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-secondary-50 text-secondary border border-secondary/20">
                Live Inventory
              </span>
            </div>
            <p className="text-xs sm:text-sm text-neutral-muted mt-1 font-medium">
              {t('catalogSubtitle', { count: products.length })}
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Quick reset mock data button for testing & review */}
            <button
              type="button"
              onClick={handleResetData}
              title="Reset mock data to default 6 items"
              className="min-h-touch px-3 py-2 rounded-xl bg-white hover:bg-artisan-surface text-neutral-muted border border-artisan-border text-xs font-medium flex items-center gap-1.5 transition-colors shadow-warm-sm"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Reset Mock</span>
            </button>

            {/* "+ Add Product" CTA with terracotta token, large touch target */}
            <button
              type="button"
              onClick={handleAddClick}
              className="flex-1 sm:flex-none min-h-touch px-5 sm:px-6 py-3 rounded-2xl bg-secondary hover:bg-secondary-dark text-white font-bold text-sm sm:text-base shadow-warm flex items-center justify-center gap-2 active:scale-95 transition-all ring-2 ring-secondary/20 hover:shadow-warm-md"
              aria-label="Add new craft product"
            >
              <Plus className="w-5 h-5 stroke-[2.5]" />
              <span>{t('addProduct')}</span>
            </button>
          </div>
        </section>

        {/* 3. Search Bar with Voice Input */}
        <section aria-label="Search Catalog">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            onVoiceResult={(recognizedText) => {
              setSearchQuery(recognizedText);
            }}
          />
        </section>

        {/* 4. Category Filter Chips (Horizontally Scrollable) */}
        <section aria-label="Categories">
          <CategoryChips
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
          />
        </section>

        {/* 5. Stats Strip (3 tiles) */}
        <section aria-label="Inventory Overview">
          <StatsStrip products={products} />
        </section>

        {/* 6. Product List / Responsive Grid */}
        <section aria-label="Product Grid">
          <ProductGrid
            products={products}
            loading={loading}
            error={error}
            sort={sortBy}
            onSortChange={setSortBy}
            onStockChange={handleStockChange}
            onEdit={handleEditClick}
            onDelete={handleDeleteProduct}
            onOpenVirtualStudio={setVirtualStudioProduct}
            onToggleFavorite={handleToggleFavorite}
            onAddProductClick={handleAddClick}
            onRetry={fetchProducts}
          />
        </section>

        {/* 7. Studio Note Quote Card at Bottom */}
        <section aria-label="Studio Reflection" className="pt-4">
          <StudioNote />
        </section>

      </main>

      {/* 8. Fixed Bottom Navigation Bar */}
      <BottomNav
        activeTab={activeNavTab}
        onTabChange={(tab) => {
          setActiveNavTab(tab);
          if (tab === 'assistant') {
            setToast({
              message: 'AIVA AI Voice Assistant is ready to help record inventory and price suggestions.',
              type: 'success'
            });
          }
        }}
      />

      {/* Modals & Popovers */}
      <AddProductModal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          setEditingProduct(null);
        }}
        onSave={handleSaveProduct}
        editingProduct={editingProduct}
      />

      <VirtualStudioModal
        isOpen={!!virtualStudioProduct}
        onClose={() => setVirtualStudioProduct(null)}
        product={virtualStudioProduct}
      />

      {/* Toast Notification */}
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: 'success' })}
      />

    </div>
  );
}
