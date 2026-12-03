import React from 'react';
import { Wand2, Sparkles } from 'lucide-react';

/**
 * ActionButtons Component
 * Two primary call-to-action buttons:
 * 1. "AI Virtual Studio" (Terracotta color) - opens image-generation & editing workspace
 * 2. "✨ Ask AIVA" (Deep navy color with AI badge) - opens the AI assistant
 */
export default function ActionButtons({ t = {}, onOpenVirtualStudio, onAskAiva }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-1">
      
      {/* "AI Virtual Studio" Button */}
      <button
        onClick={onOpenVirtualStudio}
        className="group relative flex items-center justify-center gap-2 w-full py-3 px-6 rounded-full bg-[#A8422B] hover:bg-[#923821] active:scale-[0.99] text-white font-medium text-sm sm:text-base shadow-sm transition-all duration-150"
      >
        <Wand2 className="w-4 h-4 transition-transform group-hover:scale-110 duration-200" />
        <span>{t.virtualStudio || 'AI Virtual Studio'}</span>
      </button>

      {/* "✨ Ask AIVA" Button */}
      <button
        onClick={onAskAiva}
        className="group relative flex items-center justify-center gap-2 w-full py-3 px-6 rounded-full bg-[#142234] hover:bg-[#1B2F49] active:scale-[0.99] text-white font-medium text-sm sm:text-base shadow-sm transition-all duration-150"
      >
        <Sparkles className="w-4 h-4 text-amber-300 transition-transform group-hover:scale-110" />
        <span>{t.askAiva || 'Ask AIVA'}</span>

        {/* Small "AI" tag indicator on the button */}
        <span className="absolute right-3.5 top-1/2 -translate-y-1/2 bg-amber-400/20 text-amber-300 border border-amber-400/40 text-[10px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-widest">
          AI
        </span>
      </button>

    </div>
  );
}

