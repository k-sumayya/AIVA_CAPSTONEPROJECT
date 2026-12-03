import React, { useState } from 'react';
import { TrendingUp, Archive, AlertTriangle } from 'lucide-react';
import LowStockModal from './LowStockModal';

/**
 * MetricsSection Component
 * Displays the high-level studio telemetry:
 * 1. This Week's Activity (revenue, order count, growth pill)
 * 2. Catalog status (total live crafts, additions this month)
 * 3. Low Stock Alert (scales cleanly for 1 or 20+ low-stock products)
 */
export default function MetricsSection({ t = {}, crafts = [] }) {
  const [isLowStockOpen, setIsLowStockOpen] = useState(false);

  // Filter products that are low in stock (2 or fewer left)
  const lowStockItems = crafts.filter((c) => c.isLowStock || c.stockCount <= 2);
  const visibleLowStock = lowStockItems.slice(0, 2);
  const remainingCount = lowStockItems.length - visibleLowStock.length;
  return (
    <div className="space-y-3 sm:space-y-4">
      
      {/* 1. THIS WEEK'S ACTIVITY CARD */}
      <div className="bg-white rounded-2xl p-5 border border-[#EFE9DE] shadow-[0_2px_8px_rgba(0,0,0,0.02)] transition-shadow hover:shadow-md">
        
        {/* Card Header: Label & Growth Trend Pill */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-semibold tracking-wider text-[#7B776F] uppercase">
            {t.weeklyActivity || "This Week's Activity"}
          </span>

          <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-[#FBEFEA] text-[#A8422B] border border-[#F4DDD2]">
            <TrendingUp className="w-3 h-3 text-[#A8422B]" />
            <span>{t.vsLastWeek || '+14% vs last wk'}</span>
          </div>
        </div>

        {/* Amount */}
        <div className="flex items-end justify-between pt-1">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-serif font-bold text-[#1F2429]">
                ₹1,480
              </span>
              <span className="text-xs sm:text-sm text-[#7B776F] font-medium">
                {t.handmadeOrders || '(18 handmade orders)'}
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* 2. CATALOG & KILN ALERT GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        
        {/* Catalog Card */}
        <div className="bg-white rounded-2xl p-5 border border-[#EFE9DE] shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col justify-between hover:border-[#E5DDD0] transition-colors">
          <div>
            <div className="flex items-center justify-between text-[#7B776F] mb-3">
              <span className="text-[11px] font-semibold tracking-wider uppercase">
                {t.catalog || 'Catalog'}
              </span>
              <Archive className="w-4 h-4 text-[#8A857C]" />
            </div>

            <div className="text-3xl font-serif font-bold text-[#1F2429]">
              24
            </div>
            <p className="text-xs text-[#7B776F] font-medium mt-1">
              {t.activeCraftsLive || 'Active crafts live'}
            </p>
          </div>

          <div className="mt-4 pt-2 border-t border-[#FAF5EC] flex items-center gap-1.5 text-xs text-[#5D5952]">
            <span className="text-xs text-[#A8422B]">⊝</span>
            <span>{t.thisMonth || '+3 this month'}</span>
          </div>
        </div>

        {/* Low Stock Alert Card */}
        <div className="bg-[#FCF8F5] rounded-2xl p-5 border border-[#F4E9E2] shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col justify-between hover:border-[#EBD6CA] transition-colors">
          <div>
            <div className="flex items-center justify-between text-[#B85834] mb-3">
              <span className="text-[11px] font-semibold tracking-wider uppercase">
                {t.lowStockAlert || 'Low Stock Alert'}
              </span>
              <AlertTriangle className="w-4 h-4 text-amber-600" />
            </div>

            <div className="text-3xl font-serif font-bold text-[#8C341F]">
              {lowStockItems.length}
            </div>
            <p className="text-xs text-[#7B776F] font-medium mt-1">
              {lowStockItems.length} {lowStockItems.length === 1 ? (t.itemLowInStock || 'item low in stock') : (t.itemsLowInStock || 'items low in stock')}
            </p>
          </div>

          <div className="mt-4 pt-2 border-t border-[#F7EBE4] flex flex-wrap items-center gap-1.5">
            {visibleLowStock.length === 0 ? (
              <span className="text-[11px] text-[#7B776F]">{t.allStocked || 'All items well stocked'}</span>
            ) : (
              visibleLowStock.map((item) => (
                <span
                  key={item.id}
                  className="inline-block bg-[#F5ECE5] text-[#8C341F] border border-[#ECD8CD] text-[11px] font-medium px-2.5 py-1 rounded-full"
                >
                  {item.name}: {item.stockCount} {t.left || 'left'}
                </span>
              ))
            )}

            {remainingCount > 0 && (
              <button
                onClick={() => setIsLowStockOpen(true)}
                className="inline-block bg-[#A8422B] hover:bg-[#8E341F] text-white text-[11px] font-semibold px-2.5 py-1 rounded-full transition-colors"
              >
                +{remainingCount} {t.more || 'more'}
              </button>
            )}

            {lowStockItems.length > 0 && remainingCount <= 0 && (
              <button
                onClick={() => setIsLowStockOpen(true)}
                className="ml-auto text-[11px] font-semibold text-[#A8422B] hover:underline"
              >
                {t.viewAll || 'View all'}
              </button>
            )}
          </div>
        </div>

      </div>

      {/* Scrollable Modal for viewing all low-stock products */}
      <LowStockModal
        isOpen={isLowStockOpen}
        onClose={() => setIsLowStockOpen(false)}
        lowStockItems={lowStockItems}
      />

    </div>
  );
}

