import React from 'react';
import { Package, Truck, CheckCircle2, Clock, Printer, Star } from 'lucide-react';

/**
 * FulfillmentQueue Component
 * Manages handmade craft shipments, packaging, courier dispatches, and recent verified buyer reviews.
 */
export default function FulfillmentQueue({ t = {}, isLabelPrinted, onPrintLabel, onViewReview }) {
  const handlePrint = (orderId) => {
    if (onPrintLabel) onPrintLabel(orderId);
  };

  return (
    <div className="space-y-3 sm:space-y-4 pb-20 sm:pb-12">
      
      {/* Header with Title, Description, and Pending Count */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
        <div>
          <h3 className="text-xl sm:text-2xl font-serif font-semibold text-[#1F2429]">
            {t.orderStatus || 'Order Status'}
          </h3>
          <p className="text-xs sm:text-sm text-[#7B776F] mt-0.5 font-normal">
            {t.orderStatusSubtitle || 'Track orders being prepared, shipped, and delivered.'}
          </p>
        </div>

        {/* Pending Orders Counter Badge */}
        <span className="self-start sm:self-auto px-2.5 py-1 rounded-full text-xs font-semibold bg-[#FAF2EE] text-[#A8422B] border border-[#F4DDD2]">
          {t.pending || '2 Pending'}
        </span>
      </div>

      {/* List of Orders in Queue */}
      <div className="space-y-3">
        
        {/* ORDER 1: #1084 • Maya Lin (Awaiting Pack) */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#EFE9DE] shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-[#E5DDD0] hover:-translate-y-0.5 hover:shadow-md transition-all duration-200">
          
          <div className="flex items-start gap-3.5">
            {/* Terracotta Package Icon */}
            <div className="w-10 h-10 rounded-full bg-[#FAF0EC] text-[#A8422B] flex items-center justify-center shrink-0 mt-0.5">
              <Package className="w-5 h-5" />
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm sm:text-base text-[#1F2429]">
                  #1084 • Maya Lin
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#635F57]">
                1x Speckled Terracotta Mug (Raw Base)
              </p>

              {/* Order Time and Action */}
              <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
                <span className="inline-flex items-center gap-1 text-[#8A857C]">
                  <Clock className="w-3.5 h-3.5" />
                  {t.orderedAgo || 'Ordered 2h ago'}
                </span>

                {/* Print Shipping Label Pill Button */}
                <button
                  onClick={() => handlePrint('1084')}
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full font-medium text-xs transition-colors ${
                    isLabelPrinted
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-[#A8422B] text-white hover:bg-[#8E341F]'
                  }`}
                >
                  <Printer className="w-3 h-3" />
                  {isLabelPrinted ? (t.shippingLabelPrinted || 'Shipping Label Printed ✓') : (t.printShippingLabel || 'Print Shipping Label')}
                </button>
              </div>
            </div>
          </div>

          {/* Right Status */}
          <div className="flex items-center md:items-end flex-row md:flex-col justify-between border-t md:border-t-0 pt-2 md:pt-0 border-stone-100">
            <span className="text-xs sm:text-sm font-semibold text-[#A8422B]">
              {t.awaitingPack || 'Awaiting Pack'}
            </span>
          </div>

        </div>

        {/* ORDER 2: #1083 • Julian Vance (Courier Dispatched) */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#EFE9DE] shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-[#E5DDD0] hover:-translate-y-0.5 hover:shadow-md transition-all duration-200">
          
          <div className="flex items-start gap-3.5">
            {/* Gray Truck Icon */}
            <div className="w-10 h-10 rounded-full bg-stone-100 text-[#5F5C55] flex items-center justify-center shrink-0 mt-0.5">
              <Truck className="w-5 h-5" />
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm sm:text-base text-[#1F2429]">
                  #1083 • Julian Vance
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#635F57]">
                2x Handwoven Seagrass Storage Baskets
              </p>

              {/* Courier Tracking Info */}
              <div className="pt-1 text-xs text-[#8A857C] font-mono">
                USPS Priority • 9400 1108 9234
              </div>
            </div>
          </div>

          {/* Right Status & Price */}
          <div className="flex items-center md:items-end flex-row md:flex-col justify-between border-t md:border-t-0 pt-2 md:pt-0 border-stone-100">
            <span className="text-xs sm:text-sm font-medium text-[#7B776F]">
              {t.courierDispatched || 'Courier Dispatched'}
            </span>
            <span className="text-sm sm:text-base font-semibold text-[#1F2429] mt-0.5">
              $192.00
            </span>
          </div>

        </div>

        {/* ORDER 3: #1082 • Elena Ward (Delivered & Review) */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#EFE9DE] shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-[#E5DDD0] hover:-translate-y-0.5 hover:shadow-md transition-all duration-200">
          
          <div className="flex items-start gap-3.5">
            {/* Gray Checkmark Icon */}
            <div className="w-10 h-10 rounded-full bg-stone-100 text-stone-600 flex items-center justify-center shrink-0 mt-0.5">
              <CheckCircle2 className="w-5 h-5" />
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm sm:text-base text-[#1F2429]">
                  #1082 • Elena Ward
                </span>
              </div>

              {/* Customer Praise Quote */}
              <p className="text-xs sm:text-sm italic text-[#59554E]">
                &ldquo;The glaze on this piece is breathtaking in person.&rdquo;
              </p>

              {/* 5-Star Rating */}
              <div className="flex items-center gap-0.5 pt-1 text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>
          </div>

          {/* Right Status & View Review Link */}
          <div className="flex items-center md:items-end flex-row md:flex-col justify-between border-t md:border-t-0 pt-2 md:pt-0 border-stone-100">
            <span className="text-xs sm:text-sm font-medium text-[#7B776F]">
              {t.delivered || 'Delivered'}
            </span>
            <button
              onClick={() => onViewReview && onViewReview('1082')}
              className="text-xs text-[#A8422B] hover:underline font-medium mt-0.5"
            >
              {t.viewReview || 'View Review'}
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}

