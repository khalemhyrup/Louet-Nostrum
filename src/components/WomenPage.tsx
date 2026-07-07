import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Play } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface SpotlightItem {
  name: string;
  image: string;
}

export const WomenPage: React.FC = () => {
  const { 
    navigateTo,
    setSelectedCategory,
    setSelectedGenders,
    setSelectedSports,
    setSelectedColors,
    setSortBy,
    resetAllFilters
  } = useStore();
  const sportScrollRef = useRef<HTMLDivElement>(null);
  const newArrivalsScrollRef = useRef<HTMLDivElement>(null);

  const [activeTab, setActiveTab] = useState<'shoes' | 'clothing' | 'pants' | 'bras' | 'all'>('all');

  const filterAndNavigate = (category: string, sport?: string) => {
    resetAllFilters();
    setSelectedGenders(['Women']);
    if (category) {
      setSelectedCategory(category);
    }
    if (sport) {
      setSelectedSports([sport]);
    }
    navigateTo('products');
  };

  const scrollContainer = (ref: React.RefObject<HTMLDivElement | null>, direction: 'left' | 'right') => {
    if (ref.current) {
      const scrollAmount = 400;
      ref.current.scrollBy({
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
      duration: '0:12',
      image: 'https://images.unsplash.com/photo-1502224562085-639556652f33?q=80&w=600&auto=format&fit=crop',
      actionLabel: 'Shop Running'
    },
    {
      name: 'Gym & Training',
      duration: '0:15',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop',
      actionLabel: 'Shop Training'
    },
    {
      name: 'Yoga & Pilates',
      duration: '0:14',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600&auto=format&fit=crop',
      actionLabel: 'Shop Yoga'
    },
    {
      name: 'Basketball',
      duration: '0:10',
      image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=600&auto=format&fit=crop',
      actionLabel: 'Shop Basketball'
    }
  ];

  const newArrivals = [
    {
      name: 'Nike Cortez Leather',
      category: "Women's Shoes",
      price: 'Rp 1.399.000',
      image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=400&auto=format&fit=crop'
    },
    {
      name: "Nike Astrograbber 'Florette'",
      category: "Women's Shoes",
      price: 'Rp 1.909.000',
      image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=400&auto=format&fit=crop'
    },
    {
      name: "Nike Air Rift 'Florette'",
      category: "Women's Shoes",
      price: 'Rp 2.099.000',
      image: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?q=80&w=400&auto=format&fit=crop'
    },
    {
      name: "Nike Air Force 1 'Florette'",
      category: "Women's Shoes",
      price: 'Rp 1.899.000',
      image: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?q=80&w=400&auto=format&fit=crop'
    }
  ];

  const colorCategories = [
    {
      title: 'Sail & Cream',
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&auto=format&fit=crop'
    },
    {
      title: 'Pink & Lilac',
      image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=600&auto=format&fit=crop'
    },
    {
      title: 'Black & Silver',
      image: 'https://images.unsplash.com/photo-1502224562085-639556652f33?q=80&w=600&auto=format&fit=crop'
    }
  ];

  const featuredTiles = [
    {
      title: 'Nike Moon Shoe',
      subtitle: 'One Fast Step for Mankind',
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop'
    },
    {
      title: 'Love Letter Collection',
      subtitle: 'Game Recognise Game',
      image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=600&auto=format&fit=crop'
    }
  ];

  const handleSubnavFilter = (type: 'shoes' | 'clothing' | 'pants' | 'bras' | 'all') => {
    setActiveTab(type);
    resetAllFilters();
    setSelectedGenders(['Women']);
    if (type === 'shoes') {
      setSelectedCategory('All');
    } else if (type === 'clothing') {
      setSelectedCategory('Clothing');
    } else if (type === 'pants') {
      setSelectedCategory('Clothing'); // Or custom filter for Pants if any
    } else if (type === 'bras') {
      setSelectedCategory('Clothing');
    }
    navigateTo('products');
  };

  return (
    <div className="bg-white text-black min-h-screen flex flex-col font-sans" id="women-page-container">
      {/* 1. SECONDARY CATEGORY BANNER (Nike-style Menu header) */}
      <div className="border-b border-gray-100 py-4 px-6 md:px-12 flex justify-between items-center bg-white sticky top-0 z-20" id="women-sub-header">
        <h2 className="text-xl md:text-2xl font-semibold text-black tracking-tight" id="women-page-title">Women</h2>
        
        {/* Navigation Categories Center */}
        <div className="flex items-center space-x-8 text-sm md:text-base font-medium" id="women-sub-nav">
          <button 
            onClick={() => handleSubnavFilter('shoes')} 
            className="hover:text-neutral-500 transition-colors cursor-pointer py-1"
            id="women-subnav-shoes"
          >
            Shoes
          </button>
          <button 
            onClick={() => handleSubnavFilter('clothing')} 
            className="hover:text-neutral-500 transition-colors cursor-pointer py-1"
            id="women-subnav-clothing"
          >
            Clothing
          </button>
          <button 
            onClick={() => handleSubnavFilter('pants')} 
            className="hover:text-neutral-500 transition-colors cursor-pointer py-1"
            id="women-subnav-pants"
          >
            Pants & Leggings
          </button>
          <button 
            onClick={() => handleSubnavFilter('bras')} 
            className="hover:text-neutral-500 transition-colors cursor-pointer py-1"
            id="women-subnav-bras"
          >
            Sports Bras
          </button>
        </div>
        
        {/* Dummy placeholder to balance the layout */}
        <div className="w-10 hidden md:block" />
      </div>

      {/* 2. HIGH-IMPACT VIDEO/IMAGE BANNER */}
      <div className="w-full" id="women-hero-section">
        <div className="relative w-full h-[300px] sm:h-[450px] md:h-[640px] overflow-hidden bg-neutral-900 flex items-center">
          <iframe
            src="https://www.youtube.com/embed/VW2nUA7yrJw?autoplay=1&mute=1&loop=1&playlist=VW2nUA7yrJw&controls=0&showinfo=0&rel=0&iv_load_policy=3&playsinline=1"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute inset-0 w-full h-full scale-[1.35] pointer-events-none opacity-85 object-cover"
          ></iframe>
          {/* Bottom left overlay */}
          <div className="absolute inset-x-0 bottom-12 flex flex-col items-start px-8 md:px-16 z-10 text-white max-w-2xl">
            <span className="text-xs font-bold tracking-wider uppercase mb-2 bg-black/40 px-3 py-1 rounded backdrop-blur-sm font-mono">Running Performance</span>
            <h1 className="text-4xl md:text-7xl font-black italic tracking-tighter uppercase leading-none mb-4" style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif' }}>
              FIND YOUR FAST
            </h1>
            <p className="text-sm md:text-base mb-6 text-neutral-200 leading-relaxed font-medium">
              Experience ultimate responsiveness, lightweight support, and energy return engineered to power every single stride of your run.
            </p>
            <div className="flex flex-wrap gap-3">
              <button 
                onClick={() => filterAndNavigate('Running')}
                className="bg-white hover:bg-neutral-200 text-black font-bold text-sm px-6 py-3 rounded-full cursor-pointer transition-all hover:scale-105"
              >
                Shop Running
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
      <section className="px-6 md:px-12 py-20 text-center bg-white" id="women-spotlight-section">
        <div className="max-w-4xl mx-auto mb-10">
          <h2 className="text-6xl md:text-[80px] font-black uppercase tracking-tighter mb-4" style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif' }}>
            SPOTLIGHT
          </h2>
          <p className="text-neutral-900 text-sm md:text-lg max-w-2xl mx-auto leading-relaxed font-medium">
            Classic silhouettes and cutting-edge innovation to build your game from the ground up.
          </p>
        </div>

        {/* 8 columns per row exactly like the Nike web screenshot */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-x-4 gap-y-10 mt-16 max-w-7xl mx-auto" id="women-spotlight-grid">
          {spotlightItems.map((item, idx) => (
            <div 
              key={idx} 
              onClick={() => {
                resetAllFilters();
                setSelectedGenders(['Women']);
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
              id={`women-spotlight-item-${idx}`}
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
      <section className="px-6 md:px-12 py-12 border-t border-gray-100" id="women-sports-section">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-black">Shop by Sport</h2>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => scrollContainer(sportScrollRef, 'left')}
              className="p-3 border border-neutral-200 rounded-full hover:bg-neutral-50 cursor-pointer transition-colors"
              id="women-sport-scroll-left"
              aria-label="Scroll sports left"
            >
              <ArrowLeft size={18} />
            </button>
            <button 
              onClick={() => scrollContainer(sportScrollRef, 'right')}
              className="p-3 border border-neutral-200 rounded-full hover:bg-neutral-50 cursor-pointer transition-colors"
              id="women-sport-scroll-right"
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
          id="women-sports-slider"
        >
          {sports.map((sport, index) => (
            <div 
              key={index}
              className="min-w-[300px] md:min-w-[380px] w-[380px] h-[500px] rounded-2xl overflow-hidden relative snap-start group"
              id={`women-sport-card-${index}`}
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

      {/* 5. NEW ARRIVALS */}
      <section className="px-6 md:px-12 py-12 border-t border-gray-100" id="women-arrivals-section">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-baseline space-x-4">
            <h2 className="text-2xl font-bold tracking-tight text-black">New Arrivals</h2>
            <button 
              onClick={() => {
                resetAllFilters();
                setSelectedGenders(['Women']);
                setSortBy('newest');
                navigateTo('products');
              }}
              className="text-sm font-bold hover:underline"
            >
              Shop
            </button>
          </div>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => scrollContainer(newArrivalsScrollRef, 'left')}
              className="p-3 border border-neutral-200 rounded-full hover:bg-neutral-50 cursor-pointer transition-colors"
              id="women-arrivals-scroll-left"
              aria-label="Scroll arrivals left"
            >
              <ArrowLeft size={18} />
            </button>
            <button 
              onClick={() => scrollContainer(newArrivalsScrollRef, 'right')}
              className="p-3 border border-neutral-200 rounded-full hover:bg-neutral-50 cursor-pointer transition-colors"
              id="women-arrivals-scroll-right"
              aria-label="Scroll arrivals right"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Horizontal scroll container with arrivals */}
        <div 
          ref={newArrivalsScrollRef}
          className="flex space-x-6 overflow-x-auto scrollbar-none pb-4 snap-x"
          style={{ scrollSnapType: 'x mandatory' }}
          id="women-arrivals-slider"
        >
          {newArrivals.map((prod, index) => (
            <div 
              key={index}
              onClick={() => navigateTo('products')}
              className="min-w-[280px] md:min-w-[340px] w-[340px] rounded-2xl overflow-hidden relative snap-start group cursor-pointer"
              id={`women-arrival-card-${index}`}
            >
              <div className="aspect-square w-full rounded-2xl overflow-hidden bg-[#f5f5f5] mb-4 relative p-4 flex items-center justify-center border border-neutral-100">
                <img 
                  src={prod.image} 
                  alt={prod.name} 
                  className="max-h-[90%] max-w-[90%] object-contain group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="px-1">
                <h3 className="font-bold text-sm md:text-base text-black group-hover:underline">{prod.name}</h3>
                <p className="text-[#757575] text-xs font-medium mt-0.5">{prod.category}</p>
                <p className="text-black font-bold text-sm mt-1">{prod.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. SHOP BY COLOUR */}
      <section className="px-6 md:px-12 py-12 border-t border-gray-100" id="women-colour-section">
        <h2 className="text-2xl font-bold tracking-tight text-black mb-8">Shop by Colour</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="women-colours-grid">
          {colorCategories.map((color, index) => (
            <div 
              key={index}
              className="flex flex-col"
              id={`women-colour-col-${index}`}
            >
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-neutral-100 mb-4">
                <img 
                  src={color.image} 
                  alt={color.title} 
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col items-start px-1">
                <h3 className="text-lg font-bold text-black mb-2">{color.title}</h3>
                <button 
                  onClick={() => {
                    resetAllFilters();
                    setSelectedGenders(['Women']);
                    if (color.title.toLowerCase().includes('cream')) {
                      setSelectedColors(['Beige']);
                    } else if (color.title.toLowerCase().includes('pink')) {
                      setSelectedColors(['Red']);
                    } else if (color.title.toLowerCase().includes('black')) {
                      setSelectedColors(['Black']);
                    }
                    navigateTo('products');
                  }}
                  className="bg-black text-white hover:bg-neutral-800 font-bold text-xs px-6 py-2.5 rounded-full cursor-pointer transition-colors"
                >
                  Shop
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. FEATURED SECTION */}
      <section className="px-6 md:px-12 py-12 border-t border-gray-100" id="women-featured-section">
        <h2 className="text-2xl font-bold tracking-tight text-black mb-8">Featured</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="women-featured-tiles-grid">
          {featuredTiles.map((tile, index) => (
            <div 
              key={index}
              onClick={() => {
                resetAllFilters();
                setSelectedGenders(['Women']);
                if (tile.title.toLowerCase().includes('moon')) {
                  setSelectedCategory('Lifestyle');
                } else if (tile.title.toLowerCase().includes('love')) {
                  setSelectedCategory('Lifestyle');
                }
                navigateTo('products');
              }}
              className="relative aspect-[4/3] md:aspect-[16/10] rounded-2xl overflow-hidden group cursor-pointer bg-neutral-100"
              id={`women-featured-tile-${index}`}
            >
              <img 
                src={tile.image} 
                alt={tile.title} 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent flex flex-col justify-end p-6 md:p-8 text-white">
                <p className="text-neutral-200 text-xs md:text-sm font-medium leading-relaxed mb-0.5">{tile.title}</p>
                <h3 className="text-xl md:text-2xl font-extrabold mb-1 group-hover:underline">{tile.subtitle}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. CATEGORY FOOTER LINKS */}
      <section className="px-6 md:px-12 py-16 bg-[#ffffff] border-t border-gray-100" id="women-category-directory">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-left">
          {/* Column 1 */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-semibold text-base text-[#111111]">Women's Shoes</h4>
            <div className="flex flex-col space-y-2.5 text-sm text-[#757575]">
              <button onClick={() => filterAndNavigate('All')} className="hover:text-black text-left cursor-pointer">All Women's Shoes</button>
              <button onClick={() => { resetAllFilters(); setSelectedGenders(['Women']); setSortBy('newest'); navigateTo('products'); }} className="hover:text-black text-left cursor-pointer">New Women's Shoe Releases</button>
              <button onClick={() => filterAndNavigate('Running')} className="hover:text-black text-left cursor-pointer">Women's Running Shoes</button>
              <button onClick={() => filterAndNavigate('Lifestyle')} className="hover:text-black text-left cursor-pointer">Women's Lifestyle Shoes</button>
            </div>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-semibold text-base text-[#111111]">Women's Clothing</h4>
            <div className="flex flex-col space-y-2.5 text-sm text-[#757575]">
              <button onClick={() => filterAndNavigate('Clothing')} className="hover:text-black text-left cursor-pointer">All Women's Clothing</button>
              <button onClick={() => filterAndNavigate('Clothing')} className="hover:text-black text-left cursor-pointer">Sports Bras</button>
              <button onClick={() => filterAndNavigate('Clothing')} className="hover:text-black text-left cursor-pointer">Women's Tights & Leggings</button>
              <button onClick={() => filterAndNavigate('Clothing')} className="hover:text-black text-left cursor-pointer">Women's Tops & T-Shirts</button>
            </div>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-semibold text-base text-[#111111]">Women's Gear</h4>
            <div className="flex flex-col space-y-2.5 text-sm text-[#757575]">
              <button onClick={() => filterAndNavigate('Gear')} className="hover:text-black text-left cursor-pointer">All Women's Accessories</button>
              <button onClick={() => filterAndNavigate('Gear')} className="hover:text-black text-left cursor-pointer">Women's Bags</button>
              <button onClick={() => filterAndNavigate('Gear')} className="hover:text-black text-left cursor-pointer">Women's Hats</button>
              <button onClick={() => filterAndNavigate('Gear')} className="hover:text-black text-left cursor-pointer">Women's Socks</button>
            </div>
          </div>

          {/* Column 4 */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-semibold text-base text-[#111111]">Featured</h4>
            <div className="flex flex-col space-y-2.5 text-sm text-[#757575]">
              <button onClick={() => { resetAllFilters(); setSelectedGenders(['Women']); setSortBy('newest'); navigateTo('products'); }} className="hover:text-black text-left cursor-pointer">New Women's Releases</button>
              <button onClick={() => filterAndNavigate('Lifestyle')} className="hover:text-black text-left cursor-pointer">Women's Air Force 1</button>
              <button onClick={() => filterAndNavigate('Lifestyle')} className="hover:text-black text-left cursor-pointer">Women's Vapormax</button>
              <button onClick={() => filterAndNavigate('Lifestyle')} className="hover:text-black text-left cursor-pointer">Women's Air Max 720</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
