import React, { useState, useEffect } from 'react';
import { Heart, ShoppingBag, ArrowLeft, Check, ShieldCheck, RefreshCw, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ProductDetailPage: React.FC = () => {
  const {
    selectedProductId,
    products,
    addToCart,
    toggleFavourite,
    isFavourite,
    navigateTo,
    navigateBack
  } = useStore();

  // Find selected product
  const product = products.find(p => p.id === selectedProductId);

  // If product not found, fallback safely to first product or redirect
  useEffect(() => {
    if (!product && products.length > 0) {
      // Graceful fallback if invalid ID
    }
  }, [product, products]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-24 text-center space-y-4" id="product-not-found">
        <h2 className="text-2xl font-bold text-gray-800">Product Not Found</h2>
        <p className="text-gray-500">The product you are looking for does not exist or has been removed.</p>
        <button 
          onClick={() => navigateTo('home')}
          className="bg-black text-white px-6 py-2.5 rounded-full text-sm font-bold cursor-pointer"
        >
          Return to Home
        </button>
      </div>
    );
  }

  // Gallery state
  const [activeImage, setActiveImage] = useState<string>(product.images[0]);
  // Color selection state (default to first color)
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]);
  // Size selection state
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  // Size validation error state
  const [sizeError, setSizeError] = useState<boolean>(false);

  // Sync state if product ID changes
  useEffect(() => {
    setActiveImage(product.images[0]);
    setSelectedColor(product.colors[0]);
    setSelectedSize(null);
    setSizeError(false);
  }, [selectedProductId, product]);

  const handleAddToBag = () => {
    if (product.stock !== undefined && product.stock <= 0) {
      return;
    }
    if (!selectedSize) {
      setSizeError(true);
      // Auto scroll slightly to size grid or highlight it
      return;
    }
    setSizeError(false);
    addToCart(product.id, selectedSize, selectedColor, 1);
  };

  const handleSizeSelect = (size: string) => {
    setSelectedSize(size);
    setSizeError(false);
  };

  const isProductFav = isFavourite(product.id);

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-8 text-black" id="product-detail-page">
      {/* Back Button */}
      <button 
        onClick={() => navigateBack()}
        className="flex items-center space-x-2 text-xs font-bold text-gray-500 hover:text-black mb-8 cursor-pointer group"
        id="back-to-home-btn"
      >
        <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
        <span>Back to Collections</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12" id="product-detail-grid">
        {/* LEFT COLUMN: MULTI-IMAGE GALLERY (4 columns on large screens) */}
        <div className="lg:col-span-7 flex flex-col md:flex-row-reverse gap-4" id="image-gallery-section">
          {/* Main Display Image */}
          <div className="flex-1 aspect-square rounded-2xl overflow-hidden bg-[#f6f6f6] border border-gray-100 relative shadow-sm">
            <img 
              src={activeImage} 
              alt={product.name} 
              className="w-full h-full object-cover transition-all duration-300"
              referrerPolicy="no-referrer"
              id="main-product-display-img"
            />
          </div>

          {/* Thumbnails Sidebar */}
          <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-x-visible pb-2 md:pb-0" id="gallery-thumbnails">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(img)}
                className={`w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden bg-[#f6f6f6] border-2 flex-shrink-0 cursor-pointer transition-all ${
                  activeImage === img ? 'border-black' : 'border-transparent opacity-70 hover:opacity-100'
                }`}
                id={`thumbnail-btn-${idx}`}
              >
                <img 
                  src={img} 
                  alt={`${product.name} gallery ${idx + 1}`} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: PRODUCT INFO & SELECTION (5 columns on large screens) */}
        <div className="lg:col-span-5 flex flex-col space-y-6" id="product-info-selection-panel">
          {/* Main info block */}
          <div className="space-y-2">
            <span className={`text-sm font-semibold tracking-wide uppercase ${product.original_price ? 'text-[#d9381e]' : 'text-red-600'}`}>
              {product.original_price ? 'Sale' : product.is_fresh_drop ? 'Fresh Drop' : 'Featured Collection'}
            </span>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight" id="detail-product-name">{product.name}</h1>
            <p className="text-sm font-medium text-gray-500" id="detail-product-category">{product.category}</p>
            {product.original_price ? (
              <div className="flex items-baseline space-x-3 mt-2" id="detail-product-price">
                <span className="text-xl md:text-2xl font-black text-[#d9381e]">Rp {product.price.toLocaleString('id-ID')}</span>
                <span className="text-sm md:text-base text-gray-400 line-through font-normal">Rp {product.original_price.toLocaleString('id-ID')}</span>
              </div>
            ) : (
              <p className="text-xl md:text-2xl font-black mt-2" id="detail-product-price">
                Rp {product.price.toLocaleString('id-ID')}
              </p>
            )}
          </div>

          <div className="border-t border-gray-100 my-2" />

          {/* Color Selection Block */}
          <div className="space-y-3" id="color-selection-block">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500">Select Color</h3>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`px-4 py-2 text-xs font-bold border rounded-full cursor-pointer transition-all ${
                    selectedColor === color 
                      ? 'bg-black border-black text-white' 
                      : 'bg-white border-gray-200 text-gray-700 hover:border-black'
                  }`}
                  id={`color-btn-${color.replace(/\//g, '-')}`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Size Grid Block (Nike Style, image_3.png) */}
          <div className="space-y-3" id="size-selection-block">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500">Select Size</h3>
              <button onClick={() => navigateTo('home')} className="text-xs text-gray-400 hover:text-black underline">Size Guide</button>
            </div>

            {/* Error Message */}
            {sizeError && (
              <p className="text-xs font-semibold text-red-600 animate-bounce" id="size-selection-error">
                ⚠️ Please select an athletic size below before adding to your shopping bag.
              </p>
            )}

            {/* Sizes Grid */}
            <div className="grid grid-cols-3 gap-2" id="sizes-grid">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => handleSizeSelect(size)}
                  className={`py-3 text-xs font-bold border rounded-md cursor-pointer transition-all ${
                    selectedSize === size 
                      ? 'border-black bg-black text-white font-extrabold' 
                      : 'border-gray-200 bg-white text-gray-800 hover:border-black'
                  }`}
                  id={`size-btn-${size.replace(/\s/g, '-')}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Add to Bag and Favourite Actions */}
          <div className="flex flex-col space-y-3 pt-4" id="action-buttons-group">
            {product.stock !== undefined && (
              <div className="text-xs font-semibold px-1" id="detail-product-stock-status">
                {product.stock <= 0 ? (
                  <span className="text-[#d9381e] flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-[#d9381e]" />
                    Stok Habis (Out of Stock) — Hanya bisa dilihat saja
                  </span>
                ) : product.stock <= 3 ? (
                  <span className="text-amber-600 flex items-center gap-1 animate-pulse">
                    <span className="h-2 w-2 rounded-full bg-amber-600" />
                    Hanya sisa {product.stock} barang lagi! (Sisa {product.stock} pasang!)
                  </span>
                ) : (
                  <span className="text-emerald-600 flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-emerald-600" />
                    Tersedia (Ready Stock — sisa {product.stock} items)
                  </span>
                )}
              </div>
            )}

            {/* Add to Bag Button */}
            <button
              onClick={handleAddToBag}
              disabled={product.stock !== undefined && product.stock <= 0}
              className={`w-full font-extrabold text-sm py-4 rounded-full flex items-center justify-center space-x-2 transition-all shadow-lg ${
                product.stock !== undefined && product.stock <= 0
                  ? 'bg-neutral-200 text-neutral-400 cursor-not-allowed shadow-none'
                  : 'bg-black hover:bg-gray-800 text-white cursor-pointer hover:scale-[1.01]'
              }`}
              id="add-to-bag-cta-btn"
            >
              <ShoppingBag size={18} />
              <span>{product.stock !== undefined && product.stock <= 0 ? 'Stok Habis' : 'Add to Bag'}</span>
            </button>

            {/* Favourite Button */}
            <button
              onClick={() => toggleFavourite(product.id)}
              className={`w-full py-4 rounded-full border text-xs font-bold flex items-center justify-center space-x-2 transition-all cursor-pointer ${
                isProductFav 
                  ? 'bg-red-50 border-red-200 text-red-600 font-extrabold shadow-sm' 
                  : 'bg-white border-gray-200 text-black hover:border-black'
              }`}
              id="favourite-cta-btn"
            >
              <Heart size={16} className={isProductFav ? 'fill-red-600 text-red-600' : ''} />
              <span>{isProductFav ? 'In Favourites' : 'Add to Favourites'}</span>
            </button>
          </div>

          <div className="border-t border-gray-100 my-2" />

          {/* Product Description Block */}
          <div className="space-y-3" id="description-block">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500">Product Story</h3>
            <p className="text-sm text-gray-600 leading-relaxed font-medium">
              {product.description}
            </p>
          </div>

          {/* Shipping Policy and Highlights */}
          <div className="border-t border-gray-100 pt-6 space-y-4 text-xs text-gray-600" id="policy-highlights">
            <div className="flex items-start space-x-3">
              <Truck size={16} className="text-gray-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-bold text-black">Free Standard Shipping</p>
                <p>Enjoy free standard home delivery on all purchases above Rp 1.500.000.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <RefreshCw size={16} className="text-gray-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-bold text-black">30-Day Free Returns</p>
                <p>Unhappy with your fit? Return or exchange hassle-free within 30 days of purchase.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <ShieldCheck size={16} className="text-gray-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-bold text-black">100% Authentic Product Guarantee</p>
                <p>Straight from Louet Nostrum athletic labs to your doorstep.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
