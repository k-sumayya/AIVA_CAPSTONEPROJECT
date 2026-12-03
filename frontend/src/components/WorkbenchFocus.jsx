import React, { useState, useRef } from 'react';
import {
  RefreshCw,
  MoreHorizontal,
  ArrowRight,
  Check,
  Heart,
  ChevronLeft,
  ChevronRight,
  ImagePlus,
} from 'lucide-react';

/**
 * ProductCard Component
 * Renders a single craft with a horizontally scrollable multi-image gallery,
 * left/right navigation arrows, dot indicators, and seller "+ Photo" upload button.
 */
function ProductCard({ t, craft, syncingId, onSync, onToggleStar, onAddPhotos }) {
  const galleryRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Support both craft.images array and single craft.imageUrl fallback
  const images = craft.images && craft.images.length > 0 ? craft.images : [craft.imageUrl];

  const handleScroll = () => {
    const el = galleryRef.current;
    if (!el || el.clientWidth === 0) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    setActiveIndex(idx);
  };

  const scrollToImage = (idx) => {
    const el = galleryRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(idx, images.length - 1));
    el.scrollTo({ left: clamped * el.clientWidth, behavior: 'smooth' });
    setActiveIndex(clamped);
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0 || !onAddPhotos) return;
    const urls = files.map((file) => URL.createObjectURL(file));
    onAddPhotos(craft.id, urls);
    // Scroll to the newly added image
    setTimeout(() => scrollToImage(images.length), 100);
    e.target.value = '';
  };

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-[#EFE9DE] shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-md transition-all duration-200 flex flex-col justify-between">
      {/* Scrollable Multi-Image Container */}
      <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-stone-100">
        <div
          ref={galleryRef}
          onScroll={handleScroll}
          className="flex w-full h-full overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth"
        >
          {images.map((imgUrl, idx) => (
            <img
              key={`${craft.id}-img-${idx}`}
              src={imgUrl}
              alt={`${craft.name} (${idx + 1}/${images.length})`}
              className="w-full h-full object-cover shrink-0 snap-center"
              loading="lazy"
            />
          ))}
        </div>

        {/* Left / Right Scroll Arrows when multiple images exist */}
        {images.length > 1 && activeIndex > 0 && (
          <button
            type="button"
            onClick={() => scrollToImage(activeIndex - 1)}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/45 hover:bg-black/65 text-white flex items-center justify-center backdrop-blur-sm transition-colors"
            title="Previous photo"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        )}

        {images.length > 1 && activeIndex < images.length - 1 && (
          <button
            type="button"
            onClick={() => scrollToImage(activeIndex + 1)}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/45 hover:bg-black/65 text-white flex items-center justify-center backdrop-blur-sm transition-colors"
            title="Scroll right for more photos"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        )}

        {/* Stock Status Badge (Top-Left) */}
        <div className="absolute top-3 left-3">
          {craft.isLowStock ? (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/95 text-[#A8422B] shadow-sm backdrop-blur-sm border border-[#F4DDD2]">
              {t.lowStock || 'Low Stock'} ({craft.stockCount})
            </span>
          ) : (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/95 text-stone-700 shadow-sm backdrop-blur-sm border border-stone-200">
              {t.inStock || 'In Stock'} ({craft.stockCount})
            </span>
          )}
        </div>

        {/* Top-Right Actions: Add Photos + Star Toggle */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          {onAddPhotos && (
            <label
              className="cursor-pointer inline-flex items-center gap-1 px-2.5 h-8 rounded-full bg-white/95 hover:bg-white text-[#1F2429] text-[11px] font-semibold shadow-sm backdrop-blur-sm transition-colors"
              title="Add more product photos"
            >
              <ImagePlus className="w-3.5 h-3.5 text-[#A8422B]" />
              <span>+ Photo</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          )}

          {onToggleStar && (
            <button
              onClick={() => onToggleStar(craft.id)}
              className="w-8 h-8 rounded-full bg-white/95 hover:bg-white shadow-sm backdrop-blur-sm flex items-center justify-center transition-transform active:scale-95"
              title={craft.isStarred ? 'Unstar product' : 'Star product'}
            >
              <Heart
                className={`w-4 h-4 ${
                  craft.isStarred ? 'fill-[#A8422B] text-[#A8422B]' : 'text-stone-600'
                }`}
              />
            </button>
          )}
        </div>

        {/* Dot Indicators (Bottom-Left) when multiple images exist */}
        {images.length > 1 && (
          <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-black/35 backdrop-blur-sm px-2 py-1 rounded-full">
            {images.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => scrollToImage(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  idx === activeIndex ? 'w-4 bg-white' : 'w-1.5 bg-white/55'
                }`}
                aria-label={`View photo ${idx + 1}`}
              />
            ))}
          </div>
        )}

        {/* Price Pill Badge (Bottom-Right) */}
        <div className="absolute bottom-3 right-3">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#142234]/90 text-white shadow-sm backdrop-blur-sm">
            ₹{craft.price.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Content Details Below Image */}
      <div className="p-4 sm:p-5 flex flex-col justify-between flex-1">
        <div>
          {/* Material & Kiln / Craft Identifier */}
          <p className="text-xs text-[#8A857C] font-medium tracking-wide">
            {craft.craftSpecs}
          </p>

          {/* Craft Title */}
          <h4 className="text-base sm:text-lg font-serif font-semibold text-[#1F2429] mt-1 group-hover:text-[#A8422B] transition-colors">
            {craft.name}
          </h4>
        </div>

        {/* Card Footer: Sales Velocity & Action Buttons */}
        <div className="flex items-center justify-between pt-4 mt-3 border-t border-[#FAF5EC] text-xs text-[#7B776F]">
          <span className="font-medium text-[#656158]">
            {craft.soldCount} {t.soldThisWeek || 'sold this week'}
          </span>

          {/* Action Icon: Either sync reload or 3-dots */}
          {craft.hasSync ? (
            <button
              onClick={() => onSync(craft.id)}
              className="p-1.5 rounded-full hover:bg-stone-100 text-[#7B776F] hover:text-[#1F2429] transition-colors"
              title="Sync inventory & sales across channels"
            >
              {syncingId === craft.id ? (
                <Check className="w-4 h-4 text-emerald-600 animate-bounce" />
              ) : (
                <RefreshCw className="w-4 h-4" />
              )}
            </button>
          ) : (
            <button
              className="p-1.5 rounded-full hover:bg-stone-100 text-[#7B776F] hover:text-[#1F2429] transition-colors"
              title="More actions"
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * WorkbenchFocus Component
 * Shows Product Overview items on the artisan's active work table.
 */
export default function WorkbenchFocus({
  t = {},
  items,
  onSyncItem,
  onOpenAllItems,
  onToggleStar,
  onAddPhotos,
}) {
  const [syncingId, setSyncingId] = useState(null);

  const handleSync = (id) => {
    setSyncingId(id);
    if (onSyncItem) onSyncItem(id);
    setTimeout(() => setSyncingId(null), 1200);
  };

  return (
    <div className="space-y-3 sm:space-y-4">
      
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-xl sm:text-2xl font-serif font-semibold text-[#1F2429]">
          {t.productOverview || 'Product Overview'}
        </h3>

        <button
          onClick={onOpenAllItems}
          className="text-xs sm:text-sm font-medium text-[#7B776F] hover:text-[#A8422B] transition-colors flex items-center gap-1"
        >
          <span>{t.allItems || 'All 24 items'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Grid of Product Cards */}
      {items.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 border border-[#EFE9DE] text-center text-sm text-[#7B776F]">
          No matching products found. Try clearing your search.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {items.map((craft) => (
            <ProductCard
              key={craft.id}
              t={t}
              craft={craft}
              syncingId={syncingId}
              onSync={handleSync}
              onToggleStar={onToggleStar}
              onAddPhotos={onAddPhotos}
            />
          ))}
        </div>
      )}

    </div>
  );
}
