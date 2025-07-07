import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Bell, X } from 'lucide-react';
import { ADVERTISEMENTS, APP_SETTINGS, UI_TEXT, ICON_SIZES } from '../config/appConfig';

interface HeaderProps {
  onCartClick: () => void;
  onNavigate?: (page: 'home' | 'menu' | 'favorites') => void;
}

export const Header: React.FC<HeaderProps> = ({ onCartClick, onNavigate }) => {
  const { cart } = useCart();
  const itemCount = cart.items.reduce((count, item) => count + item.quantity, 0);
  const [adsOpen, setAdsOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 glass-effect">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <a 
            href="#" 
            className="font-['Pacifico'] text-2xl text-primary"
            onClick={(e) => {
              e.preventDefault();
              if (onNavigate) onNavigate('home');
            }}
          >
            {APP_SETTINGS.name}
          </a>
          <div className="flex items-center gap-4">
            <div 
              className="relative w-10 h-10 flex items-center justify-center bg-gray-100 rounded-full cursor-pointer"
              onClick={() => setAdsOpen(!adsOpen)}
            >
              <Bell className="text-gray-700" size={ICON_SIZES.MEDIUM} />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {ADVERTISEMENTS.length}
              </span>
            </div>
            <div 
              className="relative w-10 h-10 flex items-center justify-center bg-black rounded-full cursor-pointer"
              onClick={onCartClick}
            >
              <ShoppingCart className="text-white" size={ICON_SIZES.MEDIUM} />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {itemCount}
                </span>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Advertisements Panel */}
      <div 
        className={`fixed inset-y-0 right-0 z-50 w-full sm:w-96 bg-white shadow-xl transform transition-transform duration-300 ease-in-out ${adsOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex flex-col h-full">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-800">{UI_TEXT.SPECIAL_OFFERS_TITLE}</h2>
            <button 
              className="w-10 h-10 flex items-center justify-center"
              onClick={() => setAdsOpen(false)}
            >
              <X size={ICON_SIZES.LARGE} className="text-gray-500" />
            </button>
          </div>
          
          <div className="flex-grow overflow-auto p-4">
            {ADVERTISEMENTS.map((ad) => (
              <div key={ad.id} className={`mb-6 bg-gradient-to-r ${ad.background} p-4 rounded-lg border ${ad.borderColor}`}>
                <div className="flex items-center mb-2">
                  <span className={`bg-${ad.badgeColor}-500 text-white text-xs px-2 py-1 rounded-full uppercase font-bold`}>
                    {ad.badge}
                  </span>
                  <span className="ml-auto text-sm text-gray-500">{UI_TEXT.LIMITED_TIME}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-800">{ad.title}</h3>
                <p className="text-gray-600 mb-4">{ad.description}</p>
                <button className="bg-primary text-white px-4 py-2 rounded-button text-sm font-medium hover:bg-gray-800 transition duration-300">
                  {ad.type === 'promotion' ? UI_TEXT.COPY_CODE : UI_TEXT.ORDER_NOW}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Backdrop */}
      {adsOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black bg-opacity-50 transition-opacity duration-300"
          onClick={() => setAdsOpen(false)}
        ></div>
      )}
    </>
  );
};