import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Bell, Sparkles, Globe, ChevronDown, Check } from 'lucide-react';

const LANGUAGES = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు' },
  { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' },
];

export default function AppBar({ onNotificationClick }) {
  const { t, i18n } = useTranslation();
  const [langOpen, setLangOpen] = useState(false);
  const [notificationsCount, setNotificationsCount] = useState(3);
  const langMenuRef = useRef(null);

  const currentLang = LANGUAGES.find(l => l.code === i18n.language) || LANGUAGES[0];

  useEffect(() => {
    function handleClickOutside(e) {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target)) {
        setLangOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const changeLanguage = (code) => {
    i18n.changeLanguage(code);
    setLangOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-primary text-white shadow-warm border-b border-primary-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 min-h-[64px]">
          
          {/* Brand Logo & Tagline */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center shadow-sm border border-secondary-light/30">
              <span className="font-serif font-bold text-xl text-white tracking-wider">A</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-serif font-bold text-xl sm:text-2xl tracking-tight text-white">
                  AIVA
                </span>
                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-tertiary/20 text-tertiary border border-tertiary/40">
                  <Sparkles className="w-2.5 h-2.5 mr-0.5" />
                  AI Hub
                </span>
              </div>
              <p className="text-[11px] text-artisan-border font-medium tracking-wide">
                {t('craftHeritage')}
              </p>
            </div>
          </div>

          {/* Right Controls: Language Selector, Notifications, Seller Profile */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Language Switcher */}
            <div className="relative" ref={langMenuRef}>
              <button
                type="button"
                onClick={() => setLangOpen(!langOpen)}
                className="min-h-touch min-w-touch px-2.5 py-1.5 rounded-lg bg-primary-dark/80 hover:bg-primary-dark text-white border border-primary-light/40 flex items-center gap-1.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-secondary"
                aria-expanded={langOpen}
                aria-label={t('switchLanguage')}
              >
                <Globe className="w-4 h-4 text-tertiary" />
                <span className="hidden sm:inline">{currentLang.native}</span>
                <span className="sm:hidden uppercase">{currentLang.code}</span>
                <ChevronDown className="w-3.5 h-3.5 text-gray-300" />
              </button>

              {langOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-xl bg-white text-neutral shadow-warm-lg border border-artisan-border py-1.5 z-50 animate-fadeIn">
                  <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-neutral-muted border-b border-artisan-border/60">
                    {t('switchLanguage')}
                  </div>
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => changeLanguage(lang.code)}
                      className={`w-full min-h-[44px] px-3.5 py-2 text-left flex items-center justify-between text-sm transition-colors ${
                        i18n.language === lang.code
                          ? 'bg-secondary-50 text-secondary font-semibold'
                          : 'hover:bg-artisan-bg text-neutral'
                      }`}
                    >
                      <div className="flex flex-col">
                        <span>{lang.native}</span>
                        <span className="text-[11px] text-neutral-muted">{lang.label}</span>
                      </div>
                      {i18n.language === lang.code && (
                        <Check className="w-4 h-4 text-secondary" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Notification Bell */}
            <button
              type="button"
              onClick={onNotificationClick}
              className="relative min-h-touch min-w-touch p-2 rounded-lg text-gray-200 hover:text-white hover:bg-primary-dark transition-colors focus:outline-none focus:ring-2 focus:ring-secondary"
              aria-label="View notifications"
            >
              <Bell className="w-5 h-5" />
              {notificationsCount > 0 && (
                <span className="absolute top-2 right-2 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
                </span>
              )}
            </button>

            {/* Seller Avatar */}
            <div className="flex items-center gap-2 pl-1 border-l border-primary-light/30">
              <div 
                className="w-9 h-9 rounded-full ring-2 ring-tertiary/70 overflow-hidden bg-artisan-surface cursor-pointer shadow-sm"
                title="Master Artisan Meera Devi"
              >
                <img
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80"
                  alt="Artisan Profile"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

          </div>

        </div>
      </div>
    </header>
  );
}
