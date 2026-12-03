import React from 'react';

/**
 * HeaderGreeting Component
 * Displays the current open batch status and a personalized greeting.
 */
export default function HeaderGreeting({ t = {} }) {
  return (
    <div className="w-full space-y-2 pt-2">
      
      {/* Studio Status: Batch #48 – Ongoing */}
      <div className="flex justify-end">
        <div className="text-xs font-mono font-medium text-[#7B776F] tracking-wide">
          {t.batchOpen || 'Batch #48 – Ongoing'}
        </div>
      </div>

      {/* Main Warm Greeting Header */}
      <div>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-normal text-[#1F2429] tracking-tight">
          {t.greeting || 'Good morning, Clara!'}
        </h2>
        <p className="text-sm sm:text-base text-[#6F6B63] mt-1 font-normal">
          {t.greetingSubtitle || "Your studio is all set. Here's what's happening today."}
        </p>
      </div>

    </div>
  );
}

