import React from 'react';
import { Wand2, Sparkles } from 'lucide-react';

/**
 * ActionButtons Component
 * Two primary call-to-action pill buttons aligned beside the greeting on desktop:
 * 1. "AI Virtual Studio" (Terracotta)
 * 2. "✨ Ask AIVA" (Deep navy with AI badge)
 */
export default function ActionButtons({ t = {}, onOpenVirtualStudio, onAskAiva }) {
  return (
    <div className="flex flex-wrap items-center gap-3 animate-fade-up">
      
      {/* "AI Virtual Studio" Button */}
      <button
        onClick={onOpenVirtualStudio}
        className="group relative inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-full bg-[#A8422B] hover:bg-[#923821] hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] text-white font-medium text-xs sm:text-sm shadow-sm transition-all duration-200 whitespace-nowrap"
      >
        <Wand2 className="w-4 h-4 transition-transform group-hover:rotate-12 group-hover:scale-110 duration-200" />
        <span>{t.virtualStudio || 'AI Virtual Studio'}</span>
      </button>

      {/* "✨ Ask AIVA" Button */}
      <button
        onClick={onAskAiva}
        className="group relative inline-flex items-center justify-center gap-2 py-2.5 pl-5 pr-11 rounded-full bg-[#142234] hover:bg-[#1B2F49] hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] text-white font-medium text-xs sm:text-sm shadow-sm transition-all duration-200 whitespace-nowrap"
      >
        <Sparkles className="w-4 h-4 text-amber-300 transition-transform group-hover:scale-125 group-hover:rotate-12 duration-200" />
        <span>{t.askAiva || 'Ask AIVA'}</span>

        {/* Small "AI" tag indicator */}
        <span className="absolute right-2.5 top-1/2 -translate-y-1/2 bg-amber-400/20 text-amber-300 border border-amber-400/40 text-[10px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-widest animate-pulse">
          AI
        </span>
      </button>

    </div>
  );
}
