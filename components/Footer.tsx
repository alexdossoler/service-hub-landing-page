import React from 'react';
import { CONTACT_PHONE, CONTACT_PHONE_HREF, BOOKING_URL } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-black py-12 px-4 border-t border-neutral-900 text-center pb-28 md:pb-12">
      <div className="max-w-4xl mx-auto space-y-6">
        <h3 className="text-xl font-bold text-white">Let's build something great.</h3>
        
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 text-sm text-neutral-400">
          <a href={CONTACT_PHONE_HREF} className="hover:text-brand-gold transition-colors">
            Text: {CONTACT_PHONE}
          </a>
          <span className="hidden md:block text-neutral-700">•</span>
          <a 
            href={BOOKING_URL} 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-brand-gold transition-colors"
          >
            Book Consultation
          </a>
        </div>
        
        <p className="text-xs text-neutral-700 pt-8">
          © {new Date().getFullYear()} Custom Development Services. All rights reserved.
        </p>
      </div>
    </footer>
  );
};