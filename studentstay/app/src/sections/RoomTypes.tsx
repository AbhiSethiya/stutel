import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Sparkles, Shield, Clock, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { roomTypesConfig } from '../config';

// Icon lookup map for dynamic icon resolution from config strings
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Home, Sparkles, Shield, Clock,
};



export function RoomTypes() {
  // Null check: if config is empty, render nothing
  if (!roomTypesConfig.mainTitle || roomTypesConfig.roomTypes.length === 0) return null;

  const navigate = useNavigate();

  const [activeRoom, setActiveRoom] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -10% 0px' }
    );

    const elements = sectionRef.current?.querySelectorAll('.fade-up, .slide-in-left, .slide-in-right');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const roomTypes = roomTypesConfig.roomTypes;
  const features = roomTypesConfig.features;
  const quote = roomTypesConfig.quote;
  const room = roomTypes[activeRoom];

  const nextRoom = () => setActiveRoom((prev) => (prev + 1) % roomTypes.length);
  const prevRoom = () => setActiveRoom((prev) => (prev - 1 + roomTypes.length) % roomTypes.length);

  // Swipe logic
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;
    if (isLeftSwipe) nextRoom();
    if (isRightSwipe) prevRoom();
  };

  return (
    <section
      id="room-types"
      ref={sectionRef}
      className="section-padding relative overflow-hidden"
    >
      {/* Subtle Texture Overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #d2a855 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container-custom relative">
        {/* Section Title */}
        <div className="fade-up text-center mb-16">
          <span className="font-script text-3xl text-gold-400 block mb-2">{roomTypesConfig.scriptText}</span>
          <span className="text-gold-500 text-xs uppercase tracking-[0.2em] mb-4 block">
            {roomTypesConfig.subtitle}
          </span>
          <h2 className="font-serif text-h1 text-wine-900">{roomTypesConfig.mainTitle}</h2>
        </div>

        {/* Tabs */}
        <div className="fade-up flex justify-center gap-3 mb-12 sm:mb-16 flex-wrap relative z-40" style={{ transitionDelay: '0.1s' }}>
          {roomTypes.map((r, i) => (
            <button
              key={r.id}
              onClick={(e) => {
                e.stopPropagation();
                setActiveRoom(i);
              }}
              className={`px-5 sm:px-8 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm font-bold tracking-tight transition-all duration-500 ${
                i === activeRoom
                  ? 'bg-gold-500 text-white shadow-xl scale-105'
                  : 'bg-white/50 text-wine-900/40 hover:bg-white hover:text-wine-900 border border-gold-500/5 hover:border-gold-500/20'
              }`}
            >
              {r.name}
            </button>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 items-center">
          {/* Left: Info */}
          <div className="slide-in-left lg:col-span-1 order-2 lg:order-1 relative z-30">
            {/* Price + Name */}
            <div className="mb-8 p-6 lg:p-0 bg-white/30 lg:bg-transparent rounded-2xl backdrop-blur-sm lg:backdrop-blur-none border border-white/50 lg:border-none shadow-sm lg:shadow-none">
              <div className="flex flex-col gap-2 mb-3">
                <div>
                  <h2 className="font-serif text-h3 text-wine-900 leading-tight transition-all duration-500">{room.name}</h2>
                  <span className="font-script text-xl text-gold-400">{room.subtitle}</span>
                </div>
                <div className="font-serif text-2xl text-gold-500/80 leading-none">{room.year}</div>
              </div>
              <div className="w-16 h-px bg-gold-500 mt-4" />
            </div>

            {/* Description */}
            <p className="text-wine-900/85 leading-relaxed mb-4 min-h-[4.5rem]">{room.description}</p>
            <p className="text-wine-900/65 leading-relaxed text-sm mb-8">{room.suitability}</p>

            {/* Room Specs */}
            <div className="flex gap-4 sm:gap-6 mb-8 flex-wrap">
              <div>
                <div className="font-serif text-lg sm:text-2xl text-gold-500 whitespace-nowrap">{room.size}</div>
                <div className="text-[11px] text-wine-900/50 uppercase tracking-wider mt-1">Size</div>
              </div>
              <div className="w-px bg-gold-500/10 hidden sm:block" />
              <div>
                <div className="font-serif text-lg sm:text-xl text-gold-500 whitespace-nowrap">{room.bathroomType}</div>
                <div className="text-[11px] text-wine-900/50 uppercase tracking-wider mt-1">Bathroom</div>
              </div>
              <div className="w-px bg-gold-500/10 hidden sm:block" />
              <div>
                <div className="font-serif text-lg sm:text-xl text-gold-500 whitespace-nowrap">{room.occupancy}</div>
                <div className="text-[11px] text-wine-900/50 uppercase tracking-wider mt-1">Occupancy</div>
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={() => navigate('/properties')}
              className="btn-primary rounded-full flex items-center gap-2 group mt-4 shadow-lg active:scale-95"
              aria-label="Explore Properties"
            >
              Explore Properties
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          {/* Center: Image */}
          <div 
            className="lg:col-span-1 order-1 lg:order-2 flex justify-center relative z-20 py-8 lg:py-0 cursor-pointer group/image active:scale-[0.98] transition-transform duration-300"
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
            onClick={nextRoom}
          >
            <div className="relative mx-auto" style={{ width: 'min(100%, 340px)', height: 'min(480px, 60vh)' }}>
              {/* Glow */}
              <div className={`absolute inset-0 flex items-center justify-center pointer-events-none`}>
                <div className={`w-64 h-64 ${room.glowColor} rounded-full blur-[80px] transition-colors duration-1000 opacity-60`} />
              </div>

              {/* Images */}
              {roomTypes.map((r, i) => (
                <div
                  key={r.id}
                  className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                    i === activeRoom
                      ? 'opacity-100 scale-100 translate-y-0 translate-z-0'
                      : i < activeRoom
                        ? 'opacity-0 scale-90 -translate-y-12 pointer-events-none'
                        : 'opacity-0 scale-90 translate-y-12 pointer-events-none'
                  }`}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <img
                    src={r.image}
                    alt={`${r.name} - ${r.subtitle} ${r.year}`}
                    loading={i === 0 ? undefined : 'lazy'}
                    width="340"
                    height="480"
                    style={r.filter ? { filter: r.filter } : undefined}
                    className="w-full h-full object-cover rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-white/20"
                  />
                  {/* Floating badge */}
                  {i === activeRoom && (
                    <div className="absolute top-4 right-4 bg-gold-500 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg animate-fade-in">
                      Top Choice
                    </div>
                  )}
                </div>
              ))}

              {/* Mobile Swipe Hint */}
              <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 lg:hidden font-sans uppercase tracking-[0.3em] text-[8px]">
                <div className="flex gap-4">
                  <ChevronLeft className="w-3 h-3 animate-pulse" />
                  <span>Swipe or Tap</span>
                  <ChevronRight className="w-3 h-3 animate-pulse" />
                </div>
              </div>
            </div>
          </div>


          {/* Right: Features + Quote */}
          <div className="slide-in-right lg:col-span-1 order-3">
            <div className="space-y-6">
              {features.map((feature) => {
                const IconComponent = iconMap[feature.icon] || Home;
                return (
                  <div
                    key={feature.title}
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-lg bg-gold-500/5 border border-gold-500/10 flex items-center justify-center flex-shrink-0 group-hover:border-gold-500/30 transition-colors">
                      <IconComponent className="w-5 h-5 text-gold-500" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg text-wine-900 mb-1">{feature.title}</h3>
                      <p className="text-sm text-wine-900/65 leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quote */}
            {quote.text && (
              <div className="mt-10 p-6 bg-white/[0.2] rounded-lg border-l-2 border-gold-500/50 backdrop-blur-sm">
                {quote.prefix && <p className="font-script text-2xl text-gold-600 mb-2">{quote.prefix}</p>}
                <p className="text-wine-900/80 text-sm italic leading-relaxed font-medium">
                  "{quote.text}"
                </p>
                {quote.attribution && <p className="text-gold-600 text-xs mt-3 font-semibold">— {quote.attribution}</p>}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
