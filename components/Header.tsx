import React from 'react';
import { Smartphone } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="w-full py-4 px-6 border-b border-white/10 bg-neutral-950/80 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-brand-gold p-1.5 rounded-lg">
            <Smartphone className="w-5 h-5 text-black" />
          </div>
          <span className="font-bold text-lg tracking-tight text-white">
            Websites <span className="text-brand-gold">+</span> Simple Apps
          </span>
        </div>
      </div>
    </header>
  );
};