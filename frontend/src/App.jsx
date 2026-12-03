import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeaderGreeting from './components/HeaderGreeting';
import ActionButtons from './components/ActionButtons';
import MetricsSection from './components/MetricsSection';
import StudioIntelligenceBanner from './components/StudioIntelligenceBanner';
import WorkbenchFocus from './components/WorkbenchFocus';
import FulfillmentQueue from './components/FulfillmentQueue';
import BottomNav from './components/BottomNav';
import NewCraftModal from './components/NewCraftModal';
import VirtualStudioModal from './components/VirtualStudioModal';
import StarredProductsModal from './components/StarredProductsModal';
import CustomerInboxModal from './components/CustomerInboxModal';
import EditProfileModal from './components/EditProfileModal';
import { LANGUAGES, translations } from './translations';

/**
 * Main Application Component (App.jsx)
 * Coordinates all dashboard sections, modal controls, and state management.
 */
export default function App() {
  // Navigation tab state (defaults to 'dashboard')
  const [activeTab, setActiveTab] = useState('dashboard');

  // Modal display states
  const [isNewCraftModalOpen, setIsNewCraftModalOpen] = useState(false);
  const [isVirtualStudioOpen, setIsVirtualStudioOpen] = useState(false);
  const [isStarredModalOpen, setIsStarredModalOpen] = useState(false);
  const [isCustomerInboxOpen, setIsCustomerInboxOpen] = useState(false);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);

  // Editable Profile & Studio Name state
  const [artisanName, setArtisanName] = useState('Clara');
  const [studioName, setStudioName] = useState('Kala Clay & Textiles');
  const [studioNameDraft, setStudioNameDraft] = useState('Kala Clay & Textiles');
  const [craftSpecialty, setCraftSpecialty] = useState('Pottery & Handloom Weaving');
  const [profilePhoto, setProfilePhoto] = useState(
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80'
  );

  // Active UI language state (defaults to English 'en')
  const [language, setLanguage] = useState('en');
  const t = translations[language] || translations.en;

  // Live search query state
  const [searchQuery, setSearchQuery] = useState('');

  // Sample Customer Reviews & Queries
  const [reviews, setReviews] = useState([
    {
      id: 'rev-1',
      customer: 'Elena Ward',
      product: 'Order #1082 • Speckled Terracotta Mug',
      rating: 5,
      date: 'Today',
      comment: 'The glaze on this piece is breathtaking in person.',
      reply: '',
    },
    {
      id: 'rev-2',
      customer: 'Marcus Chen',
      product: 'Order #1079 • Handwoven Harvest Basket',
      rating: 5,
      date: '2d ago',
      comment: 'Super sturdy weaving and smells like natural grass. Looks great in my living room!',
      reply: 'Thank you Marcus! Glad it fits your space so well.',
    },
  ]);

  const [queries, setQueries] = useState([
    {
      id: 'q-1',
      customer: 'Priya Nair',
      product: 'Speckled Terracotta Mug',
      time: '1h ago',
      question: 'Hi! Can you make a set of 6 mugs with a matte olive glaze?',
      reply: '',
    },
    {
      id: 'q-2',
      customer: 'David Ross',
      product: 'Handwoven Harvest Basket',
      time: '4h ago',
      question: 'Do you offer wholesale pricing if I order 12 baskets for a boutique?',
      reply: '',
    },
  ]);

  const handleReplyReview = (id, replyText) => {
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, reply: replyText } : r)));
    showToast('Reply posted to customer review!');
  };

  const handleReplyQuery = (id, replyText) => {
    setQueries((prev) => prev.map((q) => (q.id === id ? { ...q, reply: replyText } : q)));
    showToast('Answer sent to customer!');
  };

  // Toast feedback state for quick action confirmations
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Preloaded crafts (each product holds its own photos from different angles/backgrounds)
  const [crafts, setCrafts] = useState([
    {
      id: 1,
      name: 'Speckled Terracotta Mug',
      craftSpecs: 'Oregon Red Clay • Kiln #2',
      price: 44.0,
      stockCount: 2,
      isLowStock: true,
      soldCount: 14,
      imageUrl: '/images/speckled-mug.jpg',
      images: ['/images/speckled-mug.jpg'],
      hasSync: false,
      isStarred: true,
    },
    {
      id: 2,
      name: 'Handwoven Harvest Basket',
      craftSpecs: 'Natural Grass • Hand-braided',
      price: 96.0,
      stockCount: 8,
      isLowStock: false,
      soldCount: 4,
      imageUrl: '/images/harvest-basket.jpg',
      images: ['/images/harvest-basket.jpg'],
      hasSync: false,
      isStarred: false,
    },
  ]);

  // Handler to add a newly created craft into state
  const handleAddCraft = (newCraft) => {
    setCrafts((prev) => [newCraft, ...prev]);
    showToast(`Craft "${newCraft.name}" added to your catalog!`);
  };

  // Add one or more photos to an existing product gallery
  const handleAddProductPhotos = (id, newUrls) => {
    setCrafts((prev) =>
      prev.map((craft) => {
        if (craft.id !== id) return craft;
        const existing = craft.images && craft.images.length > 0 ? craft.images : [craft.imageUrl];
        return {
          ...craft,
          images: [...existing, ...newUrls],
        };
      })
    );
    showToast(`Added ${newUrls.length} ${newUrls.length === 1 ? 'photo' : 'photos'} to product!`);
  };

  // Toggle starred status on a craft product
  const handleToggleStar = (id) => {
    setCrafts((prev) =>
      prev.map((craft) =>
        craft.id === id ? { ...craft, isStarred: !craft.isStarred } : craft
      )
    );
  };

  // Handler for syncing inventory
  const handleSyncItem = (id) => {
    const item = crafts.find((c) => c.id === id);
    showToast(`Synced ${item?.name || 'item'} across online channels!`);
  };

  // Shipping label state kept in App so switching tabs doesn't reset it
  const [isLabelPrinted, setIsLabelPrinted] = useState(false);

  // Handler for printing shipping label
  const handlePrintLabel = (orderId) => {
    setIsLabelPrinted(true);
    showToast(`Shipping label for Order #${orderId} generated & sent to printer.`);
  };

  // Handler for forecasting raw materials (placeholder for future AI Assistant)
  const handleForecastClick = () => {};

  // Filter crafts based on live search query (matches name or craftSpecs)
  const filteredCrafts = crafts.filter((craft) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      craft.name.toLowerCase().includes(q) ||
      craft.craftSpecs.toLowerCase().includes(q)
    );
  });

  // Shared navigation handler (Products & AI Assistant pages will be merged from teammates later)
  const handleNavigate = (tabId) => {
    if (tabId === 'products' || tabId === 'assistant') {
      return;
    }
    setActiveTab(tabId);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#222326] flex flex-col font-sans">
      
      {/* 1. TOP HEADER & BRAND NAVIGATION */}
      <Navbar
        t={t}
        artisanName={artisanName}
        studioName={studioName}
        profilePhoto={profilePhoto}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchResults={filteredCrafts}
        onSelectSearchResult={() => {
          setActiveTab('dashboard');
          setTimeout(() => {
            document.getElementById('workbench-focus')?.scrollIntoView({ behavior: 'smooth' });
          }, 50);
        }}
        starredCount={crafts.filter((c) => c.isStarred).length}
        onOpenStarred={() => setIsStarredModalOpen(true)}
        unreadInboxCount={queries.filter((q) => !q.reply).length}
        onOpenInbox={() => setIsCustomerInboxOpen(true)}
        onOpenEditProfile={() => setIsEditProfileOpen(true)}
        onNavigate={handleNavigate}
        onLogout={() => showToast('Logged out successfully!')}
      />

      {/* 2. FLOATING TOAST NOTIFICATION */}
      {toastMessage && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-[#142234] text-white px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium shadow-lg border border-white/10 flex items-center gap-2 animate-in fade-in slide-in-from-top duration-200">
          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 3. MAIN DASHBOARD CONTENT AREA */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-6 sm:space-y-8">
        
        {/* Conditional rendering based on bottom navigation tab */}
        {activeTab === 'dashboard' && (
          <>
            {/* Header: Batch Status & Artisan Greeting */}
            <HeaderGreeting t={t} />

            {/* Two Primary Action Buttons: [AI Virtual Studio] and [✨ Ask AIVA] */}
            <ActionButtons
              t={t}
              onOpenVirtualStudio={() => setIsVirtualStudioOpen(true)}
              onAskAiva={() => {}}
            />

            {/* Studio Metrics Cards: Activity, Catalog & Low Stock Alert */}
            <MetricsSection t={t} crafts={crafts} />

            {/* AI Studio Intelligence Banner */}
            <StudioIntelligenceBanner t={t} onForecastClick={handleForecastClick} />

            {/* Product Overview: Active Crafts Grid */}
            <div id="workbench-focus">
              <WorkbenchFocus
                t={t}
                items={filteredCrafts}
                onSyncItem={handleSyncItem}
                onToggleStar={handleToggleStar}
                onAddPhotos={handleAddProductPhotos}
                onOpenAllItems={() => showToast('Showing all items in your studio catalog.')}
              />
            </div>

            {/* Order Status: Dispatch & Order Management */}
            <FulfillmentQueue
              t={t}
              isLabelPrinted={isLabelPrinted}
              onPrintLabel={handlePrintLabel}
              onViewReview={() => setIsCustomerInboxOpen(true)}
            />
          </>
        )}

        {/* View when user clicks "Settings" tab */}
        {activeTab === 'settings' && (
          <div className="space-y-6 pb-20">
            <div>
              <h2 className="text-2xl font-serif font-bold text-[#1F2429]">
                {t.studioSettings}
              </h2>
              <p className="text-sm text-[#7B776F]">
                {t.studioSettingsSubtitle}
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-[#EFE9DE] p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#FAF5EC]">
                <div>
                  <h4 className="font-semibold text-sm text-[#1F2429]">{t.studioNameLabel}</h4>
                  <p className="text-xs text-[#7B776F]">{t.studioNameDesc}</p>
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!studioNameDraft.trim()) return;
                    setStudioName(studioNameDraft.trim());
                    showToast(`Studio name updated to "${studioNameDraft.trim()}"`);
                  }}
                  className="flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={studioNameDraft}
                    onChange={(e) => setStudioNameDraft(e.target.value)}
                    placeholder="Enter studio name..."
                    className="text-xs bg-[#FAF7F2] border border-[#EFE9DE] rounded-lg px-3 py-1.5 font-medium text-[#1F2429] outline-none focus:ring-2 focus:ring-[#A8422B]/30 w-44 sm:w-52"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#A8422B] hover:bg-[#8E341F] text-white transition-colors"
                  >
                    {t.save}
                  </button>
                </form>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-sm text-[#1F2429]">{t.interfaceLanguage}</h4>
                  <p className="text-xs text-[#7B776F]">{t.interfaceLanguageDesc}</p>
                </div>
                <select
                  value={language}
                  onChange={(e) => {
                    const selectedCode = e.target.value;
                    setLanguage(selectedCode);
                    const langObj = LANGUAGES.find((l) => l.code === selectedCode);
                    showToast(`Language switched to ${langObj?.label || selectedCode}`);
                  }}
                  className="text-xs bg-[#FAF7F2] border border-[#EFE9DE] rounded-lg px-3 py-1.5 font-medium text-[#1F2429] outline-none cursor-pointer"
                >
                  {LANGUAGES.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* 4. MODALS */}
      <NewCraftModal
        isOpen={isNewCraftModalOpen}
        onClose={() => setIsNewCraftModalOpen(false)}
        onAddCraft={handleAddCraft}
      />

      <VirtualStudioModal
        isOpen={isVirtualStudioOpen}
        onClose={() => setIsVirtualStudioOpen(false)}
      />

      <StarredProductsModal
        isOpen={isStarredModalOpen}
        onClose={() => setIsStarredModalOpen(false)}
        starredItems={crafts.filter((c) => c.isStarred)}
        onToggleStar={handleToggleStar}
      />

      <CustomerInboxModal
        isOpen={isCustomerInboxOpen}
        onClose={() => setIsCustomerInboxOpen(false)}
        reviews={reviews}
        queries={queries}
        onReplyReview={handleReplyReview}
        onReplyQuery={handleReplyQuery}
      />

      <EditProfileModal
        isOpen={isEditProfileOpen}
        onClose={() => setIsEditProfileOpen(false)}
        artisanName={artisanName}
        studioName={studioName}
        craftSpecialty={craftSpecialty}
        profilePhoto={profilePhoto}
        onSaveProfile={({
          artisanName: newName,
          studioName: newStudio,
          craftSpecialty: newSpecialty,
          profilePhoto: newPhoto,
        }) => {
          setArtisanName(newName);
          setStudioName(newStudio);
          setStudioNameDraft(newStudio);
          setCraftSpecialty(newSpecialty);
          if (newPhoto) setProfilePhoto(newPhoto);
          showToast('Profile updated!');
        }}
      />

      {/* 5. BOTTOM NAVIGATION BAR */}
      <BottomNav
        t={t}
        activeTab={activeTab}
        onSelectTab={handleNavigate}
      />

    </div>
  );
}

