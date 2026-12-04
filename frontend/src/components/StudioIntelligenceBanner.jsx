import React from 'react';
import { Lightbulb, ArrowRight, Activity } from 'lucide-react';

/**
 * StudioIntelligenceBanner Component
 * Displays actionable AI-powered business predictions (lead times, weekend demand spikes, reorder recommendations).
 */
export default function StudioIntelligenceBanner({ t = {}, onForecastClick }) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-[#142234] text-white p-5 sm:p-6 shadow-md border border-[#1E324D] animate-fade-up hover:shadow-lg transition-shadow duration-300">
      
      {/* Decorative subtle floating background radial glow */}
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-[#233B5D]/40 rounded-full blur-3xl pointer-events-none animate-float-slow" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        
        {/* Left Side: Insight Headline, Quote & Action Link */}
        <div className="space-y-2 max-w-xl">
          
          {/* Intelligence Header Tag */}
          <div className="flex items-center gap-2 text-cyan-400">
            <Lightbulb className="w-4 h-4 text-cyan-400" />
            <span className="text-[11px] font-semibold tracking-wider uppercase">
              {t.studioIntelligence || 'Studio Intelligence'}
            </span>
          </div>

          {/* AI Observation Quote */}
          <p className="text-sm sm:text-base font-normal text-stone-200 leading-relaxed">
            {t.intelligenceQuote ||
              '"Your Terracotta Mugs sell out 4x faster on weekends. Clay stores in Portland indicate 2 days lead time."'}
          </p>

          {/* Actionable Link */}
          <button
            onClick={onForecastClick}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-stone-300 hover:text-white transition-colors group pt-1"
          >
            <span>{t.forecastBatch || 'Forecast raw clay batch'}</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Right Side: Radar / Model Pill Graphic */}
        <div className="flex flex-col items-start md:items-end justify-center self-end md:self-center gap-1 border-t md:border-t-0 md:border-l border-white/10 pt-3 md:pt-0 md:pl-6">
          
          {/* Weekend Spike Pill with Pulsing Signal */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-xs font-medium text-amber-200 border border-white/15">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
            {t.weekendSpike || 'Weekend Spike'}
          </div>

          {/* AI Model Attribution */}
          <div className="flex items-center gap-1 text-[11px] text-stone-400 font-mono mt-1">
            <Activity className="w-3 h-3 text-cyan-400" />
            <span>AIVA Model 2.4</span>
          </div>
        </div>

      </div>

    </div>
  );
}

