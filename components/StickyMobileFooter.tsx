import React from 'react';
import { MessageSquare, Calendar } from 'lucide-react';
import { CONTACT_PHONE_HREF, BOOKING_URL } from '../constants';

export const StickyMobileFooter: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 w-full z-50 md:hidden bg-neutral-900 border-t border-neutral-800 p-3 pb-safe">
      <div className="flex gap-3">
        <a 
          href={CONTACT_PHONE_HREF}
          className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-red-800 to-red-700 text-brand-gold font-bold py-3 rounded-lg shadow-lg active:scale-[0.98] transition-transform"
        >
          <MessageSquare className="w-5 h-5" />
          Text Me
        </a>
        <a 
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 bg-neutral-800 text-white font-bold py-3 rounded-lg border border-neutral-700 active:scale-[0.98] transition-transform"
        >
          <Calendar className="w-5 h-5" />
          Book
        </a>
      </div>
    </div>
  );
};