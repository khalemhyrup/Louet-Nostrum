import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase, SUPABASE_CONFIG_STATUS } from '../supabaseClient';
import { Product, CartItem, Favorite, Order, UserProfile } from '../types';

interface StoreContextType {
  // Navigation & Routing
  activePage: string;
  selectedProductId: number | null;
  navigateTo: (page: string, productId?: number | null) => void;
  navigateBack: () => void;

  // Products
  products: Product[];
  loadingProducts: boolean;

  // Cart / Shopping Bag
  cart: CartItem[];
  addToCart: (productId: number, size: string, color: string, quantity?: number) => void;
  updateCartQuantity: (cartItemId: string | number, quantity: number) => void;
  removeFromCart: (cartItemId: string | number) => void;
  clearCart: () => void;

  // Favourites
  favourites: Favorite[];
  toggleFavourite: (productId: number) => void;
  isFavourite: (productId: number) => boolean;

  // Authentication
  user: UserProfile | null;
  loadingAuth: boolean;
  signOut: () => Promise<void>;
  setUserProfile: (profile: UserProfile | null) => void;

  // Search
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  searchActive: boolean;
  setSearchActive: (active: boolean) => void;

  // Notification Popup ("Added to Bag")
  addedItemPopup: {
    visible: boolean;
    product: Product | null;
    size: string;
    color: string;
    quantity: number;
  } | null;
  setAddedItemPopup: (popup: any) => void;

  // Checkout
  checkoutSuccess: boolean;
  setCheckoutSuccess: (success: boolean) => void;
  supabaseConfig: typeof SUPABASE_CONFIG_STATUS;

