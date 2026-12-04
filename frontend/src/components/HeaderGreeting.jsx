import React from 'react';

/**
 * HeaderGreeting Component
 * Displays the personalized greeting on the left and Batch status pill at top-right.
 */
export default function HeaderGreeting({ t = {} }) {
  return (
    <div className="space-y-1">
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-normal text-[#1F2429] tracking-tight">
        {t.greeting || 'Good morning, Clara!'}
      </h2>
      <p className="text-sm sm:text-base text-[#6F6B63] font-normal">
        {t.greetingSubtitle || "Your studio is all set. Here's what's happening today."}
      </p>
    </div>
  );
}
