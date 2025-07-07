import React from 'react';
import { MenuItem } from '../types';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { toast } from 'react-hot-toast';
import { Heart } from 'lucide-react';

interface MenuItemCardProps {
  item: MenuItem;
}

export const MenuItemCard: React.FC<MenuItemCardProps> = ({ item }) => {
  const { cart, addItem, updateQuantity } = useCart();
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const cartItem = cart.items.find(i => i.id === item.id);
  const favorite = isFavorite(item.id);
  
  const handleAddToCart = () => {
    addItem(item);
    toast.success(`${item.name} added to cart`);
  };

  const handleToggleFavorite = () => {
    if (favorite) {
      removeFavorite(item.id);
      toast.success(`${item.name} removed from favorites`);
    } else {
      addFavorite(item.id);
      toast.success(`${item.name} added to favorites`);
    }
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden card-shadow transform transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <div className="relative">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-48 object-cover object-top transition-transform duration-500 hover:scale-105"
        />
        {item.dietary && (
          <div className="absolute top-3 left-3 bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded-full">
            {item.dietary}
          </div>
        )}
        <button 
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${favorite ? 'bg-red-500 text-white' : 'bg-white text-gray-400 hover:text-red-500'}`}
          onClick={handleToggleFavorite}
        >
          <Heart size={16} fill={favorite ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="p-4">
        <div className="flex justify-between">
          <h3 className="text-lg font-bold text-gray-800">{item.name}</h3>
          <div className="flex items-center">
            <svg className="text-yellow-400 w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-sm font-medium">{item.rating}</span>
          </div>
        </div>
        <p className="text-sm text-gray-500 mb-2 line-clamp-2">{item.description}</p>
        <div className="flex justify-between items-center">
          <span className="text-lg font-bold text-gray-800">${item.price.toFixed(2)}</span>
          {cartItem ? (
            <div className="flex items-center border border-gray-200 rounded-lg">
              <button 
                className="w-8 h-8 flex items-center justify-center text-gray-500"
                onClick={() => updateQuantity(item.id, cartItem.quantity - 1)}
              >
                -
              </button>
              <span className="w-8 text-center">{cartItem.quantity}</span>
              <button 
                className="w-8 h-8 flex items-center justify-center text-gray-500"
                onClick={() => updateQuantity(item.id, cartItem.quantity + 1)}
              >
                +
              </button>
            </div>
          ) : (
            <button 
              className="bg-primary text-white px-4 py-2 rounded-button font-medium hover:bg-gray-800 transition-colors duration-300"
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
};