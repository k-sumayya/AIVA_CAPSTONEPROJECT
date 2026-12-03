import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CATEGORIES } from '../data/mockProducts';

export default function CategoryChips({ activeCategory, onSelectCategory }) {
  const scrollContainerRef = useRef(null);

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const offset = direction === 'left' ? -200 : 200;
      scrollContainerRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative w-full flex items-center group">
      
      {/* Desktop Left Scroll Button */}
      <button
        type="button"
        onClick={() => scroll('left')}
        className="hidden md:flex items-center justify-center absolute -left-3 z-10 w-8 h-8 rounded-full bg-white shadow-warm border border-artisan-border text-neutral hover:text-secondary opacity-0 group-hover:opacity-100 transition-opacity focus:opacity-100"
        aria-label="Scroll categories left"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      {/* Horizontal Scrollable Chips Container */}
      <div
        ref={scrollContainerRef}
        className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 px-1 scroll-smooth w-full"
        role="tablist"
        aria-label="Filter products by craft category"
      >
        {CATEGORIES.map((cat) => {
          const isActive = (activeCategory || 'all').toLowerCase() === cat.id.toLowerCase();
          return (
            <button
              key={cat.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectCategory(cat.id)}
              className={`min-h-touch px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap transition-all flex items-center justify-center shrink-0 ${
                isActive
                  ? 'bg-secondary text-white shadow-warm border border-secondary-dark ring-2 ring-secondary/20'
                  : 'bg-white text-neutral-muted hover:text-neutral hover:bg-artisan-surface/70 border border-artisan-border shadow-warm-sm'
              }`}
            >
              {{
                all: 'All Crafts',
                Ceramics: 'Ceramics',
                'Woven Goods': 'Woven Goods',
                'Block Print': 'Block Print',
                Textiles: 'Textiles',
                Woodcraft: 'Woodcraft',
                Metalwork: 'Metalwork',
              }[cat.id]}
            </button>
          );
        })}
      </div>

      {/* Desktop Right Scroll Button */}
      <button
        type="button"
        onClick={() => scroll('right')}
        className="hidden md:flex items-center justify-center absolute -right-3 z-10 w-8 h-8 rounded-full bg-white shadow-warm border border-artisan-border text-neutral hover:text-secondary opacity-0 group-hover:opacity-100 transition-opacity focus:opacity-100"
        aria-label="Scroll categories right"
      >
        <ChevronRight className="w-4 h-4" />
      </button>

    </div>
  );
}
