import React, { useEffect } from 'react';
import { X, Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const AddedToBagPopup: React.FC = () => {
  const { addedItemPopup, setAddedItemPopup, navigateTo, cart } = useStore();

  // Auto-close popup after 5 seconds
  useEffect(() => {
    if (addedItemPopup?.visible) {
      const timer = setTimeout(() => {
        setAddedItemPopup(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [addedItemPopup]);

  if (!addedItemPopup || !addedItemPopup.visible || !addedItemPopup.product) {
    return null;
  }

  const { product, size, color, quantity } = addedItemPopup;
  const totalCartItems = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div 
      className="fixed top-24 right-6 bg-white border border-gray-100 rounded-2xl shadow-2xl p-5 w-80 z-50 animate-fade-in-right border-l-4 border-l-black"
      id="added-to-bag-toast-popup"
    >
      {/* Header Row */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center space-x-2 text-green-600">
          <div className="bg-green-100 p-1 rounded-full">
            <Check size={14} />
          </div>
          <span className="text-xs font-black tracking-wide uppercase">Added to Bag</span>
        </div>
        <button 
          onClick={() => setAddedItemPopup(null)}
          className="p-1 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
          aria-label="Dismiss"
          id="toast-close-btn"
        >
          <X size={14} className="text-gray-500 hover:text-black" />
        </button>
      </div>

      {/* Product Content Grid */}
      <div className="flex gap-4 mb-4" id="toast-product-grid">
        <img 
          src={product.images[0]} 
          alt={product.name} 
          className="w-16 h-16 object-cover rounded-md border bg-[#f6f6f6]"
          referrerPolicy="no-referrer"
        />
        <div className="flex-1 min-w-0 text-xs font-semibold text-black">
          <p className="truncate font-extrabold">{product.name}</p>
          <p className="text-gray-500 text-[10px] truncate mt-0.5">{product.category}</p>
          <p className="text-gray-500 text-[10px]">Size: {size}</p>
          <p className="text-gray-500 text-[10px] truncate">Color: {color}</p>
          <p className="text-black font-extrabold mt-1">
            Rp {product.price.toLocaleString('id-ID')}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-2" id="toast-action-buttons">
        <button
          onClick={() => {
            setAddedItemPopup(null);
            navigateTo('bag');
          }}
          className="w-full py-2 bg-white hover:bg-gray-50 border border-gray-200 text-black text-xs font-bold rounded-full cursor-pointer transition-all text-center block"
          id="toast-view-bag-btn"
        >
          View Bag ({totalCartItems})
        </button>
        <button
          onClick={() => {
            setAddedItemPopup(null);
            navigateTo('checkout');
          }}
          className="w-full py-2 bg-black hover:bg-gray-800 text-white text-xs font-bold rounded-full cursor-pointer transition-all text-center block"
          id="toast-checkout-btn"
        >
          Checkout
        </button>
      </div>
    </div>
  );
};
