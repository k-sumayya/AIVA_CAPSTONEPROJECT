import React from 'react';
import { X, Heart } from 'lucide-react';

/**
 * StarredProductsModal Component
 * Displays the seller's starred / favorite craft products in a clean modal.
 */
export default function StarredProductsModal({ isOpen, onClose, starredItems, onToggleStar }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-[#FAF7F2] rounded-3xl w-full max-w-lg p-6 sm:p-7 border border-[#EFE9DE] shadow-2xl space-y-5 max-h-[85vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#EFE9DE] pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[#FAF0EC] text-[#A8422B] flex items-center justify-center">
              <Heart className="w-4 h-4 fill-[#A8422B]" />
            </div>
            <div>
              <h3 className="text-xl font-serif font-bold text-[#1F2429]">
                Starred Products
              </h3>
              <p className="text-xs text-[#7B776F]">
                {starredItems.length} {starredItems.length === 1 ? 'craft' : 'crafts'} saved for quick access
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-stone-200/60 flex items-center justify-center text-[#7B776F] hover:text-[#1F2429]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* List of Starred Products */}
        <div className="overflow-y-auto space-y-3 flex-1 pr-1">
          {starredItems.length === 0 ? (
            <div className="text-center py-10 space-y-2">
              <Heart className="w-8 h-8 text-[#C4BCB0] mx-auto" />
              <p className="text-sm font-medium text-[#1F2429]">No starred products yet</p>
              <p className="text-xs text-[#7B776F]">
                Tap the heart icon on any product card to star it here.
              </p>
            </div>
          ) : (
            starredItems.map((craft) => (
              <div
                key={craft.id}
                className="bg-white rounded-2xl p-3.5 border border-[#EFE9DE] flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={craft.imageUrl}
                    alt={craft.name}
                    className="w-14 h-14 rounded-xl object-cover shrink-0 bg-stone-100"
                  />
                  <div className="min-w-0">
                    <h4 className="font-serif font-semibold text-sm text-[#1F2429] truncate">
                      {craft.name}
                    </h4>
                    <p className="text-[11px] text-[#7B776F] truncate">{craft.craftSpecs}</p>
                    <div className="flex items-center gap-2 mt-1 text-xs">
                      <span className="font-semibold text-[#142234]">
                        ${craft.price.toFixed(2)}
                      </span>
                      <span className="text-[#7B776F]">•</span>
                      <span className={craft.isLowStock ? 'text-[#A8422B] font-medium' : 'text-[#7B776F]'}>
                        {craft.stockCount} in stock
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onToggleStar(craft.id)}
                  className="p-2 rounded-full hover:bg-[#FAF0EC] text-[#A8422B] transition-colors shrink-0"
                  title="Remove from starred"
                >
                  <Heart className="w-4 h-4 fill-[#A8422B]" />
                </button>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

