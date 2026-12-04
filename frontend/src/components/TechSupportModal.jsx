import React, { useState } from 'react';
import { X, LifeBuoy, Send, CheckCircle2, Clock } from 'lucide-react';

const SUPPORT_CATEGORIES = [
  'Login / Account',
  'Products / Inventory',
  'Orders / Shipping',
  'Images / Upload',
  'Other',
];

/**
 * TechSupportModal Component
 * Lets sellers report technical issues and track their submitted support tickets.
 */
export default function TechSupportModal({
  isOpen,
  onClose,
  tickets = [],
  onSubmitTicket,
}) {
  const [activeTab, setActiveTab] = useState('new'); // 'new' | 'tickets'
  const [category, setCategory] = useState('Products / Inventory');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!subject.trim() || !description.trim()) return;

    setIsSubmitting(true);
    try {
      await onSubmitTicket({
        category,
        subject: subject.trim(),
        description: description.trim(),
      });
      setSubject('');
      setDescription('');
      setActiveTab('tickets');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-[#FAF7F2] rounded-3xl w-full max-w-xl max-h-[88vh] flex flex-col border border-[#EFE9DE] shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="bg-[#142234] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
              <LifeBuoy className="w-4 h-4 text-amber-300" />
            </div>
            <div>
              <h3 className="font-serif font-semibold text-lg">
                Seller Tech Support
              </h3>
              <p className="text-xs text-stone-300">
                Report any website or account issue — we&apos;re here to help
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-stone-300 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[#EFE9DE] bg-white px-6 pt-3 gap-6">
          <button
            type="button"
            onClick={() => setActiveTab('new')}
            className={`pb-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors ${
              activeTab === 'new'
                ? 'border-[#A8422B] text-[#A8422B]'
                : 'border-transparent text-[#7B776F] hover:text-[#1F2429]'
            }`}
          >
            Report an Issue
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('tickets')}
            className={`pb-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors ${
              activeTab === 'tickets'
                ? 'border-[#A8422B] text-[#A8422B]'
                : 'border-transparent text-[#7B776F] hover:text-[#1F2429]'
            }`}
          >
            My Tickets ({tickets.length})
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {activeTab === 'new' ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#7B776F] mb-1">
                  Issue Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#EFE9DE] bg-white text-sm text-[#1F2429] focus:outline-none focus:ring-2 focus:ring-[#A8422B]/30"
                >
                  {SUPPORT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#7B776F] mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Unable to upload product photo"
                  className="w-full px-4 py-2.5 rounded-xl border border-[#EFE9DE] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#A8422B]/30"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#7B776F] mb-1">
                  Describe the Issue
                </label>
                <textarea
                  required
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Tell us what happened and which page you were on..."
                  className="w-full px-4 py-2.5 rounded-xl border border-[#EFE9DE] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#A8422B]/30 resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#EFE9DE]">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-full text-xs font-semibold text-[#7B776F] hover:bg-stone-200/50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full text-xs font-semibold bg-[#A8422B] hover:bg-[#8E341F] disabled:opacity-50 text-white shadow-sm transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  {isSubmitting ? 'Submitting...' : 'Submit Ticket'}
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-3">
              {tickets.length === 0 ? (
                <div className="text-center py-10 space-y-2">
                  <LifeBuoy className="w-8 h-8 text-[#C4BCB0] mx-auto" />
                  <p className="text-sm font-medium text-[#1F2429]">
                    No support tickets yet
                  </p>
                  <p className="text-xs text-[#7B776F]">
                    If you run into any issue, report it in the first tab.
                  </p>
                </div>
              ) : (
                tickets.map((ticket) => (
                  <div
                    key={ticket.id || ticket._id}
                    className="bg-white rounded-2xl p-4 border border-[#EFE9DE] space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[11px] font-semibold text-[#A8422B] uppercase tracking-wider">
                          {ticket.category}
                        </span>
                        <h4 className="font-semibold text-sm text-[#1F2429] mt-0.5">
                          {ticket.subject}
                        </h4>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold shrink-0 ${
                          ticket.status === 'Resolved'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-[#FAF0EC] text-[#A8422B] border border-[#F4DDD2]'
                        }`}
                      >
                        {ticket.status === 'Resolved' ? (
                          <CheckCircle2 className="w-3 h-3" />
                        ) : (
                          <Clock className="w-3 h-3" />
                        )}
                        {ticket.status || 'Open'}
                      </span>
                    </div>
                    <p className="text-xs text-[#5D5952] leading-relaxed">
                      {ticket.description}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

