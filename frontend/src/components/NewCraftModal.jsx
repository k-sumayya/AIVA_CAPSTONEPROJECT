import React, { useState } from 'react';
import { X, Sparkles, Image as ImageIcon } from 'lucide-react';

/**
 * NewCraftModal Component
 * Allows artisans to register a newly thrown clay piece, woven textile, or craft.
 * Supports auto-suggesting smart prices and instant inventory updates.
 */
export default function NewCraftModal({ isOpen, onClose, onAddCraft }) {
  const [name, setName] = useState('');
  const [craftSpecs, setCraftSpecs] = useState('Oregon Red Clay • Kiln #2');
  const [price, setPrice] = useState('48.00');
  const [stockCount, setStockCount] = useState('5');
  const [imageUrl, setImageUrl] = useState(
    'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=600&q=80'
  );

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    onAddCraft({
      id: Date.now(),
      name,
      craftSpecs,
      price: parseFloat(price) || 45.0,
      stockCount: parseInt(stockCount, 10) || 1,
      isLowStock: parseInt(stockCount, 10) <= 2,
      soldCount: 0,
      imageUrl: imageUrl.trim() || 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=600&q=80',
      hasSync: true,
    });

    // Reset and close
    setName('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-[#FAF7F2] rounded-3xl w-full max-w-lg p-6 sm:p-8 border border-[#EFE9DE] shadow-2xl space-y-5 animate-in fade-in duration-150">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#EFE9DE] pb-4">
          <div>
            <h3 className="text-xl font-serif font-bold text-[#1F2429]">
              Add New Handmade Craft
            </h3>
            <p className="text-xs text-[#7B776F] mt-0.5">
              Sync newly thrown pottery or woven pieces with your studio catalog.
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-stone-200/60 flex items-center justify-center text-[#7B776F] hover:text-[#1F2429] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Craft Name */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#7B776F] mb-1">
              Craft Title
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Glazed Stoneware Pitcher"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#EFE9DE] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#A8422B]/30"
            />
          </div>

          {/* Craft Material & Kiln Specs */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#7B776F] mb-1">
              Material &amp; Studio Origin
            </label>
            <input
              type="text"
              value={craftSpecs}
              onChange={(e) => setCraftSpecs(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#EFE9DE] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#A8422B]/30"
            />
          </div>

          {/* Price & Stock Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#7B776F] mb-1">
                Price (USD)
              </label>
              <input
                type="number"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-[#EFE9DE] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#A8422B]/30"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#7B776F] mb-1">
                Initial Stock
              </label>
              <input
                type="number"
                value={stockCount}
                onChange={(e) => setStockCount(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-[#EFE9DE] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#A8422B]/30"
              />
            </div>
          </div>

          {/* Image URL preview */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#7B776F] mb-1">
              Photo URL
            </label>
            <div className="flex gap-2">
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-[#EFE9DE] bg-white text-xs focus:outline-none focus:ring-2 focus:ring-[#A8422B]/30 text-stone-700 font-mono"
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#EFE9DE]">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full text-xs font-semibold text-[#7B776F] hover:bg-stone-200/50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full text-xs font-semibold bg-[#A8422B] hover:bg-[#8E341F] text-white shadow-sm transition-colors"
            >
              Save &amp; Publish Craft
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}

