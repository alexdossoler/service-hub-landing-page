import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { QuoteForm } from './components/QuoteForm';
import { Footer } from './components/Footer';
import { StickyMobileFooter } from './components/StickyMobileFooter';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-dark text-neutral-200 font-sans selection:bg-brand-gold selection:text-black">
      <Header />
      <main>
        <Hero />
        <QuoteForm />
      </main>
      <Footer />
      <StickyMobileFooter />
    </div>
  );
};

export default App;