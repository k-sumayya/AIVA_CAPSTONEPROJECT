import React from 'react';
import { X, AlertTriangle } from 'lucide-react';

/**
 * LowStockModal Component
 * Shows a scrollable list of all products running low in stock (scales cleanly for 20+ items).
 */
export default function LowStockModal({ isOpen, onClose, lowStockItems }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-[#FAF7F2] rounded-3xl w-full max-w-lg p-6 sm:p-7 border border-[#EFE9DE] shadow-2xl space-y-5 max-h-[85vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#EFE9DE] pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[#FAF0EC] text-[#A8422B] flex items-center justify-center">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
            </div>
            <div>
              <h3 className="text-xl font-serif font-bold text-[#1F2429]">
                Low Stock Alert
              </h3>
              <p className="text-xs text-[#7B776F]">
                {lowStockItems.length} {lowStockItems.length === 1 ? 'item' : 'items'} low in stock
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

        {/* Scrollable List of Low Stock Products */}
        <div className="overflow-y-auto space-y-2.5 flex-1 pr-1">
          {lowStockItems.length === 0 ? (
            <p className="text-sm text-[#7B776F] text-center py-8">
              All products are well stocked!
            </p>
          ) : (
            lowStockItems.map((craft) => (
              <div
                key={craft.id}
                className="bg-white rounded-2xl p-3.5 border border-[#EFE9DE] flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={craft.imageUrl}
                    alt={craft.name}
                    className="w-12 h-12 rounded-xl object-cover shrink-0 bg-stone-100"
                  />
                  <div className="min-w-0">
                    <h4 className="font-serif font-semibold text-sm text-[#1F2429] truncate">
                      {craft.name}
                    </h4>
                    <p className="text-[11px] text-[#7B776F] truncate">
                      {craft.craftSpecs}
                    </p>
                  </div>
                </div>

                <span className="shrink-0 bg-[#F5ECE5] text-[#8C341F] border border-[#ECD8CD] text-xs font-semibold px-3 py-1 rounded-full">
                  {craft.stockCount} left
                </span>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

