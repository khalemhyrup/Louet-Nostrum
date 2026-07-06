import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { LandingPage } from './components/LandingPage';
import { ProductDetailPage } from './components/ProductDetailPage';
import { ShoppingBagPage } from './components/ShoppingBagPage';
import { FavouritesPage } from './components/FavouritesPage';
import { AuthPage } from './components/AuthPage';
import { CheckoutPage } from './components/CheckoutPage';
import { AllProductsPage } from './components/AllProductsPage';
import { MenPage } from './components/MenPage';
import { WomenPage } from './components/WomenPage';
import { KidsPage } from './components/KidsPage';
import { AddedToBagPopup } from './components/AddedToBagPopup';
import { Footer } from './components/Footer';

// Inner component to consume the Context Store
const AppContent: React.FC = () => {
  const { activePage, selectedProductId, products } = useStore();

  React.useEffect(() => {
    let title = 'Louet Nostrum';
    switch (activePage) {
      case 'home':
        title = 'Louet Nostrum | Paris Est. 1898';
        break;
      case 'men':
        title = 'Louet Nostrum | Men';
        break;
      case 'women':
        title = 'Louet Nostrum | Women';
        break;
      case 'kids':
        title = 'Louet Nostrum | Kids';
        break;
      case 'products':
        title = 'Louet Nostrum | Shop All Products';
        break;
      case 'product': {
        const prod = products.find(p => p.id === selectedProductId);
        title = prod ? `Louet Nostrum | ${prod.name}` : 'Louet Nostrum | Product Details';
        break;
      }
      case 'bag':
        title = 'Louet Nostrum | Shopping Bag';
        break;
      case 'favourites':
        title = 'Louet Nostrum | Favourites';
        break;
      case 'signin':
        title = 'Louet Nostrum | Sign In';
        break;
      case 'signup':
        title = 'Louet Nostrum | Join Us';
        break;
      case 'checkout':
        title = 'Louet Nostrum | Checkout';
        break;
      default:
        title = 'Louet Nostrum | Paris Est. 1898';
        break;
    }
    document.title = title;
  }, [activePage, selectedProductId, products]);

  const renderActivePage = () => {
    switch (activePage) {
      case 'home':
        return <LandingPage />;
      case 'product':
        return <ProductDetailPage />;
      case 'bag':
        return <ShoppingBagPage />;
      case 'favourites':
        return <FavouritesPage />;
      case 'signin':
      case 'signup':
        return <AuthPage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'products':
        return <AllProductsPage />;
      case 'men':
        return <MenPage />;
      case 'women':
        return <WomenPage />;
      case 'kids':
        return <KidsPage />;
      default:
        return <LandingPage />;
    }
  };

  return (
    <div className="min-h-screen bg-white text-black flex flex-col font-sans antialiased selection:bg-black selection:text-white" id="root-container">
      {/* Brand Navigation Header */}
      <Header />

      {/* Main Page Layout with micro-fade animation */}
      <main className="flex-grow animate-fade-in" key={activePage} id="main-content-canvas">
        {renderActivePage()}
      </main>

      {/* Added to Bag Floating slide-in Toast */}
      <AddedToBagPopup />

      {/* Unified Brand Footer */}
      <Footer />
    </div>
  );
};

// Top level App wrapping in Unified React Context Store
export default function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}
