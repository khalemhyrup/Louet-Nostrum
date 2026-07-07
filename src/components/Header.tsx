import React, { useState, useEffect, useRef } from 'react';
import { Heart, ShoppingBag, Search, X, LogOut, User, Menu, ChevronRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { LouetNostrumLogo } from './LouetNostrumLogo';

export const Header: React.FC = () => {
  const {
    navigateTo,
    cart,
    favourites,
    user,
    signOut,
    searchQuery,
    setSearchQuery,
    searchActive,
    setSearchActive,
    products,
    setSelectedCategory,
    setSelectedGenders,
    setPriceRanges,
    setSelectedSizes,
    setSelectedColors,
    setSelectedSports,
    setSortBy,
    showOnlySale,
    setShowOnlySale,
    resetAllFilters
  } = useStore();

  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const leaveTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = (catId: string) => {
    if (leaveTimeoutRef.current) {
      clearTimeout(leaveTimeoutRef.current);
      leaveTimeoutRef.current = null;
    }
    setActiveMegaMenu(catId);
  };

  const handleMouseLeave = () => {
    if (leaveTimeoutRef.current) {
      clearTimeout(leaveTimeoutRef.current);
    }
    leaveTimeoutRef.current = setTimeout(() => {
      setActiveMegaMenu(null);
    }, 150);
  };

  const closeMegaMenuImmediately = () => {
    if (leaveTimeoutRef.current) {
      clearTimeout(leaveTimeoutRef.current);
      leaveTimeoutRef.current = null;
    }
    setActiveMegaMenu(null);
  };

  const handleMegaMenuItemClick = (catId: string, colTitle: string, item: string) => {
    closeMegaMenuImmediately();
    resetAllFilters();

    if (catId === 'sale') {
      setShowOnlySale(true);
      const colTitleLower = colTitle.toLowerCase();
      const itemLower = item.toLowerCase();

      // Set gender based on column
      if (colTitleLower.includes("men")) {
        setSelectedGenders(['Men']);
      } else if (colTitleLower.includes("women")) {
        setSelectedGenders(['Women']);
      } else if (colTitleLower.includes("kids")) {
        setSelectedGenders(['Kids']);
      }

      // Set category based on item clicked
      if (itemLower.includes('shoes')) {
        setSelectedCategory('All');
      } else if (itemLower.includes('clothing')) {
        setSelectedCategory('Clothing');
      } else if (itemLower.includes('accessories') || itemLower.includes('equipment') || itemLower.includes('gear')) {
        setSelectedCategory('Gear');
      }

      // Set sport if in "Shop By Sports" column
      if (colTitleLower.includes('sports')) {
        if (itemLower.includes('gym') || itemLower.includes('training')) {
          setSelectedSports(['Training']);
        } else {
          setSelectedSports([item]);
        }
      }

      // Set sorting/bestsellers for "Sale & Offers"
      if (colTitleLower.includes('offers')) {
        if (itemLower.includes('bestsellers')) {
          setSortBy('default');
        } else if (itemLower.includes('last chance')) {
          setSortBy('price-low-high');
        }
      }

      navigateTo('products');
      return;
    }

    // 1. Gender pre-filter
    if (catId === 'men') {
      setSelectedGenders(['Men']);
    } else if (catId === 'women') {
      setSelectedGenders(['Women']);
    } else if (catId === 'kids') {
      setSelectedGenders(['Kids']);
    }

    // 2. Specific filter matching
    const itemLower = item.toLowerCase();
    
    if (colTitle === 'Shoes') {
      if (itemLower.includes('all')) {
        setSelectedCategory('All');
      } else if (itemLower.includes('lifestyle')) {
        setSelectedCategory('Lifestyle');
      } else if (itemLower.includes('running')) {
        setSelectedCategory('Running');
      } else if (itemLower.includes('football')) {
        setSelectedCategory('Football');
      } else if (itemLower.includes('basketball')) {
        setSelectedCategory('Basketball');
      } else if (itemLower.includes('gym') || itemLower.includes('training')) {
        setSelectedCategory('Training & Gym');
      } else {
        setSelectedCategory(item);
      }
    } else if (colTitle === 'Clothing') {
      if (itemLower.includes('all clothing') || itemLower === 'clothing') {
        setSelectedCategory('All Clothing');
      } else if (itemLower.includes('bra')) {
        setSelectedCategory('Sports Bras');
      } else if (itemLower.includes('tops') || itemLower.includes('t-shirts')) {
        setSelectedCategory('Tops & T-Shirts');
      } else if (itemLower.includes('pants') || itemLower.includes('leggings')) {
        setSelectedCategory('Pants & Leggings');
      } else if (itemLower.includes('shorts')) {
        setSelectedCategory('Shorts');
      } else if (itemLower.includes('hoodies') || itemLower.includes('sweatshirts')) {
        setSelectedCategory('Hoodies & Sweatshirts');
      } else if (itemLower.includes('jackets') || itemLower.includes('gilets')) {
        setSelectedCategory('Jackets & Gilets');
      } else if (itemLower.includes('skirts') || itemLower.includes('dresses')) {
        setSelectedCategory('Skirts & Dresses');
      } else if (itemLower.includes('maternity')) {
        setSelectedCategory('Nike Maternity');
      } else if (itemLower.includes('plus size') || itemLower.includes('curve')) {
        setSelectedCategory('Plus Size');
      } else if (itemLower.includes('all conditions gear') || itemLower.includes('acg')) {
        setSelectedCategory('All Conditions Gear');
      } else {
        setSelectedCategory(item);
      }
    } else if (colTitle === 'Shop By Sport' || colTitle === 'Athletes') {
      if (itemLower.includes('running')) {
        setSelectedCategory('Running');
      } else if (itemLower.includes('football')) {
        setSelectedCategory('Football');
      } else if (itemLower.includes('basketball')) {
        setSelectedCategory('Basketball');
      } else if (itemLower.includes('training') || itemLower.includes('gym')) {
        setSelectedCategory('Training & Gym');
      } else if (itemLower.includes('tennis')) {
        setSelectedCategory('Tennis');
      } else if (itemLower.includes('golf')) {
        setSelectedCategory('Golf');
      } else {
        setSelectedCategory('All');
        setSelectedSports([item]);
      }
    } else if (colTitle === 'Featured') {
      if (itemLower.includes('new') || itemLower.includes('drops') || itemLower.includes('release')) {
        setSortBy('newest');
      } else if (itemLower.includes('best') || itemLower.includes('sellers') || itemLower.includes('trending')) {
        setSortBy('default');
      } else if (itemLower.includes('yoga') || itemLower.includes('wellness')) {
        setSelectedCategory('Lifestyle');
        setSelectedSports(['Yoga']);
      } else {
        setSelectedCategory(item);
      }
    }

    navigateTo('products');
  };

  // Clean up timeout on unmount
  useEffect(() => {
    return () => {
      if (leaveTimeoutRef.current) {
        clearTimeout(leaveTimeoutRef.current);
      }
    };
  }, []);

  // Focus search input when overlay becomes active
  useEffect(() => {
    if (searchActive && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchActive]);

  // Calculate items quantity in bag
  const totalCartItems = cart.reduce((total, item) => total + item.quantity, 0);

  // Filter products based on search
  const filteredProducts = searchQuery.trim() === ''
    ? []
    : products.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (product.sport && product.sport.toLowerCase().includes(searchQuery.toLowerCase()))
      );

  const handleSearchItemClick = (productId: number) => {
    setSearchQuery('');
    setSearchActive(false);
    navigateTo('product', productId);
  };

  const menuCategories = [
    {
      id: 'men',
      name: 'Men',
      columns: [
        {
          title: 'Featured',
          items: ['New Releases', 'Best Sellers', 'Member Exclusives', 'Fresh Drops', 'Trending Now']
        },
        {
          title: 'Shoes',
          items: ['All Shoes', 'Lifestyle', 'Running', 'Football', 'Basketball', 'Gym & Training']
        },
        {
          title: 'Clothing',
          items: ['All Clothing', 'Tops & T-Shirts', 'Hoodies & Sweatshirts', 'Jackets & Gilets', 'Pants & Leggings', 'Shorts']
        },
        {
          title: 'Shop By Sport',
          items: ['Running', 'Football', 'Basketball', 'Training']
        }
      ]
    },
    {
      id: 'women',
      name: 'Women',
      columns: [
        {
          title: 'Featured',
          items: ['New Releases', 'Vomero & Pegasus', 'Best Sellers', 'Yoga & Wellness']
        },
        {
          title: 'Shoes',
          items: ['All Shoes', 'Lifestyle', 'Running', 'Gym & Training', 'Platform Shoes']
        },
        {
          title: 'Clothing',
          items: ['All Clothing', 'Sports Bras', 'Tops & T-Shirts', 'Hoodies & Sweatshirts', 'Jackets & Gilets', 'Pants & Leggings', 'Shorts', 'Skirts & Dresses', 'Nike Maternity']
        },
        {
          title: 'Shop By Sport',
          items: ['Running', 'Training & Gym', 'Yoga', 'Tennis']
        }
      ]
    },
    {
      id: 'kids',
      name: 'Kids',
      columns: [
        {
          title: 'Featured',
          items: ['New Kids Drops', 'Best Sellers', 'All Kids Clothing']
        },
        {
          title: 'Shoes',
          items: ['All Kids Shoes', 'Older Kids (8-15 yrs)', 'Younger Kids (3-7 yrs)', 'Babies & Toddlers (0-3 yrs)']
        },
        {
          title: 'Clothing',
          items: ['All Kids Clothing', 'Tops & T-Shirts', 'Hoodies & Sweatshirts', 'Pants & Leggings', 'Shorts']
        },
        {
          title: 'Shop By Sport',
          items: ['Football', 'Running', 'Basketball', 'Playground']
        }
      ]
    },
    {
      id: 'sports',
      name: 'Sports',
      columns: [
        {
          title: 'Athletes',
          items: ['Running', 'Football / Soccer', 'Basketball', 'Gym & Cross Training', 'Tennis', 'Golf']
        }
      ]
    },
    {
      id: 'sale',
      name: 'Sale',
      columns: [
        {
          title: 'Sale & Offers',
          items: ['Shop All Sale', 'Bestsellers', 'Last Chance']
        },
        {
          title: "Men's Sale",
          items: ['Shoes', 'Clothing', 'Accessories & Equipment']
        },
        {
          title: "Women's Sale",
          items: ['Shoes', 'Clothing', 'Accessories & Equipment']
        },
        {
          title: "Kids' Sale",
          items: ['Shoes', 'Clothing', 'Accessories & Equipment']
        },
        {
          title: 'Shop By Sports',
          items: ['Football', 'Running', 'Basketball', 'Gym & Training', 'Tennis']
        }
      ]
    }
  ];

  return (
    <header className="relative z-50 bg-white" id="main-header">
      {/* 1. TOP UTILITY BAR */}
      <div className="bg-[#f5f5f5] text-[11px] font-medium text-[#111111] px-12 py-1.5 flex justify-between items-center border-b border-[#e5e5e5] hidden md:flex" id="top-utility-bar">
        {/* Brand visual tag */}
        <div 
          onClick={() => {
            resetAllFilters();
            navigateTo('home');
          }}
          className="flex items-center cursor-pointer select-none text-black hover:opacity-80 transition-opacity"
        >
          <LouetNostrumLogo variant="monogram" size={22} />
        </div>
        
        {/* Navigation links */}
        <div className="flex items-center space-x-4">
          <button onClick={() => navigateTo('home')} className="hover:text-gray-500 cursor-pointer">Find a Store</button>
          <span className="text-gray-300">|</span>
          <button onClick={() => navigateTo('home')} className="hover:text-gray-500 cursor-pointer">Help</button>
          <span className="text-gray-300">|</span>
          {user ? (
            <>
              <span className="text-[#111] font-semibold flex items-center gap-1">
                <User size={12} />
                Hi, {user.full_name || user.email}
              </span>
              <span className="text-gray-300">|</span>
              <button 
                onClick={signOut}
                className="hover:text-gray-500 flex items-center gap-1 cursor-pointer font-semibold text-red-600"
              >
                <LogOut size={11} />
                Sign Out
              </button>
            </>
          ) : (
            <>
              <button onClick={() => navigateTo('signup')} className="hover:text-gray-500 cursor-pointer">Join Us</button>
              <span className="text-gray-300">|</span>
              <button onClick={() => navigateTo('signin')} className="hover:text-gray-500 font-semibold cursor-pointer">Sign In</button>
            </>
          )}
        </div>
      </div>

      {/* 2. MAIN NAVIGATION HEADER */}
      <div className="px-6 md:px-12 py-3 flex justify-between items-center" id="main-nav-header">
        {/* Primary Logo - Louet Nostrum Brand Identity */}
        <div 
          onClick={() => {
            resetAllFilters();
            navigateTo('home');
          }} 
          className="flex items-center cursor-pointer select-none hover:opacity-85 transition-opacity"
          id="brand-logo"
        >
          <LouetNostrumLogo variant="horizontal" size={32} />
        </div>

        {/* Categories Center Navigation */}
        <nav className="hidden md:flex items-center space-x-8" id="center-nav-menu">
          <button 
            onClick={() => {
              closeMegaMenuImmediately();
              resetAllFilters();
              navigateTo('products');
            }}
            className="font-medium text-[15px] text-black hover:text-neutral-500 transition-colors cursor-pointer py-1.5"
          >
            Shop All
          </button>
          {menuCategories.map((cat) => (
            <div
              key={cat.id}
              className="py-1.5"
              onMouseEnter={() => handleMouseEnter(cat.id)}
              onMouseLeave={handleMouseLeave}
            >
              <button 
                onClick={() => {
                  closeMegaMenuImmediately();
                  if (cat.id === 'sale') {
                    resetAllFilters();
                    setShowOnlySale(true);
                    navigateTo('products');
                  } else {
                    navigateTo(cat.id === 'men' ? 'men' : cat.id === 'women' ? 'women' : cat.id === 'kids' ? 'kids' : 'products');
                  }
                }}
                className={`font-medium text-[15px] ${cat.id === 'sale' ? 'text-red-600 hover:text-red-500 font-semibold' : 'text-black hover:text-neutral-500'} transition-colors cursor-pointer`}
              >
                {cat.name}
              </button>

              {/* MEGA DROPDOWN (Nike Style, image_5.png) */}
              {activeMegaMenu === cat.id && (
                <div 
                  className={`absolute left-0 right-0 top-full bg-white border-t border-gray-100 shadow-xl py-10 px-24 grid ${['sale', 'men', 'women', 'kids'].includes(cat.id) ? 'grid-cols-5' : 'grid-cols-3'} gap-8 z-50 animate-fade-in-down transition-all`}
                  onMouseEnter={() => handleMouseEnter(cat.id)}
                  onMouseLeave={handleMouseLeave}
                  id={`mega-menu-${cat.id}`}
                >
                  {cat.columns.map((col, idx) => (
                    <div key={idx} className="flex flex-col space-y-2">
                      <h4 className="font-bold text-sm text-black tracking-wide uppercase mb-2">{col.title}</h4>
                      {col.items.map((item, itemIdx) => (
                        <button
                          key={itemIdx}
                          onClick={() => handleMegaMenuItemClick(cat.id, col.title, item)}
                          className="text-xs text-[#757575] hover:text-black text-left transition-colors py-0.5 cursor-pointer"
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  ))}

                  {/* Mega Menu Promotion / Image block */}
                  {cat.id !== 'sale' && (
                    <div className="flex flex-col space-y-3 border-l border-gray-100 pl-8">
                      <h4 className="font-bold text-sm text-black tracking-wide uppercase">Shop By Sport</h4>
                      <div className="relative group overflow-hidden rounded-md h-32 w-full">
                        <img 
                          src="https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=300&auto=format&fit=crop" 
                          alt="Promo Sport" 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-black/30 flex items-end p-3">
                          <span className="text-white font-bold text-xs">Run Like The Wind &rarr;</span>
                        </div>
                      </div>
                      <p className="text-[11px] text-gray-500">Explore premium high-performance collections curated specifically for active athletics.</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Right Controls (Search, Favourites, Bag) */}
        <div className="flex items-center space-x-3 md:space-x-4" id="right-controls-bar">
          {/* Custom Search Box */}
          <div className="relative hidden lg:block">
            <button 
              onClick={() => setSearchActive(true)}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black transition-colors"
            >
              <Search size={18} />
            </button>
            <input
              type="text"
              placeholder="Search"
              className="bg-[#f5f5f5] hover:bg-[#e5e5e5] rounded-full py-1.5 pl-10 pr-4 text-xs font-medium text-black focus:outline-none w-44 focus:w-56 transition-all cursor-pointer"
              onClick={() => setSearchActive(true)}
              readOnly
            />
          </div>

          {/* Mobile Search Button */}
          <button 
            onClick={() => setSearchActive(true)} 
            className="lg:hidden p-2 hover:bg-gray-100 rounded-full cursor-pointer transition-colors"
            aria-label="Search"
          >
            <Search size={20} className="text-black" />
          </button>

          {/* Favourites Heart */}
          <button 
            onClick={() => navigateTo('favourites')} 
            className="p-2 hover:bg-gray-100 rounded-full relative cursor-pointer transition-colors"
            aria-label="Favourites"
            id="favourites-icon-btn"
          >
            <Heart size={20} className={`text-black ${favourites.length > 0 ? 'fill-black' : ''}`} />
            {favourites.length > 0 && (
              <span className="absolute top-1.5 right-1.5 bg-black text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                {favourites.length}
              </span>
            )}
          </button>

          {/* Shopping Bag */}
          <button 
            onClick={() => navigateTo('bag')} 
            className="p-2 hover:bg-gray-100 rounded-full relative cursor-pointer transition-colors"
            aria-label="Shopping Bag"
            id="shopping-bag-icon-btn"
          >
            <ShoppingBag size={20} className="text-black" />
            {totalCartItems > 0 && (
              <span className="absolute top-1.5 right-1.5 bg-black text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {totalCartItems}
              </span>
            )}
          </button>

          {/* Mobile Hamburger menu */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="md:hidden p-2 hover:bg-gray-100 rounded-full cursor-pointer"
          >
            <Menu size={20} className="text-black" />
          </button>
        </div>
      </div>

      {/* 3. MOBILE MENU DROPDOWN */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-6 py-4 space-y-4 shadow-lg absolute w-full left-0 z-40" id="mobile-navigation-drawer">
          <div className="flex flex-col space-y-3">
            <button 
              onClick={() => { setMobileMenuOpen(false); navigateTo('products'); }}
              className="font-bold text-lg text-black text-left flex justify-between items-center"
            >
              Shop All Products
              <ChevronRight size={16} />
            </button>
            {menuCategories.map(cat => (
              <button 
                key={cat.id}
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigateTo(cat.id === 'men' ? 'men' : cat.id === 'women' ? 'women' : cat.id === 'kids' ? 'kids' : 'products');
                }}
                className="font-semibold text-lg text-black text-left flex justify-between items-center"
              >
                {cat.name}
                <ChevronRight size={16} />
              </button>
            ))}
            <button 
              onClick={() => { setMobileMenuOpen(false); navigateTo('products'); }}
              className="font-semibold text-lg text-red-600 text-left flex justify-between items-center"
            >
              Sale
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="border-t border-gray-100 pt-4 flex flex-col space-y-3 text-sm text-[#757575]">
            {user ? (
              <>
                <p className="font-bold text-black text-base">Hi, {user.full_name || user.email}</p>
                <button 
                  onClick={() => { setMobileMenuOpen(false); signOut(); }}
                  className="text-left text-red-500 font-bold flex items-center gap-2"
                >
                  <LogOut size={16} /> Sign Out
                </button>
              </>
            ) : (
              <>
                <button onClick={() => { setMobileMenuOpen(false); navigateTo('signin'); }} className="text-left font-bold text-black text-base">Sign In</button>
                <button onClick={() => { setMobileMenuOpen(false); navigateTo('signup'); }} className="text-left">Join Us</button>
              </>
            )}
            <button onClick={() => { setMobileMenuOpen(false); navigateTo('home'); }} className="text-left">Find a Store</button>
            <button onClick={() => { setMobileMenuOpen(false); navigateTo('home'); }} className="text-left">Help</button>
          </div>
        </div>
      )}

      {/* 4. ACTIVE SEARCH OVERLAY (Nike Style, image_0.png) */}
      {searchActive && (
        <div 
          className="fixed inset-0 bg-[#111111]/40 backdrop-blur-sm z-50 transition-all duration-300"
          id="search-overlay-container"
        >
          {/* Main search header block */}
          <div className="bg-white py-6 px-6 md:px-12 shadow-md animate-fade-in-down" id="search-bar-expanded">
            <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
              {/* Animated Expanded Search Input */}
              <div className="flex-1 flex items-center bg-[#f5f5f5] rounded-full px-4 py-2 border border-gray-200 focus-within:bg-white focus-within:border-black transition-all">
                <Search size={20} className="text-gray-500 mr-2" />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search for shoes, sport, style..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent text-sm font-medium text-black focus:outline-none w-full"
                  id="expanded-search-input"
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')} className="p-1 hover:bg-gray-200 rounded-full">
                    <X size={14} className="text-gray-500" />
                  </button>
                )}
              </div>

              {/* Cancel Button */}
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setSearchActive(false);
                }}
                className="text-sm font-bold text-black hover:opacity-75 cursor-pointer"
                id="search-cancel-btn"
              >
                Cancel
              </button>
            </div>

            {/* Popular and Live Results panel */}
            <div className="max-w-4xl mx-auto mt-6 grid grid-cols-1 md:grid-cols-3 gap-8 pb-4">
              {/* Popular Terms */}
              <div className="flex flex-col space-y-3">
                <h3 className="text-xs font-bold text-[#757575] tracking-wider uppercase">Popular Search Terms</h3>
                {['Air Force 1', 'Total 90', 'Pegasus', 'Vomero', 'Astrograbber', 'Football'].map((term) => (
                  <button
                    key={term}
                    onClick={() => setSearchQuery(term)}
                    className="text-sm font-bold text-black hover:text-gray-500 text-left cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>

              {/* Results panel */}
              <div className="md:col-span-2 border-t md:border-t-0 md:border-l border-gray-100 pt-6 md:pt-0 md:pl-8">
                {searchQuery.trim() === '' ? (
                  <div className="text-center md:text-left py-8 text-gray-400 text-sm">
                    Start typing to search products, categories, or athletics...
                  </div>
                ) : filteredProducts.length === 0 ? (
                  <div className="text-center md:text-left py-8 text-red-500 text-sm font-semibold">
                    No items found matching "{searchQuery}". Try searching "Air Force" or "Total 90".
                  </div>
                ) : (
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold text-[#757575] tracking-wider uppercase">Matches ({filteredProducts.length})</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[300px] overflow-y-auto pr-2">
                      {filteredProducts.map((prod) => (
                        <div 
                          key={prod.id}
                          onClick={() => handleSearchItemClick(prod.id)}
                          className="flex items-center space-x-3 p-2 hover:bg-[#f5f5f5] rounded-lg cursor-pointer transition-colors"
                        >
                          <img 
                            src={prod.images[0]} 
                            alt={prod.name} 
                            className="w-12 h-12 object-cover rounded-md border"
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex flex-col min-w-0">
                            <span className="text-xs font-bold text-black truncate">{prod.name}</span>
                            <span className="text-[10px] text-gray-500">{prod.category}</span>
                            <span className="text-[11px] font-bold text-black mt-0.5">
                              Rp {prod.price.toLocaleString('id-ID')}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {/* Click shadow area to dismiss */}
          <div 
            className="w-full h-full cursor-pointer" 
            onClick={() => {
              setSearchQuery('');
              setSearchActive(false);
            }} 
          />
        </div>
      )}
    </header>
  );
};
