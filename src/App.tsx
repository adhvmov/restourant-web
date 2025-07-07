import React, { useState } from 'react';
import { Home } from './pages/Home';
import { Menu } from './pages/Menu';
import { Favorites } from './pages/Favorites';
import { Cart } from './components/Cart';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { ScrollToTop } from './components/ScrollToTop';
import { CartProvider } from './context/CartContext';
import { FavoritesProvider } from './context/FavoritesContext';

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'menu' | 'favorites'>('home');
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <CartProvider>
      <FavoritesProvider>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <Header 
            onCartClick={() => setCartOpen(true)} 
            onNavigate={setCurrentPage}
          />
          
          <main className="flex-grow pt-20 pb-24">
            {currentPage === 'home' && <Home onNavigate={setCurrentPage} />}
            {currentPage === 'menu' && <Menu />}
            {currentPage === 'favorites' && <Favorites />}
          </main>
          
          <Navigation 
            currentPage={currentPage} 
            onNavigate={setCurrentPage} 
          />
          
          <Cart 
            isOpen={cartOpen} 
            onClose={() => setCartOpen(false)} 
          />
          
          <ScrollToTop />
        </div>
      </FavoritesProvider>
    </CartProvider>
  );
}

export default App;