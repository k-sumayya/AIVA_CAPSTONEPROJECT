import React from 'react';

/**
 * SiteFooter Component
 * Dark navy (#142234) 4-column AIVA Seller Studio footer inspired by Seller Central.
 * Includes interactive links to Virtual Studio, Verification, Tech Support, and Customer Inbox.
 */
export default function SiteFooter({
  t = {},
  onOpenVirtualStudio,
  onOpenVerification,
  onOpenTechSupport,
  onOpenInbox,
  onOpenSettings,
  onOpenProducts,
}) {
  return (
    <footer className="w-full bg-[#142234] text-white mt-12 pt-10 pb-24 md:pb-10 px-4 sm:px-6 lg:px-8 border-t border-white/10">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Top subtle divider */}
        <div className="border-t border-white/15 pt-8 grid grid-cols-2 sm:grid-cols-4 gap-8 text-xs sm:text-sm">
          
          {/* Column 1: Sell with AIVA */}
          <div className="space-y-3">
            <h4 className="font-semibold text-white tracking-wide">
              {t.sellWithAiva || 'Sell with AIVA'}
            </h4>
            <ul className="space-y-2 text-stone-300 text-xs">
              <li>
                <button
                  type="button"
                  onClick={onOpenProducts}
                  className="hover:text-white hover:underline transition-colors text-left"
                >
                  {t.productCatalog || 'Product Catalog'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenVerification}
                  className="hover:text-white hover:underline transition-colors text-left"
                >
                  {t.newArtisanOnboarding || 'New Artisan Onboarding'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenSettings}
                  className="hover:text-white hover:underline transition-colors text-left"
                >
                  {t.multilingualStorefront || 'Multilingual Storefront'}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Artisan Programs */}
          <div className="space-y-3">
            <h4 className="font-semibold text-white tracking-wide">
              {t.artisanPrograms || 'Artisan Programs'}
            </h4>
            <ul className="space-y-2 text-stone-300 text-xs">
              <li>
                <button
                  type="button"
                  onClick={onOpenVerification}
                  className="hover:text-white hover:underline transition-colors text-left"
                >
                  {t.verifiedMakerBadge || 'Verified Maker Badge'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenProducts}
                  className="hover:text-white hover:underline transition-colors text-left"
                >
                  {t.batchStockMgmt || 'Batch & Stock Management'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenInbox}
                  className="hover:text-white hover:underline transition-colors text-left"
                >
                  {t.buyerReviewsTrust || 'Buyer Reviews & Trust'}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Studio Tools */}
          <div className="space-y-3">
            <h4 className="font-semibold text-white tracking-wide">
              {t.studioTools || 'Studio Tools'}
            </h4>
            <ul className="space-y-2 text-stone-300 text-xs">
              <li>
                <button
                  type="button"
                  onClick={onOpenVirtualStudio}
                  className="hover:text-white hover:underline transition-colors text-left"
                >
                  {t.virtualStudio || 'AI Virtual Studio'}
                </button>
              </li>
              <li>
                <span className="text-stone-400 cursor-default">
                  {t.aiAssistant || 'AIVA Business Assistant'}
                </span>
              </li>
              <li>
                <span className="text-stone-400 cursor-default">
                  {t.studioIntelligence || 'Studio Intelligence'}
                </span>
              </li>
            </ul>
          </div>

          {/* Column 4: Resources & Support */}
          <div className="space-y-3">
            <h4 className="font-semibold text-white tracking-wide">
              {t.resources || 'Resources'}
            </h4>
            <ul className="space-y-2 text-stone-300 text-xs">
              <li>
                <button
                  type="button"
                  onClick={onOpenTechSupport}
                  className="hover:text-white hover:underline transition-colors text-left"
                >
                  {t.sellerTechSupport || 'Seller Tech Support'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenInbox}
                  className="hover:text-white hover:underline transition-colors text-left"
                >
                  {t.customerQueries || 'Customer Queries'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenSettings}
                  className="hover:text-white hover:underline transition-colors text-left"
                >
                  {t.studioSettings || 'Studio Settings'}
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Divider & Brand + Legal Bar */}
        <div className="border-t border-white/15 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          
          {/* AIVA Brand Logo + Seller Studio */}
          <div className="flex items-center gap-2.5">
            <svg
              className="w-7 h-7 shrink-0"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M50 50 C45 32, 32 28, 26 26 C28 32, 32 45, 50 50 Z" fill="#D6A695" />
              <path d="M50 50 C55 32, 68 28, 74 26 C72 32, 68 45, 50 50 Z" fill="#D6A695" />
              <path d="M50 50 C45 68, 32 72, 26 74 C28 68, 32 55, 50 50 Z" fill="#D6A695" />
              <path d="M50 50 C55 68, 68 72, 74 74 C72 68, 68 55, 50 50 Z" fill="#D6A695" />
              <path d="M50 10 C60 24, 60 38, 50 50 C40 38, 40 24, 50 10 Z" fill="#B85A3A" />
              <path d="M50 90 C60 76, 60 62, 50 50 C40 62, 40 76, 50 90 Z" fill="#B85A3A" />
              <path d="M10 50 C24 40, 38 40, 50 50 C38 60, 24 60, 10 50 Z" fill="#B85A3A" />
              <path d="M90 50 C76 40, 62 40, 50 50 C62 60, 76 60, 90 50 Z" fill="#B85A3A" />
              <circle cx="50" cy="50" r="6.5" fill="#FAF7F2" />
            </svg>
            <div className="flex items-baseline gap-2">
              <span className="font-serif font-bold text-base tracking-wide text-white">
                AIVA
              </span>
              <span className="text-xs text-stone-300 font-medium">
                seller studio
              </span>
            </div>
          </div>

          {/* Terms, Privacy, Copyright & Social Links */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-stone-300">
            <button
              type="button"
              onClick={onOpenVerification}
              className="hover:text-white transition-colors"
            >
              {t.termsOfService || 'Terms of Service'}
            </button>
            <button
              type="button"
              onClick={onOpenSettings}
              className="hover:text-white transition-colors"
            >
              {t.privacyPolicy || 'Privacy Policy'}
            </button>
            <span className="text-stone-400">
              © 2026 AIVA Craft Studio.
            </span>

            {/* Social Icons: YouTube, LinkedIn, Instagram, X */}
            <div className="flex items-center gap-2.5 pl-2 border-l border-white/15">
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="AIVA YouTube"
                title="AIVA on YouTube"
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-[#A8422B] text-stone-200 hover:text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
                </svg>
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="AIVA LinkedIn"
                title="AIVA on LinkedIn"
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-[#A8422B] text-stone-200 hover:text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="AIVA Instagram"
                title="AIVA on Instagram"
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-[#A8422B] text-stone-200 hover:text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>

              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="AIVA X"
                title="AIVA on X"
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-[#A8422B] text-stone-200 hover:text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

        </div>

      </div>
    </footer>
  );
}

