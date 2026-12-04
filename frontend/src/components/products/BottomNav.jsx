import React from 'react';
import { LayoutDashboard, Package, Bot, Settings } from 'lucide-react';

export default function BottomNav({ activeTab = 'products', onTabChange }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'assistant', label: 'AI Assistant', icon: Bot, isAi: true },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <nav 
      aria-label="Artisan Hub Navigation"
      className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-artisan-border shadow-warm-lg"
    >
      <div className="max-w-md mx-auto sm:max-w-2xl lg:max-w-7xl px-2 sm:px-6">
        <div className="flex items-center justify-around h-16 min-h-[64px]">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange && onTabChange(item.id)}
                className={`relative flex flex-col items-center justify-center min-h-touch min-w-touch px-3 py-1 rounded-xl transition-all ${
                  isActive 
                    ? 'text-secondary font-bold' 
                    : 'text-neutral-muted hover:text-neutral hover:bg-artisan-bg/70'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {/* Active Indicator Top Pill */}
                {isActive && (
                  <span className="absolute -top-1 w-8 h-1 rounded-full bg-secondary" />
                )}

                <div className="relative">
                  <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${isActive ? 'stroke-[2.5px]' : 'stroke-[1.8px]'}`} />
                  {item.isAi && (
                    <span className="absolute -top-1 -right-2 px-1 py-0.2 rounded-full text-[8px] font-black bg-tertiary text-primary uppercase">
                      AI
                    </span>
                  )}
                </div>

                <span className="text-[11px] sm:text-xs tracking-tight mt-1">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
