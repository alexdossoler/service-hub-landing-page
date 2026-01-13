import React from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { CONTACT_PHONE, CONTACT_PHONE_HREF, BOOKING_URL } from '../constants';

export const Hero: React.FC = () => {
  return (
    <section className="relative w-full py-12 lg:py-24 px-4 overflow-hidden">
      {/* Background Gradient Blob */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[500px] h-[500px] bg-brand-gold/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        
        {/* Left Column: Text & CTAs */}
        <div className="flex flex-col space-y-8 z-10">
          <div className="space-y-4">
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-extrabold leading-tight tracking-tight text-white">
              I build <span className="text-brand-gold">small-business</span> <br className="hidden lg:block" />
              <span className="text-brand-gold">websites</span> and simple apps
            </h1>
            <p className="text-lg lg:text-xl text-neutral-400 font-medium">
              (booking/forms/payments, SEO, mobile-friendly)
            </p>
          </div>

          <div className="space-y-6">
            {/* Red Ribbon CTA */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-brand-gold to-yellow-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-200"></div>
              <a 
                href={CONTACT_PHONE_HREF}
                className="relative flex items-center justify-center w-full lg:w-auto px-8 py-4 bg-gradient-to-b from-red-800 to-red-950 border border-red-700/50 rounded-lg shadow-2xl hover:translate-y-[-2px] transition-all duration-200"
              >
                <span className="text-2xl lg:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-b from-brand-gold to-yellow-500 uppercase tracking-wide drop-shadow-sm">
                  Text {CONTACT_PHONE}
                </span>
              </a>
            </div>

            <p className="text-neutral-300 text-sm lg:text-base leading-relaxed max-w-lg">
              with what you’re trying to do and your timeline, and I’ll send examples + a quote.
            </p>
          </div>

          {/* Booking Link Section */}
          <div className="pt-4 border-t border-white/10">
            <p className="text-brand-gold font-bold text-lg mb-2">Book:</p>
            <a 
              href={BOOKING_URL} 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex flex-col items-start gap-1 p-4 bg-neutral-900/50 border border-neutral-800 hover:border-brand-gold/50 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-2 text-blue-400 group-hover:text-blue-300 group-hover:underline">
                <span className="font-semibold break-all text-sm md:text-base">{BOOKING_URL}</span>
                <ExternalLink className="w-4 h-4 flex-shrink-0" />
              </div>
              <span className="text-xs text-neutral-500">Opens in new tab</span>
            </a>
          </div>
        </div>

        {/* Right Column: Visual (Laptop Representation) */}
        <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-[500px] flex items-center justify-center">
           {/* Stylized Laptop Container */}
           <div className="relative w-full max-w-lg bg-neutral-800 rounded-xl p-2 shadow-2xl border border-neutral-700">
             {/* Screen Bezel */}
             <div className="relative bg-black rounded-lg overflow-hidden w-full h-full border-4 border-neutral-900">
               {/* Screen Content - Darkened Image */}
               <div className="relative w-full h-full">
                 <img 
                   src="https://picsum.photos/800/600?grayscale" 
                   alt="Developer working on laptop" 
                   className="w-full h-full object-cover opacity-60"
                 />
                 {/* Overlay */}
                 <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col items-center justify-center text-center p-6">
                   <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 drop-shadow-lg">
                     Want More <br/> Customers?
                   </h3>
                   <div className="bg-brand-gold text-black text-xs font-bold px-4 py-2 rounded uppercase tracking-wider">
                     Get Started
                   </div>
                 </div>
               </div>
             </div>
             {/* Laptop Base Hint */}
             <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[120%] h-4 bg-neutral-800 rounded-b-xl shadow-xl -z-10"></div>
           </div>
        </div>

      </div>
    </section>
  );
};