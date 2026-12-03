import React, { useState } from 'react';
import { X, Sparkles, Send, Bot, User } from 'lucide-react';

/**
 * AskAivaModal Component
 * Interactive chat modal simulating AIVA: the AI business assistant for craft makers.
 */
export default function AskAivaModal({ isOpen, onClose }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'aiva',
      text: "Hello Clara! I'm AIVA, your studio intelligence assistant. Your weekend pottery sales have picked up significantly. How can I help your studio today?",
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  if (!isOpen) return null;

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: inputText,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI response based on studio context
    setTimeout(() => {
      let replyText = "Based on your current stock and recent batch turnover, I recommend ordering 50 lbs of Oregon Red Clay by Thursday to meet weekend demand.";
      if (userMessage.text.toLowerCase().includes('price') || userMessage.text.toLowerCase().includes('pricing')) {
        replyText = "For hand-thrown stoneware mugs, current artisan market comps range from $42 to $48. Your $44 pricing hits the sweet spot with a 68% gross margin.";
      } else if (userMessage.text.toLowerCase().includes('kiln') || userMessage.text.toLowerCase().includes('mug')) {
        replyText = "You only have 2 Speckled Terracotta Mugs remaining in stock. I recommend running Kiln #2 for a bisque firing by tomorrow evening.";
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'aiva',
          text: replyText,
        },
      ]);
      setIsTyping(false);
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-[#FAF7F2] rounded-3xl w-full max-w-xl h-[560px] flex flex-col border border-[#EFE9DE] shadow-2xl overflow-hidden animate-in fade-in duration-150">
        
        {/* Modal Header */}
        <div className="bg-[#142234] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif font-semibold text-base">AIVA Studio Assistant</h3>
                <span className="text-[10px] bg-amber-400/20 text-amber-300 px-1.5 py-0.5 rounded-full uppercase tracking-wider font-mono">
                  Model 2.4
                </span>
              </div>
              <p className="text-[11px] text-stone-300">
                Connected to Kiln &amp; Loom telemetry
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-stone-300 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Message History */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4 text-sm">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 ${
                msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
              }`}
            >
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs shrink-0 ${
                  msg.sender === 'user'
                    ? 'bg-[#A8422B] text-white'
                    : 'bg-[#142234] text-amber-300'
                }`}
              >
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div
                className={`max-w-[78%] px-4 py-2.5 rounded-2xl ${
                  msg.sender === 'user'
                    ? 'bg-[#A8422B] text-white rounded-tr-none'
                    : 'bg-white border border-[#EFE9DE] text-[#222326] rounded-tl-none shadow-sm'
                }`}
              >
                <p className="text-xs sm:text-sm leading-relaxed">{msg.text}</p>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-xs text-[#7B776F] italic pl-10">
              <span className="w-2 h-2 rounded-full bg-stone-400 animate-pulse"></span>
              AIVA is analyzing studio trends...
            </div>
          )}
        </div>

        {/* Suggested Quick Prompts */}
        <div className="px-5 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar border-t border-[#EFE9DE] bg-[#F7F2E9]">
          <button
            onClick={() => setInputText("What's the optimal price for my mugs?")}
            className="text-[11px] whitespace-nowrap px-3 py-1 bg-white hover:bg-stone-50 rounded-full border border-stone-200 text-stone-700 transition-colors"
          >
            💰 Pricing advice
          </button>
          <button
            onClick={() => setInputText("Forecast clay batch restock")}
            className="text-[11px] whitespace-nowrap px-3 py-1 bg-white hover:bg-stone-50 rounded-full border border-stone-200 text-stone-700 transition-colors"
          >
            📦 Restock schedule
          </button>
          <button
            onClick={() => setInputText("How are my weekend sales trending?")}
            className="text-[11px] whitespace-nowrap px-3 py-1 bg-white hover:bg-stone-50 rounded-full border border-stone-200 text-stone-700 transition-colors"
          >
            📈 Weekend velocity
          </button>
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="p-4 bg-white border-t border-[#EFE9DE] flex items-center gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Ask AIVA about crafts, pricing, clay restock..."
            className="flex-1 px-4 py-2.5 rounded-full border border-[#EFE9DE] bg-[#FAF7F2] text-sm focus:outline-none focus:ring-2 focus:ring-[#142234]/30"
          />
          <button
            type="submit"
            className="w-10 h-10 rounded-full bg-[#142234] hover:bg-[#1B2F49] text-white flex items-center justify-center transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>
    </div>
  );
}

