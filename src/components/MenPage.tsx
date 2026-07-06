import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Play } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface SpotlightItem {
  name: string;
  image: string;
}

export const MenPage: React.FC = () => {
  const { 
    navigateTo,
    setSelectedCategory,
    setSelectedGenders,
    setSelectedSports,
    setSortBy,
    resetAllFilters
  } = useStore();
  const sportScrollRef = useRef<HTMLDivElement>(null);

  const [activeTab, setActiveTab] = useState<'shoes' | 'clothing' | 'gear' | 'all'>('all');

  const filterAndNavigate = (category: string, sport?: string) => {
    resetAllFilters();
    setSelectedGenders(['Men']);
    if (category) {
      setSelectedCategory(category);
    }
    if (sport) {
      setSelectedSports([sport]);
    }
    navigateTo('products');
  };

  const scrollSports = (direction: 'left' | 'right') => {
    if (sportScrollRef.current) {
      const scrollAmount = 400;
      sportScrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const spotlightItems: SpotlightItem[] = [
    {
      name: 'Air Jordan 1 Low',
      image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=300&auto=format&fit=crop'
    },
    {
      name: 'Dunk',
      image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=300&auto=format&fit=crop'
    },
    {
      name: 'Air Force 1',
      image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=300&auto=format&fit=crop'
    },
    {
      name: 'Golf',
      image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=300&auto=format&fit=crop'
    },
    {
      name: 'Vomero Plus',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=300&auto=format&fit=crop'
    },
    {
      name: 'Pegasus 42',
      image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=300&auto=format&fit=crop'
    },
    {
      name: 'P-6000',
      image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=300&auto=format&fit=crop'
    },
    {
      name: 'Air Max 95',
      image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=300&auto=format&fit=crop'
    },
    {
      name: 'Sandals & Slides',
      image: 'https://images.unsplash.com/photo-1603808033192-082d6919d3e1?q=80&w=300&auto=format&fit=crop'
    },
    {
      name: 'Free Metcon',
      image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=300&auto=format&fit=crop'
    },
    {
      name: 'Look of Football',
      image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=300&auto=format&fit=crop'
    },
    {
      name: '24.7 Collection',
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=300&auto=format&fit=crop'
    },
    {
      name: 'NTK Jersey',
      image: 'https://images.unsplash.com/photo-1517747614396-d21a78b850e8?q=80&w=300&auto=format&fit=crop'
    },
    {
      name: 'ACG',
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=300&auto=format&fit=crop'
    },
    {
      name: 'Cortez',
      image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=300&auto=format&fit=crop'
    },
    {
      name: 'Zoom Vapor 12',
      image: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=300&auto=format&fit=crop'
    }
  ];

  const sports = [
    {
      name: 'Running',
      duration: '0:10',
      image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=600&auto=format&fit=crop',
      actionLabel: 'Shop Running'
    },
    {
      name: 'Football',
      duration: '0:11',
      image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=600&auto=format&fit=crop',
      actionLabel: 'Shop Football'
    },
    {
      name: 'Training',
      duration: '0:12',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop',
      actionLabel: 'Shop Training'
    },
    {
      name: 'Basketball',
      duration: '0:09',
      image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=600&auto=format&fit=crop',
      actionLabel: 'Shop Basketball'
    }
  ];

  const featuredTiles = [
    {
      title: 'Retro Reborn',
      subtitle: 'Premium vintage designs for the modern pavement.',
      image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=600&auto=format&fit=crop'
    },
    {
      title: 'Absolute Cushion',
      subtitle: 'Engineered for lightweight daily loops.',
      image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=600&auto=format&fit=crop'
    },
    {
      title: 'On-Court Mastery',
      subtitle: 'Unyielding responsive traction.',
      image: 'https://images.unsplash.com/photo-1599586120429-902f6f2192f9?q=80&w=600&auto=format&fit=crop'
    }
  ];

  const handleSubnavFilter = (type: 'shoes' | 'clothing' | 'gear' | 'all') => {
    setActiveTab(type);
    resetAllFilters();
    setSelectedGenders(['Men']);
    if (type === 'shoes') {
      setSelectedCategory('All');
    } else if (type === 'clothing') {
      setSelectedCategory('Clothing');
    } else if (type === 'gear') {
      setSelectedCategory('Gear');
    }
    navigateTo('products');
  };

  return (
    <div className="bg-white text-black min-h-screen flex flex-col font-sans" id="men-page-container">
      {/* 1. SECONDARY CATEGORY BANNER (Nike-style Menu header) */}
      <div className="border-b border-gray-100 py-4 px-6 md:px-12 flex justify-between items-center bg-white sticky top-0 z-20" id="men-sub-header">
        <h2 className="text-xl md:text-2xl font-semibold text-black tracking-tight" id="men-page-title">Men</h2>
        
        {/* Navigation Categories Center */}
        <div className="flex items-center space-x-8 text-sm md:text-base font-medium" id="men-sub-nav">
          <button 
            onClick={() => handleSubnavFilter('shoes')} 
            className="hover:text-neutral-500 transition-colors cursor-pointer py-1"
            id="men-subnav-shoes"
          >
            Shoes
          </button>
          <button 
            onClick={() => handleSubnavFilter('clothing')} 
            className="hover:text-neutral-500 transition-colors cursor-pointer py-1"
            id="men-subnav-clothing"
          >
            Clothing
          </button>
          <button 
            onClick={() => handleSubnavFilter('gear')} 
            className="hover:text-neutral-500 transition-colors cursor-pointer py-1"
            id="men-subnav-gear"
          >
            Gear
          </button>
        </div>
        
        {/* Dummy placeholder to balance the layout */}
        <div className="w-10 hidden md:block" />
      </div>

      {/* 2. HIGH-IMPACT VIDEO/IMAGE BANNER */}
      <div className="px-6 md:px-12 pt-4" id="men-hero-section">
        <div className="relative w-full h-[450px] md:h-[640px] rounded-2xl overflow-hidden bg-neutral-900 flex items-center">
          <img 
            src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=1600&auto=format&fit=crop" 
            alt="Nike Football Stars" 
            className="absolute inset-0 w-full h-full object-cover opacity-90 object-center transition-transform duration-1000"
            referrerPolicy="no-referrer"
          />
          {/* Bottom left overlay */}
          <div className="absolute inset-x-0 bottom-12 flex flex-col items-start px-8 md:px-16 z-10 text-white max-w-2xl">
            <span className="text-xs font-bold tracking-wider uppercase mb-2 bg-black/40 px-3 py-1 rounded backdrop-blur-sm">Football Elite</span>
            <h1 className="text-4xl md:text-7xl font-black italic tracking-tighter uppercase leading-none mb-4" style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif' }}>
              DID THE SCRIPT
            </h1>
            <p className="text-sm md:text-base mb-6 text-neutral-200 leading-relaxed font-medium">
              We wrote the story. Now rewrite yours on the pitch. Experience cutting edge responsive traction and control.
            </p>
            <div className="flex flex-wrap gap-3">
              <button 
                onClick={() => filterAndNavigate('Football')}
                className="bg-white hover:bg-neutral-200 text-black font-bold text-sm px-6 py-3 rounded-full cursor-pointer transition-all hover:scale-105"
              >
                Shop Football
              </button>
              <button 
                onClick={() => filterAndNavigate('Gear')}
                className="bg-transparent border border-white hover:bg-white/15 text-white font-bold text-sm px-6 py-3 rounded-full cursor-pointer transition-all"
              >
                Explore Gear
              </button>
            </div>
          </div>
          {/* Subtle dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none" />
        </div>
      </div>

      {/* 3. SPOTLIGHT SECTION */}
      <section className="px-6 md:px-12 py-20 text-center bg-white" id="men-spotlight-section">
        <div className="max-w-4xl mx-auto mb-10">
          <h2 className="text-6xl md:text-[80px] font-black uppercase tracking-tighter mb-4" style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif' }}>
            SPOTLIGHT
          </h2>
          <p className="text-neutral-900 text-sm md:text-lg max-w-2xl mx-auto leading-relaxed font-medium">
            Classic silhouettes and cutting-edge innovation to build your game from the ground up.
          </p>
        </div>

        {/* 8 columns per row exactly like the Nike web screenshot */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-x-4 gap-y-10 mt-16 max-w-7xl mx-auto" id="spotlight-grid">
          {spotlightItems.map((item, idx) => (
            <div 
              key={idx} 
              onClick={() => {
                resetAllFilters();
                setSelectedGenders(['Men']);
                if (item.name.toLowerCase().includes('jordan')) {
                  setSelectedCategory('Jordan');
                } else if (item.name.toLowerCase().includes('dunk') || item.name.toLowerCase().includes('air force') || item.name.toLowerCase().includes('p-6000') || item.name.toLowerCase().includes('cortez')) {
                  setSelectedCategory('Lifestyle');
                } else if (item.name.toLowerCase().includes('pegasus') || item.name.toLowerCase().includes('vomero') || item.name.toLowerCase().includes('air max')) {
                  setSelectedCategory('Running');
                } else if (item.name.toLowerCase().includes('free metcon')) {
                  setSelectedCategory('Training & Gym');
                } else if (item.name.toLowerCase().includes('golf')) {
                  setSelectedCategory('Golf');
                } else {
                  setSelectedCategory('All');
                }
                navigateTo('products');
              }}
              className="flex flex-col items-center group cursor-pointer text-center"
              id={`spotlight-item-${idx}`}
            >
              <div className="aspect-square w-full bg-white relative mb-2 p-2 flex items-center justify-center">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="max-h-[90%] max-w-[90%] object-contain transition-transform duration-300 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="font-semibold text-[15px] leading-tight text-black text-center max-w-[110px] mx-auto group-hover:underline">
                {item.name}
              </h3>
            </div>
          ))}
        </div>
      </section>

      {/* 4. SHOP BY SPORT */}
      <section className="px-6 md:px-12 py-12 border-t border-gray-100" id="men-sports-section">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-black">Shop by Sport</h2>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => scrollSports('left')}
              className="p-3 border border-neutral-200 rounded-full hover:bg-neutral-50 cursor-pointer transition-colors"
              id="sport-scroll-left"
              aria-label="Scroll sports left"
            >
              <ArrowLeft size={18} />
            </button>
            <button 
              onClick={() => scrollSports('right')}
              className="p-3 border border-neutral-200 rounded-full hover:bg-neutral-50 cursor-pointer transition-colors"
              id="sport-scroll-right"
              aria-label="Scroll sports right"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Horizontal scroll container with duration chips and action controls */}
        <div 
          ref={sportScrollRef}
          className="flex space-x-6 overflow-x-auto scrollbar-none pb-4 snap-x"
          style={{ scrollSnapType: 'x mandatory' }}
          id="sports-slider"
        >
          {sports.map((sport, index) => (
            <div 
              key={index}
              className="min-w-[300px] md:min-w-[380px] w-[380px] h-[500px] rounded-2xl overflow-hidden relative snap-start group"
              id={`sport-card-${index}`}
            >
              <img 
                src={sport.image} 
                alt={sport.name} 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              {/* Duration Tag overlay top left */}
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm text-white text-xs font-semibold px-2.5 py-1 rounded">
                {sport.duration}
              </div>

              {/* Interaction Overlay bottom */}
              <div className="absolute inset-x-0 bottom-6 px-6 z-10 flex items-center space-x-3">
                <button 
                  onClick={() => filterAndNavigate(sport.name)}
                  className="bg-white hover:bg-neutral-100 text-black text-xs md:text-sm font-bold px-5 py-2.5 rounded-full transition-all flex-grow shadow-md hover:scale-[1.02]"
                >
                  {sport.actionLabel}
                </button>
                <button 
                  onClick={() => filterAndNavigate(sport.name)}
                  className="bg-white hover:bg-neutral-100 text-black p-3 rounded-full transition-all shadow-md flex items-center justify-center hover:scale-[1.05]"
                  aria-label="Watch Video promo"
                >
                  <Play size={14} className="fill-black text-black ml-0.5" />
                </button>
              </div>

              {/* Elegant card gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
            </div>
          ))}
        </div>
      </section>

      {/* 5. FEATURED SECTION */}
      <section className="px-6 md:px-12 py-12 border-t border-gray-100" id="men-featured-section">
        <h2 className="text-2xl font-bold tracking-tight text-black mb-8">Featured</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="featured-tiles-grid">
          {featuredTiles.map((tile, index) => (
            <div 
              key={index}
              onClick={() => {
                resetAllFilters();
                setSelectedGenders(['Men']);
                if (tile.title.toLowerCase().includes('retro')) {
                  setSelectedCategory('Lifestyle');
                } else if (tile.title.toLowerCase().includes('cushion')) {
                  setSelectedCategory('Running');
                } else if (tile.title.toLowerCase().includes('court')) {
                  setSelectedCategory('Basketball');
                }
                navigateTo('products');
              }}
              className="relative aspect-[3/4] rounded-2xl overflow-hidden group cursor-pointer bg-neutral-100"
              id={`featured-tile-${index}`}
            >
              <img 
                src={tile.image} 
                alt={tile.title} 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 text-white">
                <h3 className="text-xl font-bold mb-1 group-hover:underline">{tile.title}</h3>
                <p className="text-neutral-200 text-xs md:text-sm font-medium leading-relaxed">{tile.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. CATEGORY FOOTER LINKS */}
      <section className="px-6 md:px-12 py-16 bg-[#ffffff] border-t border-gray-100" id="men-category-directory">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-left">
          {/* Column 1 */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-semibold text-base text-[#111111]">Men's Shoes</h4>
            <div className="flex flex-col space-y-2.5 text-sm text-[#757575]">
              <button onClick={() => filterAndNavigate('All')} className="hover:text-black text-left cursor-pointer">All Men's Shoes</button>
              <button onClick={() => filterAndNavigate('Lifestyle')} className="hover:text-black text-left cursor-pointer">Men's Lifestyle Shoes</button>
              <button onClick={() => filterAndNavigate('Running')} className="hover:text-black text-left cursor-pointer">Men's Running Shoes</button>
              <button onClick={() => filterAndNavigate('Football')} className="hover:text-black text-left cursor-pointer">Men's Football Boots</button>
            </div>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-semibold text-base text-[#111111]">Men's Clothing</h4>
            <div className="flex flex-col space-y-2.5 text-sm text-[#757575]">
              <button onClick={() => filterAndNavigate('Clothing')} className="hover:text-black text-left cursor-pointer">All Men's Clothing</button>
              <button onClick={() => filterAndNavigate('Clothing')} className="hover:text-black text-left cursor-pointer">Men's T-Shirts</button>
              <button onClick={() => filterAndNavigate('Clothing')} className="hover:text-black text-left cursor-pointer">Men's Long-Sleeve Tops</button>
              <button onClick={() => filterAndNavigate('Clothing')} className="hover:text-black text-left cursor-pointer">Men's Short-Sleeve Tops</button>
            </div>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-semibold text-base text-[#111111]">Men's Gear</h4>
            <div className="flex flex-col space-y-2.5 text-sm text-[#757575]">
              <button onClick={() => filterAndNavigate('Gear')} className="hover:text-black text-left cursor-pointer">All Men's Accessories</button>
              <button onClick={() => filterAndNavigate('Gear')} className="hover:text-black text-left cursor-pointer">Men's Bags</button>
              <button onClick={() => filterAndNavigate('Gear')} className="hover:text-black text-left cursor-pointer">Men's Hats</button>
              <button onClick={() => filterAndNavigate('Gear')} className="hover:text-black text-left cursor-pointer">Men's Socks</button>
            </div>
          </div>

          {/* Column 4 */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-semibold text-base text-[#111111]">Featured</h4>
            <div className="flex flex-col space-y-2.5 text-sm text-[#757575]">
              <button onClick={() => filterAndNavigate('All')} className="hover:text-black text-left cursor-pointer">All Men's Products</button>
              <button onClick={() => { resetAllFilters(); setSelectedGenders(['Men']); setSortBy('newest'); navigateTo('products'); }} className="hover:text-black text-left cursor-pointer">New Men's Releases</button>
              <button onClick={() => filterAndNavigate('Jordan')} className="hover:text-black text-left cursor-pointer">Men's Air Force 1</button>
              <button onClick={() => filterAndNavigate('Lifestyle')} className="hover:text-black text-left cursor-pointer">Men's Vapormax</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
