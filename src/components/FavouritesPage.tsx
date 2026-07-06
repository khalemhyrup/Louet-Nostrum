import React from 'react';
import { Heart, Trash2, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const FavouritesPage: React.FC = () => {
  const { favourites, toggleFavourite, navigateTo, addToCart } = useStore();

  const handleQuickAdd = (productId: number, size: string, color: string) => {
    addToCart(productId, size, color, 1);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 text-black min-h-[70vh]" id="favourites-page">
      <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-8">Favourites</h1>

      {favourites.length === 0 ? (
        // EMPTY STATE (Matches image_4.png exactly)
        <div className="py-20 flex flex-col items-center justify-center text-center space-y-6" id="empty-favourites">
          <div className="p-4 bg-gray-50 rounded-full text-gray-400">
            <Heart size={44} />
          </div>
          <div className="space-y-2 max-w-sm">
            <h2 className="text-xl font-bold text-gray-800">No Favourites Saved</h2>
            <p className="text-sm text-gray-500 leading-relaxed font-medium">
              Items added to your Favourites will be saved here, keeping your wishlist synced.
            </p>
          </div>
          <button
            onClick={() => navigateTo('home')}
            className="bg-black text-white text-xs font-bold px-8 py-3.5 rounded-full hover:bg-gray-800 cursor-pointer transition-transform hover:scale-105 shadow-md"
            id="favourites-shop-btn"
          >
            Find Your Next Pair
          </button>
        </div>
      ) : (
        // FAVOURITES GRID
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6" id="favourites-grid">
          {favourites.map((fav) => {
            const prod = fav.product;
            if (!prod) return null;

            return (
              <div 
                key={fav.id || prod.id}
                className="group border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col bg-white"
                id={`favourite-item-card-${prod.id}`}
              >
                {/* Image Section */}
                <div 
                  onClick={() => navigateTo('product', prod.id)}
                  className="aspect-square bg-[#f6f6f6] overflow-hidden cursor-pointer relative"
                >
                  <img 
                    src={prod.images[0]} 
                    alt={prod.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Delete Badge */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavourite(prod.id);
                    }}
                    className="absolute top-3 right-3 bg-white p-2 rounded-full border border-gray-100 hover:text-red-500 hover:bg-red-50 shadow-sm transition-all cursor-pointer"
                    aria-label="Remove from Favourites"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                {/* Content Section */}
                <div className="p-4 flex flex-col flex-1">
                  <h3 
                    onClick={() => navigateTo('product', prod.id)}
                    className="font-bold text-sm text-[#111] hover:underline cursor-pointer truncate"
                  >
                    {prod.name}
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">{prod.category}</p>
                  <p className="font-bold text-sm mt-2">
                    Rp {prod.price.toLocaleString('id-ID')}
                  </p>

                  <div className="mt-auto pt-4 space-y-2">
                    {/* View Details CTA */}
                    <button
                      onClick={() => navigateTo('product', prod.id)}
                      className="w-full py-2.5 bg-black hover:bg-gray-800 text-white text-xs font-bold rounded-lg flex items-center justify-center space-x-1.5 cursor-pointer transition-all"
                    >
                      <ShoppingBag size={14} />
                      <span>Select & Add to Bag</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
