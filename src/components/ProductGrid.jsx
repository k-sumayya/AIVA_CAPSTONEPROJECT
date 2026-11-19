import React from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowUpDown, AlertCircle, RefreshCw, PlusCircle, Sparkles } from 'lucide-react';
import ProductCard from './ProductCard';

export default function ProductGrid({
  products,
  loading,
  error,
  sort,
  onSortChange,
  onStockChange,
  onEdit,
  onDelete,
  onOpenVirtualStudio,
  onToggleFavorite,
  onAddProductClick,
  onRetry
}) {
  const { t } = useTranslation();

  // Loading skeleton state
  if (loading) {
    return (
      <div className="w-full">
        {/* Skeleton Toolbar */}
        <div className="flex justify-between items-center mb-6">
          <div className="h-4 w-32 bg-artisan-border/60 rounded animate-pulse" />
          <div className="h-9 w-40 bg-artisan-border/60 rounded-xl animate-pulse" />
        </div>

        {/* Skeleton Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-white rounded-2xl border border-artisan-border p-4 shadow-warm-sm animate-pulse flex flex-col justify-between">
              <div>
                <div className="aspect-[4/3] w-full bg-artisan-surface/80 rounded-xl mb-4" />
                <div className="h-3 w-24 bg-artisan-surface rounded mb-2" />
                <div className="h-5 w-3/4 bg-artisan-surface rounded mb-3" />
                <div className="h-3 w-full bg-artisan-surface rounded mb-1.5" />
                <div className="h-3 w-2/3 bg-artisan-surface rounded mb-4" />
                <div className="h-7 w-1/2 bg-artisan-surface rounded-lg mb-4" />
              </div>
              <div className="h-10 w-full bg-artisan-surface/60 rounded-xl" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="w-full py-16 px-4 flex flex-col items-center justify-center text-center bg-white rounded-2xl border border-artisan-border shadow-warm-sm">
        <div className="w-14 h-14 rounded-full bg-status-outOfStock-bg text-status-outOfStock-text flex items-center justify-center mb-4">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h3 className="font-serif font-bold text-xl text-primary mb-2">
          {t('errorTitle')}
        </h3>
        <p className="text-sm text-neutral-muted max-w-md mb-6">
          {error.message || t('errorDesc')}
        </p>
        <button
          type="button"
          onClick={onRetry}
          className="min-h-touch px-6 py-2.5 rounded-xl bg-secondary hover:bg-secondary-dark text-white font-semibold text-sm shadow-warm flex items-center gap-2 active:scale-95 transition-all"
        >
          <RefreshCw className="w-4 h-4" />
          <span>{t('retry')}</span>
        </button>
      </div>
    );
  }

  // Empty state
  if (!products || products.length === 0) {
    return (
      <div className="w-full py-16 px-4 flex flex-col items-center justify-center text-center bg-white rounded-2xl border border-dashed border-artisan-border shadow-warm-sm">
        <div className="w-16 h-16 rounded-2xl bg-secondary-50 text-secondary flex items-center justify-center mb-4">
          <Sparkles className="w-8 h-8" />
        </div>
        <h3 className="font-serif font-bold text-2xl text-primary mb-2">
          {t('emptyTitle')}
        </h3>
        <p className="text-sm text-neutral-muted max-w-md mb-6 leading-relaxed">
          {t('emptyDesc')}
        </p>
        <button
          type="button"
          onClick={onAddProductClick}
          className="min-h-touch px-6 py-3 rounded-xl bg-secondary hover:bg-secondary-dark text-white font-semibold text-sm shadow-warm flex items-center gap-2 active:scale-95 transition-all"
        >
          <PlusCircle className="w-5 h-5" />
          <span>{t('addProduct')}</span>
        </button>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Grid Toolbar: Item count and Sorting */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">
        <p className="text-xs sm:text-sm font-semibold text-neutral-muted">
          Showing <span className="text-primary font-bold">{products.length}</span> handcrafted treasures
        </p>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <span className="text-xs text-neutral-muted font-medium flex items-center gap-1">
            <ArrowUpDown className="w-3.5 h-3.5 text-secondary" />
            <span className="hidden sm:inline">{t('sort')}:</span>
          </span>
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
            className="min-h-[40px] px-3 py-1.5 rounded-xl bg-white border border-artisan-border text-xs sm:text-sm font-semibold text-neutral shadow-warm-sm hover:border-secondary focus:border-secondary focus:ring-2 focus:ring-secondary/20 cursor-pointer"
            aria-label={t('sort')}
          >
            <option value="newest">{t('sortNewest')}</option>
            <option value="price-asc">{t('sortPriceAsc')}</option>
            <option value="price-desc">{t('sortPriceDesc')}</option>
            <option value="low-stock">{t('sortLowStock')}</option>
          </select>
        </div>
      </div>

      {/* Responsive Products Grid (1 col mobile, 2 col tablet, 3-4 col desktop) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onStockChange={onStockChange}
            onEdit={onEdit}
            onDelete={onDelete}
            onOpenVirtualStudio={onOpenVirtualStudio}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
    </div>
  );
}
