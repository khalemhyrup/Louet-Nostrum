import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Play } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface SpotlightItem {
  name: string;
  image: string;
}

export const KidsPage: React.FC = () => {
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

  const [activeTab, setActiveTab] = useState<'shoes' | 'clothing' | 'gear' | 'all'>('all');

  const filterAndNavigate = (category: string, sport?: string) => {
    resetAllFilters();
    setSelectedGenders(['Kids']);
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
      image: 'https://static.nike.com/a/images/w_144,c_limit/d4557f58-2c55-450f-a244-b913b51f63da/image.png'
    },
    {
      name: 'Dunk Low Kids',
      image: 'https://static.nike.com/a/images/w_144,c_limit/5c8ddc12-b3ef-435a-925b-74956592b002/image.png'
    },
    {
      name: 'Air Force 1 Kids',
      image: 'https://static.nike.com/a/images/w_144,c_limit/0a3023fb-9866-452b-af0f-3a6d6f998c57/image.png'
    },
    {
      name: 'Kids Pegasus 42',
      image: 'https://static.nike.com/a/images/w_144,c_limit/e9ef1c77-2aaa-48b5-a421-d939bb7e3c4f/image.png'
    },
    {
      name: 'Retro Running',
      image: 'https://static.nike.com/a/images/w_144,c_limit/9e5c68ce-f5f7-4520-8601-470004e22adf/image.png'
    },
    {
      name: 'Air Max Kids',
      image: 'https://static.nike.com/a/images/w_144,c_limit/5cda87f5-4d27-4de0-ab02-aa0aa9628eb0/image.png'
    },
    {
      name: 'Flex Runner',
      image: 'https://static.nike.com/a/images/w_144,c_limit/d78b2ab0-9808-436e-a916-eaa840f3cd86/image.png'
    },
    {
      name: 'Vomero',
      image: 'https://static.nike.com/a/images/w_144,c_limit/fa679589-bd5c-4652-bae6-8a81935d015f/image.png'
    }
  ];

  const sports = [
    {
      name: 'Running',
      duration: '0:08',
      image: 'https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?q=80&w=600&auto=format&fit=crop',
      actionLabel: 'Shop Running'
    },
    {
      name: 'Football',
      duration: '0:10',
      image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=600&auto=format&fit=crop',
      actionLabel: 'Shop Football'
    },
    {
      name: 'Basketball',
      duration: '0:09',
      image: 'https://images.unsplash.com/photo-1519766304817-4f37bda74a27?q=80&w=600&auto=format&fit=crop',
      actionLabel: 'Shop Basketball'
    },
    {
      name: 'Playground',
      duration: '0:12',
      image: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?q=80&w=600&auto=format&fit=crop',
      actionLabel: 'Shop Playground'
    }
  ];

  const newArrivals = [
    {
      name: 'Nike Cortez Kids',
      category: "Kids' Shoes",
      price: 'Rp 999.000',
      image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=400&auto=format&fit=crop'
    },
    {
      name: 'Nike Dunk Low GS',
      category: "Older Kids' Shoes",
      price: 'Rp 1.199.000',
      image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=400&auto=format&fit=crop'
    },
    {
      name: 'Nike Air Max Force',
      category: "Kids' Shoes",
      price: 'Rp 1.299.000',
      image: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?q=80&w=400&auto=format&fit=crop'
    },
    {
      name: 'Nike Pegasus Kids',
      category: "Kids' Running Shoes",
      price: 'Rp 1.099.000',
      image: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?q=80&w=400&auto=format&fit=crop'
    }
  ];

  const colorCategories = [
    {
      title: 'Bright & Bold',
      image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=600&auto=format&fit=crop'
    },
    {
      title: 'Pastel Play',
      image: 'https://images.unsplash.com/photo-1515488042361-404e9250afef?q=80&w=600&auto=format&fit=crop'
    },
    {
      title: 'Sporty Neutrals',
      image: 'https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?q=80&w=600&auto=format&fit=crop'
    }
  ];

  const featuredTiles = [
    {
      title: 'Play All Day',
      subtitle: 'Durable gears made for infinite energetic moves.',
      image: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=600&auto=format&fit=crop'
    },
    {
      title: 'Back To School',
      subtitle: 'Style paired with premium comfort for everyday learning.',
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=600&auto=format&fit=crop'
    }
  ];

  const handleSubnavFilter = (type: 'shoes' | 'clothing' | 'gear' | 'all') => {
    setActiveTab(type);
    resetAllFilters();
    setSelectedGenders(['Kids']);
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
    <div className="bg-white text-black min-h-screen flex flex-col font-sans" id="kids-page-container">
      {/* 1. SECONDARY CATEGORY BANNER (Nike-style Menu header) */}
      <div className="border-b border-gray-100 py-4 px-6 md:px-12 flex justify-between items-center bg-white sticky top-0 z-20" id="kids-sub-header">
        <h2 className="text-xl md:text-2xl font-semibold text-black tracking-tight" id="kids-page-title">Kids</h2>
        
        {/* Navigation Categories Center */}
        <div className="flex items-center space-x-8 text-sm md:text-base font-medium" id="kids-sub-nav">
          <button 
            onClick={() => handleSubnavFilter('shoes')} 
            className="hover:text-neutral-500 transition-colors cursor-pointer py-1"
            id="kids-subnav-shoes"
          >
            Shoes
          </button>
          <button 
            onClick={() => handleSubnavFilter('clothing')} 
            className="hover:text-neutral-500 transition-colors cursor-pointer py-1"
            id="kids-subnav-clothing"
          >
            Clothing
          </button>
          <button 
            onClick={() => handleSubnavFilter('gear')} 
            className="hover:text-neutral-500 transition-colors cursor-pointer py-1"
            id="kids-subnav-gear"
          >
            Gear
          </button>
        </div>
        
        {/* Dummy placeholder to balance the layout */}
        <div className="w-10 hidden md:block" />
      </div>

      {/* 2. HIGH-IMPACT VIDEO/IMAGE BANNER */}
      <div className="w-full" id="kids-hero-section">
        <div className="relative w-full h-[300px] sm:h-[450px] md:h-[640px] overflow-hidden bg-neutral-900 flex items-center">
          <iframe
            src="https://www.youtube.com/embed/SbR_s41aUC0?autoplay=1&mute=1&loop=1&playlist=SbR_s41aUC0&controls=0&showinfo=0&rel=0&iv_load_policy=3&playsinline=1"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute inset-0 w-full h-full scale-[1.35] pointer-events-none opacity-85 object-cover"
          ></iframe>
          {/* Bottom left overlay */}
          <div className="absolute inset-x-0 bottom-12 flex flex-col items-start px-8 md:px-16 z-10 text-white max-w-2xl">
            <span className="text-xs font-bold tracking-wider uppercase mb-2 bg-black/40 px-3 py-1 rounded backdrop-blur-sm">Playground Elite</span>
            <h1 className="text-4xl md:text-7xl font-black italic tracking-tighter uppercase leading-none mb-4" style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif' }}>
              PLAY ALL DAY
            </h1>
            <p className="text-sm md:text-base mb-6 text-neutral-200 leading-relaxed font-medium">
              Turn up the energy. From playground sprints to school yard championships, experience premium cushioning designed for pure movement.
            </p>
            <div className="flex flex-wrap gap-3">
              <button 
                onClick={() => filterAndNavigate('All')}
                className="bg-white hover:bg-neutral-200 text-black font-bold text-sm px-6 py-3 rounded-full cursor-pointer transition-all hover:scale-105"
              >
                Shop Kids Shoes
              </button>
              <button 
                onClick={() => filterAndNavigate('Clothing')}
                className="bg-transparent border border-white hover:bg-white/15 text-white font-bold text-sm px-6 py-3 rounded-full cursor-pointer transition-all"
              >
                Explore Clothing
              </button>
            </div>
          </div>
          {/* Subtle dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />
        </div>
      </div>

      {/* 3. SPOTLIGHT SECTION */}
      <section className="px-6 md:px-12 py-20 text-center bg-white" id="kids-spotlight-section">
        <div className="max-w-4xl mx-auto mb-10">
          <h2 className="text-6xl md:text-[80px] font-black uppercase tracking-tighter mb-4" style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif' }}>
            SPOTLIGHT
          </h2>
          <p className="text-neutral-900 text-sm md:text-lg max-w-2xl mx-auto leading-relaxed font-medium">
            Iconic style shrunk down with extra flexibility and comfort for growing feet.
          </p>
        </div>

        {/* 8 columns grid matching the Men/Women Page */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-x-4 gap-y-10 mt-16 max-w-7xl mx-auto" id="kids-spotlight-grid">
          {spotlightItems.map((item, idx) => (
            <div 
              key={idx} 
              onClick={() => {
                resetAllFilters();
                setSelectedGenders(['Kids']);
                if (item.name.toLowerCase().includes('jordan')) {
                  setSelectedCategory('Jordan');
                } else if (item.name.toLowerCase().includes('dunk') || item.name.toLowerCase().includes('air force') || item.name.toLowerCase().includes('cortez') || item.name.toLowerCase().includes('playground')) {
                  setSelectedCategory('Lifestyle');
                } else if (item.name.toLowerCase().includes('pegasus') || item.name.toLowerCase().includes('air max')) {
                  setSelectedCategory('Running');
                } else {
                  setSelectedCategory('All');
                }
                navigateTo('products');
              }}
              className="flex flex-col items-center group cursor-pointer text-center"
              id={`kids-spotlight-item-${idx}`}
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
      <section className="px-6 md:px-12 py-12 border-t border-gray-100" id="kids-sports-section">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-black">Shop by Sport</h2>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => scrollContainer(sportScrollRef, 'left')}
              className="p-3 border border-neutral-200 rounded-full hover:bg-neutral-50 cursor-pointer transition-colors"
              id="kids-sport-scroll-left"
              aria-label="Scroll sports left"
            >
              <ArrowLeft size={18} />
            </button>
            <button 
              onClick={() => scrollContainer(sportScrollRef, 'right')}
              className="p-3 border border-neutral-200 rounded-full hover:bg-neutral-50 cursor-pointer transition-colors"
              id="kids-sport-scroll-right"
              aria-label="Scroll sports right"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Horizontal scroll container */}
        <div 
          ref={sportScrollRef}
          className="flex space-x-6 overflow-x-auto scrollbar-none pb-4 snap-x"
          style={{ scrollSnapType: 'x mandatory' }}
          id="kids-sports-slider"
        >
          {sports.map((sport, index) => (
            <div 
              key={index}
              className="min-w-[300px] md:min-w-[380px] w-[380px] h-[500px] rounded-2xl overflow-hidden relative snap-start group"
              id={`kids-sport-card-${index}`}
            >
              <img 
                src={sport.image} 
                alt={sport.name} 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              {/* Duration Tag overlay */}
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm text-white text-xs font-semibold px-2.5 py-1 rounded">
                {sport.duration}
              </div>

              {/* Interaction Overlay */}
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

              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
            </div>
          ))}
        </div>
      </section>

      {/* 5. NEW ARRIVALS SLIDER SECTION */}
      <section className="px-6 md:px-12 py-12 border-t border-gray-100" id="kids-new-arrivals-section">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-black">New Arrivals</h2>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => scrollContainer(newArrivalsScrollRef, 'left')}
              className="p-3 border border-neutral-200 rounded-full hover:bg-neutral-50 cursor-pointer transition-colors"
              id="kids-arrival-scroll-left"
              aria-label="Scroll arrivals left"
            >
              <ArrowLeft size={18} />
            </button>
            <button 
              onClick={() => scrollContainer(newArrivalsScrollRef, 'right')}
              className="p-3 border border-neutral-200 rounded-full hover:bg-neutral-50 cursor-pointer transition-colors"
              id="kids-arrival-scroll-right"
              aria-label="Scroll arrivals right"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <div 
          ref={newArrivalsScrollRef}
          className="flex space-x-6 overflow-x-auto scrollbar-none pb-4 snap-x"
          style={{ scrollSnapType: 'x mandatory' }}
          id="kids-arrivals-slider"
        >
          {newArrivals.map((prod, index) => (
            <div 
              key={index}
              onClick={() => {
                resetAllFilters();
                setSelectedGenders(['Kids']);
                navigateTo('products');
              }}
              className="min-w-[260px] md:min-w-[320px] w-[320px] shrink-0 snap-start group cursor-pointer"
              id={`kids-arrival-card-${index}`}
            >
              <div className="aspect-square bg-neutral-50 rounded-2xl overflow-hidden mb-4 relative p-4 flex items-center justify-center">
                <img 
                  src={prod.image} 
                  alt={prod.name} 
                  className="max-h-[90%] max-w-[90%] object-contain transition-transform duration-300 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="font-bold text-sm text-black group-hover:underline">{prod.name}</h3>
              <p className="text-neutral-500 text-xs mt-1">{prod.category}</p>
              <p className="font-semibold text-sm mt-2 text-black">{prod.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. COLOR THEMES CATEGORY (Sail/Pastel/Neutral) */}
      <section className="px-6 md:px-12 py-12 border-t border-gray-100" id="kids-color-category-section">
        <h2 className="text-2xl font-bold tracking-tight text-black mb-8">Color Curations</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="kids-color-grid">
          {colorCategories.map((col, index) => (
            <div 
              key={index}
              onClick={() => {
                resetAllFilters();
                setSelectedGenders(['Kids']);
                if (col.title.includes('Bright')) {
                  setSelectedColors(['Red', 'Blue', 'Green']);
                } else if (col.title.includes('Pastel')) {
                  setSelectedColors(['Beige', 'White']);
                } else {
                  setSelectedColors(['Black', 'Grey']);
                }
                navigateTo('products');
              }}
              className="relative aspect-video rounded-2xl overflow-hidden group cursor-pointer bg-neutral-100"
              id={`kids-color-card-${index}`}
            >
              <img 
                src={col.image} 
                alt={col.title} 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/35 flex items-center justify-center text-white p-4">
                <span className="font-bold text-lg tracking-wide uppercase group-hover:underline decoration-2">{col.title} &rarr;</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. FEATURED TILE SECTION */}
      <section className="px-6 md:px-12 py-12 border-t border-gray-100" id="kids-featured-section">
        <h2 className="text-2xl font-bold tracking-tight text-black mb-8">Featured</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="kids-featured-tiles-grid">
          {featuredTiles.map((tile, index) => (
            <div 
              key={index}
              onClick={() => {
                resetAllFilters();
                setSelectedGenders(['Kids']);
                if (tile.title.toLowerCase().includes('play')) {
                  setSelectedCategory('Lifestyle');
                } else {
                  setSelectedCategory('All');
                }
                navigateTo('products');
              }}
              className="relative aspect-[4/3] rounded-2xl overflow-hidden group cursor-pointer bg-neutral-100"
              id={`kids-featured-tile-${index}`}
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

      {/* 8. CATEGORY FOOTER LINKS */}
      <section className="px-6 md:px-12 py-16 bg-[#ffffff] border-t border-gray-100" id="kids-category-directory">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-left">
          {/* Column 1 */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-semibold text-base text-[#111111]">Kids' Shoes</h4>
            <div className="flex flex-col space-y-2.5 text-sm text-[#757575]">
              <button onClick={() => filterAndNavigate('All')} className="hover:text-black text-left cursor-pointer">All Kids' Shoes</button>
              <button onClick={() => filterAndNavigate('Lifestyle')} className="hover:text-black text-left cursor-pointer">Kids' Lifestyle Shoes</button>
              <button onClick={() => filterAndNavigate('Running')} className="hover:text-black text-left cursor-pointer">Kids' Running Shoes</button>
              <button onClick={() => filterAndNavigate('Football')} className="hover:text-black text-left cursor-pointer">Kids' Football Boots</button>
            </div>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-semibold text-base text-[#111111]">Kids' Clothing</h4>
            <div className="flex flex-col space-y-2.5 text-sm text-[#757575]">
              <button onClick={() => filterAndNavigate('Clothing')} className="hover:text-black text-left cursor-pointer">All Kids' Clothing</button>
              <button onClick={() => filterAndNavigate('Clothing')} className="hover:text-black text-left cursor-pointer">Kids' T-Shirts</button>
              <button onClick={() => filterAndNavigate('Clothing')} className="hover:text-black text-left cursor-pointer">Kids' Hoodies</button>
              <button onClick={() => filterAndNavigate('Clothing')} className="hover:text-black text-left cursor-pointer">Kids' Shorts</button>
            </div>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-semibold text-base text-[#111111]">Kids' Gear</h4>
            <div className="flex flex-col space-y-2.5 text-sm text-[#757575]">
              <button onClick={() => filterAndNavigate('Gear')} className="hover:text-black text-left cursor-pointer">All Kids' Accessories</button>
              <button onClick={() => filterAndNavigate('Gear')} className="hover:text-black text-left cursor-pointer">Kids' Bags & Backpacks</button>
              <button onClick={() => filterAndNavigate('Gear')} className="hover:text-black text-left cursor-pointer">Kids' Hats</button>
              <button onClick={() => filterAndNavigate('Gear')} className="hover:text-black text-left cursor-pointer">Kids' Socks</button>
            </div>
          </div>

          {/* Column 4 */}
          <div className="flex flex-col space-y-4">
            <h4 className="font-semibold text-base text-[#111111]">Featured</h4>
            <div className="flex flex-col space-y-2.5 text-sm text-[#757575]">
              <button onClick={() => filterAndNavigate('All')} className="hover:text-black text-left cursor-pointer">All Kids' Products</button>
              <button onClick={() => { resetAllFilters(); setSelectedGenders(['Kids']); setSortBy('newest'); navigateTo('products'); }} className="hover:text-black text-left cursor-pointer">New Kids' Releases</button>
              <button onClick={() => filterAndNavigate('Jordan')} className="hover:text-black text-left cursor-pointer">Kids' Jordan Shoes</button>
              <button onClick={() => filterAndNavigate('Lifestyle')} className="hover:text-black text-left cursor-pointer">Kids' Cortez</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
