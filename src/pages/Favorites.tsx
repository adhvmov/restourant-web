import React from 'react';
import { useFavorites } from '../context/FavoritesContext';
import { MenuItemCard } from '../components/MenuItemCard';
import { menu } from '../config/menu';

export const Favorites: React.FC = () => {
  const { favorites } = useFavorites();
  const favoriteItems = menu.filter(item => favorites.items.includes(item.id));

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">My Favorites</h1>
      
      {favoriteItems.length === 0 ? (
        <div className="bg-white p-8 rounded-lg shadow-sm text-center">
          <h2 className="text-xl text-gray-600 mb-2">No favorites yet</h2>
          <p className="text-gray-500">
            Add items to your favorites by clicking the heart icon on any menu item
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoriteItems.map((item) => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}; 