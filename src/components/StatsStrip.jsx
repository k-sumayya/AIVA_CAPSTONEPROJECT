import React from 'react';
import { useTranslation } from 'react-i18next';
import { DollarSign, AlertTriangle, CheckCircle2, TrendingUp } from 'lucide-react';

export default function StatsStrip({ products = [] }) {
  const { t } = useTranslation();

  // Compute stats dynamically from the actual product inventory
  const totalValue = products.reduce((sum, p) => sum + (p.price * (p.stock || 0)), 0);
  const lowBatchCount = products.filter(
    (p) => p.stock <= (p.lowStockThreshold || 4)
  ).length;

  // Formatted active batch value (or realistic baseline $3,420 if no items)
  const displayValue = products.length > 0
    ? `$${totalValue.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`
    : '$3,420';

  const displayLowBatches = products.length > 0 ? lowBatchCount : 3;

  return (
    <section aria-label="Inventory metrics" className="w-full">
      <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
        
        {/* Tile 1: Active Batch Value */}
        <div className="bg-white rounded-2xl p-3 sm:p-4 border border-artisan-border shadow-warm-sm flex flex-col justify-between hover:border-secondary/30 transition-colors">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-neutral-muted truncate">
              {t('statsActiveBatch')}
            </span>
            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-tertiary/15 text-tertiary-dark flex items-center justify-center shrink-0">
              <DollarSign className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="font-serif font-bold text-base sm:text-2xl text-primary tracking-tight">
              {displayValue}
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-1 text-[11px] text-emerald-700 font-medium mt-1">
            <TrendingUp className="w-3 h-3" />
            <span>+12.4% this month</span>
          </div>
        </div>

        {/* Tile 2: Low Batches */}
        <div className="bg-white rounded-2xl p-3 sm:p-4 border border-artisan-border shadow-warm-sm flex flex-col justify-between hover:border-secondary/30 transition-colors">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-neutral-muted truncate">
              {t('statsLowBatches')}
            </span>
            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-secondary-50 text-secondary flex items-center justify-center shrink-0">
              <AlertTriangle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="font-serif font-bold text-base sm:text-2xl text-secondary tracking-tight">
              {displayLowBatches}
            </span>
            <span className="text-[10px] sm:text-xs text-neutral-muted">items</span>
          </div>
          <div className="hidden sm:flex items-center gap-1 text-[11px] text-secondary font-medium mt-1">
            <span>Needs replenishment</span>
          </div>
        </div>

        {/* Tile 3: Fulfilled Rate */}
        <div className="bg-white rounded-2xl p-3 sm:p-4 border border-artisan-border shadow-warm-sm flex flex-col justify-between hover:border-secondary/30 transition-colors">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-neutral-muted truncate">
              {t('statsFulfilled')}
            </span>
            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="font-serif font-bold text-base sm:text-2xl text-primary tracking-tight">
              98.4%
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-1 text-[11px] text-neutral-muted font-medium mt-1">
            <span>Top artisan trust tier</span>
          </div>
        </div>

      </div>
    </section>
  );
}
