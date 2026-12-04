import React, { useState, useEffect, useRef } from 'react';
import { Search, Bell, Heart, MessageSquareText, UserPen, LayoutGrid, Package, Sparkles, SlidersHorizontal, LogOut, Check } from 'lucide-react';

/**
 * Navbar Component
 * Renders the top brand logo, studio name, search bar toggle, customer reviews/queries, starred products, notification bell, and user profile menu.
 */
export default function Navbar({
  t = {},
  activeNav = 'dashboard',
  artisanName = 'Clara',
  studioName = 'Craft Heritage Studio',
  isVerified = false,
  profilePhoto = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
  searchQuery = '',
  onSearchChange,
  searchResults = [],
  onSelectSearchResult,
  onOpenStarred,
  starredCount = 0,
  onOpenInbox,
  unreadInboxCount = 0,
  onOpenEditProfile,
  onNavigate,
  onLogout,
}) {
  // State to track if the search bar is expanded
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const isDemoMode = sessionStorage.getItem('aiva_demo_seller') === 'true';

  const [notifications, setNotifications] = useState(() => {
    if (!isDemoMode) return [];
    const defaultNotifs = [
      {
        id: 1,
        title: 'Low Stock Alert',
        desc: 'Speckled Terracotta Mug has only 2 left in stock.',
        time: '15m ago',
        unread: true,
      },
      {
        id: 2,
        title: 'New Order #1084',
        desc: 'Maya Lin ordered 1x Speckled Terracotta Mug.',
        time: '2h ago',
        unread: true,
      },
    ];
    try {
      const saved = localStorage.getItem('aiva_demo_notifications');
      return saved ? JSON.parse(saved) : defaultNotifs;
    } catch {
      return defaultNotifs;
    }
  });

  const formatTime = (createdAt) => {
    if (!createdAt) return '';
    const diffMs = Date.now() - new Date(createdAt).getTime();
    const mins = Math.max(1, Math.round(diffMs / 60000));
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.round(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.round(hours / 24);
    return `${days}d ago`;
  };

  const loadLiveNotifications = async () => {
    try {
      const res = await fetch('/api/notifications', { credentials: 'include' });
      if (!res.ok) return;
      const data = await res.json();
      setNotifications(
        (data.notifications || []).map((item) => ({
          id: item.id,
          title: item.title,
          desc: item.desc,
          unread: item.unread,
          time: formatTime(item.createdAt),
        }))
      );
    } catch {
      // Leave the current list if the API is unreachable
    }
  };

  useEffect(() => {
    if (!isDemoMode) return;
    try {
      localStorage.setItem('aiva_demo_notifications', JSON.stringify(notifications));
    } catch {
      // Ignore storage quota errors
    }
  }, [notifications, isDemoMode]);

  useEffect(() => {
    if (isDemoMode) return;
    loadLiveNotifications();
  }, [isDemoMode]);

  const markNotificationRead = (id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, unread: false } : n)));
    if (isDemoMode) return;
    fetch(`/api/notifications/${id}/read`, {
      method: 'PATCH',
      credentials: 'include',
    }).catch(() => {});
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
    if (isDemoMode) return;
    fetch('/api/notifications/read-all', {
      method: 'PATCH',
      credentials: 'include',
    }).catch(() => {});
  };
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const profileRef = useRef(null);
  const notifRef = useRef(null);

  const unreadNotifCount = notifications.filter((n) => n.unread).length;

  // Close profile and notifications dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileMenuOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotificationsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="w-full bg-[#142234] text-white border-b border-white/10 sticky top-0 z-30 px-4 sm:px-6 lg:px-8 py-3 transition-colors">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        
        {/* Brand Logo & Name (clickable to open Dashboard) */}
        <button
          type="button"
          onClick={() => onNavigate && onNavigate('dashboard')}
          className="flex items-center gap-3 text-left cursor-pointer focus:outline-none group"
          title="Go to Dashboard"
        >
          {/* 8-Petal Terracotta Flower Emblem with gentle hover rotation */}
          <svg
            className="w-10 h-10 shrink-0 transition-transform duration-500 group-hover:rotate-45"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* 4 Diagonal Pale Terracotta Petals */}
            <path d="M50 50 C45 32, 32 28, 26 26 C28 32, 32 45, 50 50 Z" fill="#D6A695" />
            <path d="M50 50 C55 32, 68 28, 74 26 C72 32, 68 45, 50 50 Z" fill="#D6A695" />
            <path d="M50 50 C45 68, 32 72, 26 74 C28 68, 32 55, 50 50 Z" fill="#D6A695" />
            <path d="M50 50 C55 68, 68 72, 74 74 C72 68, 68 55, 50 50 Z" fill="#D6A695" />
            {/* 4 Cardinal Terracotta Petals */}
            <path d="M50 10 C60 24, 60 38, 50 50 C40 38, 40 24, 50 10 Z" fill="#B85A3A" />
            <path d="M50 90 C60 76, 60 62, 50 50 C40 62, 40 76, 50 90 Z" fill="#B85A3A" />
            <path d="M10 50 C24 40, 38 40, 50 50 C38 60, 24 60, 10 50 Z" fill="#B85A3A" />
            <path d="M90 50 C76 40, 62 40, 50 50 C62 60, 76 60, 90 50 Z" fill="#B85A3A" />
            {/* Warm Off-White Center Circle */}
            <circle cx="50" cy="50" r="6.5" fill="#FAF7F2" />
          </svg>

          {/* AIVA Geometric Wordmark */}
          <div className="flex flex-col">
            <svg
              className="h-6 w-auto"
              viewBox="0 0 180 44"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="AIVA"
            >
              {/* First A (chevron + terracotta dot) */}
              <path d="M8 38 L22 6 L36 38" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="22" cy="27" r="3.5" fill="#E06C42" />
              {/* I */}
              <line x1="60" y1="6" x2="60" y2="38" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
              {/* V */}
              <path d="M84 6 L98 38 L112 6" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
              {/* Second A (chevron + terracotta dot) */}
              <path d="M136 38 L150 6 L164 38" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="150" cy="27" r="3.5" fill="#E06C42" />
            </svg>
            <p className="text-[10px] text-stone-300 tracking-wide font-medium mt-0.5">
              {studioName}
            </p>
          </div>
        </button>

        {/* Center Navigation Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
          {[
            { id: 'dashboard', label: t.dashboard || 'Dashboard' },
            { id: 'products', label: t.products || 'Products' },
            { id: 'assistant', label: t.aiAssistant || 'AI Assistant' },
          ].map((item) => {
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate && onNavigate(item.id)}
                className={`relative py-1.5 text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-stone-300 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-1 h-0.5 rounded-full bg-[#E06C42]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Action Icons: Search, Notifications, Profile Avatar */}
        <div className="flex items-center gap-3">
          
          {/* Search Trigger and Collapsible Input */}
          <div className="relative flex items-center">
            {searchOpen ? (
              <div className="relative">
                <div className="flex items-center bg-white border border-[#EFE9DE] rounded-full px-3 py-1 text-sm shadow-sm">
                  <Search className="w-4 h-4 text-[#7B776F] mr-2" />
                  <input
                    type="text"
                    placeholder={t.searchPlaceholder || 'Search crafts, batches...'}
                    value={searchQuery}
                    onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
                    className="outline-none bg-transparent text-xs text-[#222326] w-36 sm:w-52 placeholder-[#7B776F]/60"
                    autoFocus
                  />
                  <button
                    onClick={() => {
                      setSearchOpen(false);
                      onSearchChange && onSearchChange('');
                    }}
                    className="text-xs text-[#7B776F] hover:text-[#222326] ml-1"
                  >
                    ✕
                  </button>
                </div>

                {/* Live Search Results Dropdown */}
                {searchQuery.trim() !== '' && (
                  <div className="absolute right-0 top-full mt-2 w-72 bg-white rounded-2xl border border-[#EFE9DE] shadow-xl py-2 text-[#1F2429] z-50 max-h-72 overflow-y-auto">
                    {searchResults.length === 0 ? (
                      <p className="px-4 py-3 text-xs text-[#7B776F]">
                        No crafts matching &ldquo;{searchQuery}&rdquo;
                      </p>
                    ) : (
                      searchResults.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            onSelectSearchResult && onSelectSearchResult(item);
                            setSearchOpen(false);
                          }}
                          className="w-full px-3.5 py-2 text-left hover:bg-[#FAF7F2] flex items-center gap-3 transition-colors"
                        >
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            className="w-9 h-9 rounded-lg object-cover shrink-0 bg-stone-100"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-semibold text-[#1F2429] truncate">
                              {item.name}
                            </p>
                            <p className="text-[11px] text-[#7B776F] truncate">
                              {item.craftSpecs}
                            </p>
                          </div>
                          <span className="text-xs font-semibold text-[#A8422B] shrink-0">
                            ₹{item.price.toFixed(0)}
                          </span>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="relative group">
                <button
                  onClick={() => setSearchOpen(true)}
                  className="w-9 h-9 rounded-full hover:bg-white/10 flex items-center justify-center text-stone-200 transition-colors"
                >
                  <Search className="w-4 h-4" />
                </button>
                <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-full mt-2 px-2.5 py-1 rounded-md bg-[#222326] text-white text-[11px] font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-md z-50">
                  {t.search || 'Search'}
                </span>
              </div>
            )}
          </div>

          {/* Customer Reviews & Queries Button */}
          <div className="relative group">
            <button
              onClick={onOpenInbox}
              className="w-9 h-9 rounded-full hover:bg-white/10 flex items-center justify-center text-stone-200 transition-colors"
            >
              <MessageSquareText className="w-4 h-4" />
              {unreadInboxCount > 0 && (
                <span className="absolute top-1.5 right-1.5 bg-[#A8422B] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {unreadInboxCount}
                </span>
              )}
            </button>
            <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-full mt-2 px-2.5 py-1 rounded-md bg-[#222326] text-white text-[11px] font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-md z-50">
              {t.reviewsQueries || 'Customer Reviews & Queries'}
            </span>
          </div>

          {/* Starred Products Heart Button (left of Notifications) */}
          <div className="relative group">
            <button
              onClick={onOpenStarred}
              className="w-9 h-9 rounded-full hover:bg-white/10 flex items-center justify-center text-stone-200 transition-colors"
            >
              <Heart className="w-4 h-4" />
              {starredCount > 0 && (
                <span className="absolute top-1.5 right-1.5 bg-[#A8422B] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {starredCount}
                </span>
              )}
            </button>
            <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-full mt-2 px-2.5 py-1 rounded-md bg-[#222326] text-white text-[11px] font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-md z-50">
              {t.starredProducts || 'Starred Products'}
            </span>
          </div>

          {/* Notifications with counter badge & dropdown */}
          <div className="relative" ref={notifRef}>
            <div className="relative group">
              <button
                type="button"
                onClick={() => {
                  setNotificationsOpen((prev) => {
                    const next = !prev;
                    if (next && !isDemoMode) loadLiveNotifications();
                    return next;
                  });
                  setProfileMenuOpen(false);
                }}
                className="w-9 h-9 rounded-full hover:bg-white/10 flex items-center justify-center text-stone-200 transition-transform duration-200 group-hover:scale-105"
              >
                <Bell className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-12" />
                {unreadNotifCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 bg-[#A8422B] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {unreadNotifCount}
                  </span>
                )}
              </button>
              {!notificationsOpen && (
                <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-full mt-2 px-2.5 py-1 rounded-md bg-[#222326] text-white text-[11px] font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-md z-50">
                  {t.notifications || 'Notifications'}
                </span>
              )}
            </div>

            {notificationsOpen && (
              <div className="absolute right-0 top-full mt-2.5 w-80 bg-white rounded-2xl border border-[#EFE9DE] shadow-xl py-2 text-[#1F2429] z-50">
                <div className="px-4 py-2.5 border-b border-[#FAF5EC] flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#1F2429]">
                    {t.notifications || 'Notifications'}
                  </span>
                  {unreadNotifCount > 0 && (
                    <button
                      type="button"
                      onClick={markAllNotificationsRead}
                      className="text-[11px] font-semibold text-[#A8422B] hover:underline"
                    >
                      Mark all read
                    </button>
                  )}
                </div>

                <div className="max-h-64 overflow-y-auto divide-y divide-[#FAF5EC]">
                  {notifications.length === 0 && (
                    <p className="px-4 py-6 text-xs text-[#7B776F] text-center">
                      {t.noNotifications || 'No studio alerts yet.'}
                    </p>
                  )}
                  {notifications.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => markNotificationRead(item.id)}
                      className={`w-full text-left px-4 py-3 hover:bg-[#FAF7F2] transition-colors flex items-start gap-2.5 ${
                        item.unread ? 'bg-[#FAF0EC]/40' : ''
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                          item.unread ? 'bg-[#A8422B]' : 'bg-stone-300'
                        }`}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-semibold text-[#1F2429] truncate">
                            {item.title}
                          </p>
                          <span className="text-[10px] text-[#8A857C] shrink-0">
                            {item.time}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#6F6B63] mt-0.5 leading-snug">
                          {item.desc}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Artisan Profile Avatar & Dropdown Menu */}
          <div className="relative" ref={profileRef}>
            <div className="relative group">
              <button
                type="button"
                onClick={() => setProfileMenuOpen((prev) => !prev)}
                className="relative flex items-center focus:outline-none"
              >
                <img
                  src={profilePhoto}
                  alt={`${artisanName} - Artisan`}
                  className="w-9 h-9 rounded-full object-cover border-2 border-white/80 shadow-sm ring-1 ring-white/20"
                />
                {/* Bottom-right Verified Business tick badge OR online dot */}
                {isVerified ? (
                  <span
                    className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-emerald-500 border-2 border-[#142234] rounded-full flex items-center justify-center shadow-sm"
                    title="Verified Business"
                  >
                    <Check className="w-2.5 h-2.5 text-white stroke-[3]" />
                  </span>
                ) : (
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full"></span>
                )}
              </button>

              {!profileMenuOpen && (
                <span className="pointer-events-none absolute right-0 top-full mt-2 px-2.5 py-1 rounded-md bg-[#222326] text-white text-[11px] font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-md z-50">
                  {isVerified ? (t.verifiedBusiness || 'Verified Business') : (t.myProfile || 'My Profile')}
                </span>
              )}
            </div>

            {/* Profile Dropdown Menu */}
            {profileMenuOpen && (
              <div className="absolute right-0 top-full mt-2.5 w-56 bg-white rounded-2xl border border-[#EFE9DE] shadow-xl py-2 text-[#1F2429] z-50">
                <div className="px-4 py-2.5 border-b border-[#FAF5EC] flex items-center gap-2.5">
                  <img
                    src={profilePhoto}
                    alt={`${artisanName} - Artisan`}
                    className="w-9 h-9 rounded-full object-cover border border-[#EFE9DE] shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#1F2429] truncate">{artisanName}</p>
                    <p className="text-[11px] text-[#7B776F] truncate">{studioName}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setProfileMenuOpen(false);
                    onOpenEditProfile && onOpenEditProfile();
                  }}
                  className="w-full px-4 py-2 text-left text-xs font-medium hover:bg-[#FAF7F2] flex items-center gap-2.5 transition-colors"
                >
                  <UserPen className="w-4 h-4 text-[#A8422B]" />
                  <span>{t.editProfile || 'Edit Profile'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setProfileMenuOpen(false);
                    onNavigate && onNavigate('dashboard');
                  }}
                  className="w-full px-4 py-2 text-left text-xs font-medium hover:bg-[#FAF7F2] flex items-center gap-2.5 transition-colors"
                >
                  <LayoutGrid className="w-4 h-4 text-[#7B776F]" />
                  <span>{t.dashboard || 'Dashboard'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setProfileMenuOpen(false);
                    onNavigate && onNavigate('products');
                  }}
                  className="w-full px-4 py-2 text-left text-xs font-medium hover:bg-[#FAF7F2] flex items-center gap-2.5 transition-colors"
                >
                  <Package className="w-4 h-4 text-[#7B776F]" />
                  <span>{t.products || 'Products'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setProfileMenuOpen(false);
                    onNavigate && onNavigate('assistant');
                  }}
                  className="w-full px-4 py-2 text-left text-xs font-medium hover:bg-[#FAF7F2] flex items-center gap-2.5 transition-colors"
                >
                  <Sparkles className="w-4 h-4 text-[#7B776F]" />
                  <span>{t.aiAssistant || 'AI Assistant'}</span>
                </button>

                <div className="my-1 border-t border-[#FAF5EC]" />

                <button
                  type="button"
                  onClick={() => {
                    setProfileMenuOpen(false);
                    onNavigate && onNavigate('settings');
                  }}
                  className="w-full px-4 py-2 text-left text-xs font-medium hover:bg-[#FAF7F2] flex items-center gap-2.5 transition-colors"
                >
                  <SlidersHorizontal className="w-4 h-4 text-[#7B776F]" />
                  <span>{t.settings || 'Settings'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setProfileMenuOpen(false);
                    onLogout && onLogout();
                  }}
                  className="w-full px-4 py-2 text-left text-xs font-semibold text-[#A8422B] hover:bg-[#FAF0EC] flex items-center gap-2.5 transition-colors"
                >
                  <LogOut className="w-4 h-4 text-[#A8422B]" />
                  <span>{t.logout || 'Logout'}</span>
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </header>
  );
}

