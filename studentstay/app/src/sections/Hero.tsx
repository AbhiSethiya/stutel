import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Search, MapPin, Sparkles } from 'lucide-react';
import { getSearchSuggestions } from '../data/properties';
import { heroConfig } from '../config';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';

function useCountUp(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  const hasRun = useRef(false);

  useEffect(() => {
    if (!start || hasRun.current) return;
    hasRun.current = true;

    const startTime = performance.now();
    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);

  return count;
}

interface HeroProps {
  isReady: boolean;
  onSearch?: (query: string) => void;
}

export function Hero({ isReady, onSearch }: HeroProps) {
  // Null check: if config is empty, render nothing
  if (!heroConfig.mainTitle) return null;

  const [phase, setPhase] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    if (searchQuery.trim().length >= 2) {
      const results = getSearchSuggestions(searchQuery);
      setSuggestions(results);
      setShowSuggestions(results.length > 0);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [searchQuery]);

  // phase 0: hidden, 1: bg visible, 2: title, 3: cta, 4: stats counting

  // Build count-up hooks from stats config
  const stat0 = heroConfig.stats[0];
  const stat1 = heroConfig.stats[1];
  const stat2 = heroConfig.stats[2];
  const stat3 = heroConfig.stats[3];
  const count0 = useCountUp(stat0?.value ?? 0, 2000, phase >= 4);
  const count1 = useCountUp(stat1?.value ?? 0, 2200, phase >= 4);
  const count2 = useCountUp(stat2?.value ?? 0, 1800, phase >= 4);
  const count3 = useCountUp(stat3?.value ?? 0, 1900, phase >= 4);
  const counts = [count0, count1, count2, count3];

  useEffect(() => {
    if (!isReady) return;
    // Stagger: bg -> title -> cta -> stats
    const t1 = setTimeout(() => setPhase(1), 100);   // bg reveal
    const t2 = setTimeout(() => setPhase(2), 800);   // title
    const t3 = setTimeout(() => setPhase(3), 1400);  // cta
    const t4 = setTimeout(() => setPhase(4), 2000);  // stats
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, [isReady]);

  const handleSearch = () => {
    if (onSearch && searchQuery.trim()) {
      setShowSuggestions(false);
      onSearch(searchQuery);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setSearchQuery(suggestion);
    setShowSuggestions(false);
    if (onSearch) {
      onSearch(suggestion);
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background with subtle Ken Burns */}
      <div className={`absolute inset-0 transition-opacity duration-[1500ms] ease-out ${phase >= 1 ? 'opacity-100' : 'opacity-0'}`}>
        <img
          src={heroConfig.backgroundImage}
          alt="Student accommodation in Indore"
          fetchPriority="high"
          width="1920"
          height="1080"
          className="absolute inset-0 w-full h-full object-cover hero-kenburns"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom text-center py-32 lg:py-40">
        {/* Script accent */}
        <div className={`transition-all duration-1000 ease-out ${phase >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <span className="font-sans uppercase tracking-[0.25em] text-sm md:text-base font-semibold text-[#D0D5CE]">
            {heroConfig.scriptText}
          </span>
        </div>

        {/* Divider line */}
        <div className={`mx-auto my-6 h-px bg-[#D0D5CE]/30 transition-all duration-1000 ease-out ${phase >= 2 ? 'w-24 opacity-100' : 'w-0 opacity-0'}`} style={{ transitionDelay: '0.2s' }} />

        {/* Main Title */}
        <h1 className={`font-serif text-4xl sm:text-6xl lg:text-[5.5rem] xl:text-[6.5rem] text-wine-100 leading-[1.1] tracking-wide transition-all duration-1000 ease-out ${phase >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '0.3s' }}>
          {heroConfig.mainTitle}
        </h1>

        {/* Search Bar */}
        <div className={`mt-10 md:mt-14 max-w-2xl mx-auto px-4 transition-all duration-1000 ease-out relative z-[100] ${phase >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="bg-[#0a0c08]/60 backdrop-blur-2xl rounded-2xl sm:rounded-full p-2 sm:p-2.5 border border-white/30 shadow-2xl flex flex-col sm:flex-row items-center gap-2 sm:gap-0 relative">
            <div className="flex-1 relative flex items-center w-full px-2 sm:px-4">
              <Search className="w-5 h-5 text-white/60 mr-2 sm:mr-3 shrink-0" />
              <Input
                type="text"
                placeholder="Area or university..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="h-10 sm:h-12 bg-transparent border-none text-white placeholder:text-white/50 focus-visible:ring-0 text-sm sm:text-base w-full shadow-none p-0"
              />
              
              {/* Autocomplete Dropdown */}
              {showSuggestions && (
                <div className="absolute top-[calc(100%+20px)] left-0 right-0 !bg-[#0a0c08] opacity-100 border border-white/20 rounded-2xl shadow-[0_30px_60px_rgba(0,0,0,0.8)] overflow-hidden z-[999] animate-in fade-in slide-in-from-top-4 duration-300">
                  <div className="p-4 border-b border-white/10 bg-white/5 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-gold-400" />
                    <span className="text-[10px] uppercase tracking-widest text-[#D0D5CE]/60 font-bold">Recommended Locations</span>
                  </div>
                  {suggestions.map((suggestion, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="w-full px-6 py-4 text-left text-white hover:text-white hover:bg-gold-500/20 transition-all flex items-center gap-4 group border-b border-white/10 last:border-none relative z-[1000] cursor-pointer"
                    >
                      <MapPin className="w-5 h-5 text-gold-500 group-hover:scale-110 transition-transform" />
                      <span className="text-base font-medium tracking-wide">{suggestion}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <Button
              onClick={handleSearch}
              className="h-12 px-6 sm:px-10 rounded-full bg-gold-500 hover:bg-gold-400 text-wine-900 font-bold transition-all flex-shrink-0"
            >
              Search
            </Button>
          </div>
        </div>

        {/* Quick Filters */}
        <div className="flex flex-wrap justify-center gap-2 mt-4 relative z-[1]">
          {['Near Campus', 'Single Room', 'Shared', 'Instant Book'].map((filter) => (
            <button
              key={filter}
              onClick={() => {
                setSearchQuery(filter);
                handleSearch();
              }}
              className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-gold-500/10 rounded-full text-white/70 hover:text-white text-sm transition-all"
            >
              {filter}
            </button>
          ))}
        </div>

        {/* CTA */}
        {heroConfig.ctaButtonText && (
          <div className={`mt-8 transition-all duration-700 ease-out relative z-[1] ${phase >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <button
              onClick={() => {
                if (onSearch) onSearch('');
              }}
              className="btn-primary rounded-sm inline-flex items-center gap-2 group"
              aria-label={heroConfig.ctaButtonText}
            >
              {heroConfig.ctaButtonText}
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        )}
      </div>

      {/* Stats with count-up */}
      {heroConfig.stats.length > 0 && (
        <div className={`absolute bottom-8 sm:bottom-20 left-0 right-0 z-[1] transition-all duration-1000 ease-out ${phase >= 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="container-custom">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 max-w-4xl mx-auto">
              {heroConfig.stats.map((stat, index) => (
                <div key={index} className={`text-center ${index > 0 ? 'md:border-l border-gold-500/20' : ''}`}>
                  <div className="font-serif text-2xl sm:text-3xl md:text-4xl text-gold-500 mb-1 sm:mb-2 tabular-nums">
                    {counts[index]}{stat.suffix}
                  </div>
                  <div className="text-[10px] sm:text-xs md:text-sm text-white/70 uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#EFE9E1] to-transparent" />

      {/* Side decorative */}
      {heroConfig.decorativeText && (
        <div className={`absolute left-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-4 transition-opacity duration-1000 ${phase >= 3 ? 'opacity-100' : 'opacity-0'}`}>
          <div className="w-px h-20 bg-gradient-to-b from-transparent via-gold-500/50 to-transparent" />
          <span className="text-gold-500 text-xs tracking-widest" style={{ writingMode: 'vertical-lr' }}>{heroConfig.decorativeText}</span>
          <div className="w-px h-20 bg-gradient-to-b from-transparent via-gold-500/50 to-transparent" />
        </div>
      )}
    </section>
  );
}
