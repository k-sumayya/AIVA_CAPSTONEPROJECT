import React, { useState } from 'react';
import { X, Upload, Wand2, Sparkles, Download, Check } from 'lucide-react';

/**
 * VirtualStudioModal Component
 * Workspace where artisans upload an existing craft photo and generate
 * professional e-commerce product visuals.
 */
export default function VirtualStudioModal({ isOpen, onClose }) {
  const [uploadedPreview, setUploadedPreview] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState('Clean White Studio');
  const [customPrompt, setCustomPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState(null);

  if (!isOpen) return null;

  const stylePresets = [
    'Clean White Studio',
    'Warm Wooden Table',
    'Morning Sunlight',
    'Minimalist Linen Backdrop',
  ];

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedPreview(URL.createObjectURL(file));
    setGeneratedImage(null);
  };

  const handleGenerate = () => {
    if (!uploadedPreview) return;
    setIsGenerating(true);

    // Simulated preview until Cloudflare Workers AI (FLUX.2 Klein) backend is connected
    setTimeout(() => {
      setGeneratedImage(uploadedPreview);
      setIsGenerating(false);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-[#FAF7F2] rounded-3xl w-full max-w-2xl p-6 sm:p-8 border border-[#EFE9DE] shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#EFE9DE] pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[#A8422B] text-white flex items-center justify-center">
              <Wand2 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xl font-serif font-bold text-[#1F2429]">
                AI Virtual Studio
              </h3>
              <p className="text-xs text-[#7B776F]">
                Upload a product photo and turn it into a studio-grade e-commerce visual.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-stone-200/60 flex items-center justify-center text-[#7B776F] hover:text-[#1F2429]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Before & After Preview Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          {/* Left: Upload Original Photo */}
          <label className="cursor-pointer flex flex-col items-center justify-center aspect-[4/3] rounded-2xl border-2 border-dashed border-[#DFD5C5] bg-white hover:border-[#A8422B] transition-colors overflow-hidden p-4 text-center">
            {uploadedPreview ? (
              <img
                src={uploadedPreview}
                alt="Uploaded craft"
                className="w-full h-full object-cover rounded-xl"
              />
            ) : (
              <div className="space-y-2">
                <div className="w-10 h-10 mx-auto rounded-full bg-[#FAF0EC] text-[#A8422B] flex items-center justify-center">
                  <Upload className="w-5 h-5" />
                </div>
                <p className="text-xs font-semibold text-[#1F2429]">
                  Upload Product Photo
                </p>
                <p className="text-[11px] text-[#7B776F]">
                  Click to choose JPG or PNG
                </p>
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>

          {/* Right: Generated Studio Output */}
          <div className="flex flex-col items-center justify-center aspect-[4/3] rounded-2xl border border-[#EFE9DE] bg-white overflow-hidden p-4 text-center">
            {isGenerating ? (
              <div className="space-y-2">
                <Sparkles className="w-6 h-6 text-[#A8422B] animate-spin mx-auto" />
                <p className="text-xs font-medium text-[#7B776F]">
                  Generating {selectedStyle}...
                </p>
              </div>
            ) : generatedImage ? (
              <div className="relative w-full h-full">
                <img
                  src={generatedImage}
                  alt="Generated studio visual"
                  className="w-full h-full object-cover rounded-xl brightness-105 contrast-105"
                />
                <span className="absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-600 text-white">
                  <Check className="w-3 h-3" />
                  {selectedStyle}
                </span>
              </div>
            ) : (
              <div className="space-y-1.5">
                <Sparkles className="w-6 h-6 text-[#C4BCB0] mx-auto" />
                <p className="text-xs font-medium text-[#7B776F]">
                  Studio preview will appear here
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Style Presets */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#7B776F] mb-2">
            Studio Style Preset
          </label>
          <div className="flex flex-wrap gap-2">
            {stylePresets.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setSelectedStyle(preset)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  selectedStyle === preset
                    ? 'bg-[#142234] text-white'
                    : 'bg-white border border-[#EFE9DE] text-[#5D5952] hover:border-[#A8422B]'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        {/* Optional Prompt */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#7B776F] mb-1">
            Custom Scene Instruction (Optional)
          </label>
          <input
            type="text"
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            placeholder="e.g. Place mug on warm oak table with soft morning shadows..."
            className="w-full px-4 py-2.5 rounded-xl border border-[#EFE9DE] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#A8422B]/30"
          />
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#EFE9DE]">
          {generatedImage && (
            <a
              href={generatedImage}
              download="aiva-studio-visual.png"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold bg-white border border-[#EFE9DE] text-[#1F2429] hover:bg-stone-50"
            >
              <Download className="w-3.5 h-3.5" />
              Download
            </a>
          )}
          <button
            type="button"
            onClick={handleGenerate}
            disabled={!uploadedPreview || isGenerating}
            className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full text-xs font-semibold bg-[#A8422B] hover:bg-[#8E341F] disabled:opacity-50 text-white shadow-sm transition-colors"
          >
            <Wand2 className="w-3.5 h-3.5" />
            {isGenerating ? 'Generating...' : 'Generate Visual'}
          </button>
        </div>

      </div>
    </div>
  );
}

