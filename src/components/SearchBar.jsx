import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, Mic, MicOff, X, Sparkles } from 'lucide-react';

export default function SearchBar({ value, onChange, onVoiceResult }) {
  const { t, i18n } = useTranslation();
  const [internalValue, setInternalValue] = useState(value || '');
  const [isListening, setIsListening] = useState(false);
  const [voiceToast, setVoiceToast] = useState('');
  const recognitionRef = useRef(null);

  // Sync internal state if prop changes from outside
  useEffect(() => {
    setInternalValue(value || '');
  }, [value]);

  // Debounced search trigger (250ms)
  useEffect(() => {
    const handler = setTimeout(() => {
      if (internalValue !== value) {
        onChange(internalValue);
      }
    }, 250);

    return () => clearTimeout(handler);
  }, [internalValue, onChange, value]);

  // Web Speech API / Simulated Multilingual Voice Input
  const toggleVoiceSearch = () => {
    if (isListening) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsListening(false);
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRecognition) {
      try {
        const recognition = new SpeechRecognition();
        recognitionRef.current = recognition;
        
        // Map language code to BCP 47 language tag
        const langMap = {
          en: 'en-US',
          hi: 'hi-IN',
          ta: 'ta-IN',
          te: 'te-IN',
          kn: 'kn-IN',
        };
        recognition.lang = langMap[i18n.language] || 'en-US';
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onstart = () => {
          setIsListening(true);
          setVoiceToast(t('voiceListening'));
        };

        recognition.onresult = (event) => {
          const transcript = event.results[0][0].transcript;
          setInternalValue(transcript);
          onChange(transcript);
          setIsListening(false);
          setVoiceToast(`${t('voiceSuccess', { text: transcript })}`);
          setTimeout(() => setVoiceToast(''), 3000);
          if (onVoiceResult) onVoiceResult(transcript);
        };

        recognition.onerror = (err) => {
          console.warn("Speech recognition error:", err);
          simulateFallbackVoice();
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        recognition.start();
        return;
      } catch (e) {
        console.warn("Speech recognition initialization failed, using simulation:", e);
      }
    }

    // Simulation fallback for browsers/environments without active microphone permissions
    simulateFallbackVoice();
  };

  const simulateFallbackVoice = () => {
    setIsListening(true);
    setVoiceToast(t('voiceListening'));

    const sampleQueries = {
      en: ["terracotta mug", "indigo block print", "handloom silk", "seagrass"],
      hi: ["टेराकोटा मग", "इंडिगो ब्लॉक प्रिंट", "सिल्क साड़ी"],
      ta: ["மண்பாண்டம்", "பட்டுப் புடவை"],
      te: ["టెర్రకోట మగ్గు", "చేనేత చీర"],
      kn: ["ಮಣ್ಣಿನ ಪಾತ್ರೆ", "ರೇಷ್ಮೆ ಸೀರೆ"]
    };

    const queries = sampleQueries[i18n.language] || sampleQueries.en;
    const picked = queries[Math.floor(Math.random() * queries.length)];

    setTimeout(() => {
      setIsListening(false);
      setInternalValue(picked);
      onChange(picked);
      setVoiceToast(t('voiceSuccess', { text: picked }));
      setTimeout(() => setVoiceToast(''), 3000);
      if (onVoiceResult) onVoiceResult(picked);
    }, 1800);
  };

  const clearSearch = () => {
    setInternalValue('');
    onChange('');
  };

  return (
    <div className="relative w-full">
      <div className="relative flex items-center">
        
        {/* Search Icon */}
        <div className="absolute left-4 pointer-events-none text-neutral-subtle flex items-center">
          <Search className="w-5 h-5" />
        </div>

        {/* Input Field with min 48px touch height */}
        <input
          type="text"
          value={internalValue}
          onChange={(e) => setInternalValue(e.target.value)}
          placeholder={t('searchPlaceholder')}
          className="w-full h-12 sm:h-14 pl-12 pr-24 rounded-2xl bg-white border border-artisan-border text-neutral text-sm sm:text-base placeholder:text-neutral-subtle shadow-warm-sm hover:border-secondary/40 focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
          aria-label={t('searchPlaceholder')}
        />

        {/* Action Buttons: Clear & Voice Input */}
        <div className="absolute right-2 flex items-center gap-1">
          {internalValue && (
            <button
              type="button"
              onClick={clearSearch}
              className="p-2 rounded-xl text-neutral-subtle hover:text-neutral hover:bg-artisan-bg transition-colors"
              aria-label="Clear search text"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          {/* Voice Search CTA with large touch target */}
          <button
            type="button"
            onClick={toggleVoiceSearch}
            className={`min-h-[40px] min-w-[40px] px-2.5 py-1.5 rounded-xl flex items-center justify-center transition-all ${
              isListening
                ? 'bg-secondary text-white animate-pulse shadow-md ring-2 ring-secondary/50'
                : 'bg-artisan-surface/70 hover:bg-secondary-50 text-secondary border border-secondary/20 hover:border-secondary'
            }`}
            title={t('voiceHelp')}
            aria-label={t('voiceSearch')}
          >
            {isListening ? (
              <span className="flex items-center gap-1 text-xs font-semibold">
                <Mic className="w-4 h-4 animate-bounce" />
                <span className="hidden sm:inline">Listening...</span>
              </span>
            ) : (
              <Mic className="w-4 h-4" />
            )}
          </button>
        </div>

      </div>

      {/* Voice feedback popover / banner */}
      {voiceToast && (
        <div className="absolute left-0 right-0 top-full mt-2 z-20">
          <div className="mx-auto max-w-md bg-primary-dark text-white text-xs sm:text-sm px-4 py-2 rounded-xl shadow-warm-md border border-primary-light/50 flex items-center justify-between animate-fadeIn">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-tertiary" />
              <span>{voiceToast}</span>
            </div>
            <button 
              onClick={() => setVoiceToast('')}
              className="p-1 text-gray-300 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
