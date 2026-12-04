import React, { useState } from 'react';
import { X, MessageSquareText, Star, Sparkles, Send, CheckCircle2 } from 'lucide-react';

/**
 * CustomerInboxModal Component
 * Lets sellers view customer reviews, feedback, and product queries,
 * and reply directly (with an optional AI-drafted reply helper).
 */
export default function CustomerInboxModal({
  isOpen,
  onClose,
  initialTab = 'reviews',
  reviews,
  queries,
  onReplyReview,
  onReplyQuery,
}) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [replyDrafts, setReplyDrafts] = useState({});

  if (!isOpen) return null;

  const openQueriesCount = queries.filter((q) => !q.reply).length;

  const handleDraftChange = (id, value) => {
    setReplyDrafts((prev) => ({ ...prev, [id]: value }));
  };

  // Generates a polite starter reply for artisans who need help writing
  const handleAiDraft = (id, type, item) => {
    const draft =
      type === 'review'
        ? `Thank you so much, ${item.customer}! I'm thrilled you love your ${item.product}. Every piece is handmade with care—hope to craft for you again soon!`
        : `Hi ${item.customer}! Thanks for reaching out about ${item.product}. Yes, we can definitely help with that—let me know your preferred quantity and timeline!`;
    handleDraftChange(id, draft);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-[#FAF7F2] rounded-3xl w-full max-w-2xl max-h-[88vh] flex flex-col border border-[#EFE9DE] shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="bg-[#142234] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
              <MessageSquareText className="w-4 h-4 text-amber-300" />
            </div>
            <div>
              <h3 className="font-serif font-semibold text-lg">
                Customer Reviews &amp; Queries
              </h3>
              <p className="text-xs text-stone-300">
                4.9 ★ Average Rating • {openQueriesCount} {openQueriesCount === 1 ? 'query' : 'queries'} awaiting reply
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
            onClick={() => setActiveTab('reviews')}
            className={`pb-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors ${
              activeTab === 'reviews'
                ? 'border-[#A8422B] text-[#A8422B]'
                : 'border-transparent text-[#7B776F] hover:text-[#1F2429]'
            }`}
          >
            Reviews &amp; Feedback ({reviews.length})
          </button>
          <button
            onClick={() => setActiveTab('queries')}
            className={`pb-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'queries'
                ? 'border-[#A8422B] text-[#A8422B]'
                : 'border-transparent text-[#7B776F] hover:text-[#1F2429]'
            }`}
          >
            <span>Customer Queries ({queries.length})</span>
            {openQueriesCount > 0 && (
              <span className="bg-[#FAF0EC] text-[#A8422B] text-[10px] font-bold px-2 py-0.5 rounded-full">
                {openQueriesCount} Open
              </span>
            )}
          </button>
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
          {activeTab === 'reviews' &&
            reviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-white rounded-2xl p-4 sm:p-5 border border-[#EFE9DE] space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm text-[#1F2429]">
                        {rev.customer}
                      </span>
                      <span className="text-[11px] text-[#7B776F]">• {rev.date}</span>
                    </div>
                    <p className="text-xs text-[#8A857C] mt-0.5">{rev.product}</p>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>

                <p className="text-xs sm:text-sm italic text-[#4A4742]">
                  &ldquo;{rev.comment}&rdquo;
                </p>

                {rev.reply ? (
                  <div className="bg-[#FAF7F2] rounded-xl p-3 border border-[#EFE9DE] text-xs text-[#5D5952]">
                    <span className="font-semibold text-[#1F2429]">Your reply: </span>
                    {rev.reply}
                  </div>
                ) : (
                  <div className="space-y-2 pt-1">
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={replyDrafts[rev.id] || ''}
                        onChange={(e) => handleDraftChange(rev.id, e.target.value)}
                        placeholder="Write a thank-you reply..."
                        className="flex-1 px-3.5 py-2 rounded-xl border border-[#EFE9DE] bg-[#FAF7F2] text-xs focus:outline-none focus:ring-2 focus:ring-[#A8422B]/30"
                      />
                      <button
                        type="button"
                        onClick={() => handleAiDraft(rev.id, 'review', rev)}
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#142234] text-white text-[11px] font-medium hover:bg-[#1B2F49] shrink-0"
                        title="Generate a polite reply with AIVA"
                      >
                        <Sparkles className="w-3 h-3 text-amber-300" />
                        Draft
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (!replyDrafts[rev.id]?.trim()) return;
                          onReplyReview(rev.id, replyDrafts[rev.id].trim());
                          handleDraftChange(rev.id, '');
                        }}
                        className="p-2 rounded-xl bg-[#A8422B] text-white hover:bg-[#8E341F] shrink-0"
                        title="Send reply"
                      >
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}

          {activeTab === 'queries' &&
            queries.map((q) => (
              <div
                key={q.id}
                className="bg-white rounded-2xl p-4 sm:p-5 border border-[#EFE9DE] space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm text-[#1F2429]">
                        {q.customer}
                      </span>
                      <span className="text-[11px] text-[#7B776F]">• {q.time}</span>
                    </div>
                    <p className="text-xs text-[#8A857C] mt-0.5">Asking about: {q.product}</p>
                  </div>

                  {q.reply ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <CheckCircle2 className="w-3 h-3" />
                      Replied
                    </span>
                  ) : (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#FAF0EC] text-[#A8422B] border border-[#F4DDD2]">
                      Needs Reply
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-[#222326]">{q.question}</p>

                {q.reply ? (
                  <div className="bg-[#FAF7F2] rounded-xl p-3 border border-[#EFE9DE] text-xs text-[#5D5952]">
                    <span className="font-semibold text-[#1F2429]">Your answer: </span>
                    {q.reply}
                  </div>
                ) : (
                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="text"
                      value={replyDrafts[q.id] || ''}
                      onChange={(e) => handleDraftChange(q.id, e.target.value)}
                      placeholder="Answer customer question..."
                      className="flex-1 px-3.5 py-2 rounded-xl border border-[#EFE9DE] bg-[#FAF7F2] text-xs focus:outline-none focus:ring-2 focus:ring-[#A8422B]/30"
                    />
                    <button
                      type="button"
                      onClick={() => handleAiDraft(q.id, 'query', q)}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#142234] text-white text-[11px] font-medium hover:bg-[#1B2F49] shrink-0"
                      title="Generate a helpful answer with AIVA"
                    >
                      <Sparkles className="w-3 h-3 text-amber-300" />
                      Draft
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (!replyDrafts[q.id]?.trim()) return;
                        onReplyQuery(q.id, replyDrafts[q.id].trim());
                        handleDraftChange(q.id, '');
                      }}
                      className="p-2 rounded-xl bg-[#A8422B] text-white hover:bg-[#8E341F] shrink-0"
                      title="Send answer"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            ))}
        </div>

      </div>
    </div>
  );
}