  // Shared Filter States
  selectedCategory: string;
  setSelectedCategory: React.Dispatch<React.SetStateAction<string>>;
  selectedGenders: string[];
  setSelectedGenders: React.Dispatch<React.SetStateAction<string[]>>;
  priceRanges: string[];
  setPriceRanges: React.Dispatch<React.SetStateAction<string[]>>;
  selectedSizes: string[];
  setSelectedSizes: React.Dispatch<React.SetStateAction<string[]>>;
  selectedColors: string[];
  setSelectedColors: React.Dispatch<React.SetStateAction<string[]>>;
  selectedSports: string[];
  setSelectedSports: React.Dispatch<React.SetStateAction<string[]>>;
  sortBy: string;
  setSortBy: React.Dispatch<React.SetStateAction<string>>;
  showOnlySale: boolean;
  setShowOnlySale: React.Dispatch<React.SetStateAction<boolean>>;
  resetAllFilters: () => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

// Rich seed mock products in case Supabase is not connected
const SEED_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Nike Air Force 1 '07 LV8",
    category: "Men's Shoes",
    price: 1909000,
    original_price: 2299000,
    images: [
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=600&auto=format&fit=crop"
    ],
    colors: ["Metallic Silver/White/Coconut Milk/Black", "Red/White", "Green/White"],
    sizes: ["EU 38.5", "EU 39", "EU 40", "EU 40.5", "EU 41", "EU 42", "EU 42.5", "EU 43", "EU 44", "EU 44.5", "EU 45", "EU 45.5", "EU 46", "EU 47", "EU 47.5"],
    description: "The radiance lives on in the Nike Air Force 1 '07 LV8, the basketball original that puts a fresh spin on what you know best: crisp leather, bold colors and the perfect amount of flash to make you shine.",
    sport: "Basketball",
    is_fresh_drop: true,
    is_trending: true
  },
  {
    id: 2,
    name: "Nike Astrograbber Leather SE",
    category: "Men's Shoes",
    price: 2099000,
    images: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=600&auto=format&fit=crop"
    ],
    colors: ["Light Bone/Black/Sail", "Black/White"],
    sizes: ["EU 39", "EU 40", "EU 41", "EU 42", "EU 43", "EU 44", "EU 45"],
    description: "Bringing a classic 70s turf silhouette back with a premium leather finish. Features clean design lines and vintage vibes combined with modern cushioning.",
    sport: "Football",
    is_fresh_drop: true,
    is_trending: false
  },
  {
    id: 3,
    name: "Nike Total 90",
    category: "Men's Shoes",
    price: 1729000,
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=600&auto=format&fit=crop"
    ],
    colors: ["Silver/Yellow/Blue", "Red/Black", "White/Red"],
    sizes: ["EU 40", "EU 40.5", "EU 41", "EU 42", "EU 43", "EU 44", "EU 45"],
    description: "The iconic Nike Total 90 football boots return for lifestyle wear. Known for its off-center lacing system and legendary comfort, this release blends retro sports heritage with street style.",
    sport: "Football",
    is_fresh_drop: true,
    is_trending: true
  },
  {
    id: 4,
    name: "Nike Pegasus 42",
    category: "Men's Shoes",
    price: 1899000,
    images: [
      "https://images.unsplash.com/photo-1514989940723-e8e5163ccbe8?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=600&auto=format&fit=crop"
    ],
    colors: ["Blue/Volt/Black", "White/Silver"],
    sizes: ["EU 38.5", "EU 39", "EU 40", "EU 41", "EU 42", "EU 43", "EU 44", "EU 45"],
    description: "The workhorse with wings returns. The Nike Pegasus 42 continues to deliver responsive cushioning and structured support for everyday runners seeking maximum performance.",
    sport: "Running",
    is_fresh_drop: false,
    is_trending: true
  },
  {
    id: 5,
    name: "Nike Vomero 17",
    category: "Men's Shoes",
    price: 2199000,
    original_price: 2799000,
    images: [
      "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?q=80&w=600&auto=format&fit=crop"
    ],
    colors: ["Light Bone/Pewter/White", "All Black"],
    sizes: ["EU 40", "EU 41", "EU 42", "EU 43", "EU 44", "EU 45"],
    description: "Super soft, springy, and built with premium ZoomX foam. The Vomero 17 brings maximum comfort to your daily runs, keeping you energized mile after mile.",
    sport: "Running",
    is_fresh_drop: false,
    is_trending: true
  },
  {
    id: 6,
    name: "Nike Metcon 9",
    category: "Men's Shoes",
    price: 1979000,
    original_price: 2399000,
    images: [
      "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=600&auto=format&fit=crop"
    ],
    colors: ["Smoke Grey/Orange/Black", "White/Volt"],
    sizes: ["EU 39", "EU 40", "EU 41", "EU 42", "EU 43", "EU 44", "EU 45"],
    description: "Whatever your \"why\" is for working out, the Metcon 9 makes it all worth it. We improved on the 8 with a larger Hyperlift plate and added rubber rope wrap for intense training sessions.",
    sport: "Gym & Training",
    is_fresh_drop: false,
    is_trending: false
  },
  {
    id: 7,
    name: "Nike Cortez Leather",
    category: "Women's Shoes",
    price: 1399000,
    images: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop"
    ],
    colors: ["White/Black/Sail", "Pink/White"],
    sizes: ["EU 36", "EU 37", "EU 38", "EU 39", "EU 40"],
    description: "One word: tradition. From heritage running to fashion phenomenon, the retro appeal of the Cortez remains unmatched.",
    sport: "Lifestyle",
    is_fresh_drop: true,
    is_trending: true
  },
  {
    id: 8,
    name: "Nike Astrograbber 'Florette'",
    category: "Women's Shoes",
    price: 1909000,
    images: [
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=600&auto=format&fit=crop"
    ],
    colors: ["Sail/Cream/Green"],
    sizes: ["EU 36", "EU 37", "EU 38", "EU 39", "EU 40", "EU 41"],
    description: "Designed in collaboration with Florette, this model features delicate embroidery detail combined with premium textured leather panels.",
    sport: "Lifestyle",
    is_fresh_drop: true,
    is_trending: true
  },
  {
    id: 9,
    name: "Nike Cortez Kids",
    category: "Kids' Shoes",
    price: 999000,
    original_price: 1399000,
    images: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop"
    ],
    colors: ["White/Red/Blue"],
    sizes: ["EU 28", "EU 30", "EU 32", "EU 34", "EU 35"],
    description: "The retro icon shrunk down with softer materials and dual hook-and-loop straps for quick entry.",
    sport: "Lifestyle",
    is_fresh_drop: true,
    is_trending: false
  },
  {
    id: 10,
    name: "Nike Dunk Low GS",
    category: "Older Kids' Shoes",
    price: 1199000,
    images: [
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=600&auto=format&fit=crop"
    ],
    colors: ["Panda Black/White"],
    sizes: ["EU 32", "EU 34", "EU 35", "EU 36", "EU 37", "EU 38"],
    description: "Created for the hardwood but taken to the streets, the Nike Dunk Low GS delivers classic basketball style with supreme durability.",
    sport: "Lifestyle",
    is_fresh_drop: true,
    is_trending: true
  },
  {
    id: 11,
    name: "Nike Air Max Kids",
    category: "Kids' Shoes",
    price: 1299000,
    original_price: 1699000,
    images: [
      "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?q=80&w=600&auto=format&fit=crop"
    ],
    colors: ["Grey/Neon Green/Blue"],
    sizes: ["EU 30", "EU 32", "EU 34", "EU 35", "EU 36"],
    description: "With responsive Max Air cushioning underfoot, these sneakers provide lightweight, secure comfort for playground adventures.",
    sport: "Running",
    is_fresh_drop: false,
    is_trending: true
  },
  {
    id: 12,
    name: "Nike Pegasus Kids",
    category: "Kids' Running Shoes",
    price: 1099000,
    images: [
      "https://images.unsplash.com/photo-1514989940723-e8e5163bb782?q=80&w=600&auto=format&fit=crop"
    ],
    colors: ["Blue/Orange/White"],
    sizes: ["EU 30", "EU 32", "EU 34", "EU 35", "EU 36"],
    description: "Designed for track stars and playground dashers, featuring flexible zoom pods and breathable knit upper.",
    sport: "Running",
    is_fresh_drop: false,
    is_trending: true
  },
  {
    id: 13,
    name: "Nike Dunk Low Next Nature",
    category: "Women's Shoes",
    price: 1239200,
    original_price: 1549000,
    promo_badge: "Recycled Materials",
    images: [
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=600&auto=format&fit=crop"
    ],
    colors: ["White/Light Smoke Grey/Sail"],
    sizes: ["EU 36", "EU 37", "EU 38", "EU 39", "EU 40", "EU 41"],
    description: "Nike Dunk Low Next Nature, made from at least 20% recycled materials by weight, keeps it classic with a fresh design.",
    sport: "Lifestyle",
    is_fresh_drop: false,
    is_trending: true
  },
  {
    id: 14,
    name: "Nike Air Max 90",
    category: "Women's Shoes",
    price: 1759200,
    original_price: 2199000,
    images: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop"
    ],
    colors: ["Sail/Cream/Black"],
    sizes: ["EU 36", "EU 37", "EU 38", "EU 39", "EU 40", "EU 41"],
    description: "Nothing as fly, nothing as comfortable, nothing as proven—the Nike Air Max 90 stays true to its OG running roots with the iconic Waffle sole, stitched overlays and classic TPU accents.",
    sport: "Running",
    is_fresh_drop: false,
    is_trending: true
  },
  {
    id: 15,
    name: "Nike Air Max 95 Big Bubble 'OG'",
    category: "Men's shoes",
    price: 2135200,
    original_price: 2669000,
    images: [
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=600&auto=format&fit=crop"
    ],
    colors: ["Black/Volt/Ash/Dark Grey"],
    sizes: ["EU 40", "EU 41", "EU 42", "EU 43", "EU 44", "EU 45"],
    description: "Drawing inspiration from the human body and '90s track aesthetics, the Nike Air Max 95 mixes unbelievable comfort with fast-paced style.",
    sport: "Running",
    is_fresh_drop: false,
    is_trending: true
  },
  {
    id: 101,
    name: "Nike Rival",
    category: "Women's Ultrahigh-Support Padded Sports Bra",
    price: 999000,
    promo_badge: "Recycled Materials",
    images: [
      "https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/2c6497f0-e684-4619-8eac-a4784e250f0f/AS+W+NK+DF+RIVAL+BRA.png",
      "https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/509f9b21-a01a-4392-86aa-e6a9ae37df66/AS+W+NK+DF+RIVAL+BRA.png",
      "https://static.nike.com/a/images/t_web_pdp_535_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/15cc950b-1998-4a21-80d3-d9f60c72fd5b/AS+W+NK+DF+RIVAL+BRA.png"
    ],
    colors: ["Mint Green", "Black"],
    sizes: ["XS (A-C)", "S (A-C)", "M (C-E)", "L (A-B)", "L (C-E)", "XL (C-E)"],
    description: "A bra with ultrahigh support that shows up and shows off? Challenge accepted. Moulded cups and embedded underwire comfortably hold you in. And for flexible, breathable reinforcement, we've added foam padding. The result is the Nike Rival – offering our highest level of support yet for your most intense workouts.",
    sport: "Gym & Training",
    is_fresh_drop: true,
    is_trending: true,
    stock: 12
  },
  {
    id: 102,
    name: "Nike Solo Swoosh",
    category: "Men's Heavyweight Tops & T-Shirts",
    price: 599000,
    images: ["https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop"],
    colors: ["Sail/White", "Black/White"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "The Solo Swoosh t-shirt is made with thick, heavyweight organic cotton for a premium structure. Standard loose fit with dropped shoulders and embroidered iconic swoosh.",
    sport: "Lifestyle",
    is_fresh_drop: true,
    is_trending: true,
    stock: 15
  },
  {
    id: 103,
    name: "Nike Club Fleece",
    category: "Men's Hoodies & Sweatshirts",
    price: 899000,
    images: ["https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop"],
    colors: ["Dark Grey Heather", "Black", "Club Gold"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Universally loved for its comfort and durability, Club Fleece is for everyone. Always soft and made with our standard fit, it's an essential layer for cold days.",
    sport: "Lifestyle",
    is_fresh_drop: false,
    is_trending: true,
    stock: 20
  },
  {
    id: 104,
    name: "Nike ACG 'Smith Summit'",
    category: "Men's Pants & Leggings",
    price: 2399000,
    images: ["https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=600&auto=format&fit=crop"],
    colors: ["Black/Anthracite", "Clay Green"],
    sizes: ["S", "M", "L", "XL"],
    description: "Outdoor-ready pants inspired by Smith Rock in Oregon. Converts into shorts with a zip, features water-repellent fabric, and multiple utility pockets.",
    sport: "All Conditions Gear",
    is_fresh_drop: true,
    is_trending: true,
    stock: 5
  },
  {
    id: 105,
    name: "Nike Sportswear Club",
    category: "Men's Shorts",
    price: 499000,
    images: ["https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=600&auto=format&fit=crop"],
    colors: ["Black/White", "Midnight Navy"],
    sizes: ["S", "M", "L", "XL"],
    description: "Classic comfort in a casual package. Made from soft French terry fleece, these shorts feature an elastic waistband with drawstring for a secure fit.",
    sport: "Lifestyle",
    is_fresh_drop: false,
    is_trending: false,
    stock: 0
  },
  {
    id: 106,
    name: "Nike One Dri-FIT",
    category: "Women's Pants & Leggings",
    price: 749000,
    images: ["https://images.unsplash.com/photo-1506152983158-b4a74a01c721?q=80&w=600&auto=format&fit=crop"],
    colors: ["Black/White", "Smoky Mauve"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "Our most versatile leggings, perfect for workouts or casual lounging. Featuring non-sheer fabric and Dri-FIT technology to keep you dry and comfortable.",
    sport: "Gym & Training",
    is_fresh_drop: false,
    is_trending: true,
    stock: 8
  },
  {
    id: 107,
    name: "Nike (M) Dri-FIT Tank",
    category: "Women's Nike Maternity",
    price: 529000,
    images: ["https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=600&auto=format&fit=crop"],
    colors: ["Light Bone", "Black"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "Designed to grow with you before, during and after pregnancy. Made with super-soft fabric and moisture-wicking Dri-FIT technology.",
    sport: "Yoga",
    is_fresh_drop: true,
    is_trending: false,
    stock: 10
  }
];

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Navigation
  const [activePage, setActivePage] = useState<string>('home');
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);
  const [navigationCount, setNavigationCount] = useState<number>(0);

  // Core Data
  const [products, setProducts] = useState<Product[]>(SEED_PRODUCTS);
  const [loadingProducts, setLoadingProducts] = useState<boolean>(true);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favourites, setFavourites] = useState<Favorite[]>([]);

  // Auth State
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loadingAuth, setLoadingAuth] = useState<boolean>(true);

  // Search State
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchActive, setSearchActive] = useState<boolean>(false);

  // Checkout Status
  const [checkoutSuccess, setCheckoutSuccess] = useState<boolean>(false);

  // Shared Filter States
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedGenders, setSelectedGenders] = useState<string[]>([]);
  const [priceRanges, setPriceRanges] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSports, setSelectedSports] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<string>('default');
  const [showOnlySale, setShowOnlySale] = useState<boolean>(false);

  const resetAllFilters = () => {
    setSelectedCategory('All');
    setSelectedGenders([]);
    setPriceRanges([]);
    setSelectedSizes([]);
    setSelectedColors([]);
    setSelectedSports([]);
    setSortBy('default');
    setShowOnlySale(false);
  };

  // "Added to Bag" Popup
  const [addedItemPopup, setAddedItemPopup] = useState<{
    visible: boolean;
    product: Product | null;
    size: string;
    color: string;
    quantity: number;
  } | null>(null);

  // Synchronize URL query params / pathname on load
  useEffect(() => {
    const handleLocationChange = () => {
      let path = window.location.hash || '';
      if (path.startsWith('#')) {
        path = path.substring(1); // Remove the '#'
      }
      if (!path || path === '/') {
        path = window.location.pathname;
      }
      
      if (path === '/' || path === '/home') {
        setActivePage('home');
      } else if (path.startsWith('/product/')) {
        const idStr = path.split('/').pop();
        const id = idStr ? parseInt(idStr, 10) : null;
        if (id && !isNaN(id)) {
          setActivePage('product');
          setSelectedProductId(id);
        } else {
          setActivePage('home');
        }
      } else if (path === '/bag') {
        setActivePage('bag');
      } else if (path === '/favourites') {
        setActivePage('favourites');
      } else if (path === '/signin') {
        setActivePage('signin');
      } else if (path === '/signup') {
        setActivePage('signup');
      } else if (path === '/checkout') {
        setActivePage('checkout');
      } else if (path === '/products') {
        setActivePage('products');
      } else if (path === '/men') {
        setActivePage('men');
      } else if (path === '/women') {
        setActivePage('women');
      } else if (path === '/kids') {
        setActivePage('kids');
      } else {
        setActivePage('home');
      }
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    handleLocationChange();

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  // Set up custom router navigation helper
  const navigateTo = (page: string, productId: number | null = null) => {
    setSearchActive(false); // Close search when navigating
    setNavigationCount(prev => prev + 1);
    
    let url = '/';
    if (page === 'home') url = '/';
    else if (page === 'product' && productId) url = `/product/${productId}`;
    else if (page === 'bag') url = '/bag';
    else if (page === 'favourites') url = '/favourites';
    else if (page === 'signin') url = '/signin';
    else if (page === 'signup') url = '/signup';
    else if (page === 'checkout') url = '/checkout';
    else if (page === 'products') url = '/products';
    else if (page === 'men') url = '/men';
    else if (page === 'women') url = '/women';
    else if (page === 'kids') url = '/kids';

    // Update Browser History API with Hash Routing
    const hashUrl = url === '/' ? '#/' : `#${url}`;
    window.history.pushState({}, '', hashUrl);
    setActivePage(page);
    setSelectedProductId(productId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Set up navigation back helper
  const navigateBack = () => {
    if (navigationCount > 0) {
      window.history.back();
    } else {
      navigateTo('home');
    }
  };

  // 1. Listen for Supabase Authentication
  useEffect(() => {
    if (!SUPABASE_CONFIG_STATUS.isConfigured) {
      // Offline/Local Auth Mock
      const storedUser = localStorage.getItem('ln_mock_user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
      setLoadingAuth(false);
      return;
    }

    const syncProfileToDatabase = async (userId: string, email: string, fullName: string) => {
      try {
        await supabase.from('users').upsert({
          id: userId,
          email: email,
          full_name: fullName
        });
      } catch (err) {
        console.error('Error syncing profile to public.users:', err);
      }
    };

    const initAuth = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          const emailVal = session.user.email || '';
          const fullNameVal = session.user.user_metadata?.full_name || '';
          setUser({
            id: session.user.id,
            email: emailVal,
            full_name: fullNameVal
          });
          syncProfileToDatabase(session.user.id, emailVal, fullNameVal);
        }
      } catch (err) {
        console.error('Error fetching session:', err);
      } finally {
        setLoadingAuth(false);
      }
    };

    initAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (session?.user) {
          const emailVal = session.user.email || '';
          const fullNameVal = session.user.user_metadata?.full_name || '';
          setUser({
            id: session.user.id,
            email: emailVal,
            full_name: fullNameVal
          });
          syncProfileToDatabase(session.user.id, emailVal, fullNameVal);
        } else {
          setUser(null);
        }
        setLoadingAuth(false);
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // Mock Profile Updater Helper
  const setUserProfile = (profile: UserProfile | null) => {
    setUser(profile);
    if (profile) {
      localStorage.setItem('ln_mock_user', JSON.stringify(profile));
    } else {
      localStorage.removeItem('ln_mock_user');
    }
  };

  // Sign out helper
  const signOut = async () => {
    if (SUPABASE_CONFIG_STATUS.isConfigured) {
      await supabase.auth.signOut();
    }
    setUser(null);
    localStorage.removeItem('ln_mock_user');
    setCart([]);
    setFavourites([]);
    navigateTo('home');
  };

  // 2. Fetch Products
  useEffect(() => {
    const fetchProducts = async () => {
      setLoadingProducts(true);
      if (!SUPABASE_CONFIG_STATUS.isConfigured) {
        // Graceful mock products load
        setProducts(SEED_PRODUCTS);
        setLoadingProducts(false);
        return;
      }

      try {
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .order('id', { ascending: true });

        if (error) throw error;

        if (data && data.length > 0) {
          setProducts(data);
        } else {
          // If connection succeeds but table is empty, use seed data
          setProducts(SEED_PRODUCTS);
        }
      } catch (err) {
        console.warn('Supabase fetch failed, falling back to rich mock data:', err);
        setProducts(SEED_PRODUCTS);
      } finally {
        setLoadingProducts(false);
      }
    };

    fetchProducts();
  }, []);

  // 3. Cart & Favourites Loading based on auth state
  useEffect(() => {
    const loadCartAndFavourites = async () => {
      // Clear or load based on user
      if (user) {
        if (SUPABASE_CONFIG_STATUS.isConfigured) {
          try {
            // Load Cart from Supabase
            const { data: cartData, error: cartError } = await supabase
              .from('cart_items')
              .select('*, product:products(*)')
              .eq('user_id', user.id);

            if (cartError) throw cartError;
            if (cartData) setCart(cartData);

            // Load Favourites from Supabase
            const { data: favData, error: favError } = await supabase
              .from('favourites')
              .select('*, product:products(*)')
              .eq('user_id', user.id);

            if (favError) throw favError;
            if (favData) setFavourites(favData);
          } catch (err) {
            console.warn('Error loading user data from Supabase, loading from LocalStorage:', err);
            loadLocalCartAndFavs();
          }
        } else {
          // User logged in locally
          loadLocalCartAndFavs();
        }
      } else {
        // Guest user
        loadLocalCartAndFavs();
      }
    };

    const loadLocalCartAndFavs = () => {
      const storedCart = localStorage.getItem(`ln_cart_${user?.id || 'guest'}`);
      const storedFavs = localStorage.getItem(`ln_favs_${user?.id || 'guest'}`);
      setCart(storedCart ? JSON.parse(storedCart) : []);
      setFavourites(storedFavs ? JSON.parse(storedFavs) : []);
    };

    loadCartAndFavourites();
  }, [user]);

  // Sync Cart & Favourites to LocalStorage for guest or fallback
  useEffect(() => {
    if (!user || !supabase) {
      localStorage.setItem(`ln_cart_${user?.id || 'guest'}`, JSON.stringify(cart));
    }
  }, [cart, user]);

  useEffect(() => {
    if (!user || !supabase) {
      localStorage.setItem(`ln_favs_${user?.id || 'guest'}`, JSON.stringify(favourites));
    }
  }, [favourites, user]);

  // 4. Cart Operations
  const addToCart = async (productId: number, size: string, color: string, quantity = 1) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Trigger Added to Bag Toast
    setAddedItemPopup({
      visible: true,
      product,
      size,
      color,
      quantity
    });

    if (user && supabase) {
      try {
        // Check if item already exists in Supabase cart
        const { data: existing, error: fetchErr } = await supabase
          .from('cart_items')
          .select('*')
          .eq('user_id', user.id)
          .eq('product_id', productId)
          .eq('size', size)
          .eq('color', color)
          .maybeSingle();

        if (fetchErr) throw fetchErr;

        if (existing) {
          const newQty = existing.quantity + quantity;
          const { error: updateErr } = await supabase
            .from('cart_items')
            .update({ quantity: newQty })
            .eq('id', existing.id);

          if (updateErr) throw updateErr;

          setCart(prev => prev.map(item => 
            item.product_id === productId && item.size === size && item.color === color
              ? { ...item, quantity: newQty }
              : item
          ));
        } else {
          const { data: inserted, error: insertErr } = await supabase
            .from('cart_items')
            .insert({
              user_id: user.id,
              product_id: productId,
              size,
              color,
              quantity
            })
            .select('*, product:products(*)')
            .single();

          if (insertErr) throw insertErr;
          if (inserted) {
            setCart(prev => [...prev, inserted]);
          }
        }
        return;
      } catch (err) {
        console.error('Supabase addToCart failed, falling back to local:', err);
      }
    }

    // Local / Fallback Cart Logic
    setCart(prev => {
      const matchIndex = prev.findIndex(item => 
        item.product_id === productId && item.size === size && item.color === color
      );

      if (matchIndex > -1) {
        const nextCart = [...prev];
        nextCart[matchIndex] = {
          ...nextCart[matchIndex],
          quantity: nextCart[matchIndex].quantity + quantity
        };
        return nextCart;
      } else {
        const newLocalItem: CartItem = {
          id: `local_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          product_id: productId,
          size,
          color,
          quantity,
          product
        };
        return [...prev, newLocalItem];
      }
    });
  };

  const updateCartQuantity = async (cartItemId: string | number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }

    if (user && supabase && typeof cartItemId === 'number') {
      try {
        const { error } = await supabase
          .from('cart_items')
          .update({ quantity })
          .eq('id', cartItemId);

        if (error) throw error;

        setCart(prev => prev.map(item => item.id === cartItemId ? { ...item, quantity } : item));
        return;
      } catch (err) {
        console.error('Supabase updateCartQuantity failed, falling back locally:', err);
      }
    }

    // Local Update
    setCart(prev => prev.map(item => item.id === cartItemId ? { ...item, quantity } : item));
  };

  const removeFromCart = async (cartItemId: string | number) => {
    if (user && supabase && typeof cartItemId === 'number') {
      try {
        const { error } = await supabase
          .from('cart_items')
          .delete()
          .eq('id', cartItemId);

        if (error) throw error;

        setCart(prev => prev.filter(item => item.id !== cartItemId));
        return;
      } catch (err) {
        console.error('Supabase removeFromCart failed, falling back locally:', err);
      }
    }

    // Local Update
    setCart(prev => prev.filter(item => item.id !== cartItemId));
  };

  const clearCart = async () => {
    if (user && supabase) {
      try {
        const { error } = await supabase
          .from('cart_items')
          .delete()
          .eq('user_id', user.id);

        if (error) throw error;
      } catch (err) {
        console.error('Supabase clearCart failed:', err);
      }
    }
    setCart([]);
  };

  // 5. Favourites Operations
  const toggleFavourite = async (productId: number) => {
    const isFav = favourites.some(f => f.product_id === productId);

    if (user && supabase) {
      try {
        if (isFav) {
          const { error } = await supabase
            .from('favourites')
            .delete()
            .eq('user_id', user.id)
            .eq('product_id', productId);

          if (error) throw error;
          setFavourites(prev => prev.filter(f => f.product_id !== productId));
        } else {
          const { data: inserted, error } = await supabase
            .from('favourites')
            .insert({
              user_id: user.id,
              product_id: productId
            })
            .select('*, product:products(*)')
            .single();

          if (error) throw error;
          if (inserted) {
            setFavourites(prev => [...prev, inserted]);
          }
        }
        return;
      } catch (err) {
        console.error('Supabase toggleFavourite failed, falling back locally:', err);
      }
    }

    // Local Favourite logic
    const product = products.find(p => p.id === productId);
    if (!product) return;

    if (isFav) {
      setFavourites(prev => prev.filter(f => f.product_id !== productId));
    } else {
      const newLocalFav: Favorite = {
        id: Date.now(),
        product_id: productId,
        product
      };
      setFavourites(prev => [...prev, newLocalFav]);
    }
  };

  const isFavourite = (productId: number) => {
    return favourites.some(f => f.product_id === productId);
  };

  return (
    <StoreContext.Provider value={{
      activePage,
      selectedProductId,
      navigateTo,
      navigateBack,
      products,
      loadingProducts,
      cart,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      favourites,
      toggleFavourite,
      isFavourite,
      user,
      loadingAuth,
      signOut,
      setUserProfile,
      searchQuery,
      setSearchQuery,
      searchActive,
      setSearchActive,
      addedItemPopup,
      setAddedItemPopup,
      checkoutSuccess,
      setCheckoutSuccess,
      supabaseConfig: SUPABASE_CONFIG_STATUS,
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
      resetAllFilters
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
