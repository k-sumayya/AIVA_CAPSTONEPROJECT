import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export default function Toast({ message, type = 'success', onClose, duration = 3500 }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [message, duration, onClose]);

  if (!message) return null;

  return (
    <div className="fixed bottom-20 right-4 sm:right-8 z-50 max-w-sm w-full animate-slideUp">
      <div className={`p-4 rounded-2xl shadow-warm-lg border flex items-center justify-between gap-3 ${
        type === 'error'
          ? 'bg-status-outOfStock-bg text-status-outOfStock-text border-status-outOfStock-border'
          : 'bg-primary text-white border-primary-light/40'
      }`}>
        <div className="flex items-center gap-2.5">
          {type === 'error' ? (
            <AlertCircle className="w-5 h-5 text-status-outOfStock-text shrink-0" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-tertiary shrink-0" />
          )}
          <span className="text-xs sm:text-sm font-medium leading-snug">
            {message}
          </span>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded-lg hover:bg-white/10 text-gray-300 hover:text-white transition-colors"
          aria-label="Dismiss notification"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
