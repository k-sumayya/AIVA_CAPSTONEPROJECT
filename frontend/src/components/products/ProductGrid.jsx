import React from 'react';
import { ArrowUpDown, AlertCircle, RefreshCw, PlusCircle, Sparkles } from 'lucide-react';
import ProductCard from './ProductCard';

export default function ProductGrid({
  products,
  loading,
  error,
  batchView = 'ACTIVE',
  sort,
  onSortChange,
  onStockChange,
  onEdit,
  onDelete,
  onToggleFavorite,
  onAddProductClick,
  onRetry
}) {
  const historicalGroups = batchView === 'FINISHED'
    ? Object.values((products || []).reduce((groups, product) => {
        const date = new Date(product.launchedAt || product.createdAt);
        const key = `${date.getFullYear()}-${date.getMonth()}`;
        if (!groups[key]) {
          groups[key] = { year: date.getFullYear(), month: date.getMonth(), products: [] };
        }
        groups[key].products.push(product);
        return groups;
      }, {})).sort((a, b) => b.year - a.year || b.month - a.month)
    : [];

  const renderProductCards = (items) => items.map((product) => (
    <ProductCard
      key={product.id}
      product={product}
      onStockChange={onStockChange}
      onEdit={onEdit}
      onDelete={onDelete}
      onToggleFavorite={onToggleFavorite}
    />
  ));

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
          Unable to load artisan catalog
        </h3>
        <p className="text-sm text-neutral-muted max-w-md mb-6">
          {error.message || 'We could not fetch your inventory. Please check your connection and try again.'}
        </p>
        <button
          type="button"
          onClick={onRetry}
          className="min-h-touch px-6 py-2.5 rounded-xl bg-secondary hover:bg-secondary-dark text-white font-semibold text-sm shadow-warm flex items-center gap-2 active:scale-95 transition-all"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Retry Connection</span>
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
          No crafts found
        </h3>
        <p className="text-sm text-neutral-muted max-w-md mb-6 leading-relaxed">
          No items match your filter criteria. Add your first handcrafted treasure or adjust your search.
        </p>
        <button
          type="button"
          onClick={onAddProductClick}
          className="min-h-touch px-6 py-3 rounded-xl bg-secondary hover:bg-secondary-dark text-white font-semibold text-sm shadow-warm flex items-center gap-2 active:scale-95 transition-all"
        >
          <PlusCircle className="w-5 h-5" />
          <span>Add Product</span>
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
            <span className="hidden sm:inline">Sort by:</span>
          </span>
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
            className="min-h-[40px] px-3 py-1.5 rounded-xl bg-white border border-artisan-border text-xs sm:text-sm font-semibold text-neutral shadow-warm-sm hover:border-secondary focus:border-secondary focus:ring-2 focus:ring-secondary/20 cursor-pointer"
            aria-label="Sort by"
          >
            <option value="newest">Newest First</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="low-stock">Low Stock First</option>
          </select>
        </div>
      </div>

      {batchView === 'FINISHED' ? (
        <div className="space-y-8">
          {historicalGroups.map(({ year, month, products: monthProducts }) => (
            <section key={`${year}-${month}`} aria-label={`${new Date(year, month).toLocaleDateString('en-IN', { month: 'long' })} ${year} batches`}>
              <h2 className="font-serif font-bold text-xl text-primary mb-3">
                {year}
              </h2>
              <h3 className="text-sm font-semibold text-neutral-muted mb-3">
                {new Date(year, month).toLocaleDateString('en-IN', { month: 'long' })}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
                {renderProductCards(monthProducts)}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
          {renderProductCards(products)}
        </div>
      )}
    </div>
  );
}
