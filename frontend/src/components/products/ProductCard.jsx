import React, { useState, useRef, useEffect } from 'react';
import { formatInr } from '../../utils/currency';
import { 
  Heart, 
  Edit3, 
  MoreVertical, 
  Trash2, 
  Plus, 
  Minus, 
  Tag,
  Package,
  ExternalLink
} from 'lucide-react';

export default function ProductCard({ 
  product, 
  onStockChange, 
  onEdit, 
  onDelete, 
  onToggleFavorite 
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUpdatingStock, setIsUpdatingStock] = useState(false);
  const menuRef = useRef(null);

  // Close dropdown menu when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Stock status badge configuration
  const getStockBadge = () => {
    const stock = product.stock || 0;
    const threshold = product.lowStockThreshold || 4;

    if (stock <= 0) {
      return {
        label: 'Out of stock',
        classes: 'bg-status-outOfStock-bg text-status-outOfStock-text border-status-outOfStock-border',
      };
    }
    if (stock <= threshold) {
      return {
        label: `Only ${stock} left`,
        classes: 'bg-status-lowStock-bg text-status-lowStock-text border-status-lowStock-border font-medium',
      };
    }
    return {
      label: `${stock} in stock`,
      classes: 'bg-status-inStock-bg text-status-inStock-text border-status-inStock-border',
    };
  };

  const badge = getStockBadge();
  const originalPrice = product.originalPrice && product.originalPrice > product.price
    ? product.originalPrice
    : product.price / 0.8;

  // Optimistic stock update helper
  const handleStockStep = async (delta) => {
    const newStock = Math.max(0, (product.stock || 0) + delta);
    if (newStock === product.stock) return;
    setIsUpdatingStock(true);
    try {
      await onStockChange(product.id, newStock);
    } finally {
      setIsUpdatingStock(false);
    }
  };

  return (
    <article 
      className="group bg-white rounded-2xl overflow-hidden border border-artisan-border shadow-warm hover:shadow-warm-md hover:border-secondary/40 transition-all duration-200 flex flex-col justify-between"
      aria-labelledby={`product-title-${product.id}`}
    >
      <div>
        {/* Product Image (4:3 aspect ratio) with Overlays */}
        <div className="relative aspect-[4/3] w-full bg-artisan-surface overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.name}
            loading="lazy"
            onError={(e) => {
              // Fallback to local artisan craft image if URL fails
              e.currentTarget.onerror = null;
              e.currentTarget.src = '/images/terracotta-mug.jpg';
            }}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />

          {/* Top Left: Stock Status Badge */}
          <div className="absolute top-3 left-3 z-10">
            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold tracking-wide border shadow-sm backdrop-blur-sm ${badge.classes}`}>
              {badge.label}
            </span>
          </div>

          {/* Top Right: Favorite/Bookmark Icon */}
          <div className="absolute top-3 right-3 z-10">
            <button
              type="button"
              onClick={() => onToggleFavorite(product.id)}
              className={`min-h-[38px] min-w-[38px] rounded-full flex items-center justify-center backdrop-blur-md shadow-sm transition-transform active:scale-90 ${
                product.favorite 
                  ? 'bg-white text-secondary' 
                  : 'bg-black/30 hover:bg-black/50 text-white'
              }`}
              aria-label={product.favorite ? "Remove from favorites" : "Save craft to favorites"}
            >
              <Heart className={`w-4 h-4 ${product.favorite ? 'fill-secondary' : ''}`} />
            </button>
          </div>

          {/* Subtle Bottom Image Gradient */}
          <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
        </div>

        {/* Card Content Area */}
        <div className="p-4 sm:p-5">
          
          {/* Category & Tag in Small Caps */}
          <div className="text-[11px] uppercase tracking-wider font-bold text-secondary mb-1.5">
            <span className="truncate">
              {product.category} • HAND-CRAFTED
            </span>
          </div>
          {product.batchStatus === 'FINISHED' && (
            <p className="text-[11px] text-neutral-muted mb-1.5">
              {product.batchName} · Finished
              {product.archivedAt && ` · Archived ${new Date(product.archivedAt).toLocaleDateString('en-IN')}`}
            </p>
          )}

          {/* Title (Serif) & Retail Price */}
          <div className="flex items-start justify-between gap-3 mb-2">
            <h3 
              id={`product-title-${product.id}`}
              className="font-serif font-bold text-lg sm:text-xl text-primary leading-snug line-clamp-2"
            >
              {product.name}
            </h3>
            <div className="text-right shrink-0">
              <span className="block font-serif font-bold text-lg sm:text-xl text-primary">
                {formatInr(product.price)}
              </span>
              {product.price < originalPrice && (
                <span className="block text-xs text-neutral-muted line-through">
                  {formatInr(originalPrice)}
                </span>
              )}
            </div>
          </div>

          {/* 2-line Description */}
          <p className="text-xs sm:text-sm text-neutral-muted line-clamp-2 mb-3 leading-relaxed">
            {product.description}
          </p>

          {/* Metadata Pill */}
          {product.craftMeta && (
            <div className="mb-4">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-artisan-bg border border-artisan-border text-[11px] font-medium text-neutral-muted max-w-full">
                <Tag className="w-3 h-3 text-secondary shrink-0" />
                <span className="truncate">{product.craftMeta}</span>
              </div>
            </div>
          )}

          {product.batchStatus === 'FINISHED' ? (
            <div className="bg-artisan-surface/50 border border-artisan-border rounded-xl px-3 py-3 grid grid-cols-2 gap-3 mb-4">
              <div>
                <p className="text-[11px] font-medium text-neutral-muted">Stock sold in batch</p>
                <p className="text-sm font-bold text-primary">{product.batchUnitsSold ?? 0} units</p>
              </div>
              <div>
                <p className="text-[11px] font-medium text-neutral-muted">Stock left at end</p>
                <p className="text-sm font-bold text-primary">{product.batchStockLeft ?? product.stock ?? 0} units</p>
              </div>
            </div>
          ) : (
            /* Inline Stock Stepper for low-digital-literacy artisans */
            <div className="bg-artisan-surface/50 border border-artisan-border rounded-xl px-3 py-2 flex items-center justify-between mb-4">
              <div className="flex items-center gap-1.5">
                <Package className="w-3.5 h-3.5 text-neutral-muted" />
                <span className="text-xs font-semibold text-neutral">
                  Quick Stock:
                </span>
                <span className="text-xs font-bold text-primary ml-0.5">
                  {product.stock} units
                </span>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => handleStockStep(-1)}
                  disabled={product.stock <= 0 || isUpdatingStock}
                  className="w-8 h-8 rounded-lg bg-white border border-artisan-border hover:border-secondary text-neutral hover:text-secondary disabled:opacity-40 disabled:hover:border-artisan-border flex items-center justify-center active:scale-95 transition-all shadow-sm"
                  aria-label="Decrease stock"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                
                <span className="w-7 text-center font-bold text-xs text-primary">
                  {product.stock}
                </span>

                <button
                  type="button"
                  onClick={() => handleStockStep(1)}
                  disabled={isUpdatingStock}
                  className="w-8 h-8 rounded-lg bg-white border border-artisan-border hover:border-secondary text-neutral hover:text-secondary flex items-center justify-center active:scale-95 transition-all shadow-sm"
                  aria-label="Increase stock"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Action Row at Bottom of Card */}
      <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-0">
        <div className="flex items-center justify-end gap-2 pt-3 border-t border-artisan-border/70">
          <div className="flex items-center gap-1.5">
            {/* Edit Button */}
            <button
              type="button"
              onClick={() => onEdit(product)}
              className="min-h-touch px-3 py-1.5 rounded-xl bg-white hover:bg-artisan-surface text-neutral border border-artisan-border hover:border-secondary/50 flex items-center gap-1.5 text-xs font-semibold transition-all active:scale-95 shadow-warm-sm"
              aria-label={`Edit ${product.name}`}
            >
              <Edit3 className="w-3.5 h-3.5 text-neutral-muted" />
              <span>Edit</span>
            </button>

            {/* More Options Menu (⋯) */}
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="min-h-touch min-w-touch p-2 rounded-xl bg-white hover:bg-artisan-surface text-neutral-muted hover:text-neutral border border-artisan-border flex items-center justify-center transition-colors shadow-warm-sm"
                aria-expanded={isMenuOpen}
                aria-label="More options"
              >
                <MoreVertical className="w-4 h-4" />
              </button>

              {isMenuOpen && (
                <div className="absolute right-0 bottom-full mb-2 w-44 rounded-xl bg-white text-neutral shadow-warm-lg border border-artisan-border py-1.5 z-30 animate-fadeIn">
                  <button
                    type="button"
                    onClick={() => {
                      setIsMenuOpen(false);
                      onEdit(product);
                    }}
                    className="w-full min-h-[40px] px-3.5 py-2 text-left text-xs font-medium hover:bg-artisan-bg flex items-center gap-2 text-neutral"
                  >
                    <Package className="w-3.5 h-3.5 text-neutral-muted" />
                    <span>Update Stock</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsMenuOpen(false);
                      onEdit(product);
                    }}
                    className="w-full min-h-[40px] px-3.5 py-2 text-left text-xs font-medium hover:bg-artisan-bg flex items-center gap-2 text-neutral"
                  >
                    <Tag className="w-3.5 h-3.5 text-neutral-muted" />
                    <span>Update Price</span>
                  </button>

                  <div className="my-1 border-t border-artisan-border/70" />

                  <button
                    type="button"
                    onClick={() => {
                      setIsMenuOpen(false);
                      onDelete(product.id);
                    }}
                    className="w-full min-h-[40px] px-3.5 py-2 text-left text-xs font-medium hover:bg-status-outOfStock-bg text-status-outOfStock-text flex items-center gap-2"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-status-outOfStock-text" />
                    <span>Delete</span>
                  </button>
                </div>
              )}
            </div>

          </div>

        </div>
      </div>
    </article>
  );
}
