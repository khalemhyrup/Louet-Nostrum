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
      name: 'Air Jordan 1',
      image: 'https://static.nike.com/a/images/w_144,c_limit/bbdfcb83-20a5-436c-b4d1-becd58853300/image.png'
    },
    {
      name: 'Dunk',
      image: 'https://static.nike.com/a/images/w_144,c_limit/ce953a3b-0c9f-49e6-8a58-2c80bb3bb811/image.png'
    },
    {
      name: 'Air Force 1',
      image: 'https://static.nike.com/a/images/w_144,c_limit/72c3e7ab-276f-4251-a602-bc41d7ab5d6c/image.png'
    },
    {
      name: 'Golf',
      image: 'https://static.nike.com/a/images/w_144,c_limit/7f6aa82c-b088-4e20-bfaf-f4fb6c34155f/image.png'
    },
    {
      name: 'Vomero',
      image: 'https://static.nike.com/a/images/w_144,c_limit/3aaf8e45-3035-4ba5-94ad-7cb792767191/image.png'
    },
    {
      name: 'Pegasus 42',
      image: 'https://static.nike.com/a/images/w_144,c_limit/02b2e1d8-b877-4ae0-82d1-c969fde8d2e0/image.png'
    },
    {
      name: 'Metcon',
      image: 'https://static.nike.com/a/images/w_144,c_limit/22e411f0-ddb6-43f4-a67b-14e8b9ef553c/image.png'
    },
    {
      name: 'Air Max',
      image: 'https://static.nike.com/a/images/w_144,c_limit/aea7042d-c78a-425c-8850-3f0791a24faf/image.png'
    },
    {
      name: 'Trail',
      image: 'https://static.nike.com/a/images/w_144,c_limit/935015cb-f9eb-4dc2-86ac-68726fabe7ae/image.png'
    },
    {
      name: 'Tennis',
      image: 'https://static.nike.com/a/images/w_144,c_limit/8efbc8b9-d7ed-431a-bd1b-f61ae8745022/image.png'
    },
    {
      name: 'G.T. Cut 4',
      image: 'https://static.nike.com/a/images/w_144,c_limit/f388f93b-8241-43dc-9ec4-e472b2dd961e/image.png'
    },
    {
      name: '24.7 Collection',
      image: 'https://static.nike.com/a/images/w_144,c_limit/a4365a60-8737-4539-bf0a-3e09e264be1a/image.png'
    },
    {
      name: 'Rejuven8',
      image: 'https://static.nike.com/a/images/w_144,c_limit/06a60416-08b4-4b15-947b-d42682aa4ead/image.png'
    },
    {
      name: 'Retro Running',
      image: 'https://static.nike.com/a/images/w_144,c_limit/cfb1f1ed-a00b-4345-85fe-9fe87b6e3f3d/image.png'
    },
    {
      name: 'Shox',
      image: 'https://static.nike.com/a/images/w_144,c_limit/62fddcc0-3f67-46b3-9a0c-534e48bd1c96/image.png'
    },
    {
      name: 'Zoom Vapor 12',
      image: 'https://static.nike.com/a/images/w_144,c_limit/8efbc8b9-d7ed-431a-bd1b-f61ae8745022/image.png'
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
      image: 'https://static.nike.com/a/images/f_auto,cs_srgb/w_1536,c_limit/073ecec5-c1c5-4308-8aae-3ea1924a205a/nike-football.jpg',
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
      image: 'https://static.nike.com/a/images/f_auto/dpr_3.0,cs_srgb/h_368,c_limit/a9ef4286-5d9c-462f-abc0-a2e04cd039bc/nike-just-do-it.png'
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
      <div className="w-full" id="men-hero-section">
        <div className="relative w-full h-[300px] sm:h-[450px] md:h-[640px] overflow-hidden bg-neutral-900 flex items-center">
          <iframe
            src="https://www.youtube.com/embed/IqgBn7sT6vI?autoplay=1&mute=1&loop=1&playlist=IqgBn7sT6vI&controls=0&showinfo=0&rel=0&iv_load_policy=3&playsinline=1"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute inset-0 w-full h-full scale-[1.35] pointer-events-none opacity-85 object-cover"
          ></iframe>
          {/* Bottom left overlay */}
          <div className="absolute inset-x-0 bottom-12 flex flex-col items-start px-8 md:px-16 z-10 text-white max-w-2xl">
            <span className="text-xs font-bold tracking-wider uppercase mb-2 bg-black/40 px-3 py-1 rounded backdrop-blur-sm">Streetwear Essentials</span>
            <h1 className="text-4xl md:text-7xl font-black italic tracking-tighter uppercase leading-none mb-4" style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif' }}>
              REDEFINE CLASSICS
            </h1>
            <p className="text-sm md:text-base mb-6 text-neutral-200 leading-relaxed font-medium">
              Designed for daily comfort and effortless style. Elevate your rotation with premium materials and iconic, timeless silhouettes.
            </p>
            <div className="flex flex-wrap gap-3">
              <button 
                onClick={() => filterAndNavigate('Lifestyle')}
                className="bg-white hover:bg-neutral-200 text-black font-bold text-sm px-6 py-3 rounded-full cursor-pointer transition-all hover:scale-105"
              >
                Shop Lifestyle
              </button>
              <button 
                onClick={() => filterAndNavigate('All Shoes')}
                className="bg-transparent border border-white hover:bg-white/15 text-white font-bold text-sm px-6 py-3 rounded-full cursor-pointer transition-all"
              >
                Explore All
              </button>
            </div>
          </div>
          {/* Subtle dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />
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
