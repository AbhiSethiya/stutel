import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { scrollToTopConfig } from '../config';

export function ScrollToTop() {
  // Null check: if config is empty, render nothing
  if (!scrollToTopConfig.ariaLabel) return null;

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      onClick={scrollToTop}
      aria-label={scrollToTopConfig.ariaLabel}
      className={`fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-[500] w-12 h-12 rounded-full bg-gold-500 text-wine-900 flex items-center justify-center shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-gold-400/20 backdrop-blur-sm transition-all duration-300 hover:bg-gold-400 hover:scale-110 active:scale-95 ${
        isVisible
          ? 'opacity-100 translate-y-0 cursor-pointer lg:pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}
