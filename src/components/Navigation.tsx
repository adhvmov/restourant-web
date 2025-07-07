import React from 'react';
import { Home, Utensils, Heart } from 'lucide-react';

interface NavigationProps {
  currentPage: 'home' | 'menu' | 'favorites';
  onNavigate: (page: 'home' | 'menu' | 'favorites') => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentPage, onNavigate }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40">
      <div className="container mx-auto px-4">
        <div className="flex justify-around items-center py-3">
          <button 
            onClick={() => onNavigate('home')} 
            className="flex flex-col items-center"
          >
            <div className={`w-6 h-6 flex items-center justify-center ${currentPage === 'home' ? 'text-primary' : 'text-gray-500'}`}>
              <Home size={20} />
            </div>
            <span className={`text-xs ${currentPage === 'home' ? 'text-primary' : 'text-gray-500'} font-medium mt-1`}>Home</span>
          </button>
          
          <button 
            onClick={() => onNavigate('menu')} 
            className="flex flex-col items-center"
          >
            <div className={`w-6 h-6 flex items-center justify-center ${currentPage === 'menu' ? 'text-primary' : 'text-gray-500'}`}>
              <Utensils size={20} />
            </div>
            <span className={`text-xs ${currentPage === 'menu' ? 'text-primary' : 'text-gray-500'} font-medium mt-1`}>Menu</span>
          </button>
          
          <button 
            onClick={() => onNavigate('favorites')} 
            className="flex flex-col items-center"
          >
            <div className={`w-6 h-6 flex items-center justify-center ${currentPage === 'favorites' ? 'text-primary' : 'text-gray-500'}`}>
              <Heart size={20} />
            </div>
            <span className={`text-xs ${currentPage === 'favorites' ? 'text-primary' : 'text-gray-500'} font-medium mt-1`}>Favorites</span>
          </button>
        </div>
      </div>
    </nav>
  );
};