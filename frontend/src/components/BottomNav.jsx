import React from 'react';
import { LayoutGrid, Package, Sparkles } from 'lucide-react';

/**
 * BottomNav Component
 * Provides mobile-friendly bottom navigation bar:
 * Dashboard, Products, and AI Assistant.
 */
export default function BottomNav({ t = {}, activeTab, onSelectTab }) {
  const tabs = [
    {
      id: 'dashboard',
      label: t.dashboard || 'Dashboard',
      icon: LayoutGrid,
    },
    {
      id: 'products',
      label: t.products || 'Products',
      icon: Package,
    },
    {
      id: 'assistant',
      label: t.aiAssistant || 'AI Assistant',
      icon: Sparkles,
      hasDot: true,
    },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-t border-[#EFE9DE] px-4 py-2 sm:py-3 transition-all">
      <div className="max-w-md mx-auto flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onSelectTab(tab.id)}
              className={`relative flex flex-col items-center justify-center gap-1 py-1 px-3 rounded-lg transition-colors duration-150 ${
                isActive
                  ? 'text-[#A8422B] font-semibold'
                  : 'text-[#7B776F] hover:text-[#222326] font-medium'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.2px]' : 'stroke-[1.8px]'}`} />

                {/* Subtle terracotta notification dot for AI Assistant tab */}
                {tab.hasDot && (
                  <span className="absolute -top-1 -right-1.5 w-2 h-2 rounded-full bg-[#A8422B]"></span>
                )}
              </div>

              <span className="text-[11px] tracking-tight">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

