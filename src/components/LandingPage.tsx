import React, { useRef, useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { motion, AnimatePresence } from 'motion/react';

export const LandingPage: React.FC = () => {
  const { products, navigateTo, setSelectedCategory, setSelectedGenders, resetAllFilters } = useStore();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  // Curated lists
  const freshDrops = products.filter(p => p.is_fresh_drop);
  const trendingShoes = products.filter(p => p.is_trending);

  // References for horizontal scrolling carousels
  const sportScrollRef = useRef<HTMLDivElement>(null);
  const dropsScrollRef = useRef<HTMLDivElement>(null);
  const trendingScrollRef = useRef<HTMLDivElement>(null);

  const scroll = (ref: React.RefObject<HTMLDivElement | null>, direction: 'left' | 'right') => {
    if (ref.current) {
      const scrollAmount = 340; // Card width + gap
      ref.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const slides = [
    {
      subtitle: "Retro Classics Reborn",
      title: "DON'T PLAY BY THE BOOK",
      description: "Vintage athletic designs tailored for contemporary performance. Built to withstand your daily grind with immaculate responsive comfort.",
      image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1600&auto=format&fit=crop",
      primaryBtnText: "Shop Lifestyle",
      onClickPrimary: () => {
        resetAllFilters();
        setSelectedGenders([]);
        setSelectedCategory('Lifestyle');
        navigateTo('products');
      },
      secondaryBtnText: "Explore All",
      onClickSecondary: () => {
        resetAllFilters();
        setSelectedGenders([]);
        setSelectedCategory('All');
        navigateTo('products');
      }
    },
    {
      subtitle: "Engineered for Velocity",
      title: "PUSH YOUR LIMITS",
      description: "Ultra-responsive cushioning meets lightweight athletic engineering. Elevate your everyday run with next-generation speed and energy return.",
      image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=1600&auto=format&fit=crop",
      primaryBtnText: "Shop Running",
      onClickPrimary: () => {
        resetAllFilters();
        setSelectedGenders([]);
        setSelectedCategory('Running');
        navigateTo('products');
      },
      secondaryBtnText: "Explore All",
      onClickSecondary: () => {
        resetAllFilters();
        setSelectedGenders([]);
        setSelectedCategory('All');
        navigateTo('products');
      }
    },
    {
      subtitle: "Maximum Elevation & Grip",
      title: "OWN THE COURT",
      description: "Superior lockdown control, robust cushioning, and outstanding multidirectional traction built for players who dominate.",
      image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=1600&auto=format&fit=crop",
      primaryBtnText: "Shop Basketball",
      onClickPrimary: () => {
        resetAllFilters();
        setSelectedGenders([]);
        setSelectedCategory('Basketball');
        navigateTo('products');
      },
      secondaryBtnText: "Explore All",
      onClickSecondary: () => {
        resetAllFilters();
        setSelectedGenders([]);
        setSelectedCategory('All');
        navigateTo('products');
      }
    }
  ];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length, isPlaying]);

  const sportsList = [
    {
      name: 'Running',
      image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=600&auto=format&fit=crop',
      tagline: 'Feel the speed. Soft cushioning for long runs.'
    },
    {
      name: 'Football',
      image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=600&auto=format&fit=crop',
      tagline: 'Unleash elite control and precision on the pitch.'
    },
    {
      name: 'Basketball',
      image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=600&auto=format&fit=crop',
      tagline: 'Launch from anywhere with explosive responsiveness.'
    },
    {
      name: 'Gym & Training',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop',
      tagline: 'Structured stability to power your heaviest lifts.'
    }
  ];

  return (
    <div className="bg-white text-black pb-16" id="landing-page">
      {/* 1. OFF-WHITE ATHLETIC BANNER */}
      <div className="bg-[#f5f5f5] text-center py-2.5 px-4 text-xs font-semibold" id="promo-banner">
        <p>Save Up to 40% On Selected Items. <span className="underline cursor-pointer" onClick={() => navigateTo('home')}>Shop All Our Promotions</span></p>
      </div>

      {/* 2. HERO BANNER */}
      <div className="w-full relative overflow-hidden bg-black group/hero" id="hero-banner-section">
        <div className="relative w-full h-[300px] sm:h-[450px] md:h-[620px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="absolute inset-0 w-full h-full"
            >
              <img 
                src={slides[currentSlide].image} 
                alt={slides[currentSlide].title} 
                className="absolute inset-0 w-full h-full object-cover opacity-85 object-center scale-105"
                referrerPolicy="no-referrer"
              />
              
              {/* Bottom center text overlay */}
              <div className="absolute inset-x-0 bottom-12 flex flex-col items-center text-center px-6 z-10 text-white">
                <span className="text-xs font-bold tracking-widest uppercase mb-2">
                  {slides[currentSlide].subtitle}
                </span>
                <h2 className="text-4xl md:text-6xl font-black italic tracking-tighter uppercase mb-4" style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif' }}>
                  {slides[currentSlide].title}
                </h2>
                <p className="text-xs md:text-sm max-w-lg mb-6 text-gray-200 leading-relaxed font-medium">
                  {slides[currentSlide].description}
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <button 
                    onClick={slides[currentSlide].onClickPrimary}
                    className="bg-white hover:bg-gray-200 text-black font-bold text-xs md:text-sm px-6 py-3 rounded-full cursor-pointer shadow-lg hover:scale-105 transition-all"
                  >
                    {slides[currentSlide].primaryBtnText}
                  </button>
                  <button 
                    onClick={slides[currentSlide].onClickSecondary}
                    className="bg-transparent border border-white hover:bg-white/10 text-white font-bold text-xs md:text-sm px-6 py-3 rounded-full cursor-pointer shadow-lg hover:scale-105 transition-all"
                  >
                    {slides[currentSlide].secondaryBtnText}
                  </button>
                </div>
              </div>
              {/* Soft dark vignette gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none" />
            </motion.div>
          </AnimatePresence>

          {/* Left Arrow Button (Subtle & Small) */}
          <button
            onClick={() => handlePrev()}
            className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-20 bg-black/30 hover:bg-black/60 text-white/80 hover:text-white p-2 rounded-full backdrop-blur-xs transition-all cursor-pointer opacity-0 group-hover/hero:opacity-100 focus:opacity-100 shadow-md"
            aria-label="Previous slide"
          >
            <ChevronLeft size={16} />
          </button>

          {/* Right Arrow Button (Subtle & Small) */}
          <button
            onClick={() => handleNext()}
            className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-20 bg-black/30 hover:bg-black/60 text-white/80 hover:text-white p-2 rounded-full backdrop-blur-xs transition-all cursor-pointer opacity-0 group-hover/hero:opacity-100 focus:opacity-100 shadow-md"
            aria-label="Next slide"
          >
            <ChevronRight size={16} />
          </button>

          {/* Dots, Stop, and Navigation Central Controller at the bottom */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center space-x-3 z-20 bg-black/40 px-3 py-1.5 rounded-full backdrop-blur-sm border border-white/10">
            {/* Prev icon */}
            <button
              onClick={() => handlePrev()}
              className="text-white/60 hover:text-white transition-colors cursor-pointer p-0.5"
              aria-label="Previous slide"
            >
              <ChevronLeft size={14} />
            </button>

            {/* Stop/Play Button */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="text-white/60 hover:text-white transition-colors cursor-pointer p-0.5"
              aria-label={isPlaying ? "Stop autoplay" : "Start autoplay"}
            >
              {isPlaying ? <Pause size={12} /> : <Play size={12} />}
            </button>

            {/* Dots */}
            <div className="flex space-x-1.5 items-center">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                    currentSlide === index ? 'bg-white scale-125' : 'bg-white/40 hover:bg-white/65'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Next icon */}
            <button
              onClick={() => handleNext()}
              className="text-white/60 hover:text-white transition-colors cursor-pointer p-0.5"
              aria-label="Next slide"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* 3. FRESH DROPS SECTION (image_7.png) */}
      <section className="px-6 md:px-12 mt-16" id="fresh-drops-section">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl md:text-2xl font-bold tracking-tight text-black">Fresh Drops</h2>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => scroll(dropsScrollRef, 'left')}
              className="p-2 border border-gray-200 rounded-full hover:bg-[#f5f5f5] cursor-pointer transition-colors"
              aria-label="Scroll left"
            >
              <ArrowLeft size={16} />
            </button>
            <button 
              onClick={() => scroll(dropsScrollRef, 'right')}
              className="p-2 border border-gray-200 rounded-full hover:bg-[#f5f5f5] cursor-pointer transition-colors"
              aria-label="Scroll right"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div 
          ref={dropsScrollRef}
          className="flex space-x-6 overflow-x-auto scrollbar-none pb-4 pr-12 snap-x"
          style={{ scrollSnapType: 'x mandatory' }}
        >
          {freshDrops.map((product) => (
            <div 
              key={product.id}
              onClick={() => navigateTo('product', product.id)}
              className="min-w-[280px] sm:min-w-[320px] w-[320px] snap-start flex flex-col group cursor-pointer"
              id={`fresh-drop-card-${product.id}`}
            >
              <div className="aspect-square w-full rounded-xl overflow-hidden bg-[#f6f6f6] relative mb-3 border border-gray-100">
                <img 
                  src={product.images[0]} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                {product.is_trending && (
                  <span className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded">
                    TRENDING
                  </span>
                )}
              </div>
              <div className="flex flex-col">
                <h3 className="font-bold text-sm text-[#111111] group-hover:underline">{product.name}</h3>
                <p className="text-xs text-[#757575] mt-0.5">{product.category}</p>
                <p className="text-xs text-[#757575]">{product.colors.length} Color{product.colors.length > 1 ? 's' : ''}</p>
                <p className="font-bold text-sm text-[#111111] mt-2">
                  Rp {product.price.toLocaleString('id-ID')}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. SHOP BY SPORT SECTION (image_6.png) */}
      <section className="px-6 md:px-12 mt-16" id="shop-by-sport-section">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl md:text-2xl font-bold tracking-tight text-black">Shop By Sport</h2>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => scroll(sportScrollRef, 'left')}
              className="p-2 border border-gray-200 rounded-full hover:bg-[#f5f5f5] cursor-pointer transition-colors"
              aria-label="Scroll left"
            >
              <ArrowLeft size={16} />
            </button>
            <button 
              onClick={() => scroll(sportScrollRef, 'right')}
              className="p-2 border border-gray-200 rounded-full hover:bg-[#f5f5f5] cursor-pointer transition-colors"
              aria-label="Scroll right"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Horizontal sports carousel */}
        <div 
          ref={sportScrollRef}
          className="flex space-x-6 overflow-x-auto scrollbar-none pb-4 pr-12 snap-x"
          style={{ scrollSnapType: 'x mandatory' }}
        >
          {sportsList.map((sport, idx) => (
            <div 
              key={idx}
              className="min-w-[280px] sm:min-w-[320px] w-[320px] snap-start flex flex-col group cursor-pointer"
              onClick={() => {
                // Find products matching sport
                const match = products.find(p => p.sport?.toLowerCase() === sport.name.toLowerCase());
                if (match) navigateTo('product', match.id);
                else navigateTo('home');
              }}
              id={`sport-card-${idx}`}
            >
              <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#f6f6f6] relative mb-3 border border-gray-100">
                <img 
                  src={sport.image} 
                  alt={sport.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="font-extrabold text-base tracking-tight uppercase">{sport.name}</h3>
                </div>
              </div>
              <p className="text-xs text-[#757575] font-medium leading-relaxed">{sport.tagline}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. TRENDING & BANNER SECTIONS (image_8.png) */}
      <section className="px-6 md:px-12 mt-16" id="trending-sections">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl md:text-2xl font-bold tracking-tight text-black">Trending Now</h2>
        </div>

        {/* 3 Bento Cards Grid exactly matching image_8.png */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="trending-grid">
          {/* Card 1 */}
          <div className="relative aspect-[3/4] rounded-2xl overflow-hidden group flex items-end p-6 border border-gray-100 shadow-sm" id="trending-card-1">
            <img 
              src="https://images.unsplash.com/photo-1607522370275-f14206abe5d3?q=80&w=600&auto=format&fit=crop" 
              alt="Vomero Plus" 
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="relative z-10 text-white space-y-2">
              <span className="text-[10px] font-bold tracking-widest text-[#f5f5f5] uppercase">Vomero Plus</span>
              <h3 className="text-lg md:text-xl font-extrabold leading-tight">VOMERO PLUS MAXIMUM COMFORT</h3>
              <button 
                onClick={() => {
                  const match = products.find(p => p.name.includes('Vomero'));
                  if (match) navigateTo('product', match.id);
                  else navigateTo('home');
                }}
                className="bg-white text-black font-extrabold text-[11px] px-4 py-2 rounded-full cursor-pointer hover:bg-gray-200 transition-all shadow"
              >
                Shop Running
              </button>
            </div>
          </div>

          {/* Card 2 */}
          <div className="relative aspect-[3/4] rounded-2xl overflow-hidden group flex items-end p-6 border border-gray-100 shadow-sm" id="trending-card-2">
            <img 
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop" 
              alt="Retro Running" 
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="relative z-10 text-white space-y-2">
              <span className="text-[10px] font-bold tracking-widest text-[#f5f5f5] uppercase">Style Restored</span>
              <h3 className="text-lg md:text-xl font-extrabold leading-tight">RETRO RUNNING BUILT ON 2000s ENERGY</h3>
              <button 
                onClick={() => {
                  const match = products.find(p => p.name.includes('Pegasus') || p.name.includes('Total 90'));
                  if (match) navigateTo('product', match.id);
                  else navigateTo('home');
                }}
                className="bg-white text-black font-extrabold text-[11px] px-4 py-2 rounded-full cursor-pointer hover:bg-gray-200 transition-all shadow"
              >
                Shop Retro
              </button>
            </div>
          </div>

          {/* Card 3 */}
          <div className="relative aspect-[3/4] rounded-2xl overflow-hidden group flex items-end p-6 border border-gray-100 shadow-sm" id="trending-card-3">
            <img 
              src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=600&auto=format&fit=crop" 
              alt="National Team" 
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="relative z-10 text-white space-y-2">
              <span className="text-[10px] font-bold tracking-widest text-[#f5f5f5] uppercase">Pitch Elite</span>
              <h3 className="text-lg md:text-xl font-extrabold leading-tight">NATIONAL TEAM FOOTBALL COLLECTIONS</h3>
              <button 
                onClick={() => {
                  const match = products.find(p => p.sport?.toLowerCase() === 'football');
                  if (match) navigateTo('product', match.id);
                  else navigateTo('home');
                }}
                className="bg-white text-black font-extrabold text-[11px] px-4 py-2 rounded-full cursor-pointer hover:bg-gray-200 transition-all shadow"
              >
                Shop Football
              </button>
            </div>
          </div>
        </div>

        {/* Large Centered Black Button under bento grid as in image_8.png */}
        <div className="flex justify-center mt-12">
          <button 
            onClick={() => {
              if (freshDrops[0]) navigateTo('product', freshDrops[0].id);
              else navigateTo('home');
            }}
            className="bg-black hover:bg-gray-800 text-white font-extrabold text-sm px-8 py-4 rounded-full cursor-pointer transition-all shadow-xl hover:scale-105"
            id="main-trending-shop-btn"
          >
            Shop The Collection
          </button>
        </div>
      </section>

      {/* 6. DUAL NIKE CAMPAIGN CARD SECTION */}
      <section className="px-6 md:px-12 mt-24 mb-12" id="brand-manifest-section">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="campaign-dual-grid">
          
          {/* Card 1: Nike Free Ride */}
          <div 
            onClick={() => navigateTo('home')}
            className="relative aspect-[4/5] md:aspect-[5/6] lg:aspect-[4/5] w-full overflow-hidden cursor-pointer group"
            id="campaign-free-ride"
          >
            <img 
              src="https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=1000&auto=format&fit=crop" 
              alt="Nike Free Ride" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            {/* Subtle bottom shadow gradient to elevate white text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
            
            {/* Absolute Bottom Text Overlay */}
            <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 text-white z-10 flex flex-col items-start pr-6">
              <span className="text-sm md:text-base font-normal tracking-wide text-white mb-1">
                Nike Free Ride
              </span>
              <h3 className="text-xl md:text-3xl font-bold tracking-tight mb-5 leading-tight max-w-sm">
                Flex Beyond Your Wildest Dreams
              </h3>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  navigateTo('home');
                }}
                className="bg-white hover:bg-neutral-200 text-black text-sm font-semibold px-6 py-2.5 rounded-full transition-all duration-300 shadow-md hover:scale-105 active:scale-95"
              >
                Shop
              </button>
            </div>
          </div>

          {/* Card 2: Nike Moon Shoe */}
          <div 
            onClick={() => navigateTo('home')}
            className="relative aspect-[4/5] md:aspect-[5/6] lg:aspect-[4/5] w-full overflow-hidden cursor-pointer group"
            id="campaign-moon-shoe"
          >
            <img 
              src="https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=1000&auto=format&fit=crop" 
              alt="Nike Moon Shoe" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            {/* Subtle bottom shadow gradient to elevate white text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
            
            {/* Absolute Bottom Text Overlay */}
            <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 text-white z-10 flex flex-col items-start pr-6">
              <span className="text-sm md:text-base font-normal tracking-wide text-white mb-1">
                Nike Moon Shoe
              </span>
              <h3 className="text-xl md:text-3xl font-bold tracking-tight mb-5 leading-tight max-w-sm">
                One Fast Step for Mankind
              </h3>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  navigateTo('home');
                }}
                className="bg-white hover:bg-neutral-200 text-black text-sm font-semibold px-6 py-2.5 rounded-full transition-all duration-300 shadow-md hover:scale-105 active:scale-95"
              >
                Shop
              </button>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};
