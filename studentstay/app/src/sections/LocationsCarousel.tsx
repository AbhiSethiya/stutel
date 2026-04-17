import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { locationsCarouselConfig } from '../config';



export function LocationsCarousel() {
  // Null check: if config is empty, render nothing
  if (!locationsCarouselConfig.mainTitle || locationsCarouselConfig.slides.length === 0) return null;

  const navigate = useNavigate();
  const slides = locationsCarouselConfig.slides;

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [photoUrls, setPhotoUrls] = useState<Record<string, string>>({});
  const sectionRef = useRef<HTMLDivElement>(null);

  // Fetch dynamic photos for universities
  useEffect(() => {
    const fetchPhotos = async () => {
      const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
      if (!apiKey) return;

      const newPhotoUrls: Record<string, string> = {};
      
      for (const slide of slides) {
        try {
          // Search for the place to get the first photo reference
          const searchRes = await fetch(`https://places.googleapis.com/v1/places:searchText`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'X-Goog-Api-Key': apiKey,
              'X-Goog-FieldMask': 'places.photos',
              'Referer': 'http://localhost:5173'
            },
            body: JSON.stringify({ 
              textQuery: `${slide.title} Indore`, 
              maxResultCount: 1 
            })
          });
          const searchData = await searchRes.json();
          const photoName = searchData.places?.[0]?.photos?.[0]?.name;

          if (photoName) {
            // Get the actual photo media URL
            const photoUrl = `https://places.googleapis.com/v1/${photoName}/media?key=${apiKey}&maxWidthPx=1000`;
            newPhotoUrls[slide.title] = photoUrl;
          }
        } catch (error) {
          console.error(`Failed to fetch photo for ${slide.title}:`, error);
        }
      }
      setPhotoUrls(newPhotoUrls);
    };

    fetchPhotos();
  }, [slides]);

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

  const goToSlide = (index: number, dir: 'next' | 'prev' = 'next') => {
    if (isAnimating) return;
    setIsAnimating(true);
    setDirection(dir);
    setCurrentSlide(index);
    setTimeout(() => setIsAnimating(false), 600);
  };

  const nextSlide = () => {
    goToSlide((currentSlide + 1) % slides.length, 'next');
  };

  const prevSlide = () => {
    goToSlide((currentSlide - 1 + slides.length) % slides.length, 'prev');
  };

  // Auto-advance slides
  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [currentSlide]);

  return (
    <section
      id="cities"
      ref={sectionRef}
      className="py-24 bg-[#EFE9E1] overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(45deg, #d2a855 25%, transparent 25%), linear-gradient(-45deg, #d2a855 25%, transparent 25%)`,
          backgroundSize: '60px 60px',
          backgroundPosition: '0 0, 30px 0'
        }} />
      </div>

      <div className="container-custom relative">
        {/* Section Header */}
        <div className="fade-up text-center mb-12">
          <span className="font-script text-3xl text-gold-400 block mb-2">{locationsCarouselConfig.scriptText}</span>
          <span className="text-gold-500 text-xs uppercase tracking-[0.2em] mb-4 block">
            {locationsCarouselConfig.subtitle}
          </span>
          <h2 className="font-serif text-h1 text-wine-900">
            {locationsCarouselConfig.mainTitle}
          </h2>
        </div>

        {/* Carousel */}
        <div className="slide-in-left" style={{ transitionDelay: '0.1s' }}>
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-0 items-stretch">
            {/* Image Side with Ken Burns */}
            <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[500px] rounded-lg lg:rounded-r-none overflow-hidden">
              {slides.map((slide, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-all duration-600 ease-out ${
                    index === currentSlide
                      ? 'opacity-100 scale-100 z-10'
                      : index === (currentSlide - 1 + slides.length) % slides.length && direction === 'next'
                        ? 'opacity-0 -translate-x-full z-0'
                        : index === (currentSlide + 1) % slides.length && direction === 'prev'
                          ? 'opacity-0 translate-x-full z-0'
                          : 'opacity-0 z-0'
                  }`}
                >
                  <img
                    src={photoUrls[slide.title] || slide.image || 'https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&q=80&w=1200'}
                    alt={`${slide.title} - ${slide.description}`}
                    loading="lazy"
                    className={`w-full h-full object-cover transition-opacity duration-1000 ${!photoUrls[slide.title] && !slide.image ? 'opacity-50' : 'opacity-100'}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
              ))}

              {/* Navigation Arrows */}
              <div className="absolute bottom-6 left-6 flex gap-4 z-30">
                <button
                  onClick={prevSlide}
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gold-500/20 backdrop-blur-md border border-gold-500/40 flex items-center justify-center text-wine-900 hover:bg-gold-500 hover:border-gold-500 transition-all duration-300 active:scale-90 cursor-pointer pointer-events-auto"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={nextSlide}
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gold-500/20 backdrop-blur-md border border-gold-500/40 flex items-center justify-center text-wine-900 hover:bg-gold-500 hover:border-gold-500 transition-all duration-300 active:scale-90 cursor-pointer pointer-events-auto"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              {/* Slide Indicators */}
              <div className="absolute bottom-6 right-6 flex gap-2.5 z-30">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index, index > currentSlide ? 'next' : 'prev')}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer pointer-events-auto ${
                      index === currentSlide
                        ? 'w-10 bg-gold-500'
                        : 'w-4 bg-white/40 hover:bg-white/60'
                    }`}
                    aria-label={`Go to slide ${index + 1}: ${slides[index].title}`}
                  />
                ))}
              </div>
            </div>

            {/* Content Side */}
            <div className="lg:bg-gold-500/5 lg:border-y lg:border-r lg:border-gold-500/10 lg:rounded-r-lg p-8 lg:p-12 flex flex-col justify-center relative overflow-hidden">
              {slides.map((slide, index) => (
                <div
                  key={index}
                  className={`transition-all duration-500 ${
                    index === currentSlide
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-4 absolute'
                  }`}
                  style={{ display: index === currentSlide ? 'block' : 'none' }}
                >
                  {/* Location Tag */}
                  {locationsCarouselConfig.locationTag && (
                    <div className="flex items-center gap-2 text-gold-500 text-sm mb-4">
                      <MapPin className="w-4 h-4" />
                      <span>{locationsCarouselConfig.locationTag}</span>
                    </div>
                  )}

                  {/* Title */}
                  <h3 className="font-serif text-h3 text-wine-900 mb-2">
                    {slide.title}
                  </h3>
                  <p className="text-wine-900/70 text-lg mb-6">
                    {slide.subtitle}
                  </p>

                  {/* Area Stats */}
                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="font-serif text-5xl lg:text-6xl text-gold-500">
                      {slide.area}
                    </span>
                    <span className="text-wine-900/70 text-lg">{slide.unit}</span>
                  </div>

                  {/* Description */}
                  <p className="text-wine-900/75 leading-relaxed mb-8">
                    {slide.description}
                  </p>

                   {/* CTA */}
                  <div className="mt-8 flex justify-center lg:justify-start relative z-10">
                    <button
                      onClick={() => navigate(`/properties?q=${encodeURIComponent(slide.title)}`)}
                      className="btn-dark rounded-sm w-full sm:w-auto py-4 sm:py-3 active:scale-95 transition-transform"
                      aria-label={`View Properties near ${slide.title}`}
                    >
                      View Properties
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Slide Counter */}
        <div className="fade-up mt-8 flex justify-center lg:justify-start" style={{ transitionDelay: '0.2s' }}>
          <div className="flex items-center gap-4 text-sm">
            <span className="font-serif text-2xl text-gold-500">
              {String(currentSlide + 1).padStart(2, '0')}
            </span>
            <div className="w-12 h-px bg-white/30" />
            <span className="text-wine-900/60">
              {String(slides.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
