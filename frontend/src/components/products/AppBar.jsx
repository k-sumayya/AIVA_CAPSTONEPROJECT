import React, { useState } from 'react';
import { Bell } from 'lucide-react';

export default function AppBar({ onNotificationClick }) {
  const [notificationsCount, setNotificationsCount] = useState(3);

  return (
    <header className="sticky top-0 z-30 bg-primary text-white shadow-warm border-b border-primary-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 min-h-[64px]">
          
          {/* Brand Logo & Tagline */}
          <div className="flex items-center gap-3">
            <img
              src="/images/aiva-logo.png"
              alt="AIVA artisan mark"
              className="w-10 h-10 object-contain"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <img
                  src="/images/aiva-wordmark.png"
                  alt="AIVA"
                  className="w-[90px] h-10 object-contain"
                />
              </div>
              <p className="text-[11px] text-artisan-border font-medium tracking-wide">
                Craft Heritage Studio
              </p>
            </div>
          </div>

          {/* Right Controls: Notifications and Seller Profile */}
          <div className="flex items-center gap-2 sm:gap-3">
            

            {/* Notification Bell */}
            <button
              type="button"
              onClick={onNotificationClick}
              className="relative min-h-touch min-w-touch p-2 rounded-lg text-gray-200 hover:text-white hover:bg-primary-dark transition-colors focus:outline-none focus:ring-2 focus:ring-secondary"
              aria-label="View notifications"
            >
              <Bell className="w-5 h-5" />
              {notificationsCount > 0 && (
                <span className="absolute top-2 right-2 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
                </span>
              )}
            </button>

            {/* Seller Avatar */}
            <div className="flex items-center gap-2 pl-1 border-l border-primary-light/30">
              <div 
                className="w-9 h-9 rounded-full ring-2 ring-tertiary/70 overflow-hidden bg-artisan-surface cursor-pointer shadow-sm"
                title="Master Artisan Meera Devi"
              >
                <img
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80"
                  alt="Artisan Profile"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

          </div>

        </div>
      </div>
    </header>
  );
}
