import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Sparkles, X, Wand2, Download, Check, Layers, Image as ImageIcon } from 'lucide-react';

export default function VirtualStudioModal({ isOpen, onClose, product }) {
  const { t } = useTranslation();
  const [selectedStudioStyle, setSelectedStudioStyle] = useState('warm-heritage');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedSuccess, setGeneratedSuccess] = useState(false);

  if (!isOpen || !product) return null;

  const studioStyles = [
    {
      id: 'warm-heritage',
      name: 'Sunlit Heritage Veranda',
      desc: 'Soft golden hour lighting with raw linen backdrop and terracotta tones.',
      previewBg: 'bg-amber-100/60'
    },
    {
      id: 'minimal-studio',
      name: 'Clean Artisan Gallery',
      desc: 'Neutral museum lighting with smooth pedestal shadow.',
      previewBg: 'bg-stone-100'
    },
    {
      id: 'earthy-craft',
      name: 'Workshop Kiln & Loom',
      desc: 'Authentic craft studio setting with blurred natural textures.',
      previewBg: 'bg-orange-100/40'
    }
  ];

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setGeneratedSuccess(true);
    }, 1200);
  };

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-warm-lg border border-artisan-border overflow-hidden my-6 animate-scaleUp">
        
        {/* Header Bar */}
        <div className="bg-primary text-white p-5 flex items-start justify-between border-b border-primary-dark">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-serif font-bold text-xl text-white">
                AIVA Virtual Studio
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-tertiary text-primary">
                <Sparkles className="w-3 h-3" />
                AI Enhanced
              </span>
            </div>
            <p className="text-xs text-artisan-border">
              Professional catalog photography generated automatically from your phone snapshot.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-gray-300 hover:text-white hover:bg-primary-dark transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Studio Content */}
        <div className="p-5 sm:p-6 space-y-5">
          
          {/* Comparison / Preview View */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-muted block mb-1.5">
                Original Craft Snapshot
              </span>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-artisan-border bg-artisan-surface">
                <img 
                  src={product.imageUrl} 
                  alt={product.name} 
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80";
                  }}
                  className="w-full h-full object-cover" 
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-secondary block">
                  AI Studio Render
                </span>
                <span className="text-[10px] text-tertiary-dark font-bold bg-tertiary-50 px-2 py-0.5 rounded-md">
                  4K Upscaled
                </span>
              </div>
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border-2 border-secondary/40 shadow-warm">
                <img 
                  src={product.imageUrl} 
                  alt="Enhanced" 
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80";
                  }}
                  className={`w-full h-full object-cover ${generatedSuccess ? 'contrast-110 saturate-110 brightness-105' : 'filter brightness-95'}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent flex items-end p-3">
                  <span className="text-xs font-semibold text-white drop-shadow">
                    Style: {studioStyles.find(s => s.id === selectedStudioStyle)?.name}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Style Selector */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-neutral block mb-2">
              Select Heritage Studio Environment:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {studioStyles.map((style) => (
                <button
                  key={style.id}
                  type="button"
                  onClick={() => {
                    setSelectedStudioStyle(style.id);
                    setGeneratedSuccess(false);
                  }}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    selectedStudioStyle === style.id
                      ? 'border-secondary bg-secondary-50 shadow-warm-sm ring-2 ring-secondary/20'
                      : 'border-artisan-border hover:bg-artisan-bg'
                  }`}
                >
                  <p className="text-xs font-bold text-primary mb-0.5">{style.name}</p>
                  <p className="text-[11px] text-neutral-muted leading-tight">{style.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-3 border-t border-artisan-border flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-neutral-muted">
              Auto-calibrated for low bandwidth and mobile upload.
            </p>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={handleGenerate}
                disabled={isGenerating}
                className="w-full sm:w-auto min-h-touch px-5 py-2 rounded-xl bg-tertiary-dark hover:bg-tertiary text-white font-bold text-xs sm:text-sm shadow-warm flex items-center justify-center gap-2 active:scale-95 transition-all"
              >
                <Wand2 className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
                <span>{isGenerating ? 'Enhancing with AI...' : 'Apply Studio Lighting'}</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto min-h-touch px-4 py-2 rounded-xl bg-secondary text-white font-semibold text-xs sm:text-sm hover:bg-secondary-dark transition-colors"
              >
                Done
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
