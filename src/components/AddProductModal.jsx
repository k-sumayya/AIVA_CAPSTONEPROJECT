import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  X, 
  Sparkles, 
  Mic, 
  Upload, 
  Check, 
  AlertCircle,
  Tag,
  Package,
  DollarSign
} from 'lucide-react';
import { CATEGORIES, SAMPLE_IMAGES } from '../data/mockProducts';

export default function AddProductModal({ isOpen, onClose, onSave, editingProduct }) {
  const { t, i18n } = useTranslation();

  const [formData, setFormData] = useState({
    name: '',
    category: 'Ceramics',
    price: '',
    wholesalePrice: '',
    stock: '10',
    lowStockThreshold: '3',
    description: '',
    craftMeta: '',
    tags: '',
    imageUrl: SAMPLE_IMAGES[0].url,
  });

  const [errors, setErrors] = useState({});
  const [isVoiceFilling, setIsVoiceFilling] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Prefill when editing
  useEffect(() => {
    if (editingProduct) {
      setFormData({
        name: editingProduct.name || '',
        category: editingProduct.category || 'Ceramics',
        price: editingProduct.price?.toString() || '',
        wholesalePrice: editingProduct.wholesalePrice?.toString() || '',
        stock: editingProduct.stock?.toString() || '0',
        lowStockThreshold: editingProduct.lowStockThreshold?.toString() || '3',
        description: editingProduct.description || '',
        craftMeta: editingProduct.craftMeta || '',
        tags: Array.isArray(editingProduct.tags) ? editingProduct.tags.join(', ') : '',
        imageUrl: editingProduct.imageUrl || SAMPLE_IMAGES[0].url,
      });
    } else {
      setFormData({
        name: '',
        category: 'Ceramics',
        price: '',
        wholesalePrice: '',
        stock: '10',
        lowStockThreshold: '3',
        description: '',
        craftMeta: '',
        tags: '',
        imageUrl: SAMPLE_IMAGES[0].url,
      });
    }
    setErrors({});
  }, [editingProduct, isOpen]);

  // Close on Escape key
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Please provide the craft name';
    if (!formData.price || Number(formData.price) <= 0) errs.price = 'Valid retail price required';
    if (formData.stock === '' || Number(formData.stock) < 0) errs.stock = 'Stock cannot be negative';
    if (!formData.description.trim()) errs.description = 'Please tell Patrons the craft story';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      await onSave({
        ...formData,
        price: Number(formData.price),
        wholesalePrice: Number(formData.wholesalePrice) || 0,
        stock: Number(formData.stock),
        lowStockThreshold: Number(formData.lowStockThreshold) || 3,
      });
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  // Voice fill assistant helper
  const handleVoiceFill = () => {
    setIsVoiceFilling(true);

    const voiceSamples = {
      en: {
        name: "Hand-turned Terracotta Chai Cups (Set of 4)",
        category: "Ceramics",
        price: "32.00",
        wholesalePrice: "19.00",
        stock: "15",
        lowStockThreshold: "4",
        description: "Handcrafted unglazed terracotta cups made using ancient potter's wheel techniques, infusing tea with authentic earthy notes.",
        craftMeta: "Pit Kiln Fire • River Ganges Clay • Sun Baked",
        tags: "terracotta, chai cups, handmade, eco-friendly",
      },
      hi: {
        name: "मिट्टी के पारंपरिक कुल्हड़ (४ का सेट)",
        category: "Ceramics",
        price: "24.00",
        wholesalePrice: "15.00",
        stock: "20",
        lowStockThreshold: "5",
        description: "शुद्ध नदी की मिट्टी से चाक पर बने पारंपरिक चाय कुल्हड़, बिना किसी रासायनिक पॉलिश के।",
        craftMeta: "लकड़ी की भट्टी में पकाया हुआ • 100% प्राकृतिक मिट्टी",
        tags: "कुल्हड़, मिट्टी, हस्तशिल्प, पर्यावरण अनुकूल",
      }
    };

    const sample = voiceSamples[i18n.language] || voiceSamples.en;

    setTimeout(() => {
      setFormData(prev => ({
        ...prev,
        ...sample
      }));
      setIsVoiceFilling(false);
    }, 1500);
  };

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-headline"
    >
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-warm-lg border border-artisan-border overflow-hidden my-6 animate-scaleUp">
        
        {/* Header Bar */}
        <div className="bg-primary text-white p-5 sm:p-6 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-serif font-bold text-xl sm:text-2xl text-white" id="modal-headline">
                {editingProduct ? t('edit') : t('modalTitle')}
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-secondary text-white">
                Heritage
              </span>
            </div>
            <p className="text-xs text-artisan-border">
              {t('modalSubtitle')}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-gray-300 hover:text-white hover:bg-primary-dark transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Voice Fill Assistant Banner */}
        <div className="bg-artisan-bg px-5 py-3 border-b border-artisan-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-secondary" />
            <span className="text-xs font-semibold text-neutral">
              AI Voice Auto-Fill (for artisans)
            </span>
          </div>
          <button
            type="button"
            onClick={handleVoiceFill}
            disabled={isVoiceFilling}
            className="min-h-[36px] px-3 py-1 rounded-xl bg-white hover:bg-secondary-50 text-secondary border border-secondary/30 flex items-center gap-1.5 text-xs font-bold transition-all shadow-warm-sm"
          >
            <Mic className={`w-3.5 h-3.5 ${isVoiceFilling ? 'animate-bounce text-secondary' : ''}`} />
            <span>{isVoiceFilling ? 'Listening & Filling...' : t('micFill')}</span>
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          
          {/* Craft Name */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral mb-1.5">
              {t('fieldCraftName')} *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Hand-Thrown Terracotta Vase"
              className={`w-full min-h-[46px] px-4 rounded-xl border text-sm text-neutral focus:ring-2 transition-all ${
                errors.name 
                  ? 'border-status-outOfStock-text focus:ring-status-outOfStock-text/20' 
                  : 'border-artisan-border focus:border-secondary focus:ring-secondary/20'
              }`}
            />
            {errors.name && (
              <p className="text-xs text-status-outOfStock-text mt-1 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.name}
              </p>
            )}
          </div>

          {/* Category & Low Stock Threshold */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral mb-1.5">
                {t('fieldCategory')}
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full min-h-[46px] px-3 rounded-xl border border-artisan-border text-sm text-neutral focus:border-secondary focus:ring-2 focus:ring-secondary/20"
              >
                {CATEGORIES.filter(c => c.id !== 'all').map((c) => (
                  <option key={c.id} value={c.id}>
                    {t(c.labelKey)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral mb-1.5">
                {t('fieldLowStockThreshold')}
              </label>
              <input
                type="number"
                min="1"
                value={formData.lowStockThreshold}
                onChange={(e) => setFormData({ ...formData, lowStockThreshold: e.target.value })}
                className="w-full min-h-[46px] px-4 rounded-xl border border-artisan-border text-sm text-neutral focus:border-secondary focus:ring-2 focus:ring-secondary/20"
              />
            </div>
          </div>

          {/* Pricing: Retail & Wholesale */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral mb-1.5">
                {t('fieldRetailPrice')} *
              </label>
              <div className="relative">
                <span className="absolute left-3 top-3 text-neutral-muted text-sm font-bold">$</span>
                <input
                  type="number"
                  step="0.50"
                  min="0"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  placeholder="38.00"
                  className="w-full min-h-[46px] pl-8 pr-3 rounded-xl border border-artisan-border text-sm text-neutral focus:border-secondary focus:ring-2 focus:ring-secondary/20 font-medium"
                />
              </div>
              {errors.price && (
                <p className="text-xs text-status-outOfStock-text mt-1">{errors.price}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral mb-1.5">
                {t('fieldWholesalePrice')}
              </label>
              <div className="relative">
                <span className="absolute left-3 top-3 text-neutral-muted text-sm font-bold">$</span>
                <input
                  type="number"
                  step="0.50"
                  min="0"
                  value={formData.wholesalePrice}
                  onChange={(e) => setFormData({ ...formData, wholesalePrice: e.target.value })}
                  placeholder="24.00"
                  className="w-full min-h-[46px] pl-8 pr-3 rounded-xl border border-artisan-border text-sm text-neutral focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral mb-1.5">
                {t('fieldStock')} *
              </label>
              <input
                type="number"
                min="0"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                className="w-full min-h-[46px] px-4 rounded-xl border border-artisan-border text-sm text-neutral focus:border-secondary focus:ring-2 focus:ring-secondary/20 font-bold"
              />
              {errors.stock && (
                <p className="text-xs text-status-outOfStock-text mt-1">{errors.stock}</p>
              )}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral mb-1.5">
              {t('fieldDescription')} *
            </label>
            <textarea
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe the soul, material origin, and hours spent shaping this piece..."
              className="w-full p-3 rounded-xl border border-artisan-border text-sm text-neutral focus:border-secondary focus:ring-2 focus:ring-secondary/20 leading-relaxed"
            />
            {errors.description && (
              <p className="text-xs text-status-outOfStock-text mt-1">{errors.description}</p>
            )}
          </div>

          {/* Craft Meta */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral mb-1.5">
              {t('fieldCraftMeta')}
            </label>
            <input
              type="text"
              value={formData.craftMeta}
              onChange={(e) => setFormData({ ...formData, craftMeta: e.target.value })}
              placeholder="e.g. Kiln Room C • Wood-fired at 1200°C • Natural Clay"
              className="w-full min-h-[46px] px-4 rounded-xl border border-artisan-border text-sm text-neutral focus:border-secondary focus:ring-2 focus:ring-secondary/20"
            />
          </div>

          {/* Tags */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral mb-1.5">
              {t('fieldTags')}
            </label>
            <input
              type="text"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              placeholder="terracotta, unglazed, eco-friendly, handmade"
              className="w-full min-h-[46px] px-4 rounded-xl border border-artisan-border text-sm text-neutral focus:border-secondary focus:ring-2 focus:ring-secondary/20"
            />
          </div>

          {/* Image Selection Presets & URL */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral mb-1.5">
              {t('selectSampleImage')}
            </label>
            
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-3">
              {SAMPLE_IMAGES.map((sample, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setFormData({ ...formData, imageUrl: sample.url })}
                  className={`relative aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all ${
                    formData.imageUrl === sample.url
                      ? 'border-secondary ring-2 ring-secondary/30 scale-95'
                      : 'border-artisan-border opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={sample.url} alt={sample.label} className="w-full h-full object-cover" />
                  {formData.imageUrl === sample.url && (
                    <div className="absolute inset-0 bg-secondary/30 flex items-center justify-center">
                      <Check className="w-4 h-4 text-white drop-shadow" />
                    </div>
                  )}
                </button>
              ))}
            </div>

            <input
              type="url"
              value={formData.imageUrl}
              onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
              placeholder="Or enter custom image URL"
              className="w-full min-h-[42px] px-3 rounded-xl border border-artisan-border text-xs text-neutral focus:border-secondary"
            />
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-artisan-border flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="min-h-touch px-5 py-2 rounded-xl border border-artisan-border text-neutral hover:bg-artisan-bg text-sm font-semibold transition-colors"
            >
              {t('btnCancel')}
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="min-h-touch px-6 py-2 rounded-xl bg-secondary hover:bg-secondary-dark text-white text-sm font-bold shadow-warm flex items-center gap-2 active:scale-95 transition-all"
            >
              {submitting ? 'Saving...' : t('btnSave')}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
