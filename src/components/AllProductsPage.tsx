import React, { useState, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { SlidersHorizontal, ChevronDown, ChevronUp, Check, Heart } from 'lucide-react';

const isShoeProduct = (p: { category: string; name: string }): boolean => {
  const cat = (p.category || '').toLowerCase();
  const name = (p.name || '').toLowerCase();
  return (
    cat.includes('shoes') ||
    cat.includes('shoe') ||
    cat.includes('sneaker') ||
    cat.includes('footwear') ||
    cat.includes('boot') ||
    cat.includes('sandal') ||
    cat.includes('slide') ||
    cat.includes('cleat') ||
    cat.includes('sepatu') ||
    cat.includes('selop') ||
    name.includes('low gs') ||
    name.includes('sepatu') ||
    name.includes('retro') ||
    name.includes('force 1') ||
    name.includes('dunk') ||
    name.includes('max') ||
    name.includes('pegasus') ||
    name.includes('vomero') ||
    name.includes('cortez') ||
    name.includes('astrograbber') ||
    name.includes('metcon')
  );
};

const isGearProduct = (p: { category: string; name: string }): boolean => {
  const cat = (p.category || '').toLowerCase();
  const name = (p.name || '').toLowerCase();
  return (
    cat.includes('gear') ||
    cat.includes('accessory') ||
    cat.includes('bag') ||
    cat.includes('backpack') ||
    cat.includes('sock') ||
    cat.includes('hat') ||
    cat.includes('cap') ||
    cat.includes('equipment') ||
    cat.includes('ball') ||
    cat.includes('glove') ||
    cat.includes('bottle') ||
    cat.includes('tas') ||
    cat.includes('kaos kaki') ||
    cat.includes('topi') ||
    cat.includes('aksesoris') ||
    cat.includes('peralatan') ||
    name.includes('sock') ||
    name.includes('bag') ||
    name.includes('backpack') ||
    name.includes('cap') ||
    name.includes('hat')
  );
};

const isClothingProduct = (p: { category: string; name: string }): boolean => {
  if (isShoeProduct(p) || isGearProduct(p)) return false;
  return true;
};

export const AllProductsPage: React.FC = () => {
  const { 
    products, 
    navigateTo, 
    toggleFavourite, 
    isFavourite,
    selectedCategory,
    setSelectedCategory,
    selectedGenders,
    setSelectedGenders,
    priceRanges,
    setPriceRanges,
    selectedSizes,
    setSelectedSizes,
    selectedColors,
    setSelectedColors,
    selectedSports,
    setSelectedSports,
    sortBy,
    setSortBy,
    showOnlySale,
    setShowOnlySale,
    resetAllFilters,
    searchQuery
  } = useStore();

  // Sidebar expand/collapse states
  const [expandedSections, setExpandedSections] = useState({
    gender: true,
    price: true,
    size: false,
    color: false,
    sport: false,
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // Filter & UI states
  const [showFilters, setShowFilters] = useState(true);
  const [showSortDropdown, setShowSortDropdown] = useState(false);

  // Static options matching typical premium Nike selectors
  const premiumCategories = [
    'Lifestyle',
    'Jordan',
    'Running',
    'Basketball',
    'Football',
    'Training & Gym',
    'Skateboarding',
    'Golf',
    'Tennis',
    'Walking'
  ];

  const saleCategories = [
    'Shoes',
    'Tops & T-Shirts',
    'Hoodies & Sweatshirts',
    'Jackets',
    'Trousers & Tights',
    'Shorts',
    'Sports Bras',
    'Compression and Base Layer',
    'Tracksuits',
    'Jumpsuits & Rompers',
    'Skirts & Dresses',
    'Accessories & Equipment'
  ];

  const genderOptions = ['Men', 'Women', 'Unisex', 'Kids'];
  
  const priceOptions = [
    { label: 'Under Rp 1.500.000', value: 'under-15' },
    { label: 'Rp 1.500.000 - Rp 2.000.000', value: '15-20' },
    { label: 'Over Rp 2.000.000', value: 'over-20' }
  ];

  const sizeOptions = [
    'EU 38.5', 'EU 39', 'EU 40', 'EU 40.5', 'EU 41', 'EU 42', 'EU 42.5', 'EU 43', 'EU 44', 'EU 44.5', 'EU 45', 'EU 46'
  ];

  const colorOptions = [
    { name: 'Black', hex: '#000000', text: 'text-white' },
    { name: 'White', hex: '#FFFFFF', text: 'text-black border border-gray-300' },
    { name: 'Grey', hex: '#808080', text: 'text-white' },
    { name: 'Red', hex: '#E02424', text: 'text-white' },
    { name: 'Blue', hex: '#1C64F2', text: 'text-white' },
    { name: 'Green', hex: '#0E9F6E', text: 'text-white' },
    { name: 'Beige', hex: '#F3F4F6', text: 'text-black border border-gray-200' },
  ];

  const sportOptions = ['Running', 'Basketball', 'Football', 'Training', 'Skateboarding', 'Tennis'];

  // Toggle multiple value lists
  const handleGenderToggle = (gender: string) => {
    setSelectedGenders(prev => 
      prev.includes(gender) ? prev.filter(g => g !== gender) : [...prev, gender]
    );
  };

  const handlePriceToggle = (range: string) => {
    setPriceRanges(prev => 
      prev.includes(range) ? prev.filter(r => r !== range) : [...prev, range]
    );
  };

  const handleSizeToggle = (size: string) => {
    setSelectedSizes(prev => 
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  const handleColorToggle = (color: string) => {
    setSelectedColors(prev => 
      prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]
    );
  };

  const handleSportToggle = (sport: string) => {
    setSelectedSports(prev => 
      prev.includes(sport) ? prev.filter(s => s !== sport) : [...prev, sport]
    );
  };

  // Main filter/sort calculations
  const processedProducts = useMemo(() => {
    let result = [...products];

    const isClothingSelected = [
      'clothing', 'all clothing', 'performance essentials', 'tops & t-shirts', 
      'sports bras', 'pants & leggings', 'shorts', 'hoodies & sweatshirts', 
      'jackets & gilets', 'skirts & dresses', 'modest wear', 'nike maternity', 
      'plus size', 'all conditions gear'
    ].includes(selectedCategory.toLowerCase());

    // 1. Sidebar Category List selection (e.g. "Lifestyle", "Jordan")
    if (selectedCategory === 'All') {
      result = result.filter(p => {
        // If a search is happening, show both shoes and clothing
        if (searchQuery.trim() !== '') return true;
        // Otherwise, only show shoes
        return isShoeProduct(p);
      });
    } else {
      result = result.filter(p => {
        const cat = p.category.toLowerCase();
        const sport = (p.sport || '').toLowerCase();
        const name = p.name.toLowerCase();

        if (isClothingSelected) {
          const sel = selectedCategory.toLowerCase();
          if (sel === 'clothing' || sel === 'all clothing') {
            return isClothingProduct(p);
          }
          if (!isClothingProduct(p)) return false;
          
          if (sel === 'performance essentials') return name.includes('pro') || name.includes('dri-fit') || cat.includes('pro') || name.includes('rival') || cat.includes('dri-fit') || cat.includes('performance');
          if (sel === 'tops & t-shirts') return cat.includes('top') || cat.includes('shirt') || cat.includes('tee') || name.includes('tee') || name.includes('shirt') || cat.includes('jersey') || name.includes('jersey');
          if (sel === 'sports bras') return cat.includes('bra') || name.includes('bra');
          if (sel === 'pants & leggings') return cat.includes('pant') || cat.includes('trouser') || cat.includes('tight') || cat.includes('legging') || cat.includes('jogger') || name.includes('pant') || name.includes('leggings') || name.includes('tights');
          if (sel === 'shorts') return cat.includes('shorts') || name.includes('shorts') || cat.includes('short') || name.includes('short');
          if (sel === 'hoodies & sweatshirts') return cat.includes('hoodie') || cat.includes('sweatshirt') || cat.includes('crew') || name.includes('hoodie') || name.includes('sweatshirt');
          if (sel === 'jackets & gilets') return cat.includes('jacket') || name.includes('jacket') || name.includes('windrunner') || cat.includes('gilet') || name.includes('gilet') || cat.includes('vest') || name.includes('vest');
          if (sel === 'skirts & dresses') return cat.includes('skirt') || name.includes('skirt') || cat.includes('dress') || name.includes('dress');
          if (sel === 'modest wear') return cat.includes('modest') || name.includes('modest') || cat.includes('hijab') || name.includes('hijab');
          if (sel === 'nike maternity') return cat.includes('maternity') || name.includes('maternity') || name.includes('mom');
          if (sel === 'plus size') return cat.includes('plus') || name.includes('plus') || cat.includes('curve') || name.includes('curve');
          if (sel === 'all conditions gear') return cat.includes('acg') || name.includes('acg') || sport.includes('acg');
          return false;
        }

        if (showOnlySale) {
          const selCatLower = selectedCategory.toLowerCase();
          if (selCatLower === 'shoes') return cat.includes('shoes');
          if (selCatLower === 'tops & t-shirts') return cat.includes('top') || cat.includes('shirt') || cat.includes('clothing') || name.includes('tee') || name.includes('shirt');
          if (selCatLower === 'hoodies & sweatshirts') return cat.includes('hoodie') || cat.includes('sweatshirt') || cat.includes('crew') || name.includes('hoodie');
          if (selCatLower === 'jackets') return cat.includes('jacket') || name.includes('jacket') || name.includes('windrunner');
          if (selCatLower === 'trousers & tights') return cat.includes('pant') || cat.includes('trouser') || cat.includes('tight') || cat.includes('legging');
          if (selCatLower === 'shorts') return cat.includes('shorts') || name.includes('shorts');
          if (selCatLower === 'sports bras') return cat.includes('bra') || name.includes('bra');
          if (selCatLower === 'accessories & equipment') return cat.includes('accessory') || cat.includes('equipment') || cat.includes('gear') || cat.includes('bag') || cat.includes('socks');
        }

        if (selectedCategory === 'Jordan') return name.includes('jordan');
        if (selectedCategory === 'Lifestyle') return cat.includes('lifestyle') || cat.includes('casual') || sport.includes('lifestyle') || sport.includes('casual');
        if (selectedCategory === 'Training & Gym') return sport.includes('training') || sport.includes('gym');
        
        return cat.includes(selectedCategory.toLowerCase()) || sport.includes(selectedCategory.toLowerCase());
      });
    }

    // 2. Gender checklist
    if (selectedGenders.length > 0) {
      result = result.filter(p => {
        const cat = p.category.toLowerCase();
        const name = p.name.toLowerCase();
        return selectedGenders.some(gender => {
          if (gender === 'Men') {
            const hasMen = cat.includes('men') || cat.includes('pria') || name.includes('men') || name.includes('pria');
            const hasWomen = cat.includes('women') || cat.includes('wanita') || name.includes('women') || name.includes('wanita');
            const hasKid = cat.includes('kid') || cat.includes('anak') || name.includes('kid') || name.includes('anak');
            return hasMen && !hasWomen && !hasKid;
          }
          if (gender === 'Women') {
            const hasWomen = cat.includes('women') || cat.includes('wanita') || name.includes('women') || name.includes('wanita');
            const hasKid = cat.includes('kid') || cat.includes('anak') || name.includes('kid') || name.includes('anak');
            return hasWomen && !hasKid;
          }
          if (gender === 'Kids') {
            return cat.includes('kid') || cat.includes('anak') || name.includes('kid') || name.includes('anak');
          }
          if (gender === 'Unisex') {
            const hasMen = cat.includes('men') || cat.includes('pria') || name.includes('men') || name.includes('pria');
            const hasWomen = cat.includes('women') || cat.includes('wanita') || name.includes('women') || name.includes('wanita');
            const hasKid = cat.includes('kid') || cat.includes('anak') || name.includes('kid') || name.includes('anak');
            return cat.includes('unisex') || name.includes('unisex') || (!hasMen && !hasWomen && !hasKid);
          }
          return false;
        });
      });
    }

    // 3. Price Ranges checklist
    if (priceRanges.length > 0) {
      result = result.filter(p => {
        return priceRanges.some(range => {
          if (range === 'under-15') return p.price < 1500000;
          if (range === '15-20') return p.price >= 1500000 && p.price <= 2000000;
          if (range === 'over-20') return p.price > 2000000;
          return false;
        });
      });
    }

    // 4. Sizes checklist
    if (selectedSizes.length > 0) {
      result = result.filter(p => {
        return p.sizes.some(sz => selectedSizes.some(sel => sz.includes(sel.replace('EU ', ''))));
      });
    }

    // 5. Colors checklist
    if (selectedColors.length > 0) {
      result = result.filter(p => {
        return p.colors.some(c => 
          selectedColors.some(sel => c.toLowerCase().includes(sel.toLowerCase()))
        );
      });
    }

    // 6. Sports checklist
    if (selectedSports.length > 0) {
      result = result.filter(p => {
        const sportVal = (p.sport || '').toLowerCase();
        return selectedSports.some(sel => sportVal.includes(sel.toLowerCase()));
      });
    }

    // 6.5. Sale filtering
    if (showOnlySale) {
      result = result.filter(p => p.original_price !== undefined);
    }

    // 7. Sort By
    if (sortBy === 'price-low-high') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high-low') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'newest') {
      result.sort((a, b) => (b.is_fresh_drop ? 1 : 0) - (a.is_fresh_drop ? 1 : 0));
    }

    return result;
  }, [products, selectedCategory, selectedGenders, priceRanges, selectedSizes, selectedColors, selectedSports, sortBy, showOnlySale]);

  // Clean all filters
  const handleResetAll = () => {
    resetAllFilters();
  };

  const getClothingCategories = () => {
    // If kids ONLY is selected, return empty list (no clothing for kids)
    if (selectedGenders.length === 1 && selectedGenders.includes('Kids')) {
      return [];
    }

    // Default full list
    const list = [
      'All Clothing',
      'Performance Essentials',
      'Tops & T-Shirts',
      'Sports Bras',
      'Pants & Leggings',
      'Shorts',
      'Hoodies & Sweatshirts',
      'Jackets & Gilets',
      'Skirts & Dresses',
      'Modest Wear',
      'Nike Maternity',
      'Plus Size',
      'All Conditions Gear'
    ];

    // If Men is selected and Women is NOT, filter out sports bras, skirts/dresses, maternity
    if (selectedGenders.includes('Men') && !selectedGenders.includes('Women')) {
      return list.filter(cat => cat !== 'Sports Bras' && cat !== 'Skirts & Dresses' && cat !== 'Nike Maternity');
    }

    return list;
  };

  const clothingCategoriesToShow = getClothingCategories();

  const isClothingSelected = [
    'clothing', 'all clothing', 'performance essentials', 'tops & t-shirts', 
    'sports bras', 'pants & leggings', 'shorts', 'hoodies & sweatshirts', 
    'jackets & gilets', 'skirts & dresses', 'modest wear', 'nike maternity', 
    'plus size', 'all conditions gear'
  ].includes(selectedCategory.toLowerCase());

  const activeFiltersCount = 
    (selectedCategory !== 'All' ? 1 : 0) +
    selectedGenders.length +
    priceRanges.length +
    selectedSizes.length +
    selectedColors.length +
    selectedSports.length;

  return (
    <div className="bg-white text-black min-h-screen font-sans" id="nike-style-catalog">
      {/* Top Banner Message */}
      <div className="bg-[#f5f5f5] text-center py-2 text-[11px] font-medium tracking-normal border-b border-gray-100" id="top-promo-banner">
        <span>Free Standard Delivery & 30-Day Free Returns. </span>
        <button onClick={() => navigateTo('signup')} className="underline font-bold hover:text-gray-600 cursor-pointer">Join Now</button>
      </div>

      {/* Primary Navigation & Control Ribbon */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-6 pb-4 flex items-center justify-between border-b border-gray-50" id="catalog-header-ribbon">
        <h1 className="text-xl md:text-2xl font-medium tracking-tight text-black" id="catalog-title-header">
          {showOnlySale 
            ? selectedCategory === 'All' 
              ? "Sale" 
              : selectedCategory 
            : selectedCategory === 'All' 
              ? "All Shoes" 
              : isClothingSelected
                ? selectedCategory
                : `${selectedCategory}'s Shoes`
          } ({processedProducts.length})
        </h1>

        <div className="flex items-center space-x-6 text-sm font-normal">
          {/* Hide/Show Filters Button */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 text-black hover:text-neutral-500 cursor-pointer select-none"
            id="nike-hide-filter-btn"
          >
            <span>{showFilters ? 'Hide Filters' : 'Show Filters'}</span>
            <SlidersHorizontal size={16} strokeWidth={1.5} />
          </button>

          {/* Sort By Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowSortDropdown(!showSortDropdown)}
              className="flex items-center space-x-1 text-black hover:text-neutral-500 cursor-pointer select-none font-medium"
              id="nike-sort-by-trigger"
            >
              <span>Sort By</span>
              <ChevronDown size={16} strokeWidth={1.5} className={`transform transition-transform ${showSortDropdown ? 'rotate-180' : ''}`} />
            </button>

            {showSortDropdown && (
              <div 
                className="absolute right-0 mt-2 bg-white border border-gray-100 rounded-xl shadow-xl w-48 z-40 py-2 text-xs font-semibold animate-fade-in text-right pr-4"
                id="sort-dropdown-menu"
              >
                {[
                  { label: 'Featured', value: 'default' },
                  { label: 'Newest', value: 'newest' },
                  { label: 'Price: High-Low', value: 'price-high-low' },
                  { label: 'Price: Low-High', value: 'price-low-high' },
                ].map((item) => (
                  <button
                    key={item.value}
                    onClick={() => {
                      setSortBy(item.value);
                      setShowSortDropdown(false);
                    }}
                    className={`block w-full py-2 hover:text-[#757575] cursor-pointer text-right ${sortBy === item.value ? 'text-black font-black' : 'text-[#757575]'}`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Layout Grid */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-6 flex gap-10" id="catalog-layout-grid">
        
        {/* Left Sidebar Filters */}
        {showFilters && (
          <aside className="w-[240px] shrink-0 hidden md:block select-none pb-20" id="nike-left-filters-sidebar">
            {/* Scrollable Categories List */}
            <div className="max-h-[300px] overflow-y-auto pr-2 scrollbar-none space-y-3 mb-6" id="sidebar-categories-list">
              <h3 className="text-sm font-semibold text-black uppercase tracking-wider mb-2">Shoes</h3>
              <button
                onClick={() => setSelectedCategory('All')}
                className={`block text-sm font-medium text-left w-full cursor-pointer hover:text-neutral-500 transition-colors ${
                  selectedCategory === 'All' ? 'font-black text-black underline underline-offset-4' : 'text-neutral-600'
                }`}
              >
                {showOnlySale ? 'Shop All Sale' : 'All Shoes'}
              </button>
              {(showOnlySale ? saleCategories : premiumCategories).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`block text-sm font-medium text-left w-full cursor-pointer hover:text-neutral-500 transition-colors ${
                    selectedCategory === cat ? 'font-black text-black underline underline-offset-4' : 'text-neutral-600'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Scrollable Clothing Categories List */}
            {clothingCategoriesToShow.length > 0 && (
              <div className="border-t border-gray-100 pt-6 pb-6 mb-4" id="sidebar-clothing-list">
                <h3 className="text-sm font-semibold text-black uppercase tracking-wider mb-3">Clothing</h3>
                <div className="max-h-[300px] overflow-y-auto pr-2 scrollbar-none space-y-3">
                  {clothingCategoriesToShow.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`block text-sm font-medium text-left w-full cursor-pointer hover:text-neutral-500 transition-colors ${
                        selectedCategory === cat ? 'font-black text-black underline underline-offset-4' : 'text-neutral-600'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Collapse Accordions */}
            <div className="space-y-6" id="accordion-filters-stack">
              {/* Reset Active Filters Button */}
              {activeFiltersCount > 0 && (
                <button
                  onClick={handleResetAll}
                  className="w-full text-center text-xs font-black uppercase tracking-wider text-red-600 bg-red-50 hover:bg-red-100 rounded-lg py-2 cursor-pointer transition-colors"
                >
                  Clear Filters ({activeFiltersCount})
                </button>
              )}

              {/* Accordion: Gender */}
              <div className="border-t border-gray-100 pt-5">
                <button
                  onClick={() => toggleSection('gender')}
                  className="flex items-center justify-between w-full text-sm font-semibold text-black cursor-pointer"
                >
                  <span>Gender {selectedGenders.length > 0 && `(${selectedGenders.length})`}</span>
                  {expandedSections.gender ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {expandedSections.gender && (
                  <div className="mt-4 space-y-3 animate-fade-in">
                    {genderOptions.map(g => {
                      const checked = selectedGenders.includes(g);
                      return (
                        <label key={g} className="flex items-center space-x-3 cursor-pointer group text-sm font-medium">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => handleGenderToggle(g)}
                            className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black accent-black cursor-pointer"
                          />
                          <span className="text-black group-hover:text-neutral-500">{g}</span>
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Accordion: Shop By Price */}
              <div className="border-t border-gray-100 pt-5">
                <button
                  onClick={() => toggleSection('price')}
                  className="flex items-center justify-between w-full text-sm font-semibold text-black cursor-pointer"
                >
                  <span>Shop By Price</span>
                  {expandedSections.price ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {expandedSections.price && (
                  <div className="mt-4 space-y-3 animate-fade-in">
                    {priceOptions.map(opt => {
                      const checked = priceRanges.includes(opt.value);
                      return (
                        <label key={opt.value} className="flex items-center space-x-3 cursor-pointer group text-sm font-medium">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => handlePriceToggle(opt.value)}
                            className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black accent-black cursor-pointer"
                          />
                          <span className="text-black group-hover:text-neutral-500">{opt.label}</span>
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Accordion: Size */}
              <div className="border-t border-gray-100 pt-5">
                <button
                  onClick={() => toggleSection('size')}
                  className="flex items-center justify-between w-full text-sm font-semibold text-black cursor-pointer"
                >
                  <span>Size {selectedSizes.length > 0 && `(${selectedSizes.length})`}</span>
                  {expandedSections.size ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {expandedSections.size && (
                  <div className="mt-4 grid grid-cols-3 gap-2 animate-fade-in">
                    {sizeOptions.map(sz => {
                      const isSelected = selectedSizes.includes(sz);
                      return (
                        <button
                          key={sz}
                          onClick={() => handleSizeToggle(sz)}
                          className={`py-2 text-[11px] font-bold border rounded-lg transition-all cursor-pointer ${
                            isSelected 
                              ? 'border-black bg-black text-white' 
                              : 'border-gray-200 text-black bg-white hover:border-black'
                          }`}
                        >
                          {sz.replace('EU ', '')}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Accordion: Color */}
              <div className="border-t border-gray-100 pt-5">
                <button
                  onClick={() => toggleSection('color')}
                  className="flex items-center justify-between w-full text-sm font-semibold text-black cursor-pointer"
                >
                  <span>Color {selectedColors.length > 0 && `(${selectedColors.length})`}</span>
                  {expandedSections.color ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {expandedSections.color && (
                  <div className="mt-4 grid grid-cols-4 gap-3 animate-fade-in">
                    {colorOptions.map(col => {
                      const isSelected = selectedColors.includes(col.name);
                      return (
                        <button
                          key={col.name}
                          onClick={() => handleColorToggle(col.name)}
                          className="flex flex-col items-center space-y-1 group cursor-pointer"
                          title={col.name}
                        >
                          <div 
                            className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${col.text} ${
                              isSelected ? 'ring-2 ring-black ring-offset-2 scale-105' : 'hover:scale-105'
                            }`}
                            style={{ backgroundColor: col.hex }}
                          >
                            {isSelected && <Check size={12} />}
                          </div>
                          <span className="text-[10px] text-[#757575] font-semibold group-hover:text-black">{col.name}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Accordion: Sports */}
              <div className="border-t border-gray-100 pt-5">
                <button
                  onClick={() => toggleSection('sport')}
                  className="flex items-center justify-between w-full text-sm font-semibold text-black cursor-pointer"
                >
                  <span>Sports {selectedSports.length > 0 && `(${selectedSports.length})`}</span>
                  {expandedSections.sport ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {expandedSections.sport && (
                  <div className="mt-4 space-y-3 animate-fade-in">
                    {sportOptions.map(sport => {
                      const checked = selectedSports.includes(sport);
                      return (
                        <label key={sport} className="flex items-center space-x-3 cursor-pointer group text-sm font-medium">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => handleSportToggle(sport)}
                            className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black accent-black cursor-pointer"
                          />
                          <span className="text-black group-hover:text-neutral-500">{sport}</span>
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </aside>
        )}

        {/* Right Main Grid */}
        <main className="flex-1" id="nike-catalog-main-panel">
          {processedProducts.length === 0 ? (
            <div className="py-20 text-center space-y-4" id="fallback-no-shoes">
              <SlidersHorizontal size={40} className="text-gray-300 mx-auto" strokeWidth={1} />
              <h3 className="text-lg font-bold text-black uppercase">No Products Found</h3>
              <p className="text-xs text-[#757575] max-w-sm mx-auto">
                We couldn't find any products matching your active filters. Click clear below to see all items in our inventory.
              </p>
              <button
                onClick={handleResetAll}
                className="bg-black hover:bg-neutral-800 text-white text-xs font-black uppercase tracking-wider px-6 py-3 rounded-full cursor-pointer transition-all"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div 
              className={`grid gap-x-4 gap-y-10 ${
                showFilters 
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
                  : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
              }`}
              id="nike-shoes-grid"
            >
              {processedProducts.map((product) => {
                const isFav = isFavourite(product.id);
                const hasMultipleColors = product.colors.length > 1;

                return (
                  <div
                    key={product.id}
                    onClick={() => navigateTo('product', product.id)}
                    className="flex flex-col group cursor-pointer relative"
                    id={`nike-shoe-card-${product.id}`}
                  >
                    {/* Image Stage Container */}
                    <div className="aspect-square w-full bg-[#f6f6f6] rounded-sm overflow-hidden relative mb-3 flex items-center justify-center">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                        referrerPolicy="no-referrer"
                      />

                      {/* Favourite Button (Float) */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavourite(product.id);
                        }}
                        className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-sm hover:scale-105 transition-all text-black hover:text-red-500 cursor-pointer"
                        aria-label="Add to Favourites"
                      >
                        <Heart size={16} className={isFav ? 'text-red-500 fill-red-500' : ''} />
                      </button>
                    </div>

                    {/* Metadata details aligned perfectly with Nike layout */}
                    <div className="text-left space-y-1" id={`shoe-info-${product.id}`}>
                      {/* Fresh drop / promo badge indicator */}
                      {(product.promo_badge || (!product.original_price && (product.is_fresh_drop || product.is_trending))) && (
                        <span className="text-[#9e3500] text-sm font-semibold tracking-normal block">
                          {product.promo_badge || (product.is_fresh_drop ? 'Just In' : 'Best Seller')}
                        </span>
                      )}

                      {/* Product Name */}
                      <h3 className="font-semibold text-black text-sm md:text-base leading-snug group-hover:text-neutral-700">
                        {product.name}
                      </h3>

                      {/* Category and Gender Tag */}
                      <p className="text-[#757575] text-sm font-normal">
                        {product.category}
                      </p>

                      {/* Colors count */}
                      <p className="text-[#757575] text-sm font-normal">
                        {product.colors.length} {hasMultipleColors ? 'Colors' : 'Color'}
                      </p>

                      {/* Price Block with standard local formatting */}
                      {product.original_price ? (
                        <div className="flex flex-wrap items-baseline gap-x-2 pt-1 text-sm md:text-base font-semibold">
                          <span className="text-black">Rp {product.price.toLocaleString('id-ID')}</span>
                          <span className="text-gray-400 line-through font-normal text-xs md:text-sm">Rp {product.original_price.toLocaleString('id-ID')}</span>
                          <span className="text-[#198057] font-medium text-xs md:text-sm">
                            {Math.round(((product.original_price - product.price) / product.original_price) * 100)}% off
                          </span>
                        </div>
                      ) : (
                        <p className="text-black text-sm md:text-base font-semibold pt-1">
                          Rp {product.price.toLocaleString('id-ID')}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
