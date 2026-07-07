import React from 'react';
import { Trash2, Heart, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ShoppingBagPage: React.FC = () => {
  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    navigateTo,
    user,
    products
  } = useStore();

  const subtotal = cart.reduce((total, item) => {
    const price = item.product?.price || 0;
    return total + (price * item.quantity);
  }, 0);

  // Delivery criteria: Free standard delivery above Rp 1.500.000, else Rp 50.000
  const deliveryThreshold = 1500000;
  const deliveryFee = subtotal >= deliveryThreshold || subtotal === 0 ? 0 : 50000;
  const totalAmount = subtotal + deliveryFee;

  const hasOutOfStockItems = cart.some(item => item.product && item.product.stock !== undefined && item.product.stock <= 0);

  const handleCheckoutClick = () => {
    if (cart.length === 0) return;
    if (hasOutOfStockItems) {
      return;
    }
    navigateTo('checkout');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 text-black min-h-[70vh]" id="shopping-bag-page">
      <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-8">Bag</h1>

      {cart.length === 0 ? (
        // EMPTY BAG STATE (image_1.png layout fallback)
        <div className="text-center py-20 space-y-6 flex flex-col items-center" id="empty-bag-state">
          <div className="p-4 bg-gray-50 rounded-full text-gray-400">
            <ShoppingBag size={48} />
          </div>
          <div className="space-y-2 max-w-sm">
            <h2 className="text-xl font-bold">Your Bag is Empty</h2>
            <p className="text-sm text-gray-500 leading-relaxed font-medium">
              There are no items in your bag. Explore our collections and find your perfect pair.
            </p>
          </div>
          <button
            onClick={() => navigateTo('home')}
            className="bg-black hover:bg-gray-800 text-white font-extrabold text-sm px-8 py-3.5 rounded-full cursor-pointer transition-transform hover:scale-105 shadow-md"
            id="empty-bag-shop-btn"
          >
            Shop New Arrivals
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12" id="bag-main-grid">
          {/* LEFT COLUMN: CART ITEMS LIST (8 columns) */}
          <div className="lg:col-span-8 space-y-6" id="cart-items-column">
            {/* Delivery Incentive Banner */}
            <div className="bg-[#f5f5f5] rounded-xl p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-2 border border-gray-100" id="delivery-alert-banner">
              <div className="text-xs">
                <p className="font-bold">Free Delivery</p>
                <p className="text-gray-500 mt-0.5">Applies to orders of Rp {deliveryThreshold.toLocaleString('id-ID')} or more.</p>
              </div>
              {subtotal < deliveryThreshold ? (
                <button 
                  onClick={() => navigateTo('home')}
                  className="text-xs font-bold underline text-black hover:opacity-75"
                >
                  Add Rp {(deliveryThreshold - subtotal).toLocaleString('id-ID')} more for Free Delivery
                </button>
              ) : (
                <span className="bg-green-100 text-green-800 text-[10px] font-bold px-2 py-1 rounded">
                  QUALIFIED FOR FREE DELIVERY
                </span>
              )}
            </div>

            {/* Cart Items List */}
            <div className="space-y-6 divide-y divide-gray-100" id="cart-items-list">
              {cart.map((item, idx) => {
                const prod = item.product;
                if (!prod) return null;

                return (
                  <div 
                    key={item.id} 
                    className={`flex gap-4 md:gap-6 pt-6 ${idx === 0 ? 'pt-0' : ''}`}
                    id={`cart-item-row-${item.id}`}
                  >
                    {/* Item Image */}
                    <div 
                      onClick={() => navigateTo('product', prod.id)}
                      className="w-24 h-24 md:w-32 md:h-32 rounded-lg bg-[#f6f6f6] border border-gray-100 overflow-hidden flex-shrink-0 cursor-pointer group"
                    >
                      <img 
                        src={prod.images[0]} 
                        alt={prod.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Item Details */}
                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div className="space-y-1">
                        <div className="flex justify-between items-start gap-4">
                          <h3 
                            onClick={() => navigateTo('product', prod.id)}
                            className="font-bold text-sm md:text-base text-black hover:underline cursor-pointer truncate"
                          >
                            {prod.name}
                          </h3>
                          <span className="font-bold text-sm md:text-base">
                            Rp {(prod.price * item.quantity).toLocaleString('id-ID')}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 font-medium">{prod.category}</p>
                        <p className="text-xs text-gray-500 font-medium">Color: {item.color}</p>
                        <p className="text-xs text-gray-500 font-medium">Size: {item.size}</p>
                        {prod.stock !== undefined && prod.stock <= 0 && (
                          <p className="text-xs font-bold text-[#d9381e] mt-1 flex items-center gap-1" id={`out-of-stock-warning-${item.id}`}>
                            <span className="h-1.5 w-1.5 rounded-full bg-[#d9381e]" />
                            Stok Habis (Out of Stock) — Harap hapus item ini untuk lanjut checkout
                          </p>
                        )}
                      </div>

                      {/* Quantity & Delete Controls */}
                      <div className="flex items-center justify-between mt-4">
                        {/* Quantity Counter */}
                        <div className="flex items-center border border-gray-200 rounded-full px-2 py-1 space-x-3 bg-[#f9f9f9]">
                          <button
                            onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                            className="p-1 text-gray-500 hover:text-black hover:bg-gray-200 rounded-full transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="text-xs font-bold text-black w-4 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                            className="p-1 text-gray-500 hover:text-black hover:bg-gray-200 rounded-full transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        {/* Remove Button */}
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-all cursor-pointer"
                          aria-label="Remove item"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: ORDER SUMMARY SIDEBAR (4 columns) */}
          <div className="lg:col-span-4" id="bag-summary-column">
            <div className="bg-[#f9f9f9] rounded-2xl p-6 border border-gray-100 space-y-6 sticky top-6" id="sticky-summary-card">
              <h2 className="text-xl font-bold tracking-tight">Summary</h2>

              <div className="space-y-4 text-sm font-medium">
                {/* Subtotal */}
                <div className="flex justify-between">
                  <span className="text-[#757575]">Subtotal</span>
                  <span>Rp {subtotal.toLocaleString('id-ID')}</span>
                </div>

                {/* Delivery */}
                <div className="flex justify-between">
                  <span className="text-[#757575]">Estimated Delivery & Handling</span>
                  <span>{deliveryFee === 0 ? 'Free' : `Rp ${deliveryFee.toLocaleString('id-ID')}`}</span>
                </div>

                {/* Tax */}
                <div className="flex justify-between pb-4 border-b border-gray-200">
                  <span className="text-[#757575]">Estimated Tax</span>
                  <span className="text-gray-400">Included</span>
                </div>

                {/* Total */}
                <div className="flex justify-between text-base font-extrabold text-black pt-2">
                  <span>Total</span>
                  <span>Rp {totalAmount.toLocaleString('id-ID')}</span>
                </div>
              </div>

              {/* Checkout CTA Buttons */}
              <div className="space-y-3 pt-2" id="summary-checkout-actions">
                {hasOutOfStockItems && (
                  <div className="bg-red-50 border border-red-100 rounded-xl p-3 text-xs text-[#d9381e] font-semibold flex flex-col gap-1" id="checkout-stock-error">
                    <span>⚠️ Tidak bisa checkout</span>
                    <span className="font-medium text-gray-600">Terdapat barang dengan stok habis di tas Anda. Silakan hapus barang tersebut untuk memproses pesanan.</span>
                  </div>
                )}
                <button
                  onClick={handleCheckoutClick}
                  disabled={hasOutOfStockItems}
                  className={`w-full font-extrabold text-xs md:text-sm py-4 rounded-full flex items-center justify-center space-x-2 transition-all ${
                    hasOutOfStockItems
                      ? 'bg-neutral-200 text-neutral-400 cursor-not-allowed shadow-none'
                      : 'bg-black hover:bg-gray-800 text-white cursor-pointer hover:scale-[1.01]'
                  }`}
                  id="member-checkout-btn"
                >
                  <span>Member Checkout</span>
                  <ArrowRight size={16} />
                </button>

                <button
                  onClick={handleCheckoutClick}
                  disabled={hasOutOfStockItems}
                  className={`w-full font-extrabold text-xs md:text-sm py-4 rounded-full border transition-all ${
                    hasOutOfStockItems
                      ? 'bg-neutral-100 text-neutral-400 border-neutral-200 cursor-not-allowed'
                      : 'bg-white hover:bg-gray-50 text-black border-gray-200 cursor-pointer'
                  }`}
                  id="guest-checkout-btn"
                >
                  Guest Checkout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 7. WISHLIST / FAVOURITES PROMPT SECTION (image_1.png bottom layout) */}
      <section className="border-t border-gray-100 mt-20 pt-10" id="bag-wishlist-prompt">
        <div className="max-w-2xl bg-gray-50 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border border-gray-100">
          <div className="space-y-2">
            <h3 className="text-base font-bold flex items-center gap-2">
              <Heart size={18} className="text-red-500 fill-red-500" />
              <span>Want to view your Favourites?</span>
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed font-medium">
              Join Us or Sign In to save your favourite looks and access member exclusives with dynamic synching across all devices.
            </p>
          </div>
          <div className="flex gap-3 w-full md:w-auto" id="wishlist-prompt-actions">
            {!user ? (
              <>
                <button 
                  onClick={() => navigateTo('signin')}
                  className="flex-1 md:flex-initial bg-black text-white text-xs font-bold px-4 py-2.5 rounded-full cursor-pointer hover:bg-gray-800 text-center"
                >
                  Sign In
                </button>
                <button 
                  onClick={() => navigateTo('signin')}
                  className="flex-1 md:flex-initial bg-white border border-gray-200 text-black text-xs font-bold px-4 py-2.5 rounded-full cursor-pointer hover:bg-gray-50 text-center"
                >
                  Join Us
                </button>
              </>
            ) : (
              <button 
                onClick={() => navigateTo('favourites')}
                className="w-full md:w-auto bg-black text-white text-xs font-bold px-6 py-2.5 rounded-full cursor-pointer hover:bg-gray-800"
              >
                View Your Wishlist
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
